import 'dotenv/config';

const splitOrigins = (value = '') => value.split(',').map((item) => item.trim()).filter(Boolean);

export const config = Object.freeze({
  port: Number(process.env.PORT || 3000),
  nodeEnv: process.env.NODE_ENV || 'development',
  allowedOrigins: splitOrigins(process.env.WEB_ORIGIN || 'http://localhost:5173'),
  groqApiKey: process.env.GROQ_API_KEY || '',
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  groqModel: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
  geminiModel: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
  maxOutputTokens: Math.min(8192, Math.max(256, Number(process.env.MAX_OUTPUT_TOKENS || 2048)))
});
