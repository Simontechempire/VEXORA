import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { config } from './config.js';
import healthRouter from './routes/health.js';
import modelsRouter from './routes/models.js';
import chatRouter from './routes/chat.js';

const app = express();
const here = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(here, '../../web');
app.disable('x-powered-by');
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin(origin, callback) {
  if (!origin || config.allowedOrigins.includes(origin)) return callback(null, true);
  return callback(new Error('Origin is not allowed by VEXORA API CORS policy.'));
}, methods: ['GET', 'POST'], allowedHeaders: ['Content-Type'] }));
app.use(express.json({ limit: '128kb' }));
app.use(rateLimit({ windowMs: 60_000, limit: 30, standardHeaders: 'draft-7', legacyHeaders: false, message: { error: 'Too many requests. Please wait a moment and try again.' } }));
app.use(express.static(webRoot, { index: false, extensions: ['html'] }));
app.get('/', (_req, res) => res.sendFile(path.join(webRoot, 'index.html')));
app.use('/health', healthRouter);
app.use('/api/models', modelsRouter);
app.use('/api/chat', chatRouter);
app.use((err, _req, res, _next) => {
  if (err.message?.includes('CORS')) return res.status(403).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: 'Unexpected server error.' });
});
app.listen(config.port, '0.0.0.0', () => console.log(`VEXORA API listening on port ${config.port}`));
