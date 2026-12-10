// น้องก้าวก่ายตัวใหญ่หน้าแรกแบบมีชีวิต: ตาดำมองตามเมาส์หรือนิ้ว กะพริบเอง (CSS เดิมในไฟล์ SVG)
// ไม่มีใครขยับเมาส์สักพักก็กลอกตามองไปรอบ ๆ เอง หูกระดิกเป็นระยะ กดที่น้องแล้วตายิ้มเป็นเส้นโค้งดีใจและหูกระดิก
// เริ่มจาก <img> ธรรมดา แล้วค่อยสลับเป็น SVG ในหน้า โหลดไม่ได้ก็ยังเห็นรูปเดิม
import { reducedMotion } from './util.js';

const MAX = 13;         // ตาดำเลื่อนได้ไกลสุด (หน่วยของ viewBox 400x480) ม่านตารัศมี 37 ตาดำเหลือ 22 จึงเลื่อนได้ราว 13
const LINER = '#6b5440';  // สีเส้นขอบตา น้ำตาลอุ่นแทนดำ ดูนุ่มกว่า
const PUPIL = 0.78;     // ย่อตาดำจากรัศมีเดิม 28 ให้มีที่ว่างในม่านตา เห็นการขยับชัดขึ้น
const IDLE_MS = 2500;   // ไม่มีการขยับนานเท่านี้ เริ่มกลอกตาเอง

export function liveMascot(img) {
  let alive = true;
  let stop = () => {};
  fetch(img.currentSrc || img.src)
    .then(r => (r.ok ? r.text() : Promise.reject()))
    .then(txt => { if (alive && img.isConnected) stop = upgrade(img, txt); })
    .catch(() => { /* ใช้รูปเดิมต่อไป */ });
  return () => { alive = false; stop(); };
}

function upgrade(img, txt) {
  const box = document.createElement('div');
  box.innerHTML = txt.trim();
  const svg = box.querySelector('svg');
  const eyes = svg ? [...svg.querySelectorAll('.eye')] : [];
  if (eyes.length !== 2) return () => {};

  // ในแต่ละตา: ม่านตาเลื่อนนิดหน่อย ตาดำเลื่อนเต็มที่ (ย่อให้เล็กลงก่อน) ประกายแสงย่อตามตาดำและเลื่อนตามเกือบเท่ากัน
  // ครอบด้วยกรอบตาทรงอัลมอนด์หางชี้ขึ้นนิด ๆ แบบตาแมว เส้นขอบตาบางสีน้ำตาลอุ่น ขอบล่างจางกว่า ตาจะได้ไม่ดูกลมถลน
  const ns = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs) => { const n = document.createElementNS(ns, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); return n; };
  const defs = svg.querySelector('defs') || svg.insertBefore(mk('defs', {}), svg.firstChild);
  const centers = [];
  const parts = eyes.map((eye, i) => {
    const [ring, irisEl, pupilEl, ...shines] = [...eye.children];
    const cx = +ring.getAttribute('cx'), cy = +ring.getAttribute('cy'), r = +ring.getAttribute('r');
    centers.push({ cx, cy });
    // ตาดำกับประกายย่อรอบจุดกลางตาดำ
    const pcx = +pupilEl.getAttribute('cx'), pcy = +pupilEl.getAttribute('cy');
    pupilEl.setAttribute('r', (+pupilEl.getAttribute('r') * PUPIL).toFixed(1));
    for (const s of shines) {
      const sx = +s.getAttribute('cx'), sy = +s.getAttribute('cy');
      s.setAttribute('cx', (pcx + (sx - pcx) * PUPIL).toFixed(1));
      s.setAttribute('cy', (pcy + (sy - pcy) * PUPIL).toFixed(1));
      s.setAttribute('r', (+s.getAttribute('r') * PUPIL).toFixed(1));
    }
    const iris = mk('g', {}), pupil = mk('g', {}), shine = mk('g', {});
    ring.setAttribute('fill', LINER);       // ขอบม่านตาเดิมสีเข้มเกือบดำ เปลี่ยนเป็นน้ำตาลอุ่นให้ละมุน
    iris.append(ring, irisEl); pupil.append(pupilEl); shine.append(...shines);
    // กรอบอัลมอนด์: หัวตาต่ำ หางตาสูง (ตาซ้ายหางอยู่ซ้าย ตาขวาหางอยู่ขวา)
    const s = i === 0 ? -1 : 1;
    // ช่องตากว้างเกือบเท่าตากลมเดิม แค่ปาดมุมให้เป็นทรงตาแมว
    const ix = cx - s * r * 1.06, iy = cy + r * 0.16;    // หัวตา
    const ox = cx + s * r * 1.12, oy = cy - r * 0.14;    // หางตา
    const top = `Q${cx - s * r * 0.1} ${cy - r * 1.62} ${ox} ${oy}`;
    const bottom = `Q${cx + s * r * 0.05} ${cy + r * 1.5} ${ix} ${iy}`;
    const id = `kk-eye-${i}`;
    const clip = mk('clipPath', { id, clipPathUnits: 'userSpaceOnUse' });
    clip.append(mk('path', { d: `M${ix} ${iy} ${top} ${bottom} Z` }));
    defs.append(clip);
    const inner = mk('g', { 'clip-path': `url(#${id})` });
    inner.append(mk('rect', { x: cx - r * 1.3, y: cy - r * 1.3, width: r * 2.6, height: r * 2.6, fill: LINER }), iris, pupil, shine);
    eye.append(inner,
      mk('path', { d: `M${ix} ${iy} ${top}`, fill: 'none', stroke: LINER, 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: 0.9 }),
      mk('path', { d: `M${ox} ${oy} ${bottom}`, fill: 'none', stroke: LINER, 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0.5 }));
    // ตาแบบยิ้ม ^ ^ ซ่อนไว้ โผล่ตอนกด
    const happy = mk('path', {
      class: 'kk-happy', d: `M${cx - r * 0.8} ${cy + r * 0.25} Q${cx} ${cy - r * 0.85} ${cx + r * 0.8} ${cy + r * 0.25}`,
      fill: 'none', stroke: '#34352a', 'stroke-width': 11, 'stroke-linecap': 'round',
    });
    eye.after(happy);
    return { iris, pupil, shine };
  });

  const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
  style.textContent = `
    .kk-happy { opacity: 0; transition: opacity .12s; }
    svg.is-happy .eye { opacity: 0; }
    svg.is-happy .kk-happy { opacity: 1; }
    .eye { transition: opacity .12s; }
    .kk-ear { transform-box: view-box; }
    .kk-ear-l { transform-origin: 122px 140px; }
    .kk-ear-r { transform-origin: 278px 140px; }
    .kk-ear-l.is-twitch { animation: kk-twitch-l .55s ease-out; }
    .kk-ear-r.is-twitch { animation: kk-twitch-r .55s ease-out; }
    @keyframes kk-twitch-l { 0%,100% { transform: rotate(0); } 18% { transform: rotate(-16deg); } 36% { transform: rotate(5deg); } 54% { transform: rotate(-9deg); } 72% { transform: rotate(2deg); } }
    @keyframes kk-twitch-r { 0%,100% { transform: rotate(0); } 18% { transform: rotate(16deg); } 36% { transform: rotate(-5deg); } 54% { transform: rotate(9deg); } 72% { transform: rotate(-2deg); } }`;
  svg.prepend(style);

  // ---- หูกระดิก ----
  // หูแต่ละข้างคือ path 2 เส้น (ขนด้านนอก ชมพูด้านใน) จับรวมเป็นกลุ่มแล้วหมุนรอบโคนหู
  const ears = [['M92 152', 'M106 138', 'kk-ear-l'], ['M308 152', 'M294 138', 'kk-ear-r']].map(([outer, inner, cls]) => {
    const paths = [...svg.querySelectorAll('path')].filter(n => { const d = n.getAttribute('d') || ''; return d.startsWith(outer) || d.startsWith(inner); });
    if (paths.length !== 2) return null;
    const g = mk('g', { class: `kk-ear ${cls}` });
    paths[0].before(g);
    g.append(...paths);
    g.addEventListener('animationend', () => g.classList.remove('is-twitch'));
    return g;
  }).filter(Boolean);
  const twitch = (which) => {
    const list = which === 'both' ? ears : [ears[which === 'r' ? 1 : 0]].filter(Boolean);
    list.forEach((g, k) => setTimeout(() => { g.classList.remove('is-twitch'); void g.getBBox(); g.classList.add('is-twitch'); }, k * 90));
  };
  // กระดิกเองเป็นระยะ บางทีข้างเดียว บางทีสองข้าง บางทีกระดิกซ้ำสองที
  let earTimer = 0;
  const earLoop = () => {
    earTimer = setTimeout(() => {
      if (!reducedMotion() && !document.hidden) {
        const r = Math.random();
        const which = r < 0.4 ? 'l' : r < 0.8 ? 'r' : 'both';
        twitch(which);
        if (Math.random() < 0.3) setTimeout(() => twitch(which), 650);
      }
      earLoop();
    }, 2500 + Math.random() * 4500);
  };
  if (ears.length) earLoop();

  svg.classList.add(...img.classList);
  svg.setAttribute('width', img.getAttribute('width'));
  svg.setAttribute('height', img.getAttribute('height'));
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', img.alt);
  svg.style.cursor = 'pointer';
  img.replaceWith(svg);

  // ---- มองตาม ----
  const vb = svg.viewBox.baseVal;
  const mid = { x: (centers[0].cx + centers[1].cx) / 2, y: (centers[0].cy + centers[1].cy) / 2 };
  let target = { x: 0, y: 0 }, now = { x: 0, y: 0 };
  let raf = 0, nap = 0, lastMove = 0, wanderAt = 0;

  // จุดบนจอ -> ทิศที่ตาควรมอง (หน่วย viewBox) ยิ่งไกลยิ่งเลื่อนเต็มที่
  function aim(clientX, clientY) {
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return;
    const sx = rect.width / vb.width;
    const ex = rect.left + (mid.x - vb.x) * sx, ey = rect.top + (mid.y - vb.y) * sx;
    const dx = clientX - ex, dy = clientY - ey;
    const dist = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, dist / 220) * MAX;
    target = { x: (dx / dist) * k, y: (dy / dist) * k * 0.8 };
    lastMove = performance.now();
    kick();
  }

  function frame(t) {
    raf = 0;
    if (!reducedMotion() && t - lastMove > IDLE_MS && t > wanderAt) {
      // กลอกตาไปจุดสุ่ม ค้างไว้สักพัก บางทีกลับมามองตรง
      const a = Math.random() * Math.PI * 2, d = Math.random() < 0.3 ? 0 : MAX * (0.4 + Math.random() * 0.6);
      target = { x: Math.cos(a) * d, y: Math.sin(a) * d * 0.7 };
      wanderAt = t + 1200 + Math.random() * 2200;
    }
    const ease = reducedMotion() ? 1 : 0.18;
    now.x += (target.x - now.x) * ease;
    now.y += (target.y - now.y) * ease;
    for (const p of parts) {
      p.pupil.setAttribute('transform', `translate(${now.x.toFixed(2)} ${now.y.toFixed(2)})`);
      p.iris.setAttribute('transform', `translate(${(now.x * 0.22).toFixed(2)} ${(now.y * 0.22).toFixed(2)})`);
      p.shine.setAttribute('transform', `translate(${(now.x * 0.75).toFixed(2)} ${(now.y * 0.75).toFixed(2)})`);
    }
    // ยังเลื่อนอยู่ก็วาดเฟรมต่อ หยุดแล้วก็พัก ค่อยปลุกอีกทีตอนถึงเวลากลอกตา (ไม่วาดทุกเฟรมทิ้งไว้เปล่า ๆ)
    if (Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.05) raf = requestAnimationFrame(frame);
    else if (!reducedMotion()) { clearTimeout(nap); nap = setTimeout(kick, Math.max(200, Math.max(wanderAt, lastMove + IDLE_MS) - t)); }
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  const onMove = (e) => aim(e.clientX, e.clientY);
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerdown', onMove, { passive: true });

  // ---- กดแล้วดีใจ ----
  let happyTimer = 0;
  const onTap = () => {
    svg.classList.add('is-happy');
    clearTimeout(happyTimer);
    happyTimer = setTimeout(() => svg.classList.remove('is-happy'), 900);
    twitch('both');
  };
  svg.addEventListener('click', onTap);

  // หยุดคำนวณตอนน้องไม่อยู่บนจอ หรือสลับแท็บ
  const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) kick(); else { cancelAnimationFrame(raf); raf = 0; clearTimeout(nap); } });
  io.observe(svg);
  lastMove = -IDLE_MS;
  kick();

  return () => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerdown', onMove);
    io.disconnect();
    clearTimeout(earTimer);
    cancelAnimationFrame(raf);
    clearTimeout(nap);
    clearTimeout(happyTimer);
  };
}
