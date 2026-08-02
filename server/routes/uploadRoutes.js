import { Router } from 'express';
import { upload } from '../middleware/uploadMiddleware.js';
import { handleUpload } from '../controllers/uploadController.js';

const router = Router();

router.post('/upload', upload.single('file'), handleUpload);

export default router;
