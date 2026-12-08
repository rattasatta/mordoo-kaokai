import { fortunes, levelColors } from '../data/siamsi-data.js';
import { thaiNum, wait, escapeHtml } from '../util.js';
import { bindShare } from '../share.js';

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

function slipHtml(f, no) {
  return `
    <div class="slip-head">
      <div class="slip-no">ใบที่ ${thaiNum(no)}</div>
      <div class="slip-level" style="background:${levelColors[f.level]};box-shadow:0 0 0 2px ${levelColors[f.level]}">${f.level}</div>
    </div>
    <p class="slip-verse">${escapeHtml(f.verse).replace('\n', '<br>')}</p>
    <dl>
      <dt>ความรัก</dt><dd>${escapeHtml(f.love)}</dd>
      <dt>การงาน</dt><dd>${escapeHtml(f.work)}</dd>
      <dt>การเงิน</dt><dd>${escapeHtml(f.money)}</dd>
      <dt>สุขภาพ</dt><dd>${escapeHtml(f.health)}</dd>
    </dl>
    <div class="slip-lucky">
      <span class="chip"><span class="swatch" style="background:${f.color.hex}"></span>สีมงคล ${escapeHtml(f.color.name)}</span>
      <span class="chip">เลขมงคล ${f.number}</span>
    </div>
    <p class="slip-cat">ก้าวก่ายบอกว่า: ${escapeHtml(f.cat)}</p>`;
}

// รูปแชร์มีที่จำกัด ตัดเอาเฉพาะวลีแรกๆ (ภาษาไทยเว้นวรรคระหว่างประโยค) ไม่ให้เกินราว max ตัวอักษร
function brief(text, max = 40) {
  const parts = text.split(' ');
  let out = parts[0];
  for (const p of parts.slice(1)) {
    if ((out + ' ' + p).length > max) break;
    out += ' ' + p;
  }
  return out;
}

function mount(el) {
  el.innerHTML = `
    <h1>เซียมซีซานต้า</h1>
    <p class="hint">ตั้งจิตนึกถึงเรื่องที่อยากรู้ในปีใหม่ แล้วกดเขย่า หรือจับมือถือเขย่าแรงๆ รัวๆ สักสองสามวิ</p>
    <div class="shrine">
      <img src="character/kaokai-santa.svg" alt="น้องก้าวก่ายถือกระบอกเซียมซี" width="280" height="336">
      <div class="stick" aria-hidden="true"><span></span></div>
    </div>
    <div class="shake-meter" hidden><span class="shake-meter-label">เขย่าแรงๆ อีก!</span><span class="shake-meter-bar"><i></i></span></div>
    <div class="actions"><button class="btn" type="button" data-shake>เขย่าเซียมซี</button></div>
    <div class="result" aria-live="polite"></div>`;

  const shrine = el.querySelector('.shrine');
  const stick = el.querySelector('.stick');
  const btn = el.querySelector('[data-shake]');
  const result = el.querySelector('.result');
  const meter = el.querySelector('.shake-meter');
  const meterFill = meter.querySelector('i');
  let busy = false;
  let motionAsked = false;

  async function shake() {
    if (busy) return;
    busy = true;
    btn.disabled = true;
    result.innerHTML = '';
    stick.classList.remove('is-out');

    const no = 1 + Math.floor(Math.random() * fortunes.length);
    const f = fortunes[no - 1];

    if (navigator.vibrate) navigator.vibrate([60, 40, 60, 40, 60]);
    shrine.classList.add('is-shaking');
    await wait(1600);
    shrine.classList.remove('is-shaking');

    stick.querySelector('span').textContent = thaiNum(no);
    void stick.offsetWidth;
    stick.classList.add('is-out');
    await wait(1000);

    result.innerHTML = `
      <article class="slip is-open">${slipHtml(f, no)}</article>
      <div class="actions">
        <button class="btn" type="button" data-save>บันทึกรูปไปแชร์</button>
        <button class="btn-quiet" type="button" data-again>เขย่าอีกครั้ง</button>
      </div>
      <p class="save-status" role="status"></p>`;
    result.querySelector('.slip').scrollIntoView({ behavior: 'smooth', block: 'start' });

    result.querySelector('[data-again]').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      shake();
    });
    bindShare(result.querySelector('[data-save]'), result.querySelector('.save-status'), () => ({
        heading: 'เซียมซีซานต้า',
        title: `ใบที่ ${thaiNum(no)}`,
        badge: f.level,
        verse: f.verse,
        rows: [
          { label: 'ความรัก', text: brief(f.love) },
          { label: 'การงาน', text: brief(f.work) },
          { label: 'การเงิน', text: brief(f.money) },
          { label: 'สีมงคล', text: `${f.color.name}  เลขมงคล ${f.number}` },
        ],
        note: `ก้าวก่ายบอกว่า: ${f.cat}`,
        compact: true,
    }), `siamsi-kaokai-${no}.png`, `ได้เซียมซีใบที่ ${no} (${f.level}) จากน้องก้าวก่าย ${f.verse.replace('\n', ' ')}`);

    btn.textContent = 'เขย่าอีกครั้ง';
    btn.disabled = false;
    busy = false;
  }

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
  name: 'เซียมซี',
  blurb: 'เขย่าหาคำทำนายปีใหม่',
  icon,
  mount,
};
