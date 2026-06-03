// utils/helpers.js — Pure utility functions (unchanged from React version)

export function avatarColor(str = '') {
  const palette = ['#6366f1','#8b5cf6','#d946ef','#f43f5e','#f59e0b','#10b981','#0ea5e9','#84cc16'];
  let h = 0;
  for (let i = 0; i < str.length; i++) h = str.charCodeAt(i) + ((h << 5) - h);
  return palette[Math.abs(h) % palette.length];
}

export function avatarColor2(str = '') {
  const palette = ['#0ea5e9','#f43f5e','#10b981','#6366f1','#d946ef','#84cc16','#f59e0b','#8b5cf6'];
  let h = 7;
  for (let i = 0; i < str.length; i++) h = str.charCodeAt(i) + ((h << 3) - h);
  return palette[Math.abs(h) % palette.length];
}

export function initials(name = '') {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

export function fmtUrl(url = '') {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export function truncate(str = '', max = 80) {
  return str.length > max ? str.slice(0, max - 1) + '…' : str;
}

export function completionRate(todos = []) {
  if (!todos.length) return 0;
  return Math.round((todos.filter(t => t.completed).length / todos.length) * 100);
}

export function fmtPhone(phone = '') {
  return phone.replace(/x.*$/, '').trim();
}

export function cap(str = '') {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function debounce(fn, ms = 300) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}
