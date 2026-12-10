// คำทำนายเชิงบวกของเลขนำโชค (หน้าลูบพุงรับเลขนำโชค)
// แต่ละเลขมีเรื่องเด่นหนึ่งเรื่อง รวมกันเป็นคำทำนายของวัน เน้นให้กำลังใจ ไม่พูดถึงการเสี่ยงโชค
import { tr, lang } from './i18n.js';

const MEANINGS = [
  { th: ['ใจสงบ', 'ใจนิ่ง คิดอะไรก็ชัด เหมาะกับการวางแผนและจัดการเรื่องค้าง'], en: ['Calm mind', 'A steady head and clear thinking. Good for planning and tidying up loose ends.'] },
  { th: ['เริ่มต้นใหม่', 'เรื่องที่อยากเริ่มมานาน ลงมือได้เลย มีแรงส่งดี'], en: ['Fresh start', 'That thing you have wanted to begin? Start now. The wind is behind you.'] },
  { th: ['คนรอบข้างดี', 'มีคนพร้อมช่วยเหลือ ความสัมพันธ์อบอุ่น คุยกันรู้เรื่อง'], en: ['Good people', 'Someone is ready to help. Relationships feel warm and easy.'] },
  { th: ['ไอเดียพรั่งพรู', 'คิดอะไรก็สร้างสรรค์ พูดอะไรคนก็อยากฟัง เสน่ห์แรง'], en: ['Bright ideas', 'Creative thoughts flow and people want to hear them. Charm is high.'] },
  { th: ['มั่นคง', 'สิ่งที่ทำมาค่อย ๆ เป็นรูปเป็นร่าง ความพยายามเริ่มเห็นผล'], en: ['Steady ground', 'What you have been building starts taking shape. Effort begins to show.'] },
  { th: ['หัวไว', 'เรียนรู้เร็ว แก้ปัญหาได้ดี มีข่าวดีจากการติดต่อ'], en: ['Quick wit', 'You learn fast and solve things neatly. Good news arrives through a message.'] },
  { th: ['บ้านอบอุ่น', 'ความรักลงตัว คนที่บ้านใจดี มีของอร่อยรออยู่'], en: ['Warm home', 'Love feels right, family is kind, and something tasty is waiting.'] },
  { th: ['ลางสังหรณ์แม่น', 'เชื่อความรู้สึกแรกได้ เลือกอะไรก็ถูกใจ'], en: ['Sharp instinct', 'Trust your first feeling. Your choices land well.'] },
  { th: ['การเงินคล่อง', 'เงินหมุนดี ใช้จ่ายคุ้มค่า มีเรื่องให้ยิ้มเรื่องเงิน'], en: ['Smooth money', 'Money flows well and every baht feels well spent.'] },
  { th: ['ก้าวหน้า', 'เรื่องที่รออยู่มีความคืบหน้า มีคนเห็นความตั้งใจของคุณ'], en: ['Moving up', 'Something you have been waiting on moves forward. Someone notices your effort.'] },
];

const CLOSERS = () => tr(
  ['น้องก้าวก่ายฝันเห็นแบบนี้ ขอให้วันนี้เป็นวันดี ๆ ของคุณนะเหมียว', 'ยิ้มเข้าไว้ ของดีกำลังเดินมาหาเหมียว', 'น้องขอส่งพลังฟิน ๆ จากพุงนุ่ม ๆ ไปให้ทั้งวันเลย', 'ทำวันนี้ให้เต็มที่ ที่เหลือน้องฝันไว้ให้แล้ว'],
  ['Kaokai dreamed it, so may today be a good one for you, meow.', 'Keep smiling. Good things are on their way, meow.', 'Kaokai sends belly-rub bliss to carry you through the day.', 'Give today your best. Kaokai already dreamed the rest.']);

// ความหมายของเลขเดียว: [หัวข้อ, คำอธิบาย]
export const meaningOf = (d) => (MEANINGS[d] || MEANINGS[0])[lang === 'en' ? 'en' : 'th'];

// คำทำนายรวมของวัน จากเลขที่ได้ (ไม่ซ้ำหัวข้อ) ปิดด้วยคำอวยพร เลือกตามผลรวมเลข จะได้เหมือนเดิมทั้งวัน
export function fortuneOf(digits) {
  const closers = CLOSERS();
  if (!digits.length) {
    return tr('วันนี้น้องหลับสบายจนไม่ได้ฝัน แปลว่าวันนี้ราบรื่น ไม่มีอะไรต้องกังวล พักผ่อนให้เต็มที่นะเหมียว',
      'Kaokai slept too soundly to dream, which means today runs smoothly with nothing to worry about. Rest well, meow.');
  }
  const titles = [...new Set(digits.map(d => meaningOf(d)[0]))];
  const last = titles.pop();
  const list = titles.length ? tr(`${titles.join(' ')} และ${last}`, `${titles.join(', ')} and ${last.toLowerCase()}`) : last;
  const sum = digits.reduce((a, b) => a + b, 0);
  return tr(`วันนี้ดวงเด่นเรื่อง${list} ${closers[sum % closers.length]}`, `Today shines with ${list.toLowerCase()}. ${closers[sum % closers.length]}`);
}
