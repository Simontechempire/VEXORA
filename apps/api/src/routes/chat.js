import { Router } from 'express';
import { z } from 'zod';
import { config } from '../config.js';
import { streamGroq } from '../providers/groq.js';
import { generateGemini } from '../providers/gemini.js';

const router = Router();
const schema = z.object({
  provider: z.enum(['groq', 'gemini']),
  model: z.string().min(1).max(120).optional(),
  messages: z.array(z.object({ role: z.enum(['system', 'user', 'assistant']), content: z.string().min(1).max(20000) })).min(1).max(40)
}).strict();

router.post('/', async (req, res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid chat request.', details: parsed.error.flatten() });
  const { provider, model, messages } = parsed.data;
  if (provider === 'groq' && !config.groqApiKey) return res.status(503).json({ error: 'Groq is not configured on this server.' });
  if (provider === 'gemini' && !config.geminiApiKey) return res.status(503).json({ error: 'Gemini is not configured on this server.' });

  const controller = new AbortController();
  res.on('close', () => { if (!res.writableEnded) controller.abort(); });
  try {
    if (provider === 'gemini') {
      const answer = await generateGemini({ messages, model, signal: controller.signal });
      return res.json({ answer, provider, model: model || config.geminiModel });
    }
    res.status(200);
    res.set({ 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
    res.flushHeaders();
    await streamGroq({ messages, model, signal: controller.signal, onToken: (token) => {
      if (!res.writableEnded) res.write(`data: ${JSON.stringify({ token })}\\n\\n`);
    }});
    if (!res.writableEnded) res.end('data: [DONE]\\n\\n');
  } catch (error) {
    if (res.headersSent) {
      if (!res.writableEnded) { res.write(`data: ${JSON.stringify({ error: error.message || 'AI provider error' })}\\n\\n`); res.end(); }
    } else {
      res.status(502).json({ error: error.message || 'AI provider request failed.' });
    }
  }
});
export default router;
