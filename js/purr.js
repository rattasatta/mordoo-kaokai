// สังเคราะห์เสียงแมวครืดคราด (purr) แบบใกล้เคียงของจริง แล้วคืนเป็นตัวอย่างเสียงที่วนลูปได้
// ของจริงไม่ใช่เสียงสั่นจังหวะเดียวตลอด (แบบนั้นจะเหมือนเฮลิคอปเตอร์) แต่เป็นรอบหายใจ:
//   หายใจออก ~1.6 วิ ดังกว่า จังหวะ ~25 ครั้ง/วิ  →  เว้นนิด  →  หายใจเข้า ~1.1 วิ เบากว่า จังหวะเร็วขึ้นนิด  →  เว้นนิด
// แต่ละจังหวะคือกล่องเสียงสั่นในคอสั้น ๆ: เสียงทุ้มต่ำ (เสียงฟู่กรองให้ทุ้ม + ตุบเบา ๆ ~55Hz) ที่ดังขึ้นแล้วหายไว
// ระยะห่างกับความแรงแต่ละจังหวะสุ่มแกว่งเล็กน้อย ให้ฟังเป็นธรรมชาติ

export function purrSamples(rate, cycles = 4, rand = Math.random) {
  // วางแผนรอบหายใจ: [ความยาววิ, ความดัง, จังหวะต่อวิ]
  const plan = [];
  for (let c = 0; c < cycles; c++) {
    const j = () => 0.9 + rand() * 0.2;
    plan.push([1.6 * j(), 1.0, 24 + rand() * 2]);    // หายใจออก
    plan.push([0.16 * j(), 0.06, 24]);               // เว้น
    plan.push([1.1 * j(), 0.55, 27 + rand() * 2]);   // หายใจเข้า
    plan.push([0.22 * j(), 0.06, 26]);               // เว้น
  }
  const total = plan.reduce((s, p) => s + p[0], 0);
  const n = Math.floor(total * rate);
  const out = new Float32Array(n);

  // ซองความดังของรอบหายใจ ไล่ขึ้นลงนุ่ม ๆ (ไม่กระตุกตอนเปลี่ยนช่วง)
  const breath = new Float32Array(n);
  const pulseRate = new Float32Array(n);
  let i0 = 0;
  for (const [dur, amp, hz] of plan) {
    const len = Math.floor(dur * rate);
    for (let k = 0; k < len && i0 + k < n; k++) { breath[i0 + k] = amp; pulseRate[i0 + k] = hz; }
    i0 += len;
  }
  for (let i = i0; i < n; i++) { breath[i] = 0.06; pulseRate[i] = 25; }
  const smooth = Math.exp(-1 / (0.09 * rate)); // ~90ms
  for (let pass = 0; pass < 2; pass++) {
    let v = breath[n - 1];
    for (let i = 0; i < n; i++) { v = v * smooth + breath[i] * (1 - smooth); breath[i] = v; }
  }

  // เสียงฟู่กรองให้ทุ้ม (low-pass สองชั้น ~300Hz) เป็นเนื้อเสียงของการสั่นในคอ
  const a = Math.exp(-2 * Math.PI * 300 / rate);
  let l1 = 0, l2 = 0;
  const rumble = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    l1 = l1 * a + (rand() * 2 - 1) * (1 - a);
    l2 = l2 * a + l1 * (1 - a);
    rumble[i] = l2;
  }

  // จังหวะสั่น: แต่ละครั้งเป็นก้อนเสียงที่ดังขึ้นเร็วแล้วจางลง + ตุบทุ้มสั้น ๆ
  let t = 0;
  while (t < total) {
    const i = Math.floor(t * rate);
    if (i >= n) break;
    const hz = pulseRate[i];
    const period = (1 / hz) * (0.92 + rand() * 0.16);
    const amp = breath[i] * (0.75 + rand() * 0.5);
    const len = Math.floor(period * rate);
    const thumpHz = 50 + rand() * 12;
    for (let k = 0; k < len && i + k < n; k++) {
      const x = k / len;                                   // 0..1 ภายในหนึ่งจังหวะ
      const env = Math.pow(Math.sin(Math.PI * Math.min(1, x * 1.35)), 2); // ขึ้นไวลงไว เว้นช่องเงียบท้ายจังหวะนิดหนึ่ง
      const thump = Math.sin(2 * Math.PI * thumpHz * (k / rate)) * Math.exp(-k / (0.012 * rate));
      out[i + k] += amp * (rumble[i + k] * 6 * (0.25 + 0.75 * env) + thump * 0.35 * env);
    }
    t += period;
  }

  // ตัดเสียงต่ำเกิน (DC) กับเสียงแหลมออก แล้วปรับความดังสูงสุดให้พอดี
  const hp = Math.exp(-2 * Math.PI * 35 / rate), lp = Math.exp(-2 * Math.PI * 700 / rate);
  let px = 0, py = 0, lv = 0, peak = 0;
  for (let i = 0; i < n; i++) {
    const y = hp * (py + out[i] - px); px = out[i]; py = y;
    lv = lv * lp + y * (1 - lp);
    out[i] = lv;
    peak = Math.max(peak, Math.abs(lv));
  }
  const g = peak ? 0.9 / peak : 0;
  for (let i = 0; i < n; i++) out[i] *= g;
  // ให้ต้นกับปลายลูปค่อย ๆ เข้าหากัน จะได้ไม่มีเสียงคลิกตอนวน
  const fade = Math.floor(0.05 * rate);
  for (let k = 0; k < fade; k++) { const f = k / fade; out[k] *= f; out[n - 1 - k] *= f; }
  return out;
}

export function purrBuffer(ac) {
  const data = purrSamples(ac.sampleRate);
  const buf = ac.createBuffer(1, data.length, ac.sampleRate);
  buf.getChannelData(0).set(data);
  return buf;
}

// เสียงครืดคราดจริง (audio/purr.mp3 จาก Pixabay ไม่ต้องใส่เครดิต) ตัดหัวท้ายแล้วเกลี่ยรอยต่อ (crossfade)
// ให้วนลูปได้ไม่สะดุด ปรับความดังให้พอดี ถ้าโหลดไม่ได้ใช้เสียงสังเคราะห์ด้านบนแทน
export async function loadPurr(ac, url = 'audio/purr.mp3') {
  try {
    const raw = await (await fetch(url)).arrayBuffer();
    const src = await new Promise((ok, bad) => ac.decodeAudioData(raw, ok, bad));
    const d = src.getChannelData(0);
    const rate = src.sampleRate;
    const a = Math.floor(0.4 * rate);               // ข้ามหัวไฟล์นิดหนึ่ง
    const b = d.length - Math.floor(0.3 * rate);    // ข้ามท้ายที่อาจขาด
    const x = Math.floor(1.5 * rate);               // ช่วงเกลี่ยรอยต่อ
    const len = b - a - x;
    if (len < rate * 4) throw new Error('too short');
    const out = new Float32Array(len);
    for (let i = 0; i < len; i++) out[i] = d[a + i];
    // ท่อนท้ายค่อย ๆ จางเข้าไปในท่อนหัว (equal-power) ลูปจะต่อกันเนียน
    for (let k = 0; k < x; k++) {
      const f = k / x;
      out[k] = d[a + k] * Math.sin(f * Math.PI / 2) + d[b - x + k] * Math.cos(f * Math.PI / 2);
    }
    let peak = 0;
    for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(out[i]));
    const g = peak ? Math.min(4, 0.9 / peak) : 1;
    for (let i = 0; i < len; i++) out[i] *= g;
    const buf = ac.createBuffer(1, len, rate);
    buf.getChannelData(0).set(out);
    return buf;
  } catch {
    return purrBuffer(ac);
  }
}
