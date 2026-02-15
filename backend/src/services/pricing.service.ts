import prisma from '../prisma';
import { Prisma } from '@prisma/client';

export const searchPricing = async (
    filters: any,
    page: number,
    pageSize: number
) => {
    const where: Prisma.ProductPricingWhereInput = {};

    if (filters.storeId) {
        where.storeId = { contains: filters.storeId as string, mode: 'insensitive' };
    }
    if (filters.sku) {
        where.sku = { contains: filters.sku as string, mode: 'insensitive' };
    }
    if (filters.productName) {
        where.productName = { contains: filters.productName as string, mode: 'insensitive' };
    }
    if (filters.dateFrom && filters.dateTo) {
        where.date = {
            gte: new Date(filters.dateFrom as string),
            lte: new Date(filters.dateTo as string),
        };
    }

    const skip = (page - 1) * pageSize;
    const [total, data] = await Promise.all([
        prisma.productPricing.count({ where }),
        prisma.productPricing.findMany({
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

export const getPricingById = async (id: number) => {
    return prisma.productPricing.findUnique({
        where: { id },
    });
};

export const updatePricing = async (id: number, data: any) => {
    return prisma.productPricing.update({
        where: { id },
        data: {
            price: data.price,
            date: new Date(data.date), // Ensure date is Date object
        },
    });
};
