import { cards, positions, catSays } from '../data/tarot-data.js';
import { shuffle, pick, wait, escapeHtml } from '../util.js';
import { renderCard, shareCanvas } from '../share.js';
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
  function setup() {
    const deck = shuffle(cards);
    const chosen = [];

    el.innerHTML = `
      <h1>ไพ่ยิปซีคริสต์มาส</h1>
      <p class="hint">นึกถึงคำถามในใจ แล้วเลือกไพ่ 3 ใบ เรียงจากสิ่งที่ผ่านมา ตอนนี้ และปีหน้า</p>
      <div class="spread-slots">
        ${positions.map(p => `<div class="slot"><div class="slot-frame"></div><span>${p.label}</span></div>`).join('')}
      </div>
      <p class="hint pick-status" role="status">เลือกใบแรก</p>
      <div class="deck">
        ${deck.map((_, i) => `<button class="card-btn" type="button" data-i="${i}" aria-label="ไพ่คว่ำใบที่ ${i + 1}">${BACK}</button>`).join('')}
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
      status.textContent = left === 2 ? 'เลือกใบที่สอง' : left === 1 ? 'เลือกใบสุดท้าย' : 'น้องก้าวก่ายกำลังอ่านไพ่';
      if (left > 0) return;

      deckEl.querySelectorAll('.card-btn').forEach(b => { b.disabled = true; });
      await wait(1000);
      deckEl.hidden = true;
      status.hidden = true;
      showReading(chosen);
    });

    function showReading(chosen) {
      const cat = pick(catSays);
      reading.innerHTML = `
        ${chosen.map((c, i) => `
          <article class="has-art">
            <div class="art">${cardSVG(c)}</div>
            <div>
              <p class="pos">${positions[i].label}</p>
              <h2>${escapeHtml(c.th)} (${c.name})</h2>
              <p><em>${escapeHtml(c.theme)}</em></p>
              <p>${escapeHtml(c[positions[i].key])}</p>
            </div>
          </article>`).join('')}
        <article class="summary"><p>ก้าวก่ายบอกว่า: ${escapeHtml(cat)}</p></article>
        <div class="actions">
          <button class="btn" type="button" data-save>บันทึกรูปไปแชร์</button>
          <button class="btn-quiet" type="button" data-again>สับไพ่ใหม่</button>
        </div>
        <p class="hint save-status" role="status"></p>`;
      reading.querySelector('article').scrollIntoView({ behavior: 'smooth', block: 'start' });

      reading.querySelector('[data-again]').addEventListener('click', () => { setup(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
      reading.querySelector('[data-save]').addEventListener('click', async (e) => {
        const b = e.currentTarget; const st = reading.querySelector('.save-status');
        b.disabled = true; st.textContent = 'กำลังสร้างรูป';
        const canvas = await renderCard({
          heading: 'ไพ่ยิปซีคริสต์มาส',
          title: 'ไพ่ 3 ใบของคุณ',
          images: chosen.map(c => cardSVG(c)),
          rows: chosen.map((c, i) => ({ label: positions[i].label, text: `${c.th}: ${c.theme}` })),
          note: `ก้าวก่ายบอกว่า: ${cat}`,
        });
        const r = await shareCanvas(canvas, 'tarot-kaokai.png', `เปิดไพ่ยิปซีกับน้องก้าวก่าย ได้ ${chosen.map(c => c.th).join(', ')}`);
        st.textContent = r === 'downloaded' ? 'บันทึกรูปแล้ว เอาไปแชร์ได้เลย' : r === 'shared' ? 'แชร์แล้ว' : '';
        b.disabled = false;
      });
    }
  }

  setup();
}

export default {
  id: 'tarot',
  name: 'ไพ่ยิปซี',
  blurb: 'เปิด 3 ใบ ดูดวงปีหน้า',
  icon,
  mount,
};
