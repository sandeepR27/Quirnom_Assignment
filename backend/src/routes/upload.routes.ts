import { Router } from 'express';
import multer from 'multer';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { uploadImage } from '../controllers/upload.controller.js';

const router = Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/image', requireAuth, requireRole('MERCHANT'), upload.single('file'), uploadImage);

export default router;


