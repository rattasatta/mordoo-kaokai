import * as TH from '../data/tarot-data.js';
import * as EN from '../data/tarot-data.en.js';
import { tr, byLang, isEn } from '../i18n.js';
import { wait, escapeHtml } from '../util.js';

// สับไพ่ด้วยตัวสุ่มที่ส่งเข้ามา (มีโปรไฟล์ = สำรับเดิมทั้งวัน)
const shuffleWith = (arr, rand) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
import { rngFor, forName, kaokaiSays } from '../profile.js';
import { bindShare } from '../share.js';
import { cardSVG, backSVG } from '../tarot-art.js';

const icon = `
<svg viewBox="0 0 92 112">
  <g transform="rotate(-14 46 70)">
    <rect x="18" y="34" width="44" height="70" rx="6" fill="#861422" stroke="#E6B54A" stroke-width="3"/>
  </g>
  <g transform="rotate(10 46 70)">
    <rect x="30" y="30" width="44" height="70" rx="6" fill="#F3E2BE" stroke="#E6B54A" stroke-width="3"/>
    <path d="M52 50 l4 9 10 1 -7.5 6.5 2.5 10 -9 -5.5 -9 5.5 2.5 -10 -7.5 -6.5 10 -1z" fill="#E6B54A"/>
  </g>
</svg>`;

const BACK = backSVG();

const faceHtml = c => `
  <div class="back">${BACK}</div>
  <div class="face">${cardSVG(c)}</div>`;

function mount(el) {
  const { cards, positions, catSays } = byLang(TH, EN);
  // ภาษาไทยแสดง "ชื่อไทย (The Name)" ภาษาอังกฤษแสดงชื่ออังกฤษอย่างเดียว
  const cardTitle = c => (isEn() ? c.name : `${c.th} (${c.name})`);

  function setup() {
    const rand = rngFor('tarot');
    const deck = shuffleWith(cards, rand);
    const chosen = [];

    el.innerHTML = `
      <h1>${tr('ไพ่ยิปซีคริสต์มาส', 'Christmas Tarot')}</h1>
      <p class="hint">${tr('นึกถึงคำถามในใจ แล้วเลือกไพ่ 3 ใบ เรียงจากสิ่งที่ผ่านมา ตอนนี้ และปีหน้า', 'Hold a question in your mind, then pick 3 cards: the past, right now, and next year.')}</p>
      <div class="spread-slots">
        ${positions.map(p => `<div class="slot"><div class="slot-frame"></div><span>${p.label}</span></div>`).join('')}
      </div>
      <p class="hint pick-status" role="status">${tr('เลือกใบแรก', 'Pick your first card')}</p>
      <div class="deck">
        ${deck.map((_, i) => `<button class="card-btn" type="button" data-i="${i}" aria-label="${tr('ไพ่คว่ำใบที่', 'Face-down card')} ${i + 1}">${BACK}</button>`).join('')}
      </div>
      <div class="reading" aria-live="polite"></div>`;

    const frames = el.querySelectorAll('.slot-frame');
    const status = el.querySelector('.pick-status');
    const deckEl = el.querySelector('.deck');
    const reading = el.querySelector('.reading');

    deckEl.addEventListener('click', async (e) => {
      const btn = e.target.closest('.card-btn');
      if (!btn || btn.disabled || chosen.length >= 3) return;
      btn.disabled = true;
      const card = deck[+btn.dataset.i];
      const slot = frames[chosen.length];
      chosen.push(card);

      const t = document.createElement('div');
      t.className = 'tcard';
      t.innerHTML = faceHtml(card);
      slot.append(t);
      requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('is-flipped')));

      const left = 3 - chosen.length;
      status.textContent = left === 2 ? tr('เลือกใบที่สอง', 'Pick your second card') : left === 1 ? tr('เลือกใบสุดท้าย', 'Pick your last card') : tr('น้องก้าวก่ายกำลังอ่านไพ่', 'Kaokai is reading your cards');
      if (left > 0) return;

      deckEl.querySelectorAll('.card-btn').forEach(b => { b.disabled = true; });
      await wait(1000);
      deckEl.hidden = true;
      status.hidden = true;
      showReading(chosen);
    });

    function showReading(chosen) {
      const cat = catSays[Math.floor(rand() * catSays.length)];
      reading.innerHTML = `
        ${chosen.map((c, i) => `
          <article class="has-art">
            <div class="art">${cardSVG(c)}</div>
            <div>
              <p class="pos">${positions[i].label}</p>
              <h2>${escapeHtml(cardTitle(c))}</h2>
              <p><em>${escapeHtml(c.theme)}</em></p>
              <p>${escapeHtml(c[positions[i].key])}</p>
            </div>
          </article>`).join('')}
        <article class="summary"><p>${escapeHtml(kaokaiSays())} ${escapeHtml(cat)}</p></article>
        <div class="actions">
          <button class="btn" type="button" data-save></button>
          <button class="btn-quiet" type="button" data-again>${tr('สับไพ่ใหม่', 'Shuffle again')}</button>
        </div>
        <p class="hint save-status" role="status"></p>`;
      reading.querySelector('article').scrollIntoView({ behavior: 'smooth', block: 'start' });

      reading.querySelector('[data-again]').addEventListener('click', () => { setup(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
      bindShare(reading.querySelector('[data-save]'), reading.querySelector('.save-status'), () => ({
        heading: forName('ไพ่ยิปซีคริสต์มาส', 'Christmas Tarot'),
        title: tr('ไพ่ 3 ใบของคุณ', 'Your 3 cards'),
        images: chosen.map(c => cardSVG(c)),
        rows: chosen.map((c, i) => ({ label: positions[i].label, text: `${c.th}: ${c.theme}` })),
        note: `${kaokaiSays()} ${tr(cat, cat.split(/(?<=[.!?])\s+/)[0])}`,
        compact: tr(false, true),
        imageSize: tr(undefined, [170, 272]), // อังกฤษยาวกว่า ย่อไพ่ลงนิดให้ข้อความพอ
      }), 'tarot-kaokai.png', tr(`เปิดไพ่ยิปซีกับน้องก้าวก่าย ได้ ${chosen.map(c => c.th).join(', ')}`, `My Christmas tarot with Kaokai: ${chosen.map(c => c.name).join(', ')}`));
    }
  }

  setup();
}

export default {
  id: 'tarot',
  name: () => tr('ไพ่ยิปซี', 'Tarot'),
  blurb: () => tr('เปิด 3 ใบ ดูดวงปีหน้า', 'Draw 3 cards for next year'),
  icon,
  mount,
};
