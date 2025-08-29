import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import morgan from 'morgan';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.routes.js';
import productRoutes from './routes/product.routes.js';
import uploadRoutes from './routes/upload.routes.js';

dotenv.config();

const app = express();
const corsOrigin = process.env.CORS_ORIGIN || '*';
app.use(cors({ origin: corsOrigin, credentials: true }));
app.use(rateLimit({ windowMs: 60 * 1000, max: 120 }));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/upload', uploadRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

const MONGO_URI = process.env.MONGO_URI || '';
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

function connectMongo() {
  if (!MONGO_URI) {
    console.warn('Warning: MONGO_URI not set. Skipping DB connection.');
    return;
  }
  mongoose
    .connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err));
}

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
  connectMongo();
});
