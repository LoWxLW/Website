// 1. Paste your Supabase details here (Supabase: Project Settings, API).
//    The anon key is safe to publish because every table is locked and
//    every action is checked on the server.
const SUPABASE_URL = "https://qmptozlmcpocwfmtxjio.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFtcHRvemxtY3BvY3dmbXR4amlvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA5ODM5MTksImV4cCI6MjEwNjU1OTkxOX0.5cDPL8znSGtI7aggXG5GuPj4MBy1vQGWLsQrnqK6jpU";

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

function getPw() { return sessionStorage.getItem('pw') || ''; }

function today() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// 0 = not allowed, 1 = member, 2 = R4, 3 = R5
async function getRank() {
  const { data, error } = await sb.rpc('login', { pw: getPw() });
  return error || data == null ? 0 : data;
}

function showGate(title, text) {
  let g = document.getElementById('gate');
  if (!g) { g = document.createElement('div'); g.id = 'gate'; document.body.appendChild(g); }
  g.innerHTML = '<h2>' + title + '</h2><p>' + text + '</p><a class="btn" href="index.html">Go to login</a>' +
    '<p><small>R4 or R5 leader? <a href="admin-login.html" style="color:#f0b429">Use Admin Login</a></small></p>';
}

// Keeps the page hidden until the server confirms the password.
async function requireLogin(minRank) {
  document.body.classList.add('locked');
  const rank = await getRank();
  const need = minRank || 1;
  if (rank < need) {
    if (rank === 0) showGate('Please log in', 'You must log in to view this page.');
    else showGate('Leaders only', 'This page is for R4 and R5 leaders. Sign in through Admin Login with your in-game name.');
    return 0;
  }
  document.body.classList.remove('locked');
  const g = document.getElementById('gate');
  if (g) g.remove();
  return rank;
}

// Calls a server function and adds the shared password automatically.
async function call(fn, args) {
  const { data, error } = await sb.rpc(fn, Object.assign({ pw: getPw() }, args || {}));
  if (error) { alert('Not allowed, or something went wrong.'); throw error; }
  return data;
}

async function adminSignIn(username, password) {
  const email = username.toLowerCase().replace(/[^a-z0-9]/g, '') + '@lowx.local';
  const { error } = await sb.auth.signInWithPassword({ email, password });
  return !error;
}

async function adminSignOut() {
  await sb.auth.signOut();
  sessionStorage.removeItem('pw');
  location.href = 'index.html';
}

async function buildNav(rank) {
  if (rank == null) rank = await getRank();
  const links = [['home.html', 'Home'], ['train.html', 'Train'], ['board.html', 'Message Board'], ['power.html', 'Power']];
  if (rank >= 2) { links.push(['admin.html', 'Manage']); links.push(['storms.html', 'Storm Attendance']); links.push(['svs.html', 'SVS Scores']); links.push(['log.html', 'Action Log']); }
  document.getElementById('nav').innerHTML =
    '<div class="navleft"><a class="brand" href="home.html"><img src="logo.png" alt="LoWx" onerror="this.style.display=\'none\'"></a>' +
    '<div class="links">' + links.map(l => '<a href="' + l[0] + '">' + l[1] + '</a>').join('') + '</div></div>' +
    '<a class="adminlink" href="admin-login.html">Admin Login</a>';
}

// Fills every <select class="members"> from the shared member list.
async function fillMemberSelects() {
  const list = await call('read_members');
  document.querySelectorAll('select.members').forEach(sel => {
    sel.innerHTML = '<option value="">Choose a name</option>' + list.map(m => '<option>' + esc(m.name) + '</option>').join('');
  });
}
