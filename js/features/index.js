// ทะเบียนฟีเจอร์ของสำนักก้าวก่าย
// เพิ่มฟีเจอร์ใหม่: สร้างไฟล์ใน js/features/ ที่ export default { id, name, blurb, icon, mount }
// แล้ว import และใส่ไว้ในอาร์เรย์ด้านล่าง ลำดับในอาร์เรย์ = ลำดับบนโต๊ะหมอดู
//
//   id     : ใช้เป็น URL (#id)
//   name   : ชื่อที่โชว์บนโต๊ะหมอดู
//   blurb  : คำอธิบายสั้นๆ หนึ่งบรรทัด
//   icon   : SVG string ของ "ของบนโต๊ะหมอดู"
//   mount(el, ctx) : วาดหน้าฟีเจอร์ลงใน el, return ฟังก์ชัน cleanup (ถ้ามี)

import siamsi from './siamsi.js';
import tarot from './tarot.js';
import socks from './socks.js';
import advent from './advent.js';
import color from './color.js';
import wish from './wish.js';
import tribute from './tribute.js';
import dip from './dip.js';
import months from './months.js';
import first from './first.js';
import wallpaper from './wallpaper.js';
import pet from './pet.js';

export const features = [first, wallpaper, pet, siamsi, months, tribute, dip, tarot, socks, advent, color, wish];

// ช่องว่างบนโต๊ะหมอดู ไว้บอกว่ามีของใหม่กำลังมา (ลบหรือแก้ได้ตามใจ)
export const comingSoon = [];
