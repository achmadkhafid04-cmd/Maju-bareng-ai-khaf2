import express from 'express';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.js';

import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use('/api', apiRoutes);
app.listen(PORT, () => {
  console.log(`🚀 Server berhasil berjalan di http://localhost:${PORT}`);
});