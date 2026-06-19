// ============================================
// UTILITY FUNCTIONS
// ============================================

function formatTime(dateString) {
  return new Date(dateString).toLocaleTimeString([], {
    hour: '2-digit', minute: '2-digit'
  });
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}

let typingTimer;
function showTyping() {
  clearTimeout(typingTimer);
  typingTimer = setTimeout(() => {}, 1000);
}
