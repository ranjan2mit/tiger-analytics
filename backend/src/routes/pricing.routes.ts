import { Router } from 'express';
import * as pricingController from '../controllers/pricing.controller';
import multer from 'multer';

const router = Router();
const upload = multer({ dest: 'uploads/' });

router.post('/upload', upload.single('file'), pricingController.uploadPricing);
router.get('/', pricingController.getPricing);
router.get('/:id', pricingController.getPricingById);
router.put('/:id', pricingController.updatePricing);

export default router;
