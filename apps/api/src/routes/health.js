import { Router } from 'express';
import { config } from '../config.js';

const router = Router();
router.get('/', (_req, res) => res.json({
  status: 'ok', service: 'VEXORA AI API', version: '0.1.0', timestamp: new Date().toISOString(),
  providers: { groq: Boolean(config.groqApiKey), gemini: Boolean(config.geminiApiKey) }
}));
export default router;
