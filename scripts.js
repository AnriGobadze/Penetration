// scripts.js — client-side simulated auth for static hosting
// WARNING: entirely client-side and insecure by design. Use only for testing.

const CREDENTIALS = {
  'admin': 'password123',
  'bob': 'letmein'
};

function isLoggedIn() {
  return !!localStorage.getItem('static_lab_user');
}

function login(user, pass) {
  // naive check in JS (insecure intentionally)
  if (CREDENTIALS[user] && CREDENTIALS[user] === pass) {
    localStorage.setItem('static_lab_user', user);
    return true;
  }
  return false;
}

function logout() {
  localStorage.removeItem('static_lab_user');
  // redirect to home
  location.href = 'index.html';
}

function showAdminArea() {
  const admin = document.getElementById('adminArea');
  const user = localStorage.getItem('static_lab_user');
  if (!admin) return;
  if (!user) {
    admin.innerHTML = '<h2>403 — Forbidden</h2><p>You are not logged in.</p><p><a href="hidden-login.html">Go to login</a></p>';
    return;
  }
  // intentionally show a 'flag' — it's client-side only
  admin.innerHTML = `
    <p>Welcome, <strong>${escapeHtml(user)}</strong>.</p>
    <p><strong>Client-side flag:</strong> STATIC_FLAG{client_side_demo}</p>
    <p><button id="logoutBtn">Logout</button></p>
  `;
  document.getElementById('logoutBtn').addEventListener('click', logout);
}

// small helper to show easy XSS possibilities if you inject into localStorage
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// wire up login form
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const u = document.getElementById('username').value.trim();
      const p = document.getElementById('password').value;
      if (login(u, p)) {
        // simulate server redirect
        location.href = 'admin.html';
      } else {
        alert('Invalid credentials (client-side). Try admin/password123');
      }
    });
  }

  // if admin page, run check
  if (document.getElementById('adminArea')) {
    showAdminArea();
  }
});
