import * as TH from '../data/socks-data.js';
import * as EN from '../data/socks-data.en.js';
import { tr, byLang } from '../i18n.js';
import { escapeHtml, todayKey, store, wait, thaiNum } from '../util.js';
import { rngFor, forName, kaokaiSays } from '../profile.js';
import { bindShare } from '../share.js';
import { giftSVG } from '../gift-art.js';

const PATTERNS = ['stripes', 'dots', 'star', 'zigzag'];

function stocking(color, pattern, uid) {
  const body = 'M18 14 L48 14 L48 64 Q48 88 26 92 L12 92 Q0 90 2 76 Q4 64 18 62 Z';
  let deco = '';
  if (pattern === 'stripes') deco = `<g stroke="#FFFAF2" stroke-width="5" opacity=".85"><line x1="0" y1="34" x2="60" y2="34"/><line x1="0" y1="50" x2="60" y2="50"/><line x1="0" y1="66" x2="60" y2="66"/><line x1="0" y1="82" x2="60" y2="82"/></g>`;
  if (pattern === 'dots') deco = `<g fill="#FFFAF2" opacity=".85">${[[26, 32], [40, 42], [28, 54], [42, 66], [18, 74], [30, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5"/>`).join('')}</g>`;
  if (pattern === 'star') deco = `<polygon points="33,40 36,49 46,49 38,55 41,64 33,58 25,64 28,55 20,49 30,49" fill="#F2D58C"/>`;
  if (pattern === 'zigzag') deco = `<path d="M0 44 L8 38 L16 44 L24 38 L32 44 L40 38 L48 44 L56 38 M0 70 L8 64 L16 70 L24 64 L32 70 L40 64 L48 70 L56 64" stroke="#FFFAF2" stroke-width="3.5" fill="none" opacity=".85"/>`;
  return `<svg viewBox="0 0 60 100" aria-hidden="true">
    <defs><clipPath id="sk${uid}"><path d="${body}"/></clipPath></defs>
    <path d="M33 0 L33 6" stroke="#E6B54A" stroke-width="2"/>
    <path d="${body}" fill="${color}"/>
    <g clip-path="url(#sk${uid})">${deco}</g>
    <ellipse cx="8" cy="84" rx="7" ry="6" fill="#FFFAF2" opacity=".9"/>
    <rect x="13" y="5" width="40" height="16" rx="6" fill="#FFFAF2"/>
  </svg>`;
}

const icon = `<svg viewBox="0 0 92 112">
  <path d="M8 18 Q46 34 84 18" stroke="#E6B54A" stroke-width="3" fill="none"/>
  <g transform="translate(16 22) scale(1.05)">
    <path d="M18 14 L48 14 L48 64 Q48 88 26 92 L12 92 Q0 90 2 76 Q4 64 18 62 Z" fill="#C8102E"/>
    <g stroke="#FFFAF2" stroke-width="5" opacity=".85"><line x1="18" y1="36" x2="48" y2="36"/><line x1="18" y1="54" x2="48" y2="54"/></g>
    <ellipse cx="8" cy="84" rx="7" ry="6" fill="#FFFAF2"/>
    <rect x="13" y="5" width="40" height="16" rx="6" fill="#FFFAF2"/>
  </g>
</svg>`;

function resultHtml(g, art, sockNo, fresh) {
  return `
    <article class="slip is-open">
      <div class="slip-head">
        <div class="slip-no">${tr('ใบที่', 'Sock')} ${thaiNum(sockNo)}</div>
        <div class="slip-level">${escapeHtml(g.area)}</div>
      </div>
      <div class="gift-art${fresh ? ' is-new' : ''}">${art}</div>
      <p class="slip-verse">${tr('ในถุงเท้ามี', 'In your stocking:')} ${escapeHtml(g.gift)}</p>
      <p>${escapeHtml(g.text)}</p>
      <dl><dt>${tr('ทำวันนี้', 'Do today')}</dt><dd>${escapeHtml(g.tip)}</dd></dl>
      <p class="slip-cat">${escapeHtml(kaokaiSays())} ${tr('เปิดได้วันละใบนะ พรุ่งนี้มาเปิดใหม่ ของจะเปลี่ยนเหมียว', 'one stocking a day. Come back tomorrow for a new gift, meow.')}</p>
    </article>
    <div class="actions"><button class="btn" type="button" data-save></button></div>
    <p class="hint save-status" role="status"></p>`;
}

function mount(el) {
  const { gifts, sockColors } = byLang(TH, EN);
  // รูปของขวัญอ้างด้วยชื่อไทย ลำดับเดียวกันทั้งสองภาษา
  const artFor = i => giftSVG(TH.gifts[i].gift);
  const today = todayKey();
  const saved = store.get('socks', null);
  const opened = saved && saved.date === today ? saved : null;

  el.innerHTML = `
    <h1>${tr('ถุงเท้าเสี่ยงโชค', 'Lucky Stockings')}</h1>
    <p class="hint">${tr('ถุงเท้า 12 ใบแขวนรออยู่ เลือกมา 1 ใบ แล้วดูว่าวันนี้จักรวาลใส่อะไรไว้ให้คุณ', '12 stockings are hanging here. Pick one and see what the universe left for you today.')}</p>
    <div class="mantel">
      ${sockColors.map((c, i) => `
        <button class="sock" type="button" data-i="${i}" aria-label="${tr('ถุงเท้าใบที่', 'Stocking')} ${i + 1}" ${opened ? 'disabled' : ''}>
          ${stocking(c, PATTERNS[i % 4], i)}
        </button>`).join('')}
    </div>
    <p class="hint sock-status" role="status">${opened ? tr('วันนี้เปิดไปแล้ว พรุ่งนี้มาเปิดใบใหม่ได้', 'You opened one today. Come back tomorrow for another.') : tr('แตะถุงเท้าที่ถูกใจ', 'Tap the stocking you like')}</p>
    <div class="result" aria-live="polite"></div>`;

  const result = el.querySelector('.result');
  const status = el.querySelector('.sock-status');
  const socks = el.querySelectorAll('.sock');

  function show(state, fresh = false) {
    const g = gifts[state.g];
    socks.forEach((s, i) => { s.disabled = true; s.classList.toggle('is-picked', i === state.idx); });
    result.innerHTML = resultHtml(g, artFor(state.g), state.idx + 1, fresh);
    bindShare(result.querySelector('[data-save]'), result.querySelector('.save-status'), () => ({
      heading: forName('ถุงเท้าเสี่ยงโชค', 'Lucky Stockings'),
      title: tr(`ได้ ${g.gift}`, g.gift),
      images: [artFor(state.g)],
      imageSize: [180, 180],
      rows: [{ label: tr('วันนี้', 'Today'), text: g.text }, { label: tr('ทำวันนี้', 'Do today'), text: g.tip }],
      note: `${kaokaiSays()} ${tr('พรุ่งนี้มาเปิดใบใหม่นะเหมียว', 'come back tomorrow for a new one, meow.')}`,
    }), 'socks-kaokai.png', tr(`วันนี้ถุงเท้าเสี่ยงโชคของน้องก้าวก่ายให้ ${g.gift}`, `Kaokai's lucky stocking gave me: ${g.gift}`));
  }

  if (opened) show(opened);

  el.querySelector('.mantel').addEventListener('click', async (e) => {
    const btn = e.target.closest('.sock');
    if (!btn || btn.disabled) return;
    const idx = +btn.dataset.i;
    const state = { date: today, idx, g: Math.floor(rngFor(`socks-${idx}`)() * gifts.length) };
    store.set('socks', state);
    socks.forEach(s => { s.disabled = true; });
    btn.classList.add('is-shaking');
    status.textContent = tr('น้องก้าวก่ายกำลังล้วงถุงเท้า', 'Kaokai is digging into the stocking');
    await wait(900);
    btn.classList.remove('is-shaking');
    status.textContent = tr('วันนี้เปิดไปแล้ว พรุ่งนี้มาเปิดใบใหม่ได้', 'You opened one today. Come back tomorrow for another.');
    show(state, true);
    result.querySelector('.slip').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

export default { id: 'socks', name: () => tr('ถุงเท้าเสี่ยงโชค', 'Lucky stockings'), blurb: () => tr('เปิดได้วันละใบ', 'Open one a day'), icon, mount };
