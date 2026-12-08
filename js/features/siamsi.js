import { fortunes, levelColors } from '../data/siamsi-data.js';
import { thaiNum, wait, escapeHtml } from '../util.js';
import { renderCard, shareCanvas } from '../share.js';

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

function mount(el) {
  el.innerHTML = `
    <h1>เซียมซีซานต้า</h1>
    <p class="hint">ตั้งจิตนึกถึงเรื่องที่อยากรู้ในปีใหม่ แล้วกดเขย่า หรือเขย่ามือถือแรงๆ ก็ได้</p>
    <div class="shrine">
      <img src="character/kaokai-santa.svg" alt="น้องก้าวก่ายถือกระบอกเซียมซี" width="280" height="336">
      <div class="stick" aria-hidden="true"><span></span></div>
    </div>
    <div class="actions"><button class="btn" type="button" data-shake>เขย่าเซียมซี</button></div>
    <div class="result" aria-live="polite"></div>`;

  const shrine = el.querySelector('.shrine');
  const stick = el.querySelector('.stick');
  const btn = el.querySelector('[data-shake]');
  const result = el.querySelector('.result');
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
    result.querySelector('[data-save]').addEventListener('click', async (e) => {
      const b = e.currentTarget; const status = result.querySelector('.save-status');
      b.disabled = true; status.textContent = 'กำลังสร้างรูป';
      const canvas = await renderCard({
        heading: 'เซียมซีซานต้า',
        title: `ใบที่ ${thaiNum(no)}`,
        badge: f.level,
        verse: f.verse,
        rows: [
          { label: 'ความรัก', text: f.love },
          { label: 'การงาน', text: f.work },
          { label: 'การเงิน', text: f.money },
          { label: 'สีมงคล', text: `${f.color.name}  เลขมงคล ${f.number}` },
        ],
        note: `ก้าวก่ายบอกว่า: ${f.cat}`,
      });
      const r = await shareCanvas(canvas, `siamsi-kaokai-${no}.png`, `ได้เซียมซีใบที่ ${no} (${f.level}) จากน้องก้าวก่าย`);
      status.textContent = r === 'downloaded' ? 'บันทึกรูปแล้ว เอาไปแชร์ได้เลย' : r === 'shared' ? 'แชร์แล้ว' : '';
      b.disabled = false;
    });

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

  let last = 0;
  function onMotion(e) {
    const a = e.accelerationIncludingGravity;
    if (!a) return;
    const force = Math.abs(a.x) + Math.abs(a.y) + Math.abs(a.z);
    const now = Date.now();
    if (force > 38 && now - last > 2500) { last = now; shake(); }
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
