import type { ChatRequest, ChatResponse } from "./types.js";
export class VexoraClient {
  constructor(private readonly baseUrl: string, private readonly fetcher: typeof fetch = fetch) {}
  async chat(request: ChatRequest): Promise<ChatResponse> {
    const response = await this.fetcher(new URL("/api/chat", this.baseUrl), { method: "POST", headers: {"content-type":"application/json"}, body: JSON.stringify(request) });
    if (!response.ok) throw new Error("VEXORA API returned " + response.status);
    return await response.json() as ChatResponse;
  }
}
