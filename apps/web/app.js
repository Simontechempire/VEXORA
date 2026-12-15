(() => {
  const $ = (id) => document.getElementById(id);
  const apiBase = (window.VEXORA_CONFIG?.API_BASE_URL || '').replace(/\/$/, '');
  const STORAGE_KEY = 'vexora.conversations.v1';
  const state = { conversations: loadHistory(), activeId: null, models: [], busy: false, abort: null };
  const messagesEl = $('messages');
  const input = $('messageInput');
  const providerSelect = $('providerSelect');

  function loadHistory() { try { const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(data) ? data : []; } catch { return []; } }
  function saveHistory() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.conversations.slice(0, 40))); } catch { toast('Browser storage is full. Older chats may not be saved.'); } }
  function activeChat() { return state.conversations.find((chat) => chat.id === state.activeId); }
  function newChat() { state.activeId = null; messagesEl.replaceChildren(); $('welcome').hidden = false; renderHistory(); input.focus(); }
  function escapeHtml(value) { return String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
  function formatText(value) {
    const escaped = escapeHtml(value);
    return escaped.split(/\n{2,}/).map((block) => '<p>' + block.replace(/\n/g, '<br>') + '</p>').join('');
  }
  function toast(message) { const el = $('toast'); el.textContent = message; el.classList.add('show'); clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('show'), 3200); }
  function renderHistory() {
    const list = $('historyList'); list.replaceChildren();
    if (!state.conversations.length) { const p = document.createElement('p'); p.className = 'history-empty'; p.textContent = 'Your conversations will appear here.'; list.append(p); return; }
    state.conversations.forEach((chat) => { const button = document.createElement('button'); button.className = 'history-item' + (chat.id === state.activeId ? ' selected' : ''); button.textContent = chat.title; button.title = chat.title; button.addEventListener('click', () => openChat(chat.id)); list.append(button); });
  }
  function openChat(id) {
    const chat = state.conversations.find((item) => item.id === id); if (!chat) return;
    state.activeId = id; $('welcome').hidden = true; messagesEl.replaceChildren();
    chat.messages.forEach((message) => addMessage(message.role, message.content)); renderHistory(); $('sidebar').classList.remove('open');
  }
  function addMessage(role, content) {
    $('welcome').hidden = true;
    const row = document.createElement('article'); row.className = 'message ' + role;
    const avatar = document.createElement('div'); avatar.className = 'message-avatar'; avatar.textContent = role === 'user' ? 'Y' : 'V';
    const body = document.createElement('div'); body.className = 'message-body'; body.innerHTML = formatText(content || '');
    row.append(avatar, body); messagesEl.append(row); $('chatArea').scrollTop = $('chatArea').scrollHeight; return body;
  }
  async function loadModels() {
    if (!apiBase || apiBase.includes('YOUR-RENDER-SERVICE')) { $('connectionLabel').textContent = 'API URL not configured'; $('modelStatus').textContent = 'Set Render URL in config.js'; providerSelect.disabled = true; return; }
    try {
      const response = await fetch(apiBase + '/api/models'); if (!response.ok) throw new Error('API returned ' + response.status);
      const data = await response.json(); state.models = data.models || [];
      providerSelect.replaceChildren();
      const providers = [...new Set(state.models.map((model) => model.provider))];
      providers.forEach((provider) => { const option = document.createElement('option'); option.value = provider; option.textContent = provider === 'groq' ? 'Groq' : 'Gemini'; providerSelect.append(option); });
      providerSelect.disabled = providers.length === 0;
      $('modelStatus').textContent = state.models.length ? state.models.map((model) => model.name).join(' · ') : 'No AI provider keys configured';
      $('connectionLabel').textContent = 'API connected'; $('sidebar').querySelector('.status-dot').classList.add('online');
      if (!state.models.length) toast('Add GROQ_API_KEY or GEMINI_API_KEY to Render.');
    } catch (error) { $('connectionLabel').textContent = 'API unavailable'; $('modelStatus').textContent = error.message; }
  }
  async function sendMessage(text) {
    const prompt = text.trim(); if (!prompt || state.busy) return;
    if (!state.models.length) { toast('Connect the VEXORA API and configure an AI provider first.'); return; }
    const provider = providerSelect.value; const modelInfo = state.models.find((item) => item.provider === provider);
    if (!modelInfo) { toast('This provider is not configured on the VEXORA server.'); return; }
    let chat = activeChat();
    if (!chat) { chat = { id: crypto.randomUUID(), title: prompt.slice(0, 48), messages: [], updatedAt: Date.now() }; state.conversations.unshift(chat); state.activeId = chat.id; }
    chat.messages.push({ role: 'user', content: prompt }); addMessage('user', prompt); renderHistory(); saveHistory(); input.value = ''; resizeInput();
    state.busy = true; $('sendButton').disabled = true;
    const assistantBody = addMessage('assistant', ''); assistantBody.innerHTML = '<span class="typing">VEXORA is thinking…</span>';
    const requestMessages = [{ role: 'system', content: 'You are VEXORA, a helpful, accurate AI assistant. Be clear, thoughtful, and honest about uncertainty.' }, ...chat.messages.slice(-30)];
    try {
      if (provider === 'groq') {
        state.abort = new AbortController();
        const response = await fetch(apiBase + '/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ provider, model: modelInfo.id, messages: requestMessages }), signal: state.abort.signal });
        if (!response.ok) { const err = await response.json().catch(() => ({})); throw new Error(err.error || 'Chat request failed.'); }
        assistantBody.textContent = '';
        const reader = response.body.getReader(); const decoder = new TextDecoder(); let buffer = ''; let answer = '';
        while (true) {
          const { value, done } = await reader.read(); if (done) break;
          buffer += decoder.decode(value, { stream: true }); const chunks = buffer.split('\n\n'); buffer = chunks.pop() || '';
          for (const chunk of chunks) { const line = chunk.split('\n').find((item) => item.startsWith('data:')); if (!line) continue; const data = line.slice(5).trim(); if (data === '[DONE]') continue; const event = JSON.parse(data); if (event.error) throw new Error(event.error); answer += event.token || ''; assistantBody.textContent = answer; $('chatArea').scrollTop = $('chatArea').scrollHeight; }
        }
        if (!answer) throw new Error('The model returned an empty response.');
        assistantBody.innerHTML = formatText(answer); chat.messages.push({ role: 'assistant', content: answer });
      } else {
        const response = await fetch(apiBase + '/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ provider, model: modelInfo.id, messages: requestMessages }) });
        const data = await response.json(); if (!response.ok) throw new Error(data.error || 'Chat request failed.');
        assistantBody.innerHTML = formatText(data.answer); chat.messages.push({ role: 'assistant', content: data.answer });
      }
      chat.updatedAt = Date.now(); saveHistory(); renderHistory();
    } catch (error) {
      if (error.name !== 'AbortError') { assistantBody.textContent = 'Unable to complete this request: ' + error.message; toast(error.message); }
    } finally { state.busy = false; state.abort = null; $('sendButton').disabled = false; input.focus(); }
  }
  function resizeInput() { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 170) + 'px'; }
  $('chatForm').addEventListener('submit', (event) => { event.preventDefault(); sendMessage(input.value); });
  input.addEventListener('input', resizeInput);
  input.addEventListener('keydown', (event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); $('chatForm').requestSubmit(); } });
  $('newChat').addEventListener('click', newChat);
  $('clearHistory').addEventListener('click', () => { if (!confirm('Delete all conversations saved in this browser?')) return; state.conversations = []; saveHistory(); newChat(); });
  $('menuToggle').addEventListener('click', () => $('sidebar').classList.toggle('open'));
  document.querySelectorAll('.suggestion').forEach((button) => button.addEventListener('click', () => { input.value = button.dataset.prompt; input.focus(); resizeInput(); }));
  renderHistory(); loadModels();
})();
