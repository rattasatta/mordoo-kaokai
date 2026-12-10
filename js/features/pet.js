// ลูบพุงขอเลข: น้องก้าวก่ายนอนหงาย ให้ลูบพุงไปเรื่อย ๆ ลูบนานพอจะถึงจุดลุ้น 3 จุด
// แต่ละจุดน้องอาจให้เลข 0-9 หนึ่งตัว หรือไม่ให้ก็ได้ (ยิ่งจุดหลังยิ่งยาก) ได้มากสุด 3 ตัว
// นับเฉพาะเวลาที่มือขยับอยู่บนพุงจริง ๆ ลูบได้วันละรอบ เลขที่ได้เก็บไว้ทั้งวัน หลังจากนั้นลูบเล่นต่อได้แต่ไม่มีเลขเพิ่ม

import { tr } from '../i18n.js';
import { escapeHtml, todayKey, store, reducedMotion, pick } from '../util.js';
import { forName, kaokaiSays } from '../profile.js';
import { bindShare, bindInvite } from '../share.js';
import { loadPurr } from '../purr.js';
import { furStage } from '../pet-gl.js';

const IMG = 'img/pet/belly.webp';      // พื้นใส ตัดพื้นหลังด้วย tools/pet-cutout.py
const THUMB = 'img/pet/belly-s.webp';
// พื้นที่พุงในรูป (สัดส่วนของกว้าง/สูงรูป เป็นวงรี) ลูบนอกนี้ไม่นับ
const BELLY = { cx: 0.56, cy: 0.36, rx: 0.17, ry: 0.22 };
const STAGES = [14, 30, 48];      // วินาทีที่ต้องลูบจริงก่อนถึงจุดลุ้นแต่ละจุด (สุ่มบวกลบอีก 3 วิ)
const CHANCE = [0.7, 0.55, 0.4];  // โอกาสได้เลขในแต่ละจุด
const RUB_SPEED = 0.22;           // ต้องขยับเร็วกว่านี้ (ความกว้างรูปต่อวินาที) ถึงนับว่ากำลังลูบ

const icon = `<svg viewBox="0 0 92 112">
  <ellipse cx="46" cy="80" rx="44" ry="26" fill="#9E1F2C" stroke="#E6B54A" stroke-width="2.5"/>
  <image href="${THUMB}" x="2" y="55" width="88" height="45" preserveAspectRatio="xMidYMid meet"/>
  <path d="M46 34 C34 24 30 14 38 10 C42 8 45 11 46 14 C47 11 50 8 54 10 C62 14 58 24 46 34 Z" fill="#F58F98" stroke="#FFFAF2" stroke-width="2"/>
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
  ['น้องฟินจนลืมให้เลข ลูบต่ออีกหน่อย', 'เลขยังไม่ยอมออกมา น้องขออีก', 'เกือบได้แล้ว แต่น้องเปลี่ยนใจ ลูบต่อ'],
  ['Too blissed out to give a number. Keep rubbing', "The number won't come out yet. More, please", 'Almost! Kaokai had second thoughts. Keep going']);
const DONE_LINES = () => tr(
  ['วันนี้เลขหมดแล้ว แต่ลูบต่อได้นะ น้องชอบ', 'ครืดดด... (ลูบเล่นเฉย ๆ ก็ฟิน)'],
  ["No more numbers today, but keep rubbing. Kaokai likes it", 'Purrr... (just for the bliss now)']);

function mount(el) {
  const fresh = () => ({ date: todayKey(), active: 0, digits: [], checks: 0, th: STAGES.map(s => s + Math.random() * 6 - 3), done: false });
  const saved = store.get('pet', null);
  const st = saved && saved.date === todayKey() && Array.isArray(saved.digits) ? saved : fresh();

  el.innerHTML = `
    <h1>${tr('ลูบพุงขอเลข', 'Belly Rub Numbers')}</h1>
    <p class="hint">${tr('น้องก้าวก่ายนอนหงายรอแล้ว เอานิ้วหรือเมาส์ลูบพุงน้องไปเรื่อย ๆ ลูบนาน ๆ จนน้องฟิน เผื่อน้องใจดีให้เลข จะให้หรือไม่ให้ก็แล้วแต่อารมณ์น้อง', 'Kaokai is lying belly-up. Rub that tummy with your finger or mouse, and keep going until Kaokai is blissed out. A generous Kaokai may give you a number, or may not.')}</p>
    <div class="pt-stage">
      <div class="pt-cat"><img src="${IMG}" alt="${tr('น้องก้าวก่ายนอนหงายโชว์พุง หลับตาฟิน', 'Kaokai lying belly-up, eyes closed in bliss')}" draggable="false" width="1200" height="612"></div>
      <div class="pt-glow" aria-hidden="true"></div>
      <div class="pt-fx" aria-hidden="true"></div>
      <div class="pt-hand" aria-hidden="true">${HAND}</div>
    </div>
    <div class="pt-meter" role="progressbar" aria-label="${tr('ความฟินของน้อง', "Kaokai's bliss")}" aria-valuemin="0" aria-valuemax="100"><span></span></div>
    <p class="pt-status" role="status" aria-live="polite"></p>
    <div class="pt-slots" aria-label="${tr('เลขที่น้องให้', 'Numbers from Kaokai')}">${'<span class="pt-slot"></span>'.repeat(3)}</div>
    <div class="pt-tools"><button class="btn-quiet pt-sound" type="button" aria-pressed="false"></button></div>
    <div class="pt-result"></div>
    <p class="wp-note">${tr('เลขจากการลูบพุงไว้ลุ้นกันสนุก ๆ ไม่ใช่เลขเด็ด', 'Belly-rub numbers are just for fun, not a betting tip.')}</p>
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
  let ac = null, purrGain = null, soundOn = false;
  const paintSound = () => {
    soundBtn.textContent = soundOn ? tr('ปิดเสียงครืดคราด', 'Turn purring off') : tr('เปิดเสียงครืดคราด', 'Turn purring on');
    soundBtn.setAttribute('aria-pressed', String(soundOn));
  };
  function startAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ac = new AC();
    purrGain = ac.createGain(); purrGain.gain.value = 0;
    purrGain.connect(ac.destination);
    // โหลดเสียงจริงตอนเปิดเสียงครั้งแรกเท่านั้น (~900 KB) คนที่ไม่เปิดเสียงไม่ต้องโหลด
    loadPurr(ac).then((buf) => {
      if (ac.state === 'closed') return;
      const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
      src.connect(purrGain); src.start();
    });
    return true;
  }
  soundBtn.addEventListener('click', () => {
    soundOn = !soundOn;
    if (soundOn && !ac && !startAudio()) soundOn = false;
    if (ac) (soundOn ? ac.resume() : ac.suspend());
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

  function reveal(d) {
    const r = img.getBoundingClientRect();
    const sr = stage.getBoundingClientRect();
    const n = document.createElement('span');
    n.className = 'pt-num';
    n.textContent = d;
    n.style.left = `${r.left - sr.left + BELLY.cx * r.width}px`; n.style.top = `${r.top - sr.top + BELLY.cy * r.height}px`;
    fx.append(n);
    n.addEventListener('animationend', () => n.remove());
    setTimeout(paintSlots, reducedMotion() ? 0 : 900);
  }

  function checkpoint() {
    const i = st.checks;
    st.checks += 1;
    if (Math.random() < CHANCE[i]) {
      const d = Math.floor(Math.random() * 10);
      st.digits.push(d);
      reveal(d);
      say(tr(`พุงน้องเรืองแสง... ได้เลข ${d}!`, `Kaokai's tummy glows... it's a ${d}!`));
    } else {
      say(pick(MISS_LINES()));
    }
    if (st.checks >= 3) {
      st.done = true;
      setTimeout(() => { paintSlots(); showResult(true); }, reducedMotion() ? 0 : 1800);
    }
    store.set('pet', st);
    paintMeter();
  }

  function showResult(scroll) {
    const ds = st.digits;
    const num = ds.join('');
    result.innerHTML = ds.length ? `
      <article class="slip pt-card is-open">
        <p class="pt-card-head">${tr('เลขที่น้องให้วันนี้', "Today's numbers from Kaokai")}</p>
        <div class="pt-card-num">${ds.map(d => `<span>${d}</span>`).join('')}</div>
        <p class="slip-cat">${escapeHtml(kaokaiSays())} ${tr(`ลูบพุงจนฟินขนาดนี้ น้องให้${ds.length === 3 ? 'ครบสามตัวเลย' : ` ${ds.length} ตัวพอนะ`} พรุ่งนี้มาลูบใหม่ เผื่อน้องใจดีกว่านี้เหมียว`, `A rub like that earned you ${ds.length === 3 ? 'all three' : ds.length === 1 ? 'one number' : 'two numbers'}. Come back tomorrow and Kaokai may be even more generous, meow.`)}</p>
      </article>
      <div class="actions"><button class="btn" type="button" data-save></button></div>
      <p class="hint save-status" role="status"></p>` : `
      <article class="slip pt-card is-open">
        <p class="pt-card-head">${tr('วันนี้น้องไม่ให้เลข', 'No numbers today')}</p>
        <p class="slip-cat">${escapeHtml(kaokaiSays())} ${tr('วันนี้ฟินอย่างเดียว ไม่ยอมให้เลขเลยเหมียว พรุ่งนี้มาลูบใหม่นะ', 'Today was pure bliss, no numbers at all, meow. Come back tomorrow for another rub.')}</p>
      </article>`;
    if (ds.length) {
      bindShare(result.querySelector('[data-save]'), result.querySelector('.save-status'), () => ({
        heading: forName('ลูบพุงขอเลข', 'Belly Rub Numbers'),
        title: num,
        rows: [{ label: tr('ได้มาจาก', 'Earned by'), text: tr(`ลูบพุงน้องก้าวก่ายนาน ${Math.round(st.active)} วินาที จนน้องฟินแล้วให้เลข`, `Rubbing Kaokai's belly for ${Math.round(st.active)} seconds until Kaokai gave these numbers`) }],
        note: `${kaokaiSays()} ${tr('มาลูบพุงน้องบ้างนะ เผื่อน้องให้เลข', 'come rub my belly too, maybe I will give you a number.')}`,
      }), 'kaokai-belly-rub.png', tr(`ลูบพุงน้องก้าวก่ายจนได้เลข ${num}`, `I rubbed Kaokai's belly and got ${num}`));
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
    if (prev && inBelly(x, y)) moved += Math.hypot(x - prev.x, (y - prev.y) * r.height / r.width);
    if (prev && fur && x > 0 && x < 1 && y > 0 && y < 1) fur.rub(x, y, x - prev.x, y - prev.y);
    prev = { x, y, px, py };
    // เริ่มลูปใหม่ถ้ายังไม่วิ่ง หรือค้าง (แท็บถูกซ่อนแล้ว rAF ไม่ทำงาน)
    if (!raf || performance.now() - last > 500) { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(tick); }
  }
  function onDown(e) {
    if (wantSound && !soundOn && !ac) { soundOn = startAudio(); paintSound(); }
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
        if (t - lastSave > 2000) { store.set('pet', st); lastSave = t; }
        paintMeter();
      }
      if (prev && t - lastHeart > 380) { spawn('pt-heart', heart, prev.px, prev.py); lastHeart = t; }
      if (t - lastLine > 2800) { say(st.done ? pick(DONE_LINES()) : pick(RUB_LINES())); lastLine = t; }
    } else if (rubbedOnce && !saidStop && purr < 0.25) {
      saidStop = true;
      if (!st.done) say(pick(STOP_LINES()));
    }
    stage.classList.toggle('is-purr', purr > 0.3);
    glow.style.opacity = (purr * (0.25 + 0.75 * (st.done ? 1 : progress()))).toFixed(3);
    fur?.setPurr(purr);
    if (purrGain) purrGain.gain.setTargetAtTime(purr * 0.7, ac.currentTime, 0.15);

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

  // ชวนเพื่อนมาลูบ: แชร์ลิงก์หน้านี้ พรีวิวลิงก์เป็นรูปน้องนอนหงาย (og-pet.jpg ตั้งใน functions/_middleware.js)
  bindInvite(el.querySelector('.pt-invite'), {
    heading: tr('ชวนเพื่อนมาลูบพุง', 'Invite friends for a belly rub'),
    lead: tr('น้องก้าวก่ายชอบให้ลูบหลายมือ ส่งไปชวนเพื่อนมาลุ้นเลขด้วยกัน', 'Kaokai loves more hands. Send the link so friends can try for numbers too.'),
    text: tr('มาลูบพุงน้องก้าวก่ายกัน ลูบนาน ๆ จนน้องฟิน เผื่อน้องใจดีให้เลข', 'Come rub Kaokai’s belly. Rub long enough and Kaokai may give you a number.'),
    button: tr('ชวนเพื่อนมาลูบ', 'Invite friends'),
  });

  paintMeter();
  paintSlots();
  if (st.done) { showResult(false); say(pick(DONE_LINES())); }
  else if (st.active > 0) say(tr('ลูบต่อจากเมื่อกี้ได้เลย น้องยังจำความฟินได้', 'Pick up where you left off. Kaokai still remembers the bliss.'));

  return () => {
    cancelAnimationFrame(raf);
    fur?.destroy();
    if (!st.done) store.set('pet', st);
    if (ac) ac.close();
  };
}

export default { id: 'pet', name: () => tr('ลูบพุงขอเลข', 'Belly rub numbers'), blurb: () => tr('ลูบนาน ๆ เผื่อน้องให้เลข', 'Rub long enough, maybe get a number'), icon, mount };
