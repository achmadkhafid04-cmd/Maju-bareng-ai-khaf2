import { Router } from 'express';
import { generateContent } from '../controllers/gemini.controller.js';
import upload from '../middleware/upload.js';
const router = Router();
router.post('/generate', upload.single('file'), generateContent);
export default router;