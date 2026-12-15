import { config } from '../config.js';

export async function generateGemini({ messages, model, signal }) {
  if (!config.geminiApiKey) throw new Error('Gemini is not configured. Add GEMINI_API_KEY to the API service environment.');
  const selectedModel = model || config.geminiModel;
  const system = messages.find((message) => message.role === 'system')?.content;
  const contents = messages.filter((message) => message.role !== 'system').map((message) => ({
    role: message.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: message.content }]
  }));
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(selectedModel)}:generateContent?key=${encodeURIComponent(config.geminiApiKey)}`;
  const response = await fetch(url, {
    method: 'POST', signal,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
      contents,
      generationConfig: { temperature: 0.7, maxOutputTokens: config.maxOutputTokens }
    })
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Gemini request failed (${response.status}): ${detail.slice(0, 500)}`);
  }
  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('') || '';
  if (!text) throw new Error('Gemini returned no text. The response may have been blocked by safety settings.');
  return text;
}
