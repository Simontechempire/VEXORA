import { Router } from 'express';
import { config } from '../config.js';

const router = Router();
router.get('/', (_req, res) => {
  const models = [];
  if (config.groqApiKey) models.push({ id: config.groqModel, name: 'Groq · GPT OSS 120B', provider: 'groq', streaming: true });
  if (config.geminiApiKey) models.push({ id: config.geminiModel, name: 'Gemini 2.5 Flash', provider: 'gemini', streaming: false });
  res.json({ models, defaultModel: models[0]?.id || null });
});
export default router;
