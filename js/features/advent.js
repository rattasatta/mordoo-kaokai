import { days, christmas } from '../data/advent-data.js';
import { escapeHtml, store, thaiNum, wait, DAY_COLORS } from '../util.js';
import { bindShare } from '../share.js';

const icon = `<svg viewBox="0 0 92 112">
  <rect x="10" y="22" width="72" height="84" rx="6" fill="#2F6B4F" stroke="#E6B54A" stroke-width="3"/>
  <path d="M30 22 L46 8 L62 22" fill="none" stroke="#E6B54A" stroke-width="3"/>
  ${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${18 + c * 20}" y="${32 + r * 22}" width="16" height="18" rx="2" fill="${(r + c) % 2 ? '#C8102E' : '#F3E2BE'}"/>`).join('')).join('')}
</svg>`;

const DOOR_COLORS = ['#B81D2B', '#2F6B4F', '#7E1520', '#1F4E3D'];

function mount(el) {
  const now = new Date();
  const season = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
  const dateOf = n => new Date(season, 11, n);
  const canOpen = n => now >= dateOf(n);
  const key = `advent-${season}`;
  const opened = new Set(store.get(key, []));

  const entry = n => (n === 25 ? christmas : days[n - 1]);

  el.innerHTML = `
    <h1>ปฏิทินดวง 24 วัน</h1>
    <p class="hint">เปิดได้วันละช่องตั้งแต่ 1 ธันวาคม ช่องสุดท้ายรอเปิดวันคริสต์มาส</p>
    <div class="advent" role="group" aria-label="ช่องปฏิทินวันที่ 1 ถึง 25 ธันวาคม">
      ${Array.from({ length: 25 }, (_, i) => {
        const n = i + 1;
        const state = opened.has(n) ? 'is-opened' : canOpen(n) ? 'is-ready' : 'is-locked';
        return `<button class="door ${state} ${n === 25 ? 'is-big' : ''}" type="button" data-n="${n}"
          style="--door:${n === 25 ? '#E6B54A' : DOOR_COLORS[i % 4]}"
          aria-label="วันที่ ${n} ธันวาคม${state === 'is-locked' ? ' ยังเปิดไม่ได้' : ''}">
          <span class="door-num">${thaiNum(n)}</span>
        </button>`;
      }).join('')}
    </div>
    <p class="hint advent-status" role="status">${canOpen(1) ? 'แตะช่องของวันนี้ หรือช่องที่ผ่านมาแล้ว' : 'ยังไม่ถึงเดือนธันวาคม อดใจรออีกนิดนะเหมียว'}</p>
    <div class="result" aria-live="polite"></div>`;

  const result = el.querySelector('.result');
  const status = el.querySelector('.advent-status');

  function show(n) {
    const e = entry(n);
    const d = dateOf(n);
    const color = DAY_COLORS[d.getDay()];
    result.innerHTML = `
      <article class="slip is-open">
        <div class="slip-head">
          <div class="slip-no">${thaiNum(n)} ธันวาคม</div>
          <div class="slip-level" style="background:${color.hex};box-shadow:0 0 0 2px ${color.hex}">วัน${color.day.replace('พฤหัสบดี', 'พฤหัส')}</div>
        </div>
        <p class="slip-verse">${escapeHtml(e.title)}</p>
        <p>${escapeHtml(e.text)}</p>
        <dl><dt>ควรทำ</dt><dd>${escapeHtml(e.good)}</dd><dt>ควรเลี่ยง</dt><dd>${escapeHtml(e.avoid)}</dd></dl>
        <div class="slip-lucky"><span class="chip"><span class="swatch" style="background:${color.hex}"></span>สีประจำวัน ${color.name}</span></div>
      </article>
      <div class="actions"><button class="btn" type="button" data-save>บันทึกรูปไปแชร์</button></div>
      <p class="hint save-status" role="status"></p>`;
    bindShare(result.querySelector('[data-save]'), result.querySelector('.save-status'), () => ({
      heading: 'ปฏิทินดวง 24 วัน',
      title: `${thaiNum(n)} ธันวาคม`,
      badge: `วัน${color.day.replace('พฤหัสบดี', 'พฤหัส')}`,
      verse: e.title,
      rows: [{ label: 'ดวงวันนี้', text: e.text }, { label: 'ควรทำ', text: e.good }, { label: 'สีวันนี้', text: color.name }],
      note: 'ก้าวก่ายบอกว่า: พรุ่งนี้มาเปิดช่องต่อไปนะเหมียว',
    }), `advent-kaokai-${n}.png`, `ดวงวันที่ ${n} ธันวาคม จากน้องก้าวก่าย: ${e.title}`);
    result.querySelector('.slip').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  el.querySelector('.advent').addEventListener('click', async (ev) => {
    const door = ev.target.closest('.door');
    if (!door) return;
    const n = +door.dataset.n;
    if (!canOpen(n)) {
      const left = Math.ceil((dateOf(n) - now) / 86400000);
      status.textContent = `ช่องนี้เปิดได้วันที่ ${n} ธันวาคม อีก ${left} วัน`;
      door.classList.remove('is-nope'); void door.offsetWidth; door.classList.add('is-nope');
      return;
    }
    if (!opened.has(n)) {
      opened.add(n);
      store.set(key, [...opened]);
      door.classList.remove('is-ready');
      door.classList.add('is-opening');
      await wait(600);
      door.classList.remove('is-opening');
      door.classList.add('is-opened');
    }
    status.textContent = `ดวงวันที่ ${n} ธันวาคม`;
    show(n);
  });
}

export default { id: 'advent', name: 'ปฏิทินดวง', blurb: 'เปิดวันละช่องถึงคริสต์มาส', icon, mount };
