// auth.js (very small demo auth logic - replace with real firebase auth or server)
// This file demonstrates simple front-end "auth" placeholder behavior.

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const msg = document.getElementById('login-msg');

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;

      // Demo check - replace with real authentication
      if (email === 'admin@example.com' && password === 'password') {
        msg.textContent = 'Login successful (demo). Redirecting...';
        setTimeout(() => window.location.href = 'admin.html', 700);
      } else {
        msg.textContent = 'Invalid credentials (demo). Use admin@example.com / password';
      }
    });
  }
});
