import { lang } from './i18n.js';

const THAI_DIGITS = ['๐', '๑', '๒', '๓', '๔', '๕', '๖', '๗', '๘', '๙'];

// เลขไทยตอนภาษาไทย เลขอารบิกตอนภาษาอังกฤษ
export const thaiNum = n => (lang === 'en' ? String(n) : String(n).replace(/\d/g, d => THAI_DIGITS[d]));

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

// วันที่แบบ YYYY-MM-DD ตามเวลาเครื่อง
export const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(`kaokai.${key}`); return v == null ? fallback : JSON.parse(v); } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(`kaokai.${key}`, JSON.stringify(value)); } catch { /* โหมดส่วนตัวบางเบราว์เซอร์เขียนไม่ได้ */ }
  },
};

// สีประจำวันแบบไทย (index ตาม Date.getDay())
const DAY_COLORS_TH = [
  { day: 'อาทิตย์', name: 'แดง', hex: '#D62F3A' },
  { day: 'จันทร์', name: 'เหลือง', hex: '#F2C230' },
  { day: 'อังคาร', name: 'ชมพู', hex: '#E87FA3' },
  { day: 'พุธ', name: 'เขียว', hex: '#3F9A5C' },
  { day: 'พฤหัสบดี', name: 'ส้ม', hex: '#E88D2A' },
  { day: 'ศุกร์', name: 'ฟ้า', hex: '#5AA9E6' },
  { day: 'เสาร์', name: 'ม่วง', hex: '#7A4FA0' },
];
const DAY_COLORS_EN = [
  { day: 'Sunday', name: 'red', hex: '#D62F3A' },
  { day: 'Monday', name: 'yellow', hex: '#F2C230' },
  { day: 'Tuesday', name: 'pink', hex: '#E87FA3' },
  { day: 'Wednesday', name: 'green', hex: '#3F9A5C' },
  { day: 'Thursday', name: 'orange', hex: '#E88D2A' },
  { day: 'Friday', name: 'sky blue', hex: '#5AA9E6' },
  { day: 'Saturday', name: 'purple', hex: '#7A4FA0' },
];
export const dayColor = (i) => (lang === 'en' ? DAY_COLORS_EN : DAY_COLORS_TH)[i];

export const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
