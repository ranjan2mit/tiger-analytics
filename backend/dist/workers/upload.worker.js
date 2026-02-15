"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bullmq_1 = require("bullmq");
const prisma_1 = __importDefault(require("../prisma"));
const fs_1 = __importDefault(require("fs"));
const csv_parser_1 = __importDefault(require("csv-parser"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const connection = {
    host: process.env.REDIS_HOST || 'localhost',
    port: Number(process.env.REDIS_PORT) || 6379,
};
const processUpload = async (job) => {
    const { filePath } = job.data;
    const results = [];
    return new Promise((resolve, reject) => {
        fs_1.default.createReadStream(filePath)
            .pipe((0, csv_parser_1.default)())
            .on('data', (data) => results.push(data))
            .on('end', async () => {
            try {
                console.log(`Parsed ${results.length} rows. Inserting into DB...`);
                // Batch insert in chunks of 1000
                const chunkSize = 1000;
                for (let i = 0; i < results.length; i += chunkSize) {
                    const chunk = results.slice(i, i + chunkSize);
                    const dataToInsert = chunk.map(row => ({
                        storeId: row['Store ID'] || row.storeId, // Handle both cases
                        sku: row['SKU'] || row.sku,
                        productName: row['Product Name'] || row.productName,
                        price: parseFloat(row['Price'] || row.price),
                        date: new Date(row['Date'] || row.date),
                    })).filter(item => item.storeId && item.sku && !isNaN(item.price)); // Basic validation
                    if (dataToInsert.length > 0) {
                        await prisma_1.default.productPricing.createMany({
                            data: dataToInsert,
                        });
                    }
                }
                console.log('Upload processed successfully');
                // cleanup file
                fs_1.default.unlinkSync(filePath);
                resolve('Done');
            }
            catch (error) {
                console.error('Error inserting data:', error);
                reject(error);
            }
        })
            .on('error', (error) => {
            console.error('Error parsing CSV:', error);
            reject(error);
        });
    });
};
const worker = new bullmq_1.Worker('upload-queue', processUpload, { connection });
console.log('Worker started...');
