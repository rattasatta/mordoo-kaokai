// ดวง 12 เดือน ปี 2570: เปิดปฏิทินทีละเดือน แต่ละเดือนได้ 1 ด้านเด่น พร้อมดาว 2-5 ดวง
// กรอกชื่อหรือวันเกิดไว้ = ได้ดวงเดิมทุกครั้ง (ไม่เปลี่ยนรายวัน) ไม่กรอก = สุ่มครั้งแรกแล้วจำไว้ในเครื่อง
import * as TH from '../data/months-data.js';
import * as EN from '../data/months-data.en.js';
import { tr, byLang } from '../i18n.js';
import { escapeHtml, store, wait, reducedMotion } from '../util.js';
import { getProfile, isPersonal, seededRng, forName, kaokaiSays } from '../profile.js';
import { bindShare } from '../share.js';

const YEAR = 2570;
const STARS = { great: 5, good: 4, mid: 3, careful: 2 };
const LEVEL_NAME = () => ({ great: tr('ดวงพุ่ง', 'Excellent'), good: tr('ดี', 'Good'), mid: tr('กลางๆ', 'So-so'), careful: tr('ระวัง', 'Careful') });

const icon = `<svg viewBox="0 0 92 112">
  <rect x="12" y="26" width="68" height="74" rx="8" fill="#F3E2BE"/>
  <path d="M12 34 a8 8 0 0 1 8 -8 h52 a8 8 0 0 1 8 8 v14 h-68z" fill="#C8102E"/>
  <g fill="#E6B54A"><rect x="26" y="18" width="6" height="16" rx="3"/><rect x="60" y="18" width="6" height="16" rx="3"/></g>
  <g fill="#C8102E" opacity=".75">${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${22 + c * 18}" y="${56 + r * 10}" width="12" height="6" rx="2"/>`).join('')).join('')}</g>
  <path d="M46 60 l3.5 7 l7.5 1 l-5.5 5 l1.4 7.5 l-6.9 -3.6 l-6.9 3.6 l1.4 -7.5 l-5.5 -5 l7.5 -1z" fill="#E6B54A" stroke="#8a5a14" stroke-width="1.5"/>
</svg>`;

// เมล็ดสุ่ม: คนเดิมได้ดวงเดิม ถ้าไม่กรอกข้อมูลก็สุ่มครั้งเดียวแล้วเก็บไว้
function seedKey() {
  if (isPersonal()) {
    const p = getProfile();
    return `${(p.name || '').toLowerCase()}|${p.birth || ''}|months-${YEAR}`;
  }
  let s = store.get('months.seed', null);
  if (!s) { s = String(Math.random()).slice(2); store.set('months.seed', s); }
  return `anon-${s}-${YEAR}`;
}

// ทำนายทั้งปีเป็นเลขดัชนี (สลับภาษาแล้วยังได้ดวงเดียวกัน)
export function readYear(key = seedKey(), nAreas = TH.areas.length) {
  const r = seededRng(key);
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const great = 3 + Math.floor(r() * 3), careful = 1 + Math.floor(r() * 3), mid = 2;
  const levels = shuffle([
    ...Array(great).fill('great'), ...Array(careful).fill('careful'), ...Array(mid).fill('mid'),
    ...Array(12 - great - careful - mid).fill('good'),
  ]);
  const idx = [...Array(nAreas).keys()];
  // ไม่ให้สองเดือนติดกันได้ด้านเดียวกัน: สลับใหม่จนไม่ซ้ำ (ไม่กี่รอบก็ได้)
  let areaOrder;
  for (let t = 0; t < 50; t++) {
    areaOrder = [...shuffle(idx), ...shuffle(idx)].slice(0, 12);
    if (areaOrder.every((x, k) => k === 0 || x !== areaOrder[k - 1])) break;
  }
  return levels.map((lv, m) => ({ m, a: areaOrder[m], lv, i: Math.floor(r() * 2) }));
}

function view(year) {
  const D = byLang(TH, EN);
  const cards = year.map(({ m, a, lv, i }) => {
    const area = D.areas[a], item = area[lv][i];
    return { m, lv, stars: STARS[lv], month: D.months[m], short: D.monthsShort[m], area: area.name, color: area.color, tag: item.tag, text: item.text };
  });
  const total = cards.reduce((s, c) => s + c.stars, 0);
  const word = D.yearWords.find(w => total >= w.min);
  const best = cards.filter(c => c.lv === 'great').map(c => c.short);
  const watch = cards.filter(c => c.lv === 'careful').map(c => c.short);
  return { cards, total, word, best, watch };
}

const starsHtml = (n) => `<span class="mo-stars" aria-label="${n}/5">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;

function cardHtml(c, hidden) {
  return `
    <li class="mo-card lv-${c.lv}${hidden ? ' is-hidden' : ''}" style="--c:${c.color}">
      <div class="mo-top"><span class="mo-name">${escapeHtml(c.month)}</span>${starsHtml(c.stars)}</div>
      <span class="mo-area"><i></i>${escapeHtml(c.area)} · ${LEVEL_NAME()[c.lv]}</span>
      <b class="mo-tag">${escapeHtml(c.tag)}</b>
      <p>${escapeHtml(c.text)}</p>
    </li>`;
}

function summaryHtml(v) {
  const list = (a) => a.length ? a.join(', ') : '-';
  return `
    <article class="slip is-open mo-summary">
      <div class="slip-head">
        <div class="slip-no">${escapeHtml(v.word.word)}</div>
        <div class="slip-level">${v.total}/60</div>
      </div>
      <p>${escapeHtml(v.word.text)}</p>
      <dl>
        <dt>${tr('เดือนดวงพุ่ง', 'Best months')}</dt><dd>${escapeHtml(list(v.best))}</dd>
        <dt>${tr('เดือนต้องระวัง', 'Careful months')}</dt><dd>${escapeHtml(list(v.watch))}</dd>
      </dl>
      <p class="slip-cat">${escapeHtml(kaokaiSays())} ${tr('ดวงทั้งปีของคุณเป็นแบบนี้ กลับมาดูอีกกี่ครั้งก็ได้ผลเดิมนะเหมียว', 'this is your whole year. Come back any time, it stays the same, meow.')}</p>
    </article>
    <div class="actions"><button class="btn" type="button" data-save></button></div>
    <p class="hint save-status" role="status"></p>`;
}

function mount(el) {
  const opened = store.get('months.opened', false);
  const year = readYear();
  const v = view(year);

  el.innerHTML = `
    <h1>${tr(`ดวง 12 เดือน ปี ${YEAR}`, 'Your 2027, month by month')}</h1>
    <p class="hint">${tr('น้องก้าวก่ายจะเปิดปฏิทินทีละเดือน บอกว่าเดือนไหนเด่นเรื่องอะไร เดือนไหนต้องระวัง', 'Kaokai flips through the calendar and tells you what each month brings, and which months to watch.')}</p>
    ${isPersonal() ? '' : `<p class="hint mo-tip">${tr('ยังไม่ได้กรอกชื่อหรือวันเกิดที่หน้าแรก ดวงนี้น้องก้าวก่ายสุ่มให้ กรอกแล้วจะได้ดวงเฉพาะตัวคุณ', 'You have not added your name or birthday on the home page, so Kaokai picked this at random. Add them for a reading that is yours alone.')}</p>`}
    <div class="actions mo-start"${opened ? ' hidden' : ''}><button class="btn" type="button" data-open>${tr('เปิดปฏิทินปี 2570', 'Open the 2027 calendar')}</button></div>
    <ol class="mo-grid" aria-live="polite">${opened ? v.cards.map(c => cardHtml(c)).join('') : ''}</ol>
    <div class="mo-result">${opened ? summaryHtml(v) : ''}</div>`;

  const grid = el.querySelector('.mo-grid');
  const result = el.querySelector('.mo-result');

  function bindSave() {
    bindShare(result.querySelector('[data-save]'), result.querySelector('.save-status'), () => ({
      heading: forName(`ดวง 12 เดือน ${YEAR}`, '2027 by Month'),
      title: v.word.word,
      stamp: tr(`คะแนนดวง ${v.total}/60`, `Score ${v.total}/60`),
      months: v.cards.map(c => ({ name: c.short, stars: c.stars, tag: c.tag, color: c.color })),
      note: `${tr('เดือนพุ่ง', 'Best')}: ${v.best.join(', ') || '-'}  ${tr('เดือนระวัง', 'Careful')}: ${v.watch.join(', ') || '-'}`,
    }), 'months-kaokai.png', tr(`ดวง 12 เดือนปี ${YEAR} ของฉันคือ "${v.word.word}" ดูของคุณกับน้องก้าวก่ายได้เลย`, `My 2027 is "${v.word.word}". Get yours from Kaokai the cat.`));
  }
  if (opened) bindSave();

  el.querySelector('[data-open]').addEventListener('click', async (e) => {
    e.currentTarget.disabled = true;
    store.set('months.opened', true);
    grid.innerHTML = v.cards.map(c => cardHtml(c, true)).join('');
    const items = grid.querySelectorAll('.mo-card');
    for (const it of items) {
      await wait(160);
      it.classList.remove('is-hidden');
    }
    el.querySelector('.mo-start').hidden = true;
    await wait(250);
    result.innerHTML = summaryHtml(v);
    bindSave();
    if (!reducedMotion()) result.querySelector('.slip').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

export default { id: 'months', name: () => tr('ดวง 12 เดือน', '12-month fortune'), blurb: () => tr(`ดวงทีละเดือน ปี ${YEAR}`, 'Your 2027, month by month'), icon, mount };
