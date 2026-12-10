// ลูบพุงรับเลขนำโชค: น้องก้าวก่ายนอนหงาย ให้ลูบพุงไปเรื่อย ๆ ลูบนานพอจะถึงจุดลุ้น 3 จุด
// แต่ละจุดน้องอาจให้เลข 0-9 หนึ่งตัว หรือไม่ให้ก็ได้ (ยิ่งจุดหลังยิ่งยาก) ได้มากสุด 3 ตัว
// นับเฉพาะเวลาที่มือขยับอยู่บนพุงจริง ๆ ลูบได้วันละรอบ เลขที่ได้เก็บไว้ทั้งวัน หลังจากนั้นลูบเล่นต่อได้แต่ไม่มีเลขเพิ่ม
// เลขมาจากการรวม: ดวงของคนนั้น (ชื่อ วันเกิด เลขวันเกิด) + วันนี้ + ดวงจันทร์คืนนี้ + ลายมือที่ลูบ (ทางที่มือลากผ่าน)
// ถ้าน้องจะให้เลข น้องจะเคลิ้มหลับแล้วฝัน (ตาขยุบขยิบ มีฟองความฝัน ภาพในฝันวนจนหยุดที่เลข) แล้วเลขค่อยลอยออกมา

import { tr } from '../i18n.js';
import { escapeHtml, todayKey, store, reducedMotion, pick } from '../util.js';
import { forName, kaokaiSays, getProfile, seededRng, birthNumber, profileName } from '../profile.js';
import { bindShare, bindInvite } from '../share.js';
import { loadPurr } from '../purr.js';
import { furStage } from '../pet-gl.js';
import { DREAMS } from '../pet-dreams.js';
import { playShow } from '../fireworks.js';
import { meaningOf, fortuneOf } from '../pet-fortune.js';

const IMG = 'img/pet/belly.webp';      // พื้นใส ตัดพื้นหลังด้วย tools/pet-cutout.py
const THUMB = 'img/pet/belly-s.webp';
// พื้นที่พุงในรูป (สัดส่วนของกว้าง/สูงรูป เป็นวงรี) ลูบนอกนี้ไม่นับ
const BELLY = { cx: 0.56, cy: 0.36, rx: 0.17, ry: 0.22 };
const STAGES = [14, 30, 48];      // วินาทีที่ต้องลูบจริงก่อนถึงจุดลุ้นแต่ละจุด (สุ่มบวกลบอีก 3 วิ)
// โหมดลองเล่น เฉพาะรันในเครื่อง (localhost/pet?demo): ลูบแป๊บเดียว ได้เลขทุกจุด เห็นฉากฝันกับพลุครบ
// เก็บแยกช่อง (petDemo) ไม่ยุ่งกับการลูบจริงของวันนี้ รีโหลดหน้าแล้วเริ่มใหม่ทุกครั้ง
// ?demo ใช้ได้เฉพาะเครื่องตัวเองกับลิงก์พรีวิวของ Cloudflare (เช่น preview.mordoo-kaokai.pages.dev) ไม่ใช่เว็บจริง
const DEMO = /^(localhost|127\.0\.0\.1|[\w-]+\.mordoo-kaokai\.pages\.dev)$/.test(location.hostname) && new URLSearchParams(location.search).has('demo');
const KEY = DEMO ? 'petDemo' : 'pet';
const CHANCE = [0.7, 0.55, 0.4];  // โอกาสได้เลขในแต่ละจุด
const RUB_SPEED = 0.22;           // ต้องขยับเร็วกว่านี้ (ความกว้างรูปต่อวินาที) ถึงนับว่ากำลังลูบ
const DREAM = { x: 0.9, y: 0.07 }; // ฟองความฝันในรูป (สัดส่วน) ลอยขึ้นจากหัวน้อง
const FACE = { x: 0.83, y: 0.6 };
// อายุดวงจันทร์ (วัน 0..29.5) นับจากเดือนดับ 6 ม.ค. 2000 ใช้บอกข้างขึ้นข้างแรมคร่าว ๆ
const moonAge = (d = new Date()) => (((d.getTime() / 864e5 - 10962.76) % 29.530588) + 29.530588) % 29.530588;

const icon = `<svg viewBox="0 0 92 112">
  <ellipse cx="46" cy="80" rx="44" ry="26" fill="#9E1F2C" stroke="#E6B54A" stroke-width="2.5"/>
  <image href="${THUMB}" x="-19" y="39" width="130" height="66" preserveAspectRatio="xMidYMid meet"/>
  <path transform="translate(0 10)" d="M46 34 C34 24 30 14 38 10 C42 8 45 11 46 14 C47 11 50 8 54 10 C62 14 58 24 46 34 Z" fill="#F58F98" stroke="#FFFAF2" stroke-width="2"/>
</svg>`;

const HAND = `<svg viewBox="0 0 80 92" aria-hidden="true">
  <g fill="#ffe2c8" stroke="#8a5a3c" stroke-width="3" stroke-linejoin="round">
    <path d="M14 40 Q10 74 32 86 L56 86 Q72 76 70 42 Z"/>
    <rect x="14" y="6" width="13" height="42" rx="6.5"/><rect x="28" y="1" width="13" height="46" rx="6.5"/>
    <rect x="42" y="3" width="13" height="44" rx="6.5"/><rect x="56" y="10" width="12" height="36" rx="6"/>
    <path d="M16 56 Q3 50 5 39 Q9 33 18 42"/>
  </g>
</svg>`;

const RUB_LINES = () => tr(
  ['ครืดดด... ครืดดด...', 'ตรงนั้นแหละเหมียว', 'ฟินนนน', 'อย่าเพิ่งหยุดนะ', 'พุงนิ่มมั้ยล่ะ', 'อีกนิด... อีกนิด...', 'น้องเคลิ้มแล้ว'],
  ['Purrr... purrr...', 'Right there, meow', 'Blisss', "Don't stop now", 'Soft, right?', 'A bit more... a bit more...', "Kaokai is melting"]);
const STOP_LINES = () => tr(
  ['หยุดทำไมเหมียว ลูบต่อสิ', 'มือหายไปไหนแล้ว', 'น้องยังไม่ฟินพอนะ'],
  ['Why did you stop? Keep going, meow', 'Where did the hand go?', "Kaokai isn't blissed out yet"]);
const MISS_LINES = () => tr(
  ['น้องฟินจนยังไม่ฝัน ลูบต่ออีกหน่อย', 'น้องเกือบหลับแล้ว ขออีกนิด', 'น้องสะดุ้งตื่นก่อนฝัน ลูบต่อนะ'],
  ['Too blissed out to dream yet. Keep rubbing', 'Almost asleep. A little more, please', 'Kaokai woke up before the dream. Keep going']);
const DONE_LINES = () => tr(
  ['วันนี้น้องฝันครบแล้ว แต่ลูบต่อได้นะ น้องชอบ', 'ครืดดด... (ลูบเล่นเฉย ๆ ก็ฟิน)'],
  ["Kaokai is done dreaming for today, but keep rubbing. Kaokai likes it", 'Purrr... (just for the bliss now)']);

function mount(el) {
  const fresh = () => ({ date: todayKey(), active: 0, digits: [], checks: 0, th: DEMO ? [4, 16, 28] : STAGES.map(s => s + Math.random() * 6 - 3), done: false, sig: 0 });
  const saved = DEMO ? null : store.get(KEY, null);
  const st = saved && saved.date === todayKey() && Array.isArray(saved.digits) ? saved : fresh();

  el.innerHTML = `
    <h1>${tr('ลูบพุงรับเลขนำโชค', 'Belly Rub Lucky Numbers')}</h1>
    <p class="hint">${tr('น้องก้าวก่ายนอนหงายรอแล้ว เอานิ้วหรือเมาส์ลูบพุงน้องไปเรื่อย ๆ ลูบนาน ๆ จนน้องฟินเคลิ้มหลับ น้องจะรวมพลังจักรวาล ภาพในฝัน และดวงของคุณ ฝันเห็นเลขนำโชคให้ จะฝันเห็นหรือไม่ก็แล้วแต่อารมณ์น้อง', 'Kaokai is lying belly-up. Rub that tummy with your finger or mouse until Kaokai drifts off. Kaokai mixes cosmic energy, dream visions and your own fortune, and may dream up a lucky number for you, or may not.')}</p>
    <div class="pt-stage">
      <div class="pt-cat"><img src="${IMG}" alt="${tr('น้องก้าวก่ายนอนหงายโชว์พุง หลับตาฟิน', 'Kaokai lying belly-up, eyes closed in bliss')}" draggable="false" width="1200" height="612"></div>
      <div class="pt-glow" aria-hidden="true"></div>
      <div class="pt-fx" aria-hidden="true"></div>
      <div class="pt-hand" aria-hidden="true">${HAND}</div>
    </div>
    <div class="pt-meter" role="progressbar" aria-label="${tr('ความฟินของน้อง', "Kaokai's bliss")}" aria-valuemin="0" aria-valuemax="100"><span></span></div>
    <p class="pt-status" role="status" aria-live="polite"></p>
    <div class="pt-slots" aria-label="${tr('เลขนำโชคที่น้องฝันเห็น', 'Lucky numbers Kaokai dreamed')}">${'<span class="pt-slot"></span>'.repeat(3)}</div>
    <div class="pt-tools"><button class="pt-sound" type="button" aria-pressed="false"></button></div>
    <p class="pt-sound-hint" hidden>${tr('เสียงครืดคราดจะดังตอนลูบพุงน้อง ถ้าไม่ได้ยิน ลองเพิ่มเสียงเครื่องหรือปิดโหมดเงียบ', 'The purring plays while you rub. Can’t hear it? Turn up the volume or switch off silent mode.')}</p>
    <div class="pt-result"></div>
    <p class="wp-note">${tr('เลขนำโชคจากน้องไว้เป็นกำลังใจและความสนุก ไม่ได้ทำนายอะไรจริงจัง', 'Lucky numbers are for fun and good vibes, not real predictions.')}</p>
    <div class="pt-invite"></div>`;

  const stage = el.querySelector('.pt-stage');
  stage.style.setProperty('--bx', `${BELLY.cx * 100}%`);
  stage.style.setProperty('--by', `${BELLY.cy * 100}%`);
  const img = stage.querySelector('img');
  const hand = stage.querySelector('.pt-hand');
  const fx = stage.querySelector('.pt-fx');
  const glow = stage.querySelector('.pt-glow');
  const meter = el.querySelector('.pt-meter');
  const bar = meter.querySelector('span');
  const status = el.querySelector('.pt-status');
  const slots = [...el.querySelectorAll('.pt-slot')];
  const result = el.querySelector('.pt-result');
  const soundBtn = el.querySelector('.pt-sound');

  const say = (t) => { status.textContent = t; };
  const progress = () => Math.min(1, st.active / st.th[2]);
  const paintMeter = () => {
    const p = st.done ? 1 : progress();
    bar.style.width = `${(p * 100).toFixed(1)}%`;
    meter.setAttribute('aria-valuenow', Math.round(p * 100));
  };
  const paintSlots = () => slots.forEach((s, k) => {
    const d = st.digits[k];
    s.textContent = d ?? '';
    s.classList.toggle('is-on', d != null);
    s.classList.toggle('is-empty', st.done && d == null);
  });

  // ---- เสียงครืดคราด: เสียงแมวจริงวนลูป (js/purr.js) ดังตามความฟิน ----
  // ปุ่มเป็นสวิตช์: ไอคอนลำโพง + ป้ายสถานะ เปิด/ปิด ชัด ๆ (เปิดอยู่ปุ่มเป็นสีทอง)
  // ตอนเปิด/โหลดเสร็จ น้องครางให้ฟังแป๊บหนึ่ง จะได้รู้ว่าเสียงใช้ได้ (ปกติดังเฉพาะตอนลูบ)
  let ac = null, purrGain = null, soundOn = false, soundReady = false, previewUntil = 0;
  const SPK = '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>';
  const ICON_ON = `<svg viewBox="0 0 24 24" aria-hidden="true">${SPK}<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
  const ICON_OFF = `<svg viewBox="0 0 24 24" aria-hidden="true">${SPK}<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  const soundHint = el.querySelector('.pt-sound-hint');
  const paintSound = () => {
    const state = !soundOn ? tr('ปิด', 'Off') : soundReady ? tr('เปิด', 'On') : tr('กำลังโหลด', 'Loading');
    soundBtn.innerHTML = `${soundOn ? ICON_ON : ICON_OFF}<span>${tr('เสียงครืดคราด', 'Purring')}</span><b>${state}</b>`;
    soundBtn.classList.toggle('is-on', soundOn);
    soundBtn.setAttribute('aria-pressed', String(soundOn));
    soundHint.hidden = !soundOn;
  };
  const previewPurr = () => {
    if (!purrGain || !soundReady) return;
    previewUntil = performance.now() + 1600;
    const t0 = ac.currentTime;
    purrGain.gain.cancelScheduledValues(t0);
    purrGain.gain.setTargetAtTime(0.55, t0, 0.08);
    purrGain.gain.setTargetAtTime(purr * 0.7, t0 + 1.3, 0.3);
  };
  // เบราว์เซอร์มักพักเสียงเองตอนสลับแอป/แท็บ ต้องปลุกใหม่ตอนผู้ใช้แตะ
  const wakeAudio = () => { if (soundOn && ac && ac.state !== 'running' && ac.state !== 'closed') ac.resume().catch(() => {}); };
  function startAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    // iPhone: ให้เสียงดังแม้เปิดโหมดเงียบ (Safari 16.4+) ไม่งั้นเสียงจากหน้าเว็บแบบนี้จะเงียบตามสวิตช์
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* ไม่รองรับก็ข้าม */ }
    ac = new AC();
    purrGain = ac.createGain(); purrGain.gain.value = 0;
    purrGain.connect(ac.destination);
    // โหลดเสียงจริงตอนเปิดเสียงครั้งแรกเท่านั้น (~900 KB) คนที่ไม่เปิดเสียงไม่ต้องโหลด
    loadPurr(ac).then((buf) => {
      if (ac.state === 'closed') return;
      const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
      src.connect(purrGain); src.start();
      soundReady = true;
      paintSound();
      if (soundOn) previewPurr();
    });
    return true;
  }
  soundBtn.addEventListener('click', () => {
    soundOn = !soundOn;
    if (soundOn && !ac && !startAudio()) soundOn = false;
    if (ac) (soundOn ? ac.resume() : ac.suspend());
    if (soundOn) previewPurr();
    store.set('petSound', soundOn);
    paintSound();
  });
  soundOn = false; // เบราว์เซอร์ไม่ให้เปิดเสียงเองก่อนผู้ใช้แตะ จะเปิดให้ตอนแตะครั้งแรกถ้าเคยเปิดไว้
  const wantSound = store.get('petSound', false);
  paintSound();

  // ---- เอฟเฟกต์ ----
  const spawn = (cls, html, x, y) => {
    if (reducedMotion()) return;
    const n = document.createElement('span');
    n.className = cls;
    n.innerHTML = html;
    n.style.left = `${x}px`; n.style.top = `${y}px`;
    n.style.setProperty('--dx', `${(Math.random() * 60 - 30).toFixed(0)}px`);
    fx.append(n);
    n.addEventListener('animationend', () => n.remove());
  };
  const heart = '<svg viewBox="0 0 24 22"><path d="M12 21 C4 15 0 11 0 6 C0 2.5 2.8 0 6 0 C8.4 0 10.6 1.4 12 3.4 C13.4 1.4 15.6 0 18 0 C21.2 0 24 2.5 24 6 C24 11 20 15 12 21 Z" fill="#F58F98" stroke="#fff" stroke-width="1.5"/></svg>';

  // จุดในรูป (สัดส่วน) เป็นพิกัดในเวที
  const at = (u, v) => {
    const r = img.getBoundingClientRect();
    const sr = stage.getBoundingClientRect();
    return [r.left - sr.left + u * r.width, r.top - sr.top + v * r.height];
  };
  function reveal(d, from = BELLY) {
    const [x, y] = at(from.cx ?? from.x, from.cy ?? from.y);
    const n = document.createElement('span');
    n.className = 'pt-num';
    n.textContent = d;
    n.style.left = `${x}px`; n.style.top = `${y}px`;
    fx.append(n);
    n.addEventListener('animationend', () => n.remove());
    setTimeout(paintSlots, reducedMotion() ? 0 : 900);
  }

  // เลขของจุดลุ้นที่ i: รวมดวงของคน + วันนี้ + ดวงจันทร์ + ลายมือที่ลูบ เป็นเมล็ดสุ่มเดียวกัน
  function divine(i) {
    const p = getProfile();
    const who = p ? `${(p.name || '').toLowerCase()}|${p.birth || ''}|${birthNumber(p.birth) || ''}` : '';
    const rng = seededRng(`${who}|${todayKey()}|${Math.floor(moonAge())}|${st.sig}|${i}`);
    return (DEMO || rng() < CHANCE[i]) ? Math.floor(rng() * 10) : null;
  }

  // น้องฝัน: ตาขยุบขยิบ ฟองความฝันลอยขึ้น ภาพในฝันวนเร็วแล้วช้าลงจนหยุดที่เลข แล้วเลขลอยออกมาลงช่อง
  const timers = [];
  let dreaming = false; // ระหว่างฝันไม่ขึ้นข้อความลูบปกติ จะได้ไม่ทับข้อความฝัน
  const later = (ms, f) => timers.push(setTimeout(f, ms));
  function dreamOf(d) {
    if (reducedMotion()) { reveal(d); say(tr(`น้องฝันเห็นเลขนำโชค ${d}!`, `Kaokai dreamed of a lucky ${d}!`)); return 0; }
    const n = profileName();
    say(n ? tr(`น้องเคลิ้มหลับ... กำลังฝันถึงดวงของ${n}`, `Kaokai drifts off... dreaming of ${n}'s fortune`) : tr('น้องเคลิ้มหลับ... กำลังฝันถึงดวงคุณ', 'Kaokai drifts off... dreaming of your fortune'));
    fur?.setDream(true);
    dreaming = true;
    stage.classList.add('is-dream');
    const [fx0, fy0] = at(FACE.x, FACE.y);
    const [bx, by] = at(DREAM.x, DREAM.y);
    const b = document.createElement('div');
    b.className = 'pt-dream';
    b.innerHTML = [0.3, 0.62].map(k => `<i class="pt-dot" style="left:${fx0 + (bx - fx0) * k}px;top:${fy0 + (by - fy0) * k}px;--k:${k}"></i>`).join('')
      + `<div class="pt-cloud" style="left:${bx}px;top:${by}px"><span class="pt-vision"></span></div>`;
    fx.append(b);
    const vis = b.querySelector('.pt-vision');
    // ภาพในฝันวนประมาณ 6 วินาที: ของที่แมวคิดถึงหลายหมวด ปนกับเลขพร่า ๆ เปลี่ยนเร็วแล้วค่อย ๆ ช้าลง
    // ข้อความบอกว่าน้องฝันเห็นอะไรอยู่ เปลี่ยนทุกราว 1.4 วินาที
    let tt = 600, gap = 170, lastPic = null, lastSaid = 0;
    const order = [...DREAMS].sort(() => Math.random() - 0.5);
    let k = 0;
    while (tt < 6200) {
      const at0 = tt;
      later(tt, () => {
        if (Math.random() < 0.72) {
          const v = order[k++ % order.length];
          lastPic = v;
          vis.innerHTML = v[2]; vis.dataset.kind = 'pic';
          vis.style.animation = 'none'; void vis.offsetWidth; vis.style.animation = '';
          if (at0 - lastSaid > 1400) { lastSaid = at0; say(tr(`น้องละเมอ... ฝันเห็น${v[0]}`, `Kaokai mumbles... dreaming of ${v[1]}`)); }
        } else {
          vis.textContent = String(Math.floor(Math.random() * 10)); vis.dataset.kind = 'num';
        }
      });
      tt += gap; gap *= 1.045;
    }
    later(6500, () => {
      vis.textContent = d; vis.dataset.kind = 'num'; b.classList.add('is-clear');
      say(tr(`น้องฝันเห็นเลขนำโชค ${d}!`, `Kaokai dreamed of a lucky ${d}!`));
    });
    later(7800, () => { b.classList.add('is-out'); reveal(d, DREAM); fur?.setDream(false); stage.classList.remove('is-dream'); });
    later(9500, () => { dreaming = false; });
    later(8500, () => b.remove());
    return 7800;
  }

  function checkpoint() {
    const i = st.checks;
    st.checks += 1;
    const d = divine(i);
    let wait = 0;
    if (d != null) {
      st.digits.push(d);
      wait = dreamOf(d);
    } else {
      say(pick(MISS_LINES()));
    }
    if (st.checks >= 3) {
      st.done = true;
      const all3 = st.digits.length === 3;
      later(reducedMotion() ? 0 : wait + 1800, () => { paintSlots(); showResult(true); if (all3) party(); });
    }
    store.set(KEY, st);
    paintMeter();
  }

  // บอกว่าเลขมาจากอะไรบ้าง: ดวงจันทร์คืนนี้ ดวงของคน (ถ้าบันทึกไว้) ภาพฝัน และมือที่ลูบ
  function sources() {
    const p = getProfile();
    const wax = moonAge() < 14.77;
    const parts = [
      tr(`พลังจักรวาลคืน${wax ? 'ข้างขึ้น' : 'ข้างแรม'}`, `cosmic energy from the ${wax ? 'waxing' : 'waning'} moon`),
      p && (p.name || p.birth) ? tr(`ดวงของ${p.name || 'คุณ'}`, p.name ? `${p.name}'s fortune` : 'your fortune') : null,
      tr('ภาพในฝันของน้อง', "Kaokai's dream visions"),
      tr('พลังจากมือที่ลูบ', 'the energy of your rubbing hand'),
    ].filter(Boolean);
    const last = parts.pop();
    return tr(`${parts.join(' ')} และ${last}`, `${parts.join(', ')} and ${last}`);
  }

  // ได้เลขครบ 3 ตัว: จุดพลุเต็มจอ ปังพร้อมกันสามลูก พร้อมข้อความยินดี (ลดการเคลื่อนไหวไว้ เห็นแค่ข้อความ)
  let partyBox = null;
  function party() {
    if (partyBox) return;
    const box = partyBox = document.createElement('div');
    box.className = 'fx-party is-light';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = `<canvas></canvas><p class="fx-party-text">${tr(`ปัง! เลขนำโชคครบสามเลข<br>${st.digits.join(' ')}`, `Bang! All three lucky numbers<br>${st.digits.join(' ')}`)}</p>`;
    document.body.append(box);
    requestAnimationFrame(() => box.classList.add('is-on'));
    const text = box.querySelector('.fx-party-text');
    const finish = () => { box.classList.remove('is-on'); later(900, () => { box.remove(); partyBox = null; }); };
    say(tr('ยินดีด้วย! น้องฝันเห็นเลขนำโชคครบสามเลขเลย', 'Congratulations! Kaokai dreamed all three lucky numbers'));
    if (reducedMotion()) { text.classList.add('is-on'); later(3000, finish); return; }
    stopParty = playShow(box.querySelector('canvas'), { short: true, onFirstBurst: () => text.classList.add('is-on'), onEnd: finish });
  }
  let stopParty = null;

  function showResult(scroll) {
    const ds = st.digits;
    const num = ds.join('');
    const p = getProfile();
    const personal = !!(p && (p.name || p.birth));
    result.innerHTML = ds.length ? `
      <article class="slip pt-card is-open">
        <p class="pt-card-head">${tr('เลขนำโชควันนี้จากน้อง', "Today's lucky numbers from Kaokai")}</p>
        <div class="pt-card-num">${ds.map(d => `<span>${d}</span>`).join('')}</div>
        <ul class="pt-meanings">${ds.map(d => { const [h, t] = meaningOf(d); return `<li><b>${d}</b><span><strong>${escapeHtml(h)}</strong> ${escapeHtml(t)}</span></li>`; }).join('')}</ul>
        <p class="pt-fortune">${escapeHtml(fortuneOf(ds))}</p>
        <p class="slip-cat">${escapeHtml(kaokaiSays())} ${tr(`ลูบพุงจนฟินขนาดนี้ น้องฝันเห็นเลขนำโชค${ds.length === 3 ? 'ครบสามเลขเลย' : ` ${ds.length} เลข`} พรุ่งนี้มาลูบใหม่ เผื่อน้องฝันเห็นมากกว่านี้เหมียว`, `A rub like that, and Kaokai dreamed ${ds.length === 3 ? 'all three lucky numbers' : ds.length === 1 ? 'one lucky number' : 'two lucky numbers'}. Come back tomorrow and Kaokai may dream even more, meow.`)}</p>
        <p class="pt-card-src">${escapeHtml(tr(`น้องฝันเห็นเลขนี้จาก${sources()}`, `Kaokai dreamed these numbers from ${sources()}.`))}</p>
        ${personal ? '' : `<p class="pt-card-src">${tr('บันทึกชื่อกับวันเกิดที่หน้าแรก พรุ่งนี้น้องจะฝันถึงดวงคุณโดยเฉพาะ', 'Save your name and birthday on the home page, and tomorrow Kaokai will dream of your fortune.')}</p>`}
      </article>` : `
      <article class="slip pt-card is-open">
        <p class="pt-card-head">${tr('วันนี้น้องไม่ได้ฝันเห็นเลข', 'No lucky numbers today')}</p>
        <p class="pt-fortune">${escapeHtml(fortuneOf([]))}</p>
        <p class="slip-cat">${escapeHtml(kaokaiSays())} ${tr('พรุ่งนี้มาลูบใหม่นะ เผื่อน้องฝันเห็นเลขนำโชคให้', 'Come back tomorrow for another rub, and Kaokai may dream a lucky number for you.')}</p>
      </article>`;
    paintInvite();
    if (ds.length) {
      // รูปขนาดสตอรี่ใช้ปุ่ม Instagram ในแถวของกล่องชวนเพื่อน หน้านี้เลยมีแถวแชร์แถวเดียว
      const inv = el.querySelector('.pt-invite');
      bindShare(null, inv.querySelector('.invite-status'), () => ({
        compact: true,
        hero: { src: IMG, w: 560, h: 286 },
        heading: forName('เลขนำโชคจากน้องก้าวก่าย', 'Lucky Numbers from Kaokai'),
        title: num,
        rows: [
          ...ds.map(d => { const [h, t] = meaningOf(d); return { label: `${tr('เลข', 'Number')} ${d}: ${h}`, text: t }; }),
          { label: tr('คำทำนายวันนี้', "Today's fortune"), text: fortuneOf(ds) },
        ],
        note: `${kaokaiSays()} ${tr('มาลูบพุงน้องบ้างนะ เผื่อน้องฝันเห็นเลขนำโชคให้', 'come rub my belly too, maybe I will dream a lucky number for you.')}`,
      }), 'kaokai-belly-rub.png', tr(`ลูบพุงน้องก้าวก่ายจนน้องฝันเห็นเลขนำโชค ${num}`, `I rubbed Kaokai's belly and Kaokai dreamed my lucky numbers: ${num}`), { igInto: inv.querySelector('.social') });
    }
    if (scroll) result.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }

  // ---- จับการลูบ ----
  let prev = null, moved = 0, speed = 0, purr = 0, raf = 0, last = 0;
  let lastHeart = 0, lastLine = 0, rubbedOnce = false, saidStop = true, lastSave = 0;
  const inBelly = (x, y) => ((x - BELLY.cx) / BELLY.rx) ** 2 + ((y - BELLY.cy) / BELLY.ry) ** 2 <= 1;

  function onMove(e) {
    // มือกับหัวใจวางตามกรอบเวที ส่วนการนับลูบเทียบกับตัวรูปแมว
    const r = img.getBoundingClientRect();
    const sr = stage.getBoundingClientRect();
    const px = e.clientX - sr.left, py = e.clientY - sr.top;
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    const tilt = prev ? Math.max(-18, Math.min(18, (x - prev.x) * 900)) : 0;
    hand.style.transform = `translate(${px}px, ${py}px) rotate(${tilt.toFixed(1)}deg)`;
    hand.classList.add('is-on');
    if (prev && inBelly(x, y)) {
      moved += Math.hypot(x - prev.x, (y - prev.y) * r.height / r.width);
      // ลายมือที่ลูบ: เก็บทางที่มือลากผ่านเป็นตัวเลขเดียว ใช้รวมเป็นเมล็ดของเลข
      if (!st.done) st.sig = (Math.imul(st.sig || 0, 31) + Math.round(x * 997) * 7 + Math.round(y * 991)) >>> 0;
    }
    if (prev && fur && x > 0 && x < 1 && y > 0 && y < 1) fur.rub(x, y, x - prev.x, y - prev.y);
    prev = { x, y, px, py };
    // เริ่มลูปใหม่ถ้ายังไม่วิ่ง หรือค้าง (แท็บถูกซ่อนแล้ว rAF ไม่ทำงาน)
    if (!raf || performance.now() - last > 500) { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(tick); }
  }
  function onDown(e) {
    if (wantSound && !soundOn && !ac) { soundOn = startAudio(); paintSound(); }
    wakeAudio();
    onMove(e);
  }
  function onLeave() { prev = null; hand.classList.remove('is-on'); }

  function tick(t) {
    const dt = Math.min(0.1, Math.max(0.001, (t - last) / 1000));
    last = t;
    speed = speed * 0.85 + (moved / dt) * 0.15;
    moved = 0;
    const rubbing = speed > RUB_SPEED && speed < 12;
    purr += ((rubbing ? 1 : 0) - purr) * (rubbing ? 0.04 : 0.025);

    if (rubbing) {
      rubbedOnce = true; saidStop = false;
      if (!st.done) {
        st.active += dt;
        if (st.checks < 3 && st.active >= st.th[st.checks]) checkpoint();
        if (t - lastSave > 2000) { store.set(KEY, st); lastSave = t; }
        paintMeter();
      }
      if (prev && t - lastHeart > 380) { spawn('pt-heart', heart, prev.px, prev.py); lastHeart = t; }
      if (!dreaming && t - lastLine > 2800) { say(st.done ? pick(DONE_LINES()) : pick(RUB_LINES())); lastLine = t; }
    } else if (!dreaming && rubbedOnce && !saidStop && purr < 0.25) {
      saidStop = true;
      if (!st.done) say(pick(STOP_LINES()));
    }
    stage.classList.toggle('is-purr', purr > 0.3);
    glow.style.opacity = (purr * (0.25 + 0.75 * (st.done ? 1 : progress()))).toFixed(3);
    fur?.setPurr(purr);
    if (purrGain && t > previewUntil) purrGain.gain.setTargetAtTime(purr * 0.7, ac.currentTime, 0.15);

    raf = (purr > 0.01 || speed > 0.01) ? requestAnimationFrame(tick) : 0;
  }

  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerdown', onDown);
  stage.addEventListener('pointerleave', onLeave);
  stage.addEventListener('pointercancel', onLeave);

  // ทำให้รูปขยับได้ (ขนลู่ หูกระดิก หายใจ) ถ้าเครื่องรองรับ ไม่งั้นใช้รูปนิ่ง
  let fur = null;
  const startFur = () => { if (!fur && img.isConnected && img.naturalWidth) fur = furStage(img); };
  if (!reducedMotion()) { if (img.complete) startFur(); else img.addEventListener('load', startFur, { once: true }); }

  // ชวนเพื่อนมาลูบ: ที่แชร์มีที่เดียว (ได้เลขแล้วปุ่ม Instagram มาอยู่ในแถวนี้ด้วย) พรีวิวลิงก์เป็นรูปน้องนอนหงาย (og-pet.jpg ตั้งใน functions/_middleware.js)
  // ได้เลขแล้ว ข้อความที่แชร์จะอวดเลขของตัวเองไปด้วย
  function paintInvite() {
    const num = st.digits.join(' ');
    bindInvite(el.querySelector('.pt-invite'), {
      heading: tr('ชวนเพื่อนมาลูบพุง', 'Invite friends for a belly rub'),
      lead: tr('น้องก้าวก่ายชอบให้ลูบหลายมือ ส่งไปชวนเพื่อนมารับเลขนำโชคด้วยกัน', 'Kaokai loves more hands. Send the link so friends can get lucky numbers too.'),
      text: num
        ? tr(`น้องก้าวก่ายฝันเห็นเลขนำโชคของเรา ${num} มาลูบพุงน้องกัน เผื่อน้องฝันเห็นของเธอบ้าง`, `Kaokai dreamed my lucky numbers: ${num}. Come rub Kaokai's belly and see what Kaokai dreams for you.`)
        : tr('มาลูบพุงน้องก้าวก่ายกัน ลูบนาน ๆ จนน้องฟิน แล้วน้องจะฝันเห็นเลขนำโชคให้', 'Come rub Kaokai’s belly. Rub long enough and Kaokai may dream up a lucky number for you.'),
      button: tr('ชวนเพื่อนมาลูบ', 'Invite friends'),
    });
  }
  paintInvite();

  paintMeter();
  paintSlots();
  if (st.done) { showResult(false); say(pick(DONE_LINES())); }
  else if (st.active > 0) say(tr('ลูบต่อจากเมื่อกี้ได้เลย น้องยังจำความฟินได้', 'Pick up where you left off. Kaokai still remembers the bliss.'));

  return () => {
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    stopParty?.(); partyBox?.remove();
    fur?.destroy();
    if (!st.done) store.set(KEY, st);
    if (ac) ac.close();
  };
}

export default { id: 'pet', name: () => tr('ลูบพุงรับเลขนำโชค', 'Belly rub lucky numbers'), blurb: () => tr('ลูบจนน้องฟิน แล้วน้องฝันเห็นเลขนำโชค', 'Rub until Kaokai dreams up lucky numbers'), icon, mount };
