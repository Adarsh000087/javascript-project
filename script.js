// ---------- Styling (JS se hi) ----------
document.body.style.cssText = `
  margin:0; min-height:100vh; display:grid; place-items:center;
  background:#0d1117; color:#e6edf3; font-family:system-ui,sans-serif;
`;

// ---------- Elements banao ----------
const box = document.createElement('div');
box.style.cssText = `
  text-align:center; padding:40px 48px; border-radius:16px;
  background:#161b22; border:1px solid #30363d;
`;

const timeEl = document.createElement('div');
timeEl.style.cssText = `
  font-size:72px; font-weight:600; letter-spacing:2px;
  color:#4493f8; font-variant-numeric:tabular-nums;
`;

const dateEl = document.createElement('div');
dateEl.style.cssText = 'margin-top:8px; font-size:18px; color:#8b949e;';

const btn = document.createElement('button');
btn.style.cssText = `
  margin-top:24px; padding:8px 18px; border:1px solid #30363d;
  border-radius:8px; background:transparent; color:#e6edf3;
  cursor:pointer; font-size:14px;
`;

box.append(timeEl, dateEl, btn);
document.body.append(box);

// ---------- Clock logic ----------
let use12h = true;
const pad = n => String(n).padStart(2, '0');

function updateClock() {
  const now = new Date();
  let h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();
  let suffix = '';

  if (use12h) {
    suffix = h >= 12 ? ' PM' : ' AM';
    h = h % 12 || 12;
  }

  timeEl.textContent = pad(h) + ':' + pad(m) + ':' + pad(s) + suffix;
  dateEl.textContent = now.toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  btn.textContent = use12h ? 'Switch to 24-hour' : 'Switch to 12-hour';
}

btn.addEventListener('click', () => {
  use12h = !use12h;
  updateClock();
});

updateClock();
setInterval(updateClock, 1000);