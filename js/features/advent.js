import * as TH from '../data/advent-data.js';
import * as EN from '../data/advent-data.en.js';
import { tr, byLang } from '../i18n.js';
import { escapeHtml, store, thaiNum, wait, dayColor } from '../util.js';
import { forName, kaokaiSays } from '../profile.js';
import { bindShare } from '../share.js';

const icon = `<svg viewBox="0 0 92 112">
  <rect x="10" y="22" width="72" height="84" rx="6" fill="#2F6B4F" stroke="#E6B54A" stroke-width="3"/>
  <path d="M30 22 L46 8 L62 22" fill="none" stroke="#E6B54A" stroke-width="3"/>
  ${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${18 + c * 20}" y="${32 + r * 22}" width="16" height="18" rx="2" fill="${(r + c) % 2 ? '#C8102E' : '#F3E2BE'}"/>`).join('')).join('')}
</svg>`;

const DOOR_COLORS = ['#B81D2B', '#2F6B4F', '#7E1520', '#1F4E3D'];

// "๑ ธันวาคม" / "1 December"
const dec = n => tr(`${thaiNum(n)} ธันวาคม`, `${n} December`);
// ชื่อวันบนป้าย: "วันพฤหัส" / "Thursday"
const dayLabel = c => tr(`วัน${c.day.replace('พฤหัสบดี', 'พฤหัส')}`, c.day);

function mount(el) {
  const { days, christmas } = byLang(TH, EN);
  const now = new Date();
  const season = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
  const dateOf = n => new Date(season, 11, n);
  const canOpen = n => now >= dateOf(n);
  const key = `advent-${season}`;
  const opened = new Set(store.get(key, []));

  const entry = n => (n === 25 ? christmas : days[n - 1]);

  el.innerHTML = `
    <h1>${tr('ปฏิทินดวง 24 วัน', 'Advent Fortune Calendar')}</h1>
    <p class="hint">${tr('เปิดได้วันละช่องตั้งแต่ 1 ธันวาคม ช่องสุดท้ายรอเปิดวันคริสต์มาส', 'Open one door a day from 1 December. The last door waits for Christmas Day.')}</p>
    <div class="advent" role="group" aria-label="${tr('ช่องปฏิทินวันที่ 1 ถึง 25 ธันวาคม', 'Calendar doors for 1 to 25 December')}">
      ${Array.from({ length: 25 }, (_, i) => {
        const n = i + 1;
        const state = opened.has(n) ? 'is-opened' : canOpen(n) ? 'is-ready' : 'is-locked';
        return `<button class="door ${state} ${n === 25 ? 'is-big' : ''}" type="button" data-n="${n}"
          style="--door:${n === 25 ? '#E6B54A' : DOOR_COLORS[i % 4]}"
          aria-label="${tr(`วันที่ ${n} ธันวาคม`, `${n} December`)}${state === 'is-locked' ? tr(' ยังเปิดไม่ได้', ', locked') : ''}">
          <span class="door-num">${thaiNum(n)}</span>
        </button>`;
      }).join('')}
    </div>
    <p class="hint advent-status" role="status">${canOpen(1) ? tr('แตะช่องของวันนี้ หรือช่องที่ผ่านมาแล้ว', 'Tap today\'s door or any day that has passed') : tr('ยังไม่ถึงเดือนธันวาคม อดใจรออีกนิดนะเหมียว', 'It is not December yet. Hang on a little longer, meow.')}</p>
    <div class="result" aria-live="polite"></div>`;

  const result = el.querySelector('.result');
  const status = el.querySelector('.advent-status');

  function show(n) {
    const e = entry(n);
    const d = dateOf(n);
    const color = dayColor(d.getDay());
    result.innerHTML = `
      <article class="slip is-open">
        <div class="slip-head">
          <div class="slip-no">${dec(n)}</div>
          <div class="slip-level" style="background:${color.hex};box-shadow:0 0 0 2px ${color.hex}">${dayLabel(color)}</div>
        </div>
        <p class="slip-verse">${escapeHtml(e.title)}</p>
        <p>${escapeHtml(e.text)}</p>
        <dl><dt>${tr('ควรทำ', 'Do')}</dt><dd>${escapeHtml(e.good)}</dd><dt>${tr('ควรเลี่ยง', 'Avoid')}</dt><dd>${escapeHtml(e.avoid)}</dd></dl>
        <div class="slip-lucky"><span class="chip"><span class="swatch" style="background:${color.hex}"></span>${tr('สีประจำวัน', 'Colour of the day:')} ${color.name}</span></div>
      </article>
      <div class="actions"><button class="btn" type="button" data-save></button></div>
      <p class="hint save-status" role="status"></p>`;
    bindShare(result.querySelector('[data-save]'), result.querySelector('.save-status'), () => ({
      heading: forName('ปฏิทินดวง 24 วัน', 'Advent Fortunes'),
      title: dec(n),
      badge: dayLabel(color),
      verse: e.title,
      rows: [{ label: tr('ดวงวันนี้', 'Today'), text: e.text }, { label: tr('ควรทำ', 'Do'), text: e.good }, { label: tr('สีวันนี้', 'Colour'), text: color.name }],
      note: `${kaokaiSays()} ${tr('พรุ่งนี้มาเปิดช่องต่อไปนะเหมียว', 'come back tomorrow for the next door, meow.')}`,
    }), `advent-kaokai-${n}.png`, tr(`ดวงวันที่ ${n} ธันวาคม จากน้องก้าวก่าย: ${e.title}`, `My fortune for ${n} December from Kaokai: ${e.title}`));
    result.querySelector('.slip').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  el.querySelector('.advent').addEventListener('click', async (ev) => {
    const door = ev.target.closest('.door');
    if (!door) return;
    const n = +door.dataset.n;
    if (!canOpen(n)) {
      const left = Math.ceil((dateOf(n) - now) / 86400000);
      status.textContent = tr(`ช่องนี้เปิดได้วันที่ ${n} ธันวาคม อีก ${left} วัน`, `This door opens on ${n} December, ${left} day${left === 1 ? '' : 's'} to go`);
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
    status.textContent = tr(`ดวงวันที่ ${n} ธันวาคม`, `Fortune for ${n} December`);
    show(n);
  });
}

export default { id: 'advent', name: () => tr('ปฏิทินดวง', 'Advent fortunes'), blurb: () => tr('เปิดวันละช่องถึงคริสต์มาส', 'One door a day until Christmas'), icon, mount };
