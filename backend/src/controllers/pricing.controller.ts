import { Request, Response } from 'express';
import * as pricingService from '../services/pricing.service';
import { uploadQueue } from '../queues/upload.queue';

export const uploadPricing = async (req: Request, res: Response) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    try {
        const job = await uploadQueue.add('csv-upload', {
            filePath: req.file.path,
            fileName: req.file.originalname,
        });
        res.json({ message: 'File upload started', jobId: job.id });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Failed to process upload' });
    }
};

export const getPricing = async (req: Request, res: Response) => {
    try {
        const { page = 1, pageSize = 10, ...filters } = req.query;
        const result = await pricingService.searchPricing(filters, Number(page), Number(pageSize));
        res.json(result);
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ error: 'Failed to fetch pricing' });
    }
};

export const getPricingById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const pricing = await pricingService.getPricingById(Number(id));
        if (!pricing) {
            return res.status(404).json({ error: 'Pricing record not found' });
        }
        res.json(pricing);
    } catch (error) {
        console.error('Get by ID error:', error);
        res.status(500).json({ error: 'Failed to fetch pricing record' });
    }
};

export const updatePricing = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const updated = await pricingService.updatePricing(Number(id), data);
        res.json(updated);
    } catch (error) {
        console.error('Update error:', error);
        res.status(500).json({ error: 'Failed to update pricing' });
    }
};
