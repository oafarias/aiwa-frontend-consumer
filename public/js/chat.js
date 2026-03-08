const API_URL = "https://api.aaleff.me/v1/chat"; // Sugestão de subdomínio para o FastAPI

if (!localStorage.getItem('chat_session')) {
    localStorage.setItem('chat_session', 'session_' + Math.random().toString(36).substr(2, 9));
}
const sessionId = localStorage.getItem('chat_session');

async function sendMessage() {
    const input = document.getElementById('user-input');
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    input.value = '';
    
    const loadingId = addMessage('...', 'ai', true);

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: text, session_id: sessionId })
        });
        const data = await response.json();
        updateMessage(loadingId, data.answer);
    } catch (error) {
        updateMessage(loadingId, "Ops, tive um problema na conexão. Tente novamente?");
    }
}

// Funções de UI (addMessage, updateMessage) seguem a lógica anterior...
