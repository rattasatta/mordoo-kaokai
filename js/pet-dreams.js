// ภาพในฝันของน้องก้าวก่าย (ใช้ในหน้าลูบพุงขอเลข): ของที่แมวคิดถึงได้ทุกหมวด
// วาดเป็น SVG เล็ก ๆ (viewBox 24x24) ไม่พึ่งฟอนต์อีโมจิ หน้าตาเหมือนกันทุกเครื่อง
// แต่ละภาพมี [ชื่อไทย, ชื่ออังกฤษ, รูป] ชื่อใช้ขึ้นข้อความว่าน้องกำลังฝันเห็นอะไร

const sv = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;

export const DREAMS = [
  // ---- ขนม อาหาร ----
  ['ปลาทู', 'a fish', sv('<path d="M3 12c3-5 9-6 13-2l5-3-1 5 1 5-5-3c-4 4-10 3-13-2z" fill="#6fb3e0"/><circle cx="7.5" cy="11" r="1.1" fill="#24435c"/>')],
  ['ขนมแมวเลีย', 'a lickable cat treat', sv('<path d="M8 2h8l-1 4v14a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V6z" fill="#f2a94a"/><rect x="9" y="9" width="6" height="6" rx="1" fill="#fffaf2"/><path d="M10.5 12c1-1.5 2-1.5 3 0-1 1.5-2 1.5-3 0z" fill="#e4708a"/>')],
  ['ซูชิ', 'sushi', sv('<rect x="4" y="12" width="16" height="7" rx="3.5" fill="#fffaf2" stroke="#ddd" stroke-width=".8"/><path d="M4 12.5c2-5 14-5 16 0-3 2-13 2-16 0z" fill="#f58a5c"/><path d="M8 10l2 3M12 9.5l1.5 3.5M16 10l1 3" stroke="#fff" stroke-width=".9"/>')],
  ['กุ้ง', 'a shrimp', sv('<path d="M18 6c-6-2-13 2-12 9 0 3 3 5 6 4l-2-3c-2 0-2-2-1-4 2-3 6-4 9-3z" fill="#f58a5c"/><path d="M10 16c-2 1-4 3-4 5l3-1 2-3" fill="#f58a5c"/><circle cx="16" cy="7" r=".9" fill="#333"/><path d="M18 6l4-3M18 7l4 0" stroke="#f58a5c" stroke-width="1"/>')],
  ['น่องไก่', 'a drumstick', sv('<path d="M14 3c4 0 7 3 7 7s-4 6-7 5l-4 4-2-2 4-4c-1-3 0-10 2-10z" fill="#c9823c"/><circle cx="6" cy="19" r="2" fill="#fffaf2"/><circle cx="4.5" cy="17" r="1.6" fill="#fffaf2"/><path d="M15 6c2 0 3 1 3.5 2.5" stroke="#e6b06a" stroke-width="1.3" fill="none"/>')],
  ['คัพเค้ก', 'a cupcake', sv('<path d="M5 13h14l-2 8H7z" fill="#e6b54a"/><path d="M7 13v8M11 13v8M15 13v8" stroke="#b8862b" stroke-width=".8"/><path d="M4 13c0-4 3-6 8-6s8 2 8 6z" fill="#f5b8c4"/><circle cx="12" cy="5" r="2" fill="#d33c48"/>')],
  ['โดนัท', 'a donut', sv('<circle cx="12" cy="12" r="9" fill="#d9a066"/><path d="M4 11c0-5 4-8 8-8s8 3 8 8c-1 2-3 1-4 2s-2 3-4 2-3 1-5 0-2-3-3-4z" fill="#f58fb0"/><circle cx="12" cy="12" r="3" fill="#fff"/><path d="M8 7l1 1M15 6l1 1M17 10l1-.5M7 11l-1 .5" stroke="#fff" stroke-width="1"/>')],
  ['คุกกี้', 'a cookie', sv('<circle cx="12" cy="12" r="9" fill="#d9a066"/><circle cx="8.5" cy="9" r="1.3" fill="#5a3a22"/><circle cx="14" cy="8" r="1.1" fill="#5a3a22"/><circle cx="15.5" cy="14" r="1.3" fill="#5a3a22"/><circle cx="9.5" cy="15" r="1.1" fill="#5a3a22"/>')],
  ['ไอศกรีม', 'ice cream', sv('<path d="M8 12l4 10 4-10z" fill="#e6b06a"/><circle cx="12" cy="9" r="5" fill="#f5b8c4"/><circle cx="9" cy="11" r="2.2" fill="#f5b8c4"/><circle cx="15" cy="11" r="2.2" fill="#f5b8c4"/><circle cx="12" cy="4" r="1.4" fill="#d33c48"/>')],
  ['อาหารกระป๋อง', 'a can of cat food', sv('<rect x="4" y="7" width="16" height="12" rx="2" fill="#9fc3e0"/><ellipse cx="12" cy="7" rx="8" ry="2.5" fill="#d6e6f2"/><path d="M8 13c2-2.5 5-2.5 7 0-2 2.5-5 2.5-7 0zM15 13l2-1.5v3z" fill="#fffaf2"/>')],
  ['ขวดนม', 'a bottle of milk', sv('<path d="M9 2h6v3l2 3v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8l2-3z" fill="#fffaf2" stroke="#9fc3e0" stroke-width="1.3"/><rect x="7" y="12" width="10" height="4" fill="#9fc3e0"/>')],
  ['แตงโม', 'watermelon', sv('<path d="M2 9a10 10 0 0 0 20 0z" fill="#5cb97a"/><path d="M4 9a8 8 0 0 0 16 0z" fill="#f2687a"/><circle cx="9" cy="12" r=".9" fill="#333"/><circle cx="12" cy="14" r=".9" fill="#333"/><circle cx="15" cy="12" r=".9" fill="#333"/>')],

  // ---- ของเล่น ----
  ['ไหมพรม', 'a ball of yarn', sv('<circle cx="12" cy="12" r="8" fill="#e4708a"/><path d="M5 9c4 1 9 5 11 10M7 5c3 3 7 9 7 14M12 4c2 4 6 7 8 8M4 14c4-1 9 0 12 3" stroke="#fff" stroke-width="1.2" fill="none" opacity=".7"/><path d="M19 18c2 1 3 3 2 4" stroke="#e4708a" stroke-width="1.5" fill="none"/>')],
  ['หนูของเล่น', 'a toy mouse', sv('<ellipse cx="11" cy="14" rx="7" ry="5" fill="#b8b0a8"/><circle cx="15" cy="9" r="2.6" fill="#d6cfc8"/><circle cx="17" cy="14" r="1" fill="#333"/><path d="M4 14c-2 0-3 3-1 5" stroke="#e4708a" stroke-width="1.5" fill="none"/>')],
  ['ไม้ตกแมว', 'a feather wand', sv('<path d="M3 21L14 10" stroke="#b8862b" stroke-width="1.6"/><path d="M14 10c0-5 4-8 8-8-1 4-3 8-8 8z" fill="#c4aaff"/><path d="M14 10c3-1 6 0 7 2-3 1-5 0-7-2z" fill="#6fb3e0"/>')],
  ['ลูกบอลกระดิ่ง', 'a jingle ball', sv('<circle cx="12" cy="12" r="8" fill="#e6b54a" stroke="#b8862b" stroke-width="1.2"/><path d="M4 12h16" stroke="#b8862b" stroke-width="1.2"/><circle cx="12" cy="15" r="1.5" fill="#5a3a22"/><path d="M12 15v3" stroke="#5a3a22" stroke-width="1"/>')],
  ['กล่องกระดาษ', 'a cardboard box', sv('<path d="M3 9l9-4 9 4v10l-9 3-9-3z" fill="#d9a066"/><path d="M3 9l9 3 9-3M12 12v10" stroke="#a87440" stroke-width="1" fill="none"/><path d="M3 9l-1-4 9 3M21 9l1-4-9 3" fill="#e6b980"/>')],
  ['จุดเลเซอร์', 'a laser dot', sv('<circle cx="12" cy="12" r="7" fill="#f2687a" opacity=".25"/><circle cx="12" cy="12" r="4" fill="#f2687a" opacity=".5"/><circle cx="12" cy="12" r="2" fill="#d33c48"/>')],
  ['เบาะนุ่ม ๆ', 'a soft cushion', sv('<path d="M3 9c0-3 2-4 5-3 3 1 5 1 8 0s5 0 5 3v6c0 3-2 4-5 3s-5-1-8 0-5 0-5-3z" fill="#9b7fe0"/><circle cx="12" cy="12" r="1.2" fill="#e6b54a"/>')],

  // ---- เสื้อผ้า เครื่องแต่งตัว ----
  ['หูกระต่ายผูกคอ', 'a bow tie', sv('<path d="M12 12L3 6v12zM12 12l9-6v12z" fill="#d33c48"/><rect x="10" y="9.5" width="4" height="5" rx="1" fill="#9e1f2c"/>')],
  ['หมวกไหมพรม', 'a knitted hat', sv('<path d="M4 17c0-6 3-11 8-11s8 5 8 11z" fill="#6fb3e0"/><rect x="3" y="16" width="18" height="4" rx="2" fill="#fffaf2"/><circle cx="12" cy="5" r="2.5" fill="#fffaf2"/><path d="M8 9v7M12 7v9M16 9v7" stroke="#4f93c0" stroke-width=".9"/>')],
  ['ผ้าพันคอ', 'a scarf', sv('<path d="M4 7c5 3 11 3 16 0v4c-5 3-11 3-16 0z" fill="#d33c48"/><path d="M14 10v10h4V9z" fill="#d33c48"/><path d="M4 8.5c5 3 11 3 16 0M14 14h4M14 17h4" stroke="#fffaf2" stroke-width="1"/>')],
  ['เสื้อไหมพรม', 'a little sweater', sv('<path d="M8 3h8l5 4-2 4-2-1v11H7V10l-2 1-2-4z" fill="#5cb97a"/><path d="M8 3c1 2 7 2 8 0" stroke="#3d8a55" stroke-width="1" fill="none"/><path d="M9 14h6M9 17h6" stroke="#fffaf2" stroke-width="1"/>')],
  ['ถุงเท้า', 'a sock', sv('<path d="M9 2h7v10l-3 7c-1 2-4 3-6 2s-2-4 0-5l2-3z" fill="#f58f98"/><rect x="9" y="2" width="7" height="3" fill="#fffaf2"/><path d="M8 18c1-1 2-1 3 0" stroke="#fffaf2" stroke-width="1" fill="none"/>')],
  ['มงกุฎกระดาษ', 'a paper crown', sv('<path d="M3 18l1-11 5 5 3-7 3 7 5-5 1 11z" fill="#f2d58c" stroke="#b8862b" stroke-width="1"/><circle cx="12" cy="14" r="1.3" fill="#d33c48"/>')],

  // ---- ท่องเที่ยว ----
  ['บอลลูน', 'a hot-air balloon', sv('<path d="M12 2a7 7 0 0 0-7 7c0 4 4 7 5 8h4c1-1 5-4 5-8a7 7 0 0 0-7-7z" fill="#f2687a"/><path d="M12 2c-2 2-3 5-2 15M12 2c2 2 3 5 2 15" stroke="#f2d58c" stroke-width="1.2" fill="none"/><rect x="9.5" y="19" width="5" height="3.5" rx="1" fill="#a87440"/><path d="M10 17l-.2 2M14 17l.2 2" stroke="#a87440" stroke-width=".8"/>')],
  ['เครื่องบิน', 'an airplane', sv('<path d="M21 4c-1-1-3 0-4 1l-4 4-8-3-2 2 6 4-3 3-3-1-1 1 3 2 2 3 1-1-1-3 3-3 4 6 2-2-3-8 4-4c1-1 2-3 1-4z" fill="#9fc3e0"/>')],
  ['ชายหาด', 'the beach', sv('<path d="M2 19c4-2 16-2 20 0v3H2z" fill="#f2d58c"/><path d="M12 6v13" stroke="#a87440" stroke-width="1.2"/><path d="M3 9c2-5 16-5 18 0z" fill="#f2687a"/><path d="M9 9c1-4 5-4 6 0" fill="#fffaf2"/><circle cx="20" cy="3" r="2" fill="#f2c14a"/>')],
  ['ภูเขา', 'the mountains', sv('<path d="M1 20l7-12 4 6 3-4 8 10z" fill="#7a9e8c"/><path d="M8 8l2 3.5-2-1-1.6 1z" fill="#fffaf2"/><circle cx="18" cy="5" r="2.5" fill="#f2c14a"/>')],
  ['กระเป๋าเดินทาง', 'a suitcase', sv('<rect x="4" y="7" width="16" height="13" rx="2" fill="#e6b54a"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" stroke="#8a6416" stroke-width="1.4" fill="none"/><path d="M9 7v13M15 7v13" stroke="#b8862b" stroke-width="1.2"/>')],
  ['เรือใบ', 'a sailboat', sv('<path d="M12 3v13" stroke="#a87440" stroke-width="1.2"/><path d="M12 3l7 12h-7z" fill="#fffaf2" stroke="#9fc3e0" stroke-width=".8"/><path d="M11 6L5 15h6z" fill="#f2687a"/><path d="M3 17h18l-3 4H6z" fill="#a87440"/>')],
  ['รถไฟ', 'a train', sv('<rect x="4" y="5" width="16" height="12" rx="3" fill="#d33c48"/><rect x="6.5" y="7.5" width="4.5" height="4" rx="1" fill="#d6e6f2"/><rect x="13" y="7.5" width="4.5" height="4" rx="1" fill="#d6e6f2"/><circle cx="8" cy="19" r="2" fill="#333"/><circle cx="16" cy="19" r="2" fill="#333"/>')],

  // ---- แมลง ----
  ['ผีเสื้อ', 'a butterfly', sv('<path d="M12 12C8 4 2 4 3 9s5 4 9 3zM12 12c4-8 10-8 9-3s-5 4-9 3zM12 12c-3 2-7 6-5 8s4-3 5-8zM12 12c3 2 7 6 5 8s-4-3-5-8z" fill="#c4aaff"/><path d="M12 7v11" stroke="#5a3a22" stroke-width="1.3"/>')],
  ['เต่าทอง', 'a ladybug', sv('<circle cx="12" cy="14" r="7" fill="#d33c48"/><circle cx="12" cy="7" r="3" fill="#333"/><path d="M12 8v13" stroke="#333" stroke-width="1"/><circle cx="9" cy="12" r="1.3" fill="#333"/><circle cx="15" cy="12" r="1.3" fill="#333"/><circle cx="9" cy="17" r="1.2" fill="#333"/><circle cx="15" cy="17" r="1.2" fill="#333"/>')],
  ['ผึ้ง', 'a bee', sv('<ellipse cx="12" cy="14" rx="6" ry="5" fill="#f2c14a"/><path d="M10 9.5v9M14 9.5v9" stroke="#333" stroke-width="1.8"/><ellipse cx="9" cy="7" rx="3" ry="2.2" fill="#d6e6f2" opacity=".9"/><ellipse cx="15" cy="7" rx="3" ry="2.2" fill="#d6e6f2" opacity=".9"/>')],
  ['แมลงปอ', 'a dragonfly', sv('<path d="M12 4v17" stroke="#4f93c0" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="7" cy="8" rx="5" ry="1.8" fill="#9fc3e0" opacity=".85"/><ellipse cx="17" cy="8" rx="5" ry="1.8" fill="#9fc3e0" opacity=".85"/><ellipse cx="7.5" cy="11" rx="4.5" ry="1.6" fill="#9fc3e0" opacity=".85"/><ellipse cx="16.5" cy="11" rx="4.5" ry="1.6" fill="#9fc3e0" opacity=".85"/>')],
  ['หิ่งห้อย', 'a firefly', sv('<circle cx="12" cy="15" r="6" fill="#f2f08a" opacity=".35"/><ellipse cx="12" cy="10" rx="2.5" ry="3" fill="#5a3a22"/><ellipse cx="12" cy="15" rx="2.6" ry="3" fill="#f2f08a"/><path d="M10 8L7 5M14 8l3-3" stroke="#5a3a22" stroke-width=".9"/>')],

  // ---- สัตว์ ----
  ['นกน้อย', 'a little bird', sv('<circle cx="11" cy="13" r="7" fill="#6fb3e0"/><path d="M17 11l4 1-4 2z" fill="#f2a94a"/><circle cx="14" cy="10" r="1" fill="#333"/><path d="M6 13c2 3 5 3 7 1" fill="#4f93c0"/>')],
  ['ปลาทอง', 'a goldfish', sv('<ellipse cx="10" cy="12" rx="6" ry="4.5" fill="#f2a94a"/><path d="M15 12l6-5v10z" fill="#f2c14a"/><circle cx="7" cy="11" r="1" fill="#333"/><circle cx="4" cy="6" r="1" fill="none" stroke="#9fc3e0"/><circle cx="6" cy="3.5" r=".7" fill="none" stroke="#9fc3e0"/>')],
  ['กบ', 'a frog', sv('<ellipse cx="12" cy="15" rx="8" ry="6" fill="#5cb97a"/><circle cx="8" cy="8" r="3" fill="#5cb97a"/><circle cx="16" cy="8" r="3" fill="#5cb97a"/><circle cx="8" cy="8" r="1.4" fill="#333"/><circle cx="16" cy="8" r="1.4" fill="#333"/><path d="M8 15c2 2 6 2 8 0" stroke="#2f6e44" stroke-width="1.2" fill="none"/>')],
  ['กระต่าย', 'a bunny', sv('<ellipse cx="9" cy="6" rx="2" ry="5" fill="#fffaf2" stroke="#ddd" stroke-width=".8"/><ellipse cx="15" cy="6" rx="2" ry="5" fill="#fffaf2" stroke="#ddd" stroke-width=".8"/><circle cx="12" cy="15" r="6.5" fill="#fffaf2" stroke="#ddd" stroke-width=".8"/><circle cx="10" cy="14" r=".9" fill="#333"/><circle cx="14" cy="14" r=".9" fill="#333"/><path d="M11 17h2l-1 1z" fill="#f58f98"/>')],
  ['เป็ดน้อย', 'a duckling', sv('<ellipse cx="12" cy="16" rx="8" ry="5" fill="#f2d24a"/><circle cx="9" cy="9" r="4" fill="#f2d24a"/><path d="M4 9l-3 1 3 1z" fill="#f2a94a"/><circle cx="8" cy="8" r=".9" fill="#333"/><path d="M14 15c2-1 4-1 5 1" stroke="#d9b02a" stroke-width="1.2" fill="none"/>')],
  ['แฮมสเตอร์', 'a hamster', sv('<ellipse cx="12" cy="14" rx="8" ry="6.5" fill="#e6b06a"/><circle cx="6" cy="8" r="2.2" fill="#e6b06a"/><circle cx="18" cy="8" r="2.2" fill="#e6b06a"/><ellipse cx="12" cy="16" rx="5" ry="3.5" fill="#fffaf2"/><circle cx="9" cy="12" r=".9" fill="#333"/><circle cx="15" cy="12" r=".9" fill="#333"/><circle cx="12" cy="14" r=".8" fill="#f58f98"/>')],
  ['ปลาวาฬ', 'a whale', sv('<path d="M2 14c0-5 6-7 11-6s7 4 7 6c1 0 2-2 3-2 0 3-2 4-3 4-1 3-5 4-9 4-6 0-9-3-9-6z" fill="#4f93c0"/><path d="M4 16c3 2 9 2 12 0" stroke="#9fc3e0" stroke-width="1" fill="none"/><circle cx="7" cy="12" r=".9" fill="#fff"/><path d="M10 7c0-2-1-3-2-4M10 7c0-2 1-3 2-4" stroke="#9fc3e0" stroke-width="1" fill="none"/>')],

  // ---- อวกาศ ดวงดาว ----
  ['จรวด', 'a rocket', sv('<path d="M12 2c4 3 5 8 4 13H8C7 10 8 5 12 2z" fill="#fffaf2" stroke="#ccc" stroke-width=".8"/><circle cx="12" cy="9" r="2" fill="#6fb3e0"/><path d="M8 13l-3 4 3-1zM16 13l3 4-3-1z" fill="#d33c48"/><path d="M10 15l2 6 2-6z" fill="#f2a94a"/>')],
  ['ดาวเสาร์', 'a ringed planet', sv('<circle cx="12" cy="12" r="6" fill="#e6b06a"/><ellipse cx="12" cy="12" rx="10.5" ry="3" fill="none" stroke="#c4aaff" stroke-width="1.6" transform="rotate(-18 12 12)"/>')],
  ['ยูเอฟโอ', 'a UFO', sv('<path d="M8 10a4 4 0 0 1 8 0z" fill="#9fc3e0"/><ellipse cx="12" cy="12" rx="10" ry="3" fill="#b8b0a8"/><circle cx="7" cy="12" r=".9" fill="#f2d24a"/><circle cx="12" cy="13" r=".9" fill="#f2d24a"/><circle cx="17" cy="12" r=".9" fill="#f2d24a"/><path d="M9 15l-2 6h10l-2-6z" fill="#f2f08a" opacity=".4"/>')],
  ['นักบินอวกาศ', 'an astronaut helmet', sv('<circle cx="12" cy="11" r="8" fill="#fffaf2" stroke="#ccc" stroke-width="1"/><rect x="6.5" y="7" width="11" height="8" rx="4" fill="#24435c"/><path d="M9 9.5c1-1 2-1.2 3-1" stroke="#9fc3e0" stroke-width="1" fill="none"/><rect x="7" y="19" width="10" height="3" rx="1" fill="#ccc"/>')],
  ['โลก', 'the Earth', sv('<circle cx="12" cy="12" r="9" fill="#6fb3e0"/><path d="M6 7c2 0 3 2 2 4s1 3 0 5c-2-1-4-4-2-9zM13 4c2 1 2 3 4 3s3 3 2 5c-2 0-3-1-4 1s-3 1-3-1 2-2 1-4-2-2 0-4z" fill="#5cb97a"/>')],
  ['พระจันทร์เสี้ยว', 'a crescent moon', sv('<path d="M15 3a9 9 0 1 0 6 15A7.5 7.5 0 0 1 15 3z" fill="#f2d58c"/>')],
  ['ดาวตก', 'a shooting star', sv('<path d="M15 4l1.6 3.4 3.7.5-2.7 2.6.7 3.7L15 12.4l-3.3 1.8.7-3.7-2.7-2.6 3.7-.5z" fill="#f2d58c"/><path d="M11 13L3 21M9 11l-5 4M13 15l-4 5" stroke="#f2d58c" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>')],
  ['ดาวประกาย', 'a twinkling star', sv('<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="#c4aaff"/>')],
  ['กลุ่มดาวแมว', 'a cat constellation', sv('<path d="M5 18L7 6l4 4h2l4-4 2 12" stroke="#c4aaff" stroke-width=".8" fill="none" opacity=".7"/><g fill="#f2d58c"><circle cx="5" cy="18" r="1.3"/><circle cx="7" cy="6" r="1.3"/><circle cx="11" cy="10" r="1"/><circle cx="13" cy="10" r="1"/><circle cx="17" cy="6" r="1.3"/><circle cx="19" cy="18" r="1.3"/></g>')],

  // ---- เรื่องที่แมวคิดถึง โชคลาภ ----
  ['แดดอุ่น ๆ', 'a warm sunbeam', sv('<circle cx="12" cy="12" r="5" fill="#f2c14a"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" stroke="#f2c14a" stroke-width="1.8" stroke-linecap="round"/>')],
  ['รอยเท้าแมว', 'paw prints', sv('<ellipse cx="12" cy="16" rx="5" ry="4" fill="#f58f98"/><circle cx="6" cy="10" r="2.2" fill="#f58f98"/><circle cx="10" cy="6.5" r="2.2" fill="#f58f98"/><circle cx="14" cy="6.5" r="2.2" fill="#f58f98"/><circle cx="18" cy="10" r="2.2" fill="#f58f98"/>')],
  ['บ้านอุ่น ๆ', 'a cozy home', sv('<path d="M3 11l9-8 9 8v10H3z" fill="#e6b06a"/><path d="M2 11l10-9 10 9" stroke="#d33c48" stroke-width="2" fill="none"/><rect x="10" y="14" width="4" height="7" fill="#a87440"/><circle cx="12" cy="9" r="1.6" fill="#f2f08a"/>')],
  ['หัวใจ', 'a heart', sv('<path d="M12 21C4 15 2 11 2 7.5A4.5 4.5 0 0 1 12 5a4.5 4.5 0 0 1 10 2.5C22 11 20 15 12 21z" fill="#f58f98"/>')],
  ['สายรุ้ง', 'a rainbow', sv('<path d="M2 18a10 10 0 0 1 20 0" stroke="#e4708a" stroke-width="2.4" fill="none"/><path d="M5 18a7 7 0 0 1 14 0" stroke="#f2d58c" stroke-width="2.4" fill="none"/><path d="M8 18a4 4 0 0 1 8 0" stroke="#6fb3e0" stroke-width="2.4" fill="none"/>')],
  ['เหรียญทอง', 'a gold coin', sv('<circle cx="12" cy="12" r="9" fill="#e6b54a" stroke="#b8862b" stroke-width="1.5"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#fff3c4" stroke-width="1.3"/><path d="M12 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#fff3c4"/>')],
  ['ลูกแก้วพยากรณ์', 'a crystal ball', sv('<circle cx="12" cy="10.5" r="7.5" fill="#9b7fe0"/><circle cx="9.5" cy="8" r="2.2" fill="#fff" opacity=".6"/><path d="M6 19h12l-1.5 3h-9z" fill="#e6b54a"/>')],
  ['ใบโคลเวอร์สี่แฉก', 'a four-leaf clover', sv('<g fill="#5cb97a"><circle cx="8.5" cy="8.5" r="3.6"/><circle cx="15.5" cy="8.5" r="3.6"/><circle cx="8.5" cy="15.5" r="3.6"/><circle cx="15.5" cy="15.5" r="3.6"/></g><path d="M12 12c1 4 3 7 5 9" stroke="#3d8a55" stroke-width="1.5" fill="none"/>')],
  ['ซองแดง', 'a red envelope', sv('<rect x="5" y="3" width="14" height="18" rx="2" fill="#d33c48"/><path d="M5 7l7 5 7-5" fill="#b52a36"/><circle cx="12" cy="12" r="2.3" fill="#e6b54a"/>')],
  ['ของขวัญ', 'a present', sv('<rect x="4" y="10" width="16" height="11" rx="1" fill="#5cb97a"/><rect x="3" y="7" width="18" height="4" rx="1" fill="#6fcf8a"/><path d="M12 7v14" stroke="#d33c48" stroke-width="2.4"/><path d="M12 7c-2-4-6-4-6-1s4 1 6 1c2 0 6 2 6-1s-4-3-6 1z" fill="#d33c48"/>')],
];
