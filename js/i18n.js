// สองภาษา ไทย / อังกฤษ
// ใช้ tr('ข้อความไทย', 'English text') ในโค้ด และ byLang(dataTh, dataEn) เลือกชุดข้อมูล
// ค่าเริ่มต้นเป็นไทยเสมอ (กลุ่มเป้าหมายคนไทย) เว้นแต่เคยเลือกไว้ หรือลิงก์มี ?lang=en

const KEY = 'kaokai.lang';

function initial() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'th' || q === 'en') return q;
  try {
    const s = localStorage.getItem(KEY);
    if (s === 'th' || s === 'en') return s;
  } catch { /* ignore */ }
  return 'th';
}

export let lang = initial();
document.documentElement.lang = lang;

export const isEn = () => lang === 'en';
export const tr = (th, en) => (lang === 'en' ? en : th);
export const byLang = (th, en) => (lang === 'en' ? en : th);

export function setLang(next) {
  if (next === lang) return;
  lang = next;
  document.documentElement.lang = lang;
  try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
  // เอา ?lang= ออกจาก URL เพื่อไม่ให้ทับค่าที่เพิ่งเลือก
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) { url.searchParams.delete('lang'); history.replaceState(null, '', url); }
  window.dispatchEvent(new Event('langchange'));
}

// ชื่อเว็บ
export const siteName = () => tr('สำนักก้าวก่าย', "Kaokai's Fortune House");
