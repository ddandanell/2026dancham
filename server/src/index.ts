import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import { createExpressMiddleware } from '@trpc/server/adapters/express';
import { appRouter } from './routers/_app';
import { createContext } from './trpc';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

const FRONTEND_URL = process.env.FRONTEND_URL ?? 'http://localhost:9000';

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (origin.match(/^https?:\/\/localhost:\d+$/)) return callback(null, true);
    if (origin.match(/^https?:\/\/127\.0\.0\.1:\d+$/)) return callback(null, true);
    if (origin === FRONTEND_URL) return callback(null, true);
    if (origin.endsWith('.vercel.app')) return callback(null, true);
    callback(new Error(`CORS: origin ${origin} not allowed`));
  },
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());

app.use('/trpc', createExpressMiddleware({
  router: appRouter,
  createContext,
}));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`DanCham server running on port ${PORT}`);
  console.log(`tRPC endpoint: http://localhost:${PORT}/trpc`);
});
