import { Worker } from 'bullmq';
import prisma from '../prisma';
import fs from 'fs';
import csv from 'csv-parser';
import dotenv from 'dotenv';

dotenv.config();

const connection = {
    host: process.env.REDIS_HOST || 'localhost',
    port: Number(process.env.REDIS_PORT) || 6379,
};

const processUpload = async (job: any) => {
    const { filePath } = job.data;
    const results: any[] = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
            .pipe(csv())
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
                            await prisma.productPricing.createMany({
                                data: dataToInsert,
                            });
                        }
                    }

                    console.log('Upload processed successfully');
                    // cleanup file
                    fs.unlinkSync(filePath);
                    resolve('Done');
                } catch (error) {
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

const worker = new Worker('upload-queue', processUpload, { connection });

console.log('Worker started...');
