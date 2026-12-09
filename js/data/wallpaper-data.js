// วอลเปเปอร์มงคล: ภาพอยู่ที่ img/wp/<id>.jpg (1290x2796) และ <id>-s.jpg (รูปย่อ)
// ต้นฉบับอยู่ที่ art/wallpaper (ไม่เข้า git) ย่อด้วย tools/wallpaper-img.ps1
// ความหมายเป็นความเชื่อพื้นบ้านไว้มูเอาสนุก
//   hook  ปังเรื่องอะไร (บรรทัดเดียว)
//   items ของมงคลในภาพ [ของ, มูยังไง] เรียงจากที่เห็นชัดสุด
//   tip   ทริคมูเล่น ๆ ตอนใช้ภาพ
//   num   เลขประจำภาพ ใช้เป็นหนึ่งในเลขมงคล (โชค 7, เงิน 8 พ้องเสียงคำว่ารวยในภาษาจีน, รัก 2 มีคู่, งาน 9 ก้าวหน้า, ปีใหม่ 1 เริ่มต้น, ใจสงบ 6 บ้านและความสุข)
export const areas = [
  { id: 'all', th: 'ทั้งหมด', en: 'All' },
  { id: 'luck', th: 'โชคลาภ', en: 'Luck' },
  { id: 'wealth', th: 'การเงิน', en: 'Money' },
  { id: 'love', th: 'ความรัก', en: 'Love' },
  { id: 'work', th: 'การงาน', en: 'Career' },
  { id: 'calm', th: 'ปีใหม่ และใจสงบ', en: 'New year & calm' },
];

export const wallpapers = [
  {
    id: 'maneki', num: 7, area: 'luck',
    th: {
      name: 'แมวกวักโชคใหญ่', hook: 'ปังเรื่องโชคก้อนโต เงินทองไหลมาไม่หยุด',
      items: [
        ['แมวกวักยกมือขวา', 'กวักเงินกวักทรัพย์เข้าหา ยิ่งยกสูงยิ่งเรียกโชคได้ไกล'],
        ['กระดิ่งทองที่ปลอกคอ', 'เสียงกระดิ่งเรียกโชค และไล่เรื่องไม่ดีออกไป'],
        ['เหรียญทองคำว่า 富', 'อักษรจีนแปลว่า "รวย" กอดไว้แน่นคือความรวยไม่หลุดมือ'],
        ['หีบสมบัติเหรียญล้น', 'มีทรัพย์ล้นจนเก็บไม่หมด'],
        ['ปลาคาร์ปแดง', 'ดวงพุ่ง ข้ามอุปสรรค และในภาษาจีนปลาพ้องเสียงกับ "เหลือกินเหลือใช้"'],
        ['ช้างน้อย', 'ช้างคือความมั่นคง ของใหญ่ที่ได้มาจะอยู่กับเรานาน'],
        ['รุ้งกับพระอาทิตย์สีแดง', 'รุ้งคือสมหวังดั่งใจ พระอาทิตย์แดงคือชีวิตรุ่งเรือง'],
      ],
      tip: 'ทุกครั้งที่ปลดล็อกจอ กวักมือตามน้อง 1 ที เรียกโชคเข้าเครื่อง',
    },
    en: {
      name: 'Big-luck beckoning cat', hook: 'For a big win and money that keeps flowing in',
      items: [
        ['Raised right paw', 'Waves money and wealth your way. The higher the paw, the further the luck it reaches.'],
        ['Gold bell on the collar', 'Its ring calls in luck and chases off bad things.'],
        ['Coin marked 富', 'The Chinese character for "rich". Holding it tight means wealth that stays.'],
        ['Overflowing treasure chest', 'More riches than you can store.'],
        ['Red koi', 'Luck that leaps over obstacles. In Chinese, "fish" sounds like "abundance".'],
        ['Little elephant', 'Stability: the big things you gain will stay with you.'],
        ['Rainbow and red sun', 'The rainbow grants wishes; the red sun means a thriving life.'],
      ],
      tip: 'Every time you unlock your phone, wave back at the cat once to call the luck in.',
    },
  },
  {
    id: 'kaokai-4-luck', num: 7, area: 'luck',
    th: {
      name: 'น้องก้าวก่ายกวักโชค', hook: 'ปังเรื่องโชคดีรายวัน เรื่องดี ๆ วิ่งเข้าหา',
      items: [
        ['น้องก้าวก่ายยกมือกวัก', 'แมวตัวจริงของสำนักกวักโชคให้เองกับมือ'],
        ['ใบโคลเวอร์สี่แฉกที่หู', 'เจอยากหนึ่งในหมื่นใบ ใครได้ไว้คือโชคเข้าข้าง'],
        ['แสงรุ้งจาง ๆ ด้านหลัง', 'หลังฝนมีรุ้ง เรื่องดีกำลังจะมา'],
        ['หน้าอิ่มแก้มแดง', 'อิ่มสุข มีกินมีใช้ ไม่ขัดสน'],
      ],
      tip: 'ก่อนออกจากบ้าน มองตาน้องแล้วขอเรื่องดี 1 เรื่องสำหรับวันนี้',
    },
    en: {
      name: 'Kaokai calls in luck', hook: 'For everyday luck and good things running your way',
      items: [
        ['Kaokai waving', 'The house\'s real cat calls in luck for you, paw-made.'],
        ['Four-leaf clover on the ear', 'About one in ten thousand. Whoever has one has luck on their side.'],
        ['Faint rainbow behind', 'After rain comes a rainbow: good news is on the way.'],
        ['Full, rosy cheeks', 'Content and well fed, never short of anything.'],
      ],
      tip: 'Before you head out, look Kaokai in the eye and ask for one good thing today.',
    },
  },
  {
    id: 'golden-koi', num: 8, area: 'wealth',
    th: {
      name: 'ปลาคาร์ปทองเงินไหลมา', hook: 'ปังเรื่องเงินไหลเข้า งานก้าวหน้า มีคนหนุน',
      items: [
        ['ปลาคาร์ปทองว่ายทวนน้ำตก', 'ตำนานจีนว่าปลาที่ว่ายข้ามประตูมังกรได้จะกลายเป็นมังกร คือก้าวหน้าแบบก้าวกระโดด'],
        ['น้ำตกไหลลงสระ', 'ฮวงจุ้ยถือว่าน้ำคือเงิน น้ำไหลเข้าหาคือเงินไหลมาเทมา'],
        ['ต้นไม้ใบทอง', 'ต้นไม้เงินต้นไม้ทอง ยิ่งโตยิ่งงอกเงย'],
        ['เหรียญทองริมสระ', 'เงินทองกองอยู่ใกล้มือ หยิบได้ทุกวัน'],
        ['ผาหินด้านหลัง', 'มีหลังพิง มีผู้ใหญ่หรือคนสำคัญหนุน'],
        ['พระจันทร์เต็มดวง', 'สมบูรณ์ครบทุกด้าน ไม่มีอะไรขาด'],
      ],
      tip: 'ตั้งเป็นหน้าจอวันที่เงินเดือนออก ให้ปลาพาเงินเข้ามาเติมทุกเดือน',
    },
    en: {
      name: 'Golden koi, flowing money', hook: 'For money flowing in, a rising career and people who back you',
      items: [
        ['Golden koi swimming up the falls', 'Chinese legend says a koi that leaps the Dragon Gate becomes a dragon: getting ahead in one big jump.'],
        ['Waterfall into the pond', 'In feng shui water is money; water flowing toward you is money pouring in.'],
        ['Gold-leaf tree', 'A money tree: the more it grows, the more you gain.'],
        ['Gold coins by the pond', 'Wealth within reach every day.'],
        ['Cliffs behind', 'Solid backing from important people.'],
        ['Full moon', 'Complete in every way, nothing missing.'],
      ],
      tip: 'Set it on payday so the koi brings fresh money in every month.',
    },
  },
  {
    id: 'kaokai-2-wealth', num: 8, area: 'wealth',
    th: {
      name: 'น้องก้าวก่ายนั่งทับทอง', hook: 'ปังเรื่องเก็บเงินอยู่ เงินเข้าแล้วไม่รั่ว',
      items: [
        ['นั่งทับเหรียญทองไว้แน่น', 'ทับเงินไว้ไม่ให้หนี ได้มาเท่าไรเก็บอยู่เท่านั้น'],
        ['ตัวกลมอิ่มเอม', 'อ้วนท้วนสมบูรณ์ คือฐานะมั่นคง มีเหลือเก็บ'],
        ['แสงทองอุ่น ๆ รอบตัว', 'ออร่าทรัพย์ เงินทองวิ่งมาหาเอง'],
      ],
      tip: 'ก่อนกดจ่ายเงิน มองน้องหนึ่งที ถ้ายังอยากซื้ออยู่ค่อยซื้อ',
    },
    en: {
      name: 'Kaokai sits on gold', hook: 'For saving well: money comes in and stays',
      items: [
        ['Sitting firmly on gold coins', 'Holding money down so it can\'t run off: what you earn, you keep.'],
        ['Round, well-fed body', 'Plump and content: financial security with some to spare.'],
        ['Warm golden glow', 'A wealth aura that draws money to you.'],
      ],
      tip: 'Before you tap Pay, look at Kaokai once. If you still want it, then buy it.',
    },
  },
  {
    id: 'love', num: 2, area: 'love',
    th: {
      name: 'นกยูงใต้ต้นโบตั๋น', hook: 'ปังเรื่องเสน่ห์แรง รักมั่นคง คนโสดเจอคนใช่',
      items: [
        ['นกเป็ดน้ำคู่ในสระ', 'จีนเชื่อว่านกเป็ดน้ำจับคู่แล้วอยู่ด้วยกันตลอด คือรักมั่นคู่เดียว'],
        ['ต้นโบตั๋นสีชมพู', 'ราชาแห่งดอกไม้ คือเสน่ห์และความรักที่เบ่งบาน'],
        ['นกยูง', 'สง่างามจนใครเห็นก็หลงใหล เสน่ห์แรงแบบไม่ต้องพยายาม'],
        ['พระจันทร์เต็มดวง', 'คืนจันทร์เต็มดวงคือรักที่สมหวัง ครบคู่'],
        ['โคมไฟกับดอกบัว', 'ไฟส่องทางให้เจอกัน บัวคือใจที่บริสุทธิ์จริงใจ'],
      ],
      tip: 'คนโสดตั้งไว้แล้วอย่าลืมออกไปข้างนอกบ้าง นกยูงช่วยได้แค่เสน่ห์',
    },
    en: {
      name: 'Peacock under the peony tree', hook: 'For strong charm and faithful love, or finding the right one',
      items: [
        ['Pair of mandarin ducks', 'Chinese lore says they pair for life: faithful, one-and-only love.'],
        ['Pink peony tree', 'The king of flowers: charm and love in full bloom.'],
        ['Peacock', 'So elegant everyone is drawn in: charm without trying.'],
        ['Full moon', 'A full-moon night means love that comes true.'],
        ['Lanterns and lotus', 'Lights to help you find each other; the lotus is a sincere heart.'],
      ],
      tip: 'Singles: set it, then actually go out sometimes. The peacock only handles the charm.',
    },
  },
  {
    id: 'kaokai-3-love', num: 2, area: 'love',
    th: {
      name: 'น้องก้าวก่ายกอดหัวใจ', hook: 'ปังเรื่องความรักหวาน คนรอบตัวเอ็นดู',
      items: [
        ['กอดหัวใจไว้แน่น', 'รักที่มีอยู่ไม่หลุดมือ คนที่ใช่อยู่ด้วยกันนาน'],
        ['หัวใจลอยรอบตัว', 'เสน่ห์ฟุ้ง ใครผ่านมาก็ใจละลาย'],
        ['แก้มชมพู', 'มีเรื่องให้เขินบ่อย ๆ ความรักสดใสเหมือนเพิ่งเริ่ม'],
      ],
      tip: 'ส่งรูปนี้ให้คนที่แอบชอบ ถ้าเขาตอบสติกเกอร์หัวใจ ถือว่ามูสำเร็จ',
    },
    en: {
      name: 'Kaokai hugs a heart', hook: 'For sweet love and people who adore you',
      items: [
        ['Holding the heart tight', 'The love you have stays with you, and the right person stays long.'],
        ['Hearts floating around', 'Charm that spreads: hearts melt as people pass.'],
        ['Pink cheeks', 'Plenty to blush about, love as fresh as day one.'],
      ],
      tip: 'Send this to your crush. If they reply with a heart sticker, the charm worked.',
    },
  },
  {
    id: 'white-horse', num: 9, area: 'work',
    th: {
      name: 'ม้าขาวสู่แสงเช้า', hook: 'ปังเรื่องงานรุ่ง เลื่อนขั้น สำเร็จไว',
      items: [
        ['ม้าขาววิ่งขึ้นเขา', 'ม้าคือความเร็ว วิ่งขึ้นที่สูงคือสำเร็จเร็วและไปได้ไกล'],
        ['พระอาทิตย์ขึ้น', 'เริ่มต้นใหม่ อนาคตสว่างรุ่งโรจน์'],
        ['ภูเขาซ้อนกัน', 'มีผู้ใหญ่หนุน ทำอะไรก็มีคนช่วย'],
        ['นกกระเรียนบินขึ้นฟ้า', 'จีนถือว่ากระเรียนนำความสำเร็จและอายุยืน บินขึ้นคือเลื่อนขั้น'],
        ['ทุ่งไผ่ข้างทาง', 'ไผ่โตไว ลู่ลมไม่หัก งานยืดหยุ่น ผ่านพายุได้'],
      ],
      tip: 'ตั้งไว้ก่อนวันสัมภาษณ์งานหรือวันประเมิน ให้ม้าพาวิ่งเข้าเส้นชัย',
    },
    en: {
      name: 'White horse to the sunrise', hook: 'For a rising career, promotion and quick success',
      items: [
        ['White horse galloping uphill', 'Horses mean speed; heading uphill means quick success that goes far.'],
        ['Sunrise', 'A fresh start and a bright future.'],
        ['Layered mountains', 'Senior people backing you and help when you need it.'],
        ['Cranes flying upward', 'In Chinese lore cranes bring success and long life; flying up means promotion.'],
        ['Bamboo along the path', 'Grows fast and bends without breaking: a career that weathers storms.'],
      ],
      tip: 'Set it before a job interview or review day and let the horse carry you over the line.',
    },
  },
  {
    id: 'paper-cut-art', num: 9, area: 'work',
    th: {
      name: 'ภูเขาซ้อนชั้นรับแสง', hook: 'ปังเรื่องงานมั่นคง มีคนหนุน ปัญหาคลี่คลาย',
      items: [
        ['ภูเขาหลายชั้น', 'ฮวงจุ้ยเรียกว่ามีหลังพิง งานมั่นคง มีคนคอยหนุน'],
        ['พระอาทิตย์หลังเขา', 'แสงทองโผล่พ้นเขา คือผ่านเรื่องยากแล้วรุ่งโรจน์'],
        ['เมฆลอยเป็นชั้น', 'เรื่องติดขัดค่อย ๆ ลอยผ่านไป ฟ้าเปิด'],
        ['เส้นทองตามสันเขา', 'ทุกก้าวที่เดินมีค่า งานที่ทำได้ผลตอบแทน'],
      ],
      tip: 'วันที่งานหนัก ๆ มองภูเขาแล้วหายใจลึก ๆ 3 ครั้ง ภูเขาไม่รีบ เราก็ไม่ต้องรีบ',
    },
    en: {
      name: 'Layered mountains at sunrise', hook: 'For a stable job, solid backing and problems clearing up',
      items: [
        ['Layers of mountains', 'Feng shui calls it a mountain at your back: stability and support.'],
        ['Sun behind the peaks', 'Golden light clearing the mountains: past the hard part, into a bright time.'],
        ['Drifting clouds', 'Hold-ups slowly float away and the sky opens.'],
        ['Gold lines on the ridges', 'Every step counts; your work pays off.'],
      ],
      tip: 'On heavy days, look at the mountains and take three deep breaths. Mountains don\'t rush, so you don\'t have to.',
    },
  },
  {
    id: 'kaokai-1-newyear', num: 1, area: 'calm',
    th: {
      name: 'น้องก้าวก่ายรับปีใหม่', hook: 'ปังเรื่องเริ่มต้นใหม่ ปีนี้มีแต่เรื่องให้ฉลอง',
      items: [
        ['พลุเต็มฟ้า', 'เสียงและแสงพลุไล่เรื่องร้ายของปีเก่า เปิดทางให้ปีใหม่'],
        ['หมวกปาร์ตี้', 'ทั้งปีมีเรื่องดีให้ฉลองไม่เว้นเดือน'],
        ['ประกายทองลอยรอบตัว', 'โชคเล็กโชคน้อยโปรยลงมาทั้งปี'],
        ['นั่งตัวตรงมองฟ้า', 'มองไปข้างหน้า ปีนี้ตั้งใจอะไรได้อย่างนั้น'],
      ],
      tip: 'ตั้งตอนเที่ยงคืนวันที่ 1 มกราคม เป็นภาพแรกของปี 2570',
    },
    en: {
      name: 'Kaokai welcomes the new year', hook: 'For a fresh start and a year full of things to celebrate',
      items: [
        ['Fireworks across the sky', 'Their light and noise chase off last year\'s bad luck and open the way.'],
        ['Party hat', 'Something good to celebrate every month.'],
        ['Gold sparkles all around', 'Little bits of luck sprinkled through the year.'],
        ['Sitting tall, looking up', 'Eyes forward: whatever you set out to do this year, you get.'],
      ],
      tip: 'Set it at midnight on 1 January as your first picture of 2027.',
    },
  },
  {
    id: 'kaokai-5-minimal', num: 6, area: 'calm',
    th: {
      name: 'น้องก้าวก่ายนอนอุ่นใจ', hook: 'ปังเรื่องใจสงบ นอนหลับดี สุขภาพดี',
      items: [
        ['นอนหมอบท่าขนมปัง', 'แมวหมอบเก็บขาคือสบายใจสุด ๆ ไม่มีอะไรให้กังวล'],
        ['หมอนนุ่มสีขาว', 'ที่พักใจอบอุ่น กลับบ้านมามีที่ให้พัก'],
        ['แสงเช้านวล ๆ', 'ตื่นมาสดชื่น สุขภาพแข็งแรง'],
        ['พื้นที่ว่างโล่ง', 'ชีวิตเรียบง่าย ไม่มีเรื่องรกใจ'],
      ],
      tip: 'ก่อนนอน ปิดแจ้งเตือนแล้วมองน้องหนึ่งที น้องนอนได้ เราก็นอนได้',
    },
    en: {
      name: 'Kaokai rests easy', hook: 'For a calm mind, good sleep and good health',
      items: [
        ['Loaf pose', 'A cat with tucked paws is completely at ease, nothing to worry about.'],
        ['Soft white cushion', 'A warm place to rest when you get home.'],
        ['Soft morning light', 'Waking up fresh and healthy.'],
        ['Lots of empty space', 'A simple life with nothing cluttering your mind.'],
      ],
      tip: 'Before bed, mute notifications and look at Kaokai once. If Kaokai can sleep, so can you.',
    },
  },
];

// คำอวยพรจากจักรวาล สุ่มหนึ่งข้อตอนขอพลัง {area} แทนเรื่องที่ภาพนั้นเสริม
export const blessings = [
  ['จักรวาลรับเรื่องแล้ว ปี 2570 ขอให้{area}ปังเกินกว่าที่ขอ', 'The universe got your request. May your {area} in 2027 beat anything you asked for.'],
  ['ดวงดาวเรียงตัวให้แล้ว เรื่อง{area}จะมาแบบไม่ทันตั้งตัว', 'The stars just lined up: {area} luck is about to catch you by surprise.'],
  ['พลังจากทางช้างเผือกไหลเข้าเครื่องแล้ว ทุกครั้งที่ปลดล็อกจอ ขอให้มีข่าวดี', 'Milky Way energy is now in your phone. May every unlock bring good news.'],
  ['ดาวตกผ่านพอดีตอนกด คำขอเรื่อง{area}ถูกส่งถึงแล้ว', 'A shooting star passed right as you tapped. Your {area} wish has been delivered.'],
  ['จักรวาลบอกว่าปีนี้ถึงคิวคุณแล้ว เรื่องที่รอจะได้อย่างที่หวัง', 'The universe says it’s your turn this year. What you’ve been waiting for is coming.'],
  ['พระจันทร์เต็มดวงฝากมาบอก ปี 2570 อะไรที่ขาดจะได้เติมจนเต็ม', 'The full moon says: whatever is missing will be filled up in 2027.'],
  ['ทุกอะตอมในจักรวาลเชียร์อยู่ ขอให้เรื่อง{area}ราบรื่นทั้งปี', 'Every atom in the universe is cheering. May your {area} go smoothly all year.'],
  ['พลังงานดี ๆ ถูกโหลดใส่เลขชุดนี้แล้ว เก็บไว้ใกล้ตัว โชคจะอยู่ใกล้ตัว', 'Good energy is loaded into these numbers. Keep them close and luck stays close.'],
  ['ฟ้าเปิดทางให้แล้ว อุปสรรคเล็ก ๆ จะหลบให้เอง', 'The sky has opened a path. Little obstacles will step aside on their own.'],
  ['จักรวาลแอบกระซิบว่า เรื่อง{area}ปีนี้มีเซอร์ไพรส์', 'The universe whispers: there’s a surprise in your {area} this year.'],
];
// คำที่ใส่แทน {area}
export const areaWord = {
  luck: ['โชคลาภ', 'luck'], wealth: ['การเงิน', 'money'], love: ['ความรัก', 'love life'],
  work: ['การงาน', 'career'], calm: ['ความสุข', 'happiness'],
};
