// ============================================
// AUTHENTICATION LOGIC
// ============================================

// Check if already logged in
(async function checkAuth() {
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (session && window.location.pathname.includes('index')) {
    window.location.href = 'chat.html';
  }
})();

// Tab switching
function showTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.auth-form').forEach(f => f.classList.add('hidden'));
  
  event.target.classList.add('active');
  document.getElementById(tab + 'Form').classList.remove('hidden');
}

// Register
document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('regUsername').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;

  const { data, error } = await supabaseClient.auth.signUp({
    email, password,
    options: { data: { username } }
  });

  if (error) {
    document.getElementById('regError').textContent = error.message;
  } else {
    alert('Registered! Check email to verify.');
    showTab('login');
  }
});

// Login
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email, password
  });

  if (error) {
    document.getElementById('loginError').textContent = error.message;
  } else {
    localStorage.setItem('username', data.user.user_metadata.username || 'User');
    window.location.href = 'chat.html';
  }
});
