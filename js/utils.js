// ============================================
// UTILITY FUNCTIONS (Optional)
// ============================================

// Format timestamp
function formatTime(dateString) {
  return new Date(dateString).toLocaleTimeString([], {
    hour: '2-digit', minute: '2-digit'
  });
}

// Auto-resize textarea if you switch to textarea
function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}

// Typing indicator (advanced feature)
let typingTimer;
function showTyping() {
  clearTimeout(typingTimer);
  // Broadcast typing status to Supabase
  typingTimer = setTimeout(() => {
    // Stop typing indicator
  }, 1000);
}
