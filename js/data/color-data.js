// สีมงคลชุดปาร์ตี้ตามวันเกิด (ตำราสนุกๆ ของสำนักก้าวก่าย อิงสีประจำวันและกาลกิณีแบบทักษา)
const C = {
  red: { name: 'แดง', hex: '#C8102E' },
  yellow: { name: 'เหลือง', hex: '#F2C230' },
  cream: { name: 'ครีม', hex: '#F3E2BE' },
  pink: { name: 'ชมพู', hex: '#E87FA3' },
  green: { name: 'เขียว', hex: '#3F9A5C' },
  orange: { name: 'ส้ม', hex: '#E88D2A' },
  sky: { name: 'ฟ้า', hex: '#5AA9E6' },
  navy: { name: 'กรมท่า', hex: '#203A8F' },
  purple: { name: 'ม่วง', hex: '#7A4FA0' },
  grey: { name: 'เทา', hex: '#7D7F8C' },
  black: { name: 'ดำ', hex: '#2B2B33' },
  gold: { name: 'ทอง', hex: '#D4A017' },
  white: { name: 'ขาว', hex: '#F5F3EE' },
};

export const birthDays = [
  { key: 'sun', label: 'อาทิตย์', dot: '#D62F3A', luck: C.orange, charm: C.green, wealth: C.purple, avoid: [C.sky, C.navy],
    gift: 'เทียนหอมกลิ่นอบอุ่น', tip: 'คุณเป็นศูนย์กลางของงานโดยธรรมชาติ ชุดเรียบแต่สีสดจะเปล่งประกายที่สุด' },
  { key: 'mon', label: 'จันทร์', dot: '#F2C230', luck: C.green, charm: C.purple, wealth: C.orange, avoid: [C.red],
    gift: 'แก้วน้ำลายน่ารัก', tip: 'ความอ่อนโยนคือเสน่ห์ ผ้าเนื้อนุ่มกับเครื่องประดับชิ้นเล็กเข้ากับคุณมาก' },
  { key: 'tue', label: 'อังคาร', dot: '#E87FA3', luck: C.purple, charm: C.orange, wealth: C.black, avoid: [C.yellow, C.cream],
    gift: 'ผ้าพันคอไหมพรม', tip: 'พลังงานคุณสูง ใส่ชุดที่ขยับตัวสะดวก เพราะคืนนี้ต้องได้เต้นแน่' },
  { key: 'wed', label: 'พุธ (กลางวัน)', dot: '#3F9A5C', luck: C.orange, charm: C.grey, wealth: C.sky, avoid: [C.pink],
    gift: 'สมุดโน้ตปกสวย', tip: 'คุณคุยเก่ง เลือกชุดที่มีลูกเล่นให้คนทักก่อน แล้วบทสนทนาจะไหลเอง' },
  { key: 'wedn', label: 'พุธ (กลางคืน)', dot: '#555A66', luck: C.purple, charm: C.sky, wealth: C.red, avoid: [C.green],
    gift: 'โคมไฟดวงเล็ก', tip: 'ความลึกลับคือจุดเด่น ชุดโทนเข้มแต่งด้วยประกายเล็กๆ จะดึงดูดสายตา' },
  { key: 'thu', label: 'พฤหัสบดี', dot: '#E88D2A', luck: C.sky, charm: C.red, wealth: C.pink, avoid: [C.black, C.grey],
    gift: 'หนังสือเล่มโปรด', tip: 'ภูมิฐานแบบไม่ต้องพยายาม ชุดทรงสวยตัดเย็บดีจะทำให้คนเชื่อมั่นในตัวคุณ' },
  { key: 'fri', label: 'ศุกร์', dot: '#5AA9E6', luck: C.red, charm: C.yellow, wealth: C.green, avoid: [C.purple, C.black],
    gift: 'น้ำหอมขวดจิ๋ว', tip: 'เสน่ห์แรงที่สุดในสัปดาห์ ชุดที่ใส่แล้วมั่นใจที่สุดคือคำตอบ' },
  { key: 'sat', label: 'เสาร์', dot: '#7A4FA0', luck: C.green, charm: C.pink, wealth: C.sky, avoid: [C.orange],
    gift: 'ต้นไม้กระถางเล็ก', tip: 'คุณดูดีแบบมีคลาส ชุดเรียบคุมโทนแล้วเติมสีมงคลที่เครื่องประดับก็พอ' },
];

// Date.getDay() -> key (พุธต้องเช็กเวลาเกิดอีกที)
export const dayKeys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

// สีทั้งหมด ใช้หาสีประจำวันและสีสำรองในตาราง 7 วัน
export { C as colors };
