import { config } from '../config.js';

const ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';

export async function streamGroq({ messages, model, signal, onToken }) {
  if (!config.groqApiKey) throw new Error('Groq is not configured. Add GROQ_API_KEY to the API service environment.');
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    signal,
    headers: { authorization: `Bearer ${config.groqApiKey}`, 'content-type': 'application/json' },
    body: JSON.stringify({ model: model || config.groqModel, messages, stream: true, temperature: 0.7, max_tokens: config.maxOutputTokens })
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Groq request failed (${response.status}): ${detail.slice(0, 500)}`);
  }
  if (!response.body) throw new Error('Groq returned an empty response stream.');
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';
      for (const line of lines) {
        if (!line.startsWith('data:')) continue;
        const data = line.slice(5).trim();
        if (data === '[DONE]') return;
        try {
          const parsed = JSON.parse(data);
          const token = parsed.choices?.[0]?.delta?.content;
          if (typeof token === 'string' && token) onToken(token);
        } catch { /* Ignore incomplete or non-JSON SSE frames. */ }
      }
    }
  } finally {
    reader.releaseLock();
  }
}
