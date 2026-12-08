const THAI_DIGITS = ['๐', '๑', '๒', '๓', '๔', '๕', '๖', '๗', '๘', '๙'];

export const thaiNum = n => String(n).replace(/\d/g, d => THAI_DIGITS[d]);

export const pick = arr => arr[Math.floor(Math.random() * arr.length)];

export const shuffle = arr => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const wait = ms => new Promise(r => setTimeout(r, reducedMotion() ? 0 : ms));

export const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
