// Lucky party-outfit colours by birth day (a just-for-fun guide from Kaokai's Fortune House, based on traditional Thai weekday colours and unlucky colours)
const C = {
  red: { name: 'Red', hex: '#C8102E' },
  yellow: { name: 'Yellow', hex: '#F2C230' },
  cream: { name: 'Cream', hex: '#F3E2BE' },
  pink: { name: 'Pink', hex: '#E87FA3' },
  green: { name: 'Green', hex: '#3F9A5C' },
  orange: { name: 'Orange', hex: '#E88D2A' },
  sky: { name: 'Sky Blue', hex: '#5AA9E6' },
  navy: { name: 'Navy', hex: '#203A8F' },
  purple: { name: 'Purple', hex: '#7A4FA0' },
  grey: { name: 'Grey', hex: '#7D7F8C' },
  black: { name: 'Black', hex: '#2B2B33' },
  gold: { name: 'Gold', hex: '#D4A017' },
  white: { name: 'White', hex: '#F5F3EE' },
};

export const birthDays = [
  { key: 'sun', label: 'Sunday', dot: '#D62F3A', luck: C.orange, charm: C.green, wealth: C.purple, avoid: [C.sky, C.navy],
    gift: 'A warm-scented candle', tip: 'You are naturally the life of the party. A simple outfit in a bold colour makes you shine brightest.' },
  { key: 'mon', label: 'Monday', dot: '#F2C230', luck: C.green, charm: C.purple, wealth: C.orange, avoid: [C.red],
    gift: 'A cute patterned mug', tip: 'Gentleness is your charm. Soft fabrics and dainty jewellery suit you perfectly.' },
  { key: 'tue', label: 'Tuesday', dot: '#E87FA3', luck: C.purple, charm: C.orange, wealth: C.black, avoid: [C.yellow, C.cream],
    gift: 'A knitted scarf', tip: 'Your energy is high. Wear something easy to move in, because you will be dancing tonight.' },
  { key: 'wed', label: 'Wednesday (day)', dot: '#3F9A5C', luck: C.orange, charm: C.grey, wealth: C.sky, avoid: [C.pink],
    gift: 'A pretty notebook', tip: 'You are a great talker. Pick a playful outfit that gets people chatting, and the rest flows.' },
  { key: 'wedn', label: 'Wednesday (night)', dot: '#555A66', luck: C.purple, charm: C.sky, wealth: C.red, avoid: [C.green],
    gift: 'A little lamp', tip: 'Mystery is your thing. A dark outfit with a touch of sparkle will turn heads.' },
  { key: 'thu', label: 'Thursday', dot: '#E88D2A', luck: C.sky, charm: C.red, wealth: C.pink, avoid: [C.black, C.grey],
    gift: 'A favourite book', tip: 'Effortlessly dignified. A well-cut, tailored outfit makes people trust you.' },
  { key: 'fri', label: 'Friday', dot: '#5AA9E6', luck: C.red, charm: C.yellow, wealth: C.green, avoid: [C.purple, C.black],
    gift: 'A tiny bottle of perfume', tip: 'The most charming of the week. Wear whatever makes you feel most confident.' },
  { key: 'sat', label: 'Saturday', dot: '#7A4FA0', luck: C.green, charm: C.pink, wealth: C.sky, avoid: [C.orange],
    gift: 'A small potted plant', tip: 'You have quiet class. Keep the outfit simple and add your lucky colour in accessories.' },
];

// Date.getDay() -> key (Wednesday also needs the birth time checked)
export const dayKeys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

// สีทั้งหมด ใช้หาสีประจำวันและสีสำรองในตาราง 7 วัน
export { C as colors };
