import { Queue } from 'bullmq';
import { ConnectionOptions } from 'bullmq';
import dotenv from 'dotenv';
dotenv.config();

const connection: ConnectionOptions = {
    host: process.env.REDIS_HOST || 'localhost',
    port: Number(process.env.REDIS_PORT) || 6379,
};

export const uploadQueue = new Queue('upload-queue', { connection });
