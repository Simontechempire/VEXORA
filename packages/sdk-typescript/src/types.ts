export type Provider = "groq" | "gemini";
export type Role = "system" | "user" | "assistant";
export interface ChatMessage { role: Role; content: string }
export interface ChatRequest { provider: Provider; model?: string; messages: ChatMessage[] }
export interface ChatResponse { provider: string; model: string; answer: string }
