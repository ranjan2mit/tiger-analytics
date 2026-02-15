"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePricing = exports.getPricingById = exports.searchPricing = void 0;
const prisma_1 = __importDefault(require("../prisma"));
const searchPricing = async (filters, page, pageSize) => {
    const where = {};
    if (filters.storeId) {
        where.storeId = { contains: filters.storeId, mode: 'insensitive' };
    }
    if (filters.sku) {
        where.sku = { contains: filters.sku, mode: 'insensitive' };
    }
    if (filters.productName) {
        where.productName = { contains: filters.productName, mode: 'insensitive' };
    }
    if (filters.dateFrom && filters.dateTo) {
        where.date = {
            gte: new Date(filters.dateFrom),
            lte: new Date(filters.dateTo),
        };
    }
    const skip = (page - 1) * pageSize;
    const [total, data] = await Promise.all([
        prisma_1.default.productPricing.count({ where }),
        prisma_1.default.productPricing.findMany({
            where,
            skip,
            take: pageSize,
            orderBy: { date: 'desc' },
        }),
    ]);
    return {
        data,
        meta: {
            total,
            page,
            pageSize,
            totalPages: Math.ceil(total / pageSize),
        },
    };
};
exports.searchPricing = searchPricing;
const getPricingById = async (id) => {
    return prisma_1.default.productPricing.findUnique({
        where: { id },
    });
};
exports.getPricingById = getPricingById;
const updatePricing = async (id, data) => {
    return prisma_1.default.productPricing.update({
        where: { id },
        data: {
            price: data.price,
            date: new Date(data.date), // Ensure date is Date object
        },
    });
};
exports.updatePricing = updatePricing;
