// ============================================
// REAL-TIME CHAT LOGIC
// ============================================

const username = localStorage.getItem('username') || 'Anonymous';
document.getElementById('userDisplay').textContent = username;

// Load existing messages
async function loadMessages() {
  const { data, error } = await supabaseClient
    .from('messages')
    .select('*')
    .order('created_at', { ascending: true })
    .limit(100);

  if (data) {
    const container = document.getElementById('messages');
    container.innerHTML = '';
    data.forEach(msg => displayMessage(msg));
    scrollToBottom();
  }
}

// Display single message
function displayMessage(msg) {
  const div = document.createElement('div');
  div.className = 'message ' + 
    (msg.username === username ? 'own' : 'other');
  
  const time = new Date(msg.created_at).toLocaleTimeString();
  
  div.innerHTML = `
    <div class="msg-header">
      <strong>${msg.username}</strong>
      <span class="time">${time}</span>
    </div>
    <div class="msg-text">${escapeHtml(msg.message)}</div>
  `;
  
  document.getElementById('messages').appendChild(div);
}

// Send message
async function sendMessage() {
  const input = document.getElementById('messageInput');
  const text = input.value.trim();
  if (!text) return;

  const { error } = await supabaseClient
    .from('messages')
    .insert([{ username, message: text, room: 'general' }]);

  if (!error) input.value = '';
}

// Listen for new messages (REAL-TIME!)
supabaseClient
  .channel('messages')
  .on('postgres_changes', 
    { event: 'INSERT', schema: 'public', table: 'messages' },
    (payload) => displayMessage(payload.new)
  )
  .subscribe();

// Enter key to send
document.getElementById('messageInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

// Logout
async function logout() {
  await supabaseClient.auth.signOut();
  localStorage.removeItem('username');
  window.location.href = 'index.html';
}

// Helpers
function scrollToBottom() {
  const container = document.getElementById('messages');
  container.scrollTop = container.scrollHeight;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Init
loadMessages();
