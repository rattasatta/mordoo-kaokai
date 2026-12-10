// โชว์พลุบนแคนวาสแบบใกล้เคียงของจริง: ลูกพลุพุ่งจากพื้นพร้อมหางไฟ แตกออกหลายทรง ประกายร่วงตามแรงโน้มถ่วงแล้วค่อยๆ ดับ
// ใช้ตอนข้ามเที่ยงคืน: playShow(canvas, { onFirstBurst, onEnd })
// short: true = ชุดสั้น ~5 วิ (ฉลองตอนได้เลขครบ 3 ตัวในหน้าลูบพุง)
// ทรงพลุ: peony (ทรงกลมสีเดียว) chrys (ทรงกลมมีหางประกาย) willow (หางยาวสีทองย้อยลง) ring (วงแหวน) palm (กิ่งใหญ่ไม่กี่กิ่ง) + ประกายระยิบ (crackle)

const PALETTE = [
  ['#FFD86B', '#FFF1B8'], // ทอง
  ['#FF5A6E', '#FFC2CB'], // แดง
  ['#5AB8FF', '#CDE9FF'], // ฟ้า
  ['#7CF0A8', '#D5FFE5'], // เขียว
  ['#C08BFF', '#EAD8FF'], // ม่วง
  ['#FFFFFF', '#FFF6E0'], // ขาว
  ['#FF9F45', '#FFE0BF'], // ส้ม
  ['#FF6FD8', '#FFD1F2'], // ชมพูบานเย็น
  ['#4FF3F0', '#D2FFFE'], // ฟ้าอมเขียว
  ['#C6FF5A', '#F0FFD0'], // เขียวมะนาว
  ['#E4E9F2', '#FFFFFF'], // เงิน
];
const RAINBOW = ['#FF5A6E', '#FF9F45', '#FFD86B', '#7CF0A8', '#4FF3F0', '#5AB8FF', '#C08BFF', '#FF6FD8'];
const TYPES = ['peony', 'peony', 'chrys', 'willow', 'ring', 'palm', 'twotone', 'twotone', 'rainbow', 'change', 'change', 'strobe'];
const MAX_SPARKS = 2600;

const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[Math.floor(Math.random() * a.length)];

export function playShow(canvas, { duration = 18000, onFirstBurst, onEnd, short = false } = {}) {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0, S = 1;
  const resize = () => {
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    S = Math.max(0.8, Math.min(1.4, Math.min(W, H) / 560)); // มือถือพลุเล็กลงตามจอ
  };
  resize();
  window.addEventListener('resize', resize);

  const rockets = [];
  const sparks = [];
  const flashes = [];
  let firstBurst = false;

  // ── ลำดับการยิง: เปิดช้าๆ ทีละลูก แล้วถี่ขึ้น จบด้วยชุดใหญ่ (finale) ──
  const plan = [];
  const add = (t, opts = {}) => plan.push({ t, ...opts });
  if (short) {
    // ชุดสั้น: ปังพร้อมกันสามลูก (สามตัว!) แล้วยิงรัว ปิดด้วยต้นหลิวทอง
    add(100, { x: 0.25, type: 'twotone' }); add(100, { x: 0.5, type: 'rainbow', big: true }); add(100, { x: 0.75, type: 'twotone' });
    for (let i = 0; i < 10; i++) add(1100 + i * 180, { big: i % 4 === 0 });
    add(3000, { x: 0.3, type: 'ring' }); add(3150, { x: 0.7, type: 'ring' });
    for (let i = 0; i < 3; i++) add(3700 + i * 80, { x: 0.25 + i * 0.25, type: 'willow', big: i === 1 });
    add(3900, { x: 0.5, type: 'strobe' });
  } else {
  // องก์ 1 เปิดตัว (0-3 วิ)
  add(150, { x: 0.5, type: 'rainbow', big: true });
  add(900, { x: 0.25, type: 'twotone' }); add(1150, { x: 0.75, type: 'twotone' });
  add(1900, { x: 0.4, type: 'willow' }); add(2200, { x: 0.62, type: 'change' });
  add(2700, { x: 0.15, type: 'ring' }); add(2850, { x: 0.85, type: 'ring' });
  // องก์ 2 ถี่ขึ้น หลากสี (3-7 วิ)
  add(3400, { x: 0.5, type: 'palm', big: true });
  add(3500, { x: 0.3, type: 'strobe' }); add(3600, { x: 0.7, type: 'strobe' });
  for (let i = 0; i < 12; i++) add(4300 + i * 230, { big: i % 5 === 0 });
  // องก์ 3 ยิงไล่เป็นคลื่น ซ้ายไปขวา แล้วขวากลับซ้าย (7-9.5 วิ)
  for (let i = 0; i < 7; i++) add(7200 + i * 140, { x: 0.1 + i * 0.13, type: 'change' });
  for (let i = 0; i < 7; i++) add(8400 + i * 140, { x: 0.88 - i * 0.13, type: 'twotone' });
  // องก์ 4 ชุดใหญ่ส่งท้าย ยิงรัว (10-13 วิ)
  for (let i = 0; i < 30; i++) add(10000 + i * 90, { big: i % 6 === 0, type: i % 7 === 3 ? 'ring' : undefined });
  add(12100, { x: 0.5, type: 'rainbow', big: true });
  // ปิดม่าน: ต้นหลิวทองเต็มฟ้า + ประกายระยิบ (13 วิ)
  for (let i = 0; i < 5; i++) add(13000 + i * 60, { x: 0.1 + i * 0.2, type: 'willow', big: i === 2 });
  add(13250, { x: 0.35, type: 'strobe' }); add(13300, { x: 0.65, type: 'strobe' });
  }
  plan.sort((a, b) => a.t - b.t);

  function launch({ x, type, big }) {
    const sx = (x ?? rnd(0.12, 0.88)) * W + rnd(-20, 20);
    const targetY = H * rnd(0.1, H > W * 1.3 ? 0.52 : 0.4); // จอแนวตั้งกระจายลงมาให้เต็มฟ้า
    // ความเร็วต้นพอดีให้ไปถึงความสูงเป้าหมาย (v² = 2gh)
    const g = 0.09 * S;
    const vy = -Math.sqrt(2 * g * (H - targetY));
    rockets.push({
      x: sx, y: H + 4, px: sx, py: H + 4, vx: rnd(-0.6, 0.6) * S, vy, g,
      type: type || pick(TYPES), big: !!big, colors: pick(PALETTE),
    });
  }

  function spark(x, y, vx, vy, o) {
    if (sparks.length >= MAX_SPARKS) return;
    sparks.push({ x, y, px: x, py: y, vx, vy, life: 1, ...o });
  }

  function burst(r) {
    const [c1, c2] = r.colors;
    const k = r.big ? 1.35 : 1;
    const speed = rnd(3.6, 4.6) * S * k;
    flashes.push({ x: r.x, y: r.y, r: 160 * S * k, life: 1, color: c2 });
    if (!firstBurst) { firstBurst = true; onFirstBurst?.(); }

    if (r.type === 'ring') {
      const n = 60, tilt = rnd(0.35, 0.8), rot = rnd(0, Math.PI);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const ex = Math.cos(a) * speed, ey = Math.sin(a) * speed * tilt;
        spark(r.x, r.y, ex * Math.cos(rot) - ey * Math.sin(rot), ex * Math.sin(rot) + ey * Math.cos(rot),
          { color: c1, decay: rnd(0.011, 0.015), drag: 0.975, g: 0.035 * S, w: 2.2 });
      }
      // จุดกลางวง
      for (let i = 0; i < 20; i++) { const a = rnd(0, 6.283), s = rnd(0, 1.2) * S; spark(r.x, r.y, Math.cos(a) * s, Math.sin(a) * s, { color: c2, decay: 0.02, drag: 0.95, g: 0.02 * S, w: 2 }); }
      return;
    }

    if (r.type === 'palm') {
      const n = 9;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rnd(-0.1, 0.1);
        spark(r.x, r.y, Math.cos(a) * speed * 1.15, Math.sin(a) * speed * 1.15,
          { color: '#FFD86B', decay: 0.0085, drag: 0.982, g: 0.05 * S, w: 3.4, trail: '#FFB347' });
      }
      return;
    }

    if (r.type === 'strobe') {
      // ประกายระยิบสีขาวเงิน กะพริบทั้งลูก
      const n = Math.round(90 * k);
      for (let i = 0; i < n; i++) {
        const u = rnd(-1, 1), th = rnd(0, Math.PI * 2), rr = Math.sqrt(1 - u * u), sp = speed * rnd(0.5, 1);
        spark(r.x, r.y, rr * Math.cos(th) * sp, rr * Math.sin(th) * sp, { color: Math.random() < 0.5 ? '#FFFFFF' : '#E4E9F2', decay: rnd(0.008, 0.012), drag: 0.965, g: 0.03 * S, w: 2.4, twinkle: true, strobe: true });
      }
      return;
    }

    const willow = r.type === 'willow';
    const n = Math.round((willow ? 110 : r.type === 'chrys' ? 120 : r.type === 'rainbow' ? 150 : 110) * k);
    for (let i = 0; i < n; i++) {
      // กระจายบนผิวทรงกลมแล้วฉายลงจอ ให้ดูเป็นลูกกลมสามมิติ ไม่ใช่วงแบนๆ
      const u = rnd(-1, 1), th = rnd(0, Math.PI * 2), rr = Math.sqrt(1 - u * u);
      const s = speed * rnd(0.92, 1.05);
      const vx = rr * Math.cos(th) * s, vy = rr * Math.sin(th) * s * 0.92 + u * 0.2;
      if (willow) {
        spark(r.x, r.y, vx * 0.85, vy * 0.85, { color: '#FFD27A', decay: rnd(0.0055, 0.0075), drag: 0.968, g: 0.028 * S, w: 1.8, trail: '#C98A2B', twinkle: true });
      } else if (r.type === 'twotone') {
        // สองชั้น: แกนในสีหนึ่ง วงนอกอีกสี
        const inner = i % 3 === 0;
        spark(r.x, r.y, vx * (inner ? 0.5 : 1), vy * (inner ? 0.5 : 1), { color: inner ? pick(PALETTE)[0] : c1, decay: rnd(0.012, 0.016), drag: 0.972, g: 0.04 * S, w: 2.3, crackle: !inner && Math.random() < 0.1 });
      } else if (r.type === 'rainbow') {
        // สีรุ้งไล่ตามมุม
        const c = RAINBOW[Math.floor(((th / (Math.PI * 2)) * RAINBOW.length)) % RAINBOW.length];
        spark(r.x, r.y, vx, vy, { color: c, decay: rnd(0.010, 0.014), drag: 0.973, g: 0.038 * S, w: 2.5, trail: c, crackle: Math.random() < 0.12 });
      } else if (r.type === 'change') {
        // เปลี่ยนสีกลางทาง
        spark(r.x, r.y, vx, vy, { color: c1, color2: pick(PALETTE)[0], decay: rnd(0.011, 0.015), drag: 0.972, g: 0.04 * S, w: 2.3 });
      } else {
        spark(r.x, r.y, vx, vy, {
          color: Math.random() < 0.82 ? c1 : c2, decay: rnd(0.012, 0.017), drag: 0.972, g: 0.04 * S, w: 2.3,
          trail: r.type === 'chrys' ? c2 : null, crackle: Math.random() < 0.18,
        });
      }
    }
  }

  // ประกายระยิบปลายพลุ (crackle): แตกเป็นจุดขาวเล็กๆ ตอนใกล้ดับ
  function crackle(p) {
    for (let i = 0; i < 5; i++) {
      const a = rnd(0, 6.283), s = rnd(0.4, 1.4) * S;
      spark(p.x, p.y, Math.cos(a) * s, Math.sin(a) * s, { color: '#FFFFFF', decay: rnd(0.05, 0.08), drag: 0.92, g: 0.02 * S, w: 1.4 });
    }
  }

  let t0 = performance.now(), last = t0, raf = 0, ended = false;
  function frame(now) {
    const el = now - t0;
    const dt = Math.min(2.5, (now - last) / 16.67); // ปรับตามเฟรมเรต จอ 120Hz ก็ความเร็วเท่าเดิม
    last = now;
    while (plan.length && plan[0].t <= el) launch(plan.shift());

    // ลบภาพเก่าบางส่วน ให้เกิดหางไฟ (โปร่งใส เห็นหน้าเว็บด้านหลัง)
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = `rgba(0,0,0,${Math.min(0.5, 0.22 * dt)})`;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';

    // แสงวาบตอนพลุแตก
    for (let i = flashes.length - 1; i >= 0; i--) {
      const f = flashes[i];
      const gr = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
      gr.addColorStop(0, `rgba(255,240,210,${0.22 * f.life})`);
      gr.addColorStop(1, 'rgba(255,240,210,0)');
      ctx.fillStyle = gr;
      ctx.fillRect(f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
      f.life -= 0.14 * dt;
      if (f.life <= 0) flashes.splice(i, 1);
    }

    // ลูกพลุขาขึ้น
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.px = r.x; r.py = r.y;
      r.vy += r.g * dt; r.x += r.vx * dt; r.y += r.vy * dt;
      ctx.strokeStyle = 'rgba(255,214,150,.9)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(r.px, r.py); ctx.lineTo(r.x, r.y); ctx.stroke();
      // ประกายหางลูกพลุ
      if (Math.random() < 0.6 * dt) spark(r.x, r.y, rnd(-0.4, 0.4) * S, rnd(0.5, 1.5) * S, { color: '#FFB866', decay: 0.045, drag: 0.94, g: 0.03 * S, w: 1.4 });
      if (r.vy >= -0.6 * S) { burst(r); rockets.splice(i, 1); }
    }

    // ประกาย: อัปเดตทุกจุด แล้ววาดรวบเป็นกลุ่มตามสี/ขนาด/ความสว่าง (เส้นเดียวต่อกลุ่ม เร็วกว่าวาดทีละจุดมาก)
    const groups = new Map();
    let keep = 0;
    const n0 = sparks.length;
    for (let i = 0; i < n0; i++) {
      const p = sparks[i];
      p.px = p.x; p.py = p.y;
      const d = Math.pow(p.drag, dt);
      p.vx *= d; p.vy = p.vy * d + p.g * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.life -= p.decay * dt;
      if (p.life <= 0) { if (p.crackle) crackle(p); continue; }
      sparks[keep++] = p;
      if (p.color2 && p.life < 0.55) { p.color = p.color2; p.color2 = null; }
      let a = Math.min(1, p.life * 1.6);
      if ((p.strobe || (p.twinkle && p.life < 0.5)) && Math.random() < 0.5) a *= 0.2;
      if (p.trail && Math.random() < 0.18 * dt) spark(p.x, p.y, p.vx * 0.1, p.vy * 0.1, { color: p.trail, decay: 0.05, drag: 0.9, g: p.g * 0.6, w: p.w * 0.6 });
      const key = `${p.color}|${p.w}|${Math.ceil(a * 4)}`;
      let g = groups.get(key);
      if (!g) groups.set(key, (g = []));
      g.push(p.px, p.py, p.x, p.y);
    }
    // จุดที่เพิ่งเกิดระหว่างรอบนี้ (หาง/ประกายระยิบ) อยู่ท้ายอาร์เรย์ ย้ายตามมาไว้ต่อกัน
    for (let i = n0; i < sparks.length; i++) sparks[keep++] = sparks[i];
    sparks.length = keep;
    for (const [key, seg] of groups) {
      const [color, w, lv] = key.split('|');
      ctx.globalAlpha = lv / 4;
      ctx.strokeStyle = color; ctx.lineWidth = +w;
      ctx.beginPath();
      for (let k = 0; k < seg.length; k += 4) { ctx.moveTo(seg[k], seg[k + 1]); ctx.lineTo(seg[k + 2], seg[k + 3]); }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const done = !plan.length && !rockets.length && !sparks.length && !flashes.length;
    if (el > duration || done) { stop(); onEnd?.(); return; }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  function stop() {
    if (ended) return;
    ended = true;
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
  }
  return stop;
}
