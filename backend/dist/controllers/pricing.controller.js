"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePricing = exports.getPricingById = exports.getPricing = exports.uploadPricing = void 0;
const pricingService = __importStar(require("../services/pricing.service"));
const upload_queue_1 = require("../queues/upload.queue");
const uploadPricing = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }
    try {
        const job = await upload_queue_1.uploadQueue.add('csv-upload', {
            filePath: req.file.path,
            fileName: req.file.originalname,
        });
        res.json({ message: 'File upload started', jobId: job.id });
    }
    catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Failed to process upload' });
    }
};
exports.uploadPricing = uploadPricing;
const getPricing = async (req, res) => {
    try {
        const { page = 1, pageSize = 10, ...filters } = req.query;
        const result = await pricingService.searchPricing(filters, Number(page), Number(pageSize));
        res.json(result);
    }
    catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ error: 'Failed to fetch pricing' });
    }
};
exports.getPricing = getPricing;
const getPricingById = async (req, res) => {
    try {
        const { id } = req.params;
        const pricing = await pricingService.getPricingById(Number(id));
        if (!pricing) {
            return res.status(404).json({ error: 'Pricing record not found' });
        }
        res.json(pricing);
    }
    catch (error) {
        console.error('Get by ID error:', error);
        res.status(500).json({ error: 'Failed to fetch pricing record' });
    }
};
exports.getPricingById = getPricingById;
const updatePricing = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const updated = await pricingService.updatePricing(Number(id), data);
        res.json(updated);
    }
    catch (error) {
        console.error('Update error:', error);
        res.status(500).json({ error: 'Failed to update pricing' });
    }
};
exports.updatePricing = updatePricing;
