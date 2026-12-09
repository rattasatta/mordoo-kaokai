import * as TH from '../data/siamsi-data.js';
import * as EN from '../data/siamsi-data.en.js';
import * as LOVE_TH from '../data/siamsi-love.js';
import * as LOVE_EN from '../data/siamsi-love.en.js';
import { tr, byLang, isEn } from '../i18n.js';
import { thaiNum, wait, escapeHtml, store, todayKey } from '../util.js';
import { rngFor, birthNumber, getProfile, forName, kaokaiSays } from '../profile.js';
import { bindShare } from '../share.js';
import { theme } from '../theme.js';
import * as NY_TH from '../data/siamsi-newyear.js';
import * as NY_EN from '../data/siamsi-newyear.en.js';

const icon = `
<svg viewBox="0 0 92 112">
  <g stroke="#E9C77D" stroke-width="5" stroke-linecap="round">
    <line x1="34" y1="44" x2="28" y2="6"/><line x1="42" y1="44" x2="40" y2="2"/>
    <line x1="50" y1="44" x2="52" y2="4"/><line x1="58" y1="44" x2="64" y2="10"/>
  </g>
  <line x1="40" y1="2" x2="40" y2="12" stroke="#D62F3A" stroke-width="5" stroke-linecap="round"/>
  <rect x="20" y="38" width="52" height="72" rx="8" fill="#B8322F"/>
  <rect x="20" y="48" width="52" height="6" fill="#E6B54A"/>
  <rect x="20" y="94" width="52" height="6" fill="#E6B54A"/>
  <circle cx="46" cy="74" r="10" fill="none" stroke="#E6B54A" stroke-width="3"/>
</svg>`;

// เลขมงคล 3 ตัว 3 ชุด ไม่ซ้ำกัน (เอาใจสายหวย)
//  ชุด 1 เลขของใบ: หลักร้อย = หลักหน่วยของเลขใบ, สองหลักท้าย = เลขประจำใบในคำทำนาย
//  ชุด 2 วันเกิด + เลขใบ (ไม่มีวันเกิดก็สุ่ม)
//  ชุด 3 สุ่มประจำวัน
const pad3 = n => String(((n % 1000) + 1000) % 1000).padStart(3, '0');
function luckyNumbers(rand, f, no, birthNum) {
  const fromSlip = pad3((no % 10) * 100 + (f.number % 100));
  const fromBirth = birthNum ? pad3(+birthNum + no) : null;
  const set = new Set([fromSlip, ...(fromBirth ? [fromBirth] : [])]);
  while (set.size < 3) set.add(pad3(Math.floor(rand() * 1000)));
  return { nums: [...set], fromSlip, fromBirth: fromBirth !== fromSlip ? fromBirth : null };
}

// เรื่องที่ตั้งจิตถาม เรื่องนั้นขึ้นก่อนและเด่นกว่า
const TOPICS = [
  { key: 'love', th: 'ความรัก', en: 'Love' },
  { key: 'work', th: 'การงาน', en: 'Work' },
  { key: 'money', th: 'การเงิน', en: 'Money' },
  { key: 'health', th: 'สุขภาพ', en: 'Health' },
];
const orderTopics = focus => [...TOPICS].sort((a, b) => (b.key === focus) - (a.key === focus));

// คำทำนายของใบนี้ ถ้าบอกสถานะหัวใจไว้ ความรักจะพูดตรงกับสถานะนั้น
function textsFor(f, no) {
  const status = getProfile()?.status;
  const byStatus = byLang(LOVE_TH, LOVE_EN).loveByStatus[no - 1];
  return { love: (status && byStatus?.[status]) || f.love, work: f.work, money: f.money, health: f.health };
}

// ใบแรกของวันแม่นสุด เขย่าซ้ำได้แต่ความขลังลดลง
const MAGIC = [100, 70, 40];
function magicLabel(repeats) {
  if (!repeats) return tr('ใบแรกของวัน', 'First of the day');
  const m = MAGIC[repeats];
  return m ? tr(`ความขลัง ${m}%`, `Magic ${m}%`) : tr('ดูขำๆ', 'Just for fun');
}
function teaseFor(repeats) {
  if (!repeats) return '';
  if (repeats === 1) return tr('เขย่าซ้ำได้นะ แต่ใบแรกแม่นสุดเหมียว', 'Shake again if you like, but the first one counts most, meow.');
  if (repeats === 2) return tr('เขย่าจนกว่าจะได้ใบดีเหรอเหมียว', 'Shaking till you get a good one, meow?');
  return tr('ก้าวก่ายเวียนหัวแล้ว ใบนี้ดูขำๆ พอนะ', 'Kaokai is getting dizzy. Take this one for fun.');
}

function slipHtml(f, no, levelColors, nums, focus, texts, repeats) {
  return `
    <div class="slip-magic${repeats ? ' is-repeat' : ''}">${magicLabel(repeats)}</div>
    ${repeats ? `<p class="slip-tease">${escapeHtml(teaseFor(repeats))}</p>` : ''}
    <div class="slip-head">
      <div class="slip-no">${tr('ใบที่', 'No.')} ${thaiNum(no)}</div>
      <div class="slip-level" style="background:${levelColors[f.level]};box-shadow:0 0 0 2px ${levelColors[f.level]}">${f.level}</div>
    </div>
    <p class="slip-verse">${escapeHtml(f.verse).replace('\n', '<br>')}</p>
    <dl>
      ${orderTopics(focus).map(t => {
        const on = t.key === focus ? ' class="is-focus"' : '';
        return `<dt${on}>${tr(t.th, t.en)}</dt><dd${on}>${escapeHtml(texts[t.key])}</dd>`;
      }).join('')}
    </dl>
    <div class="slip-lucky">
      <span class="chip"><span class="swatch" style="background:${f.color.hex}"></span>${tr('สีมงคล', 'Lucky colour')} ${escapeHtml(f.color.name)}</span>
      <span class="chip chip-nums">${tr('เลขมงคล', 'Lucky numbers')} ${nums.map(n => `<b>${n}</b>`).join(' ')}</span>
    </div>
    <p class="slip-cat">${escapeHtml(kaokaiSays())} ${escapeHtml(f.cat)}</p>`;
}

// รูปแชร์มีที่จำกัด ตัดเอาเฉพาะวลีแรกๆ (ภาษาไทยเว้นวรรคระหว่างประโยค) ไม่ให้เกินราว max ตัวอักษร
function brief(text, max = 40) {
  if (isEn()) return text.split(/(?<=[.!?])\s+/)[0]; // ภาษาอังกฤษเอาประโยคแรก
  const parts = text.split(' ');
  let out = parts[0];
  for (const p of parts.slice(1)) {
    if ((out + ' ' + p).length > max) break;
    out += ' ' + p;
  }
  return out;
}

function mount(el) {
  const { levelColors } = byLang(TH, EN);
  // ธีมปีใหม่: ใบที่มีภาพคริสต์มาสใช้กลอนชุดปีใหม่แทน (คำทำนายด้านอื่นเหมือนเดิม)
  const ny = theme.id === 'newyear' ? byLang(NY_TH, NY_EN).overrides : {};
  const fortunes = byLang(TH, EN).fortunes.map((f, i) => (ny[i] ? { ...f, ...ny[i] } : f));
  el.innerHTML = `
    <h1>${tr(...theme.siamsiPair)}</h1>
    <p class="hint">${tr('ตั้งจิตนึกถึงเรื่องที่อยากรู้ในปีใหม่ แล้วกดเขย่า หรือจับมือถือเขย่าแรงๆ รัวๆ สักสองสามวิ', 'Think of a question about the new year, then tap shake, or shake your phone hard for a couple of seconds.')}</p>
    <div class="shrine">
      <img src="${theme.mascot}" alt="${tr('น้องก้าวก่ายถือกระบอกเซียมซี', 'Kaokai holding a cup of fortune sticks')}" width="280" height="336">
      <div class="stick" aria-hidden="true"><span></span></div>
    </div>
    <div class="shake-meter" hidden><span class="shake-meter-label">${tr('เขย่าแรงๆ อีก!', 'Keep shaking!')}</span><span class="shake-meter-bar"><i></i></span></div>
    <div class="focus-pick" role="group" aria-label="${tr('ตั้งจิตเรื่อง', 'Ask about')}">
      <span class="focus-label">${tr('ตั้งจิตเรื่อง', 'Ask about')}</span>
      ${TOPICS.map(t => `<button type="button" class="focus-chip" data-focus="${t.key}" aria-pressed="false">${tr(t.th, t.en)}</button>`).join('')}
    </div>
    <div class="actions"><button class="btn" type="button" data-shake>${tr('เขย่าเซียมซี', 'Shake the sticks')}</button></div>
    <p class="first-link" hidden><button type="button" class="link-btn" data-first-top>${tr('ดูใบแรกของวันนี้', "See today's first stick")}</button></p>
    <div class="result" aria-live="polite"></div>`;

  const shrine = el.querySelector('.shrine');
  const stick = el.querySelector('.stick');
  const btn = el.querySelector('[data-shake]');
  const result = el.querySelector('.result');
  const meter = el.querySelector('.shake-meter');
  const meterFill = meter.querySelector('i');
  let busy = false;
  let motionAsked = false;
  let focus = '';
  const firstLink = el.querySelector('.first-link');

  // เลือกเรื่องที่ตั้งจิตได้เรื่องเดียว กดซ้ำเพื่อยกเลิก
  el.querySelector('.focus-pick').addEventListener('click', (e) => {
    const c = e.target.closest('.focus-chip');
    if (!c) return;
    focus = focus === c.dataset.focus ? '' : c.dataset.focus;
    el.querySelectorAll('.focus-chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.focus === focus)));
  });

  // ใบแรกของวันจำไว้ในเครื่อง วันละใบ เปลี่ยน/ลบโปรไฟล์ก็ไม่รีเซต เขย่าครั้งต่อไปเป็นใบเขย่าซ้ำ
  const today = () => {
    const st = store.get('siamsi', null);
    return st && st.date === todayKey() ? st : null;
  };

  function firstOfDay() {
    const rand = rngFor('siamsi');
    const no = 1 + Math.floor(rand() * fortunes.length);
    const nums = luckyNumbers(rand, fortunes[no - 1], no, birthNumber(getProfile()?.birth)).nums;
    const st = { date: todayKey(), no, nums, repeats: 0 };
    store.set('siamsi', st);
    return { no, nums, repeats: 0 };
  }

  function repeatDraw(st) {
    st.repeats += 1;
    store.set('siamsi', st);
    const no = 1 + Math.floor(Math.random() * fortunes.length);
    const nums = luckyNumbers(Math.random, fortunes[no - 1], no, birthNumber(getProfile()?.birth)).nums;
    return { no, nums, repeats: st.repeats };
  }

  function render(draw) {
    const { no, nums, repeats } = draw;
    const f = fortunes[no - 1];
    const texts = textsFor(f, no);
    result.innerHTML = `
      <article class="slip is-open">${slipHtml(f, no, levelColors, nums, focus, texts, repeats)}</article>
      <div class="actions">
        <button class="btn" type="button" data-save></button>
        <button class="btn-quiet" type="button" data-again>${tr('เขย่าอีกครั้ง', 'Shake again')}</button>
      </div>
      ${repeats ? `<p class="first-link"><button type="button" class="link-btn" data-first>${tr('กลับไปดูใบแรก', 'Back to my first stick')}</button></p>` : ''}
      <p class="save-status" role="status"></p>`;
    result.querySelector('.slip').scrollIntoView({ behavior: 'smooth', block: 'start' });

    result.querySelector('[data-again]').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      shake();
    });
    result.querySelector('[data-first]')?.addEventListener('click', showFirst);
    bindShare(result.querySelector('[data-save]'), result.querySelector('.save-status'), () => ({
        heading: forName(...theme.siamsiPair),
        title: `${tr('ใบที่', 'No.')} ${thaiNum(no)}`,
        badge: f.level,
        stamp: magicLabel(repeats),
        verse: f.verse,
        rows: [
          // 3 เรื่อง เรื่องที่ตั้งจิตขึ้นก่อน
          ...orderTopics(focus).filter(t => t.key !== 'health' || focus === 'health').slice(0, 3)
            .map(t => ({ label: tr(t.th, t.en), text: brief(texts[t.key]) })),
          // อังกฤษยาวกว่า รวมสีกับเลขไว้แถวเดียวให้รูปพอ
          ...(isEn()
            ? [{ label: 'Lucky', text: `${f.color.name}, ${nums.join('  ')}` }]
            : [{ label: 'สีมงคล', text: f.color.name }, { label: 'เลขมงคล', text: nums.join('   ') }]),
        ],
        note: `${isEn() ? 'Kaokai says:' : kaokaiSays()} ${isEn() ? brief(f.cat) : f.cat}`, // อังกฤษ: ชื่ออยู่บนป้ายแล้ว ประหยัดที่
        compact: true,
    }), `siamsi-kaokai-${no}.png`, tr(`ได้เซียมซีใบที่ ${no} (${f.level}) จากน้องก้าวก่าย เลขมงคล ${nums.join(' ')}`, `I got fortune stick No. ${no} (${f.level}) from Kaokai. Lucky numbers: ${nums.join(' ')}`));
  }

  function showFirst() {
    const st = today();
    if (!st) return;
    render({ no: st.no, nums: st.nums, repeats: 0 });
  }

  async function shake() {
    if (busy) return;
    busy = true;
    btn.disabled = true;
    result.innerHTML = '';
    stick.classList.remove('is-out');

    const st = today();
    const draw = st ? repeatDraw(st) : firstOfDay();

    if (navigator.vibrate) navigator.vibrate([60, 40, 60, 40, 60]);
    shrine.classList.add('is-shaking');
    await wait(1600);
    shrine.classList.remove('is-shaking');

    stick.querySelector('span').textContent = thaiNum(draw.no);
    void stick.offsetWidth;
    stick.classList.add('is-out');
    await wait(1000);

    render(draw);
    firstLink.hidden = true;
    btn.textContent = tr('เขย่าอีกครั้ง', 'Shake again');
    btn.disabled = false;
    busy = false;
  }

  // กลับมาหน้านี้อีกในวันเดียวกัน มีลิงก์ไปดูใบแรก
  if (today()) firstLink.hidden = false;
  firstLink.querySelector('button').addEventListener('click', () => { firstLink.hidden = true; showFirst(); });

  async function onButton() {
    // iOS ต้องขออนุญาตเซนเซอร์จากการกดของผู้ใช้
    if (!motionAsked && typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      motionAsked = true;
      try { await DeviceMotionEvent.requestPermission(); } catch { /* ผู้ใช้ไม่อนุญาตก็ใช้ปุ่มต่อได้ */ }
    }
    shake();
  }

  // ต้องเขย่าแรงๆ ต่อเนื่องหลายจังหวะ ไม่ใช่แค่ขยับมือถือทีเดียว
  const PEAK = 17;        // m/s² ความเร่ง (ไม่รวมแรงโน้มถ่วง) ที่นับเป็น 1 จังหวะเขย่า
  const NEED = 7;         // จำนวนจังหวะที่ต้องได้
  const WINDOW = 1600;    // ภายในกี่ ms
  const GAP = 110;        // จังหวะต้องห่างกันอย่างน้อยกี่ ms
  let peaks = [];
  let grav = null;
  let lastPeak = 0;
  let calm = 0;

  function setMeter(n) {
    meter.hidden = false;
    meterFill.style.transform = `scaleX(${Math.min(1, n / NEED)})`;
    shrine.classList.toggle('is-rattling', n > 0 && !busy);
  }

  function onMotion(e) {
    if (busy) return;
    let x, y, z;
    const lin = e.acceleration;
    if (lin && lin.x != null) {
      ({ x, y, z } = lin);
    } else {
      const g = e.accelerationIncludingGravity;
      if (!g || g.x == null) return;
      // high-pass ตัดแรงโน้มถ่วงออกเอง สำหรับเครื่องที่ไม่มีค่า acceleration
      grav = grav ? { x: grav.x * 0.8 + g.x * 0.2, y: grav.y * 0.8 + g.y * 0.2, z: grav.z * 0.8 + g.z * 0.2 } : { ...g };
      x = g.x - grav.x; y = g.y - grav.y; z = g.z - grav.z;
    }
    const mag = Math.hypot(x, y, z);
    const now = performance.now();
    peaks = peaks.filter((t) => now - t < WINDOW);
    if (mag > PEAK && now - lastPeak > GAP) {
      lastPeak = now;
      peaks.push(now);
      if (navigator.vibrate) navigator.vibrate(15);
    }
    if (peaks.length >= NEED) {
      peaks = [];
      setMeter(0);
      meter.hidden = true;
      shake();
      return;
    }
    if (now - calm > 80) { calm = now; setMeter(peaks.length); }
  }

  btn.addEventListener('click', onButton);
  window.addEventListener('devicemotion', onMotion);
  return () => window.removeEventListener('devicemotion', onMotion);
}

export default {
  id: 'siamsi',
  name: () => tr('เซียมซี', 'Fortune sticks'),
  blurb: () => tr('เขย่าหาคำทำนายปีใหม่', 'Shake for a new year fortune'),
  icon,
  mount,
};
