// โปรไฟล์ดวงส่วนตัว: ชื่อเล่น + วันเกิด เก็บไว้ในเครื่องนี้เท่านั้น ไม่ส่งไปไหน
import { store, todayKey } from './util.js';
import { tr } from './i18n.js';

export function getProfile() {
  const p = store.get('profile', null);
  return p && p.name ? p : null;
}

export function setProfile({ name, birth }) {
  store.set('profile', { name: String(name).trim().slice(0, 12), birth: birth || '' });
}

export function clearProfile() {
  try { localStorage.removeItem('kaokai.profile'); } catch { /* ignore */ }
}

export const profileName = () => getProfile()?.name || '';

// ---------- สุ่มแบบมีเมล็ด: คนเดิม วันเดิม ได้ผลเดิม ----------
function hash(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// คืนฟังก์ชันสุ่ม 0..1 ถ้ามีโปรไฟล์ใช้ ชื่อ+วันเกิด+วันนี้+ฟีเจอร์ เป็นเมล็ด ไม่มีก็สุ่มปกติ
export function rngFor(feature) {
  const p = getProfile();
  if (!p) return Math.random;
  return mulberry32(hash(`${p.name.toLowerCase()}|${p.birth}|${todayKey()}|${feature}`));
}

export const isPersonal = () => !!getProfile();

// เลขจากวันเกิด 3 หลัก: หลักหน่วยของวันที่, หลักหน่วยของเดือน, ผลรวมหลักของปี
export function birthNumber(birth) {
  if (!birth) return null;
  const [y, m, d] = birth.split('-').map(Number);
  if (!y || !m || !d) return null;
  const ysum = String(y).split('').reduce((a, c) => a + +c, 0);
  return `${d % 10}${m % 10}${ysum % 10}`;
}

// ---------- ข้อความ ----------
// หัวรูปแชร์: "เซียมซีซานต้าของมิ้นท์" / "Mint's Santa Fortune Sticks"
export function forName(th, en) {
  const n = profileName();
  if (!n) return tr(th, en);
  return tr(`${th}ของ${n}`, `${n}'s ${en}`);
}

// "ก้าวก่ายบอกมิ้นท์ว่า:" / "Kaokai says to Mint:"
export function kaokaiSays() {
  const n = profileName();
  return n ? tr(`ก้าวก่ายบอก${n}ว่า:`, `Kaokai says to ${n}:`) : tr('ก้าวก่ายบอกว่า:', 'Kaokai says:');
}
