import * as TH from '../data/tarot-data.js';
import * as EN from '../data/tarot-data.en.js';
import * as XTH from '../data/tarot-extra.js';
import * as XEN from '../data/tarot-extra.en.js';
import * as HTH from '../data/tarot-horseshoe.js';
import * as HEN from '../data/tarot-horseshoe.en.js';
import * as MTH from '../data/tarot-minor.js';
import * as MEN from '../data/tarot-minor.en.js';
import { tr, byLang, isEn } from '../i18n.js';
import { wait, escapeHtml, store } from '../util.js';

// สับไพ่ด้วยตัวสุ่มที่ส่งเข้ามา (มีโปรไฟล์ = สำรับเดิมทั้งวัน)
const shuffleWith = (arr, rand) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
import { rngFor, forName, kaokaiSays, getProfile } from '../profile.js';
import { bindShare } from '../share.js';
import { cardSVG, backSVG } from '../tarot-art.js';
import { theme } from '../theme.js';
const tarotTitle = () => tr(`ไพ่ยิปซี${theme.festival()}`, `${theme.festival()} Tarot`);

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

// แบบเปิดไพ่ (spread) ที่เลือกได้
function spreads() {
  const st = getProfile()?.status || '';
  return [
    { id: 'year', n: 3, chip: tr('ดวงปีหน้า', 'Next year'), seed: 'tarot',
      hint: tr('นึกถึงคำถามในใจ แล้วเลือกไพ่ 3 ใบ เรียงจากสิ่งที่ผ่านมา ตอนนี้ และปีหน้า', 'Hold a question in your mind, then pick 3 cards: the past, right now, and next year.'),
      positions: null }, // ใช้ positions จาก tarot-data
    { id: 'daily', n: 1, chip: tr('ไพ่ประจำวัน', 'Card of the day'), seed: 'tarot-daily',
      hint: tr('หายใจลึกๆ แล้วเลือกไพ่ 1 ใบ ดูว่าวันนี้น้องก้าวก่ายมีอะไรจะบอก', 'Take a deep breath and pick 1 card to see what today holds.'),
      positions: [{ key: 'daily', label: tr('วันนี้', 'Today') }] },
    { id: 'yesno', n: 1, chip: tr('ถามใจ ใช่/ไม่ใช่', 'Yes or no'), seed: 'tarot-yesno',
      hint: tr('ตั้งคำถามที่ตอบได้ว่าใช่หรือไม่ใช่ไว้ในใจ แล้วเลือกไพ่ 1 ใบ', 'Hold a yes-or-no question in your mind, then pick 1 card.'),
      positions: [{ key: 'why', label: tr('คำตอบ', 'The answer') }] },
    { id: 'love', n: 3, chip: tr('ดวงความรัก', 'Love'), seed: 'tarot-love',
      hint: st === 'single'
        ? tr('นึกถึงความรักที่อยากเจอ แล้วเลือกไพ่ 3 ใบ', 'Think of the love you hope to find, then pick 3 cards.')
        : tr('นึกถึงคนในใจ แล้วเลือกไพ่ 3 ใบ: ตัวคุณ อีกฝ่าย และความสัมพันธ์', 'Think of that special someone, then pick 3 cards: you, them, and the two of you.'),
      positions: [
        { key: 'you', label: tr('ตัวคุณ', 'You') },
        { key: 'them', label: st === 'single' ? tr('คนที่จะเข้ามา', 'Who is coming') : tr('อีกฝ่าย', 'Them') },
        { key: 'us', label: st === 'single' ? tr('ความรักที่รออยู่', 'The love ahead') : tr('ความสัมพันธ์', 'The two of you') },
      ] },
    { id: 'horseshoe', n: 7, chip: tr('เกือกม้า 7 ใบ', 'Horseshoe, 7 cards'), seed: 'tarot-horseshoe',
      hint: tr('นึกถึงเรื่องที่อยากรู้ให้ชัด แล้วเลือกไพ่ 7 ใบ ไล่ตั้งแต่อดีตจนถึงผลลัพธ์', 'Hold one question clearly in mind, then pick 7 cards, from the past to the outcome.'),
      positions: [
        { key: 'past', label: tr('อดีต', 'Past') },
        { key: 'present', label: tr('ตอนนี้', 'Now') },
        { key: 'future', label: tr('อนาคต', 'Future') },
        { key: 'block', label: tr('อุปสรรค', 'Obstacle') },
        { key: 'people', label: tr('คนรอบตัว', 'People') },
        { key: 'advice', label: tr('คำแนะนำ', 'Advice') },
        { key: 'outcome', label: tr('ผลลัพธ์', 'Outcome') },
      ] },
  ];
}

const ANSWER = {
  yes: () => tr('ใช่', 'Yes'),
  no: () => tr('ไม่ใช่', 'No'),
  wait: () => tr('รอก่อน', 'Not yet'),
};

// คำพูดก้าวก่ายท้ายคำทำนาย สุ่มใหม่ทุกครั้ง (ไม่ผูกกับสำรับ) และไม่ซ้ำกับครั้งก่อน
const SAYS = {
  daily: () => [
    tr('ไพ่ใบนี้ก้าวก่ายขอฝากไว้ทั้งวัน พรุ่งนี้มาเปิดใบใหม่นะเหมียว', 'Keep this card with you all day. Come back tomorrow for a new one, meow.'),
    tr('วันนี้จะดีแค่ไหน ไพ่บอกครึ่งนึง อีกครึ่งอยู่ที่ขนมที่คุณจะเอามาให้ก้าวก่าย', 'Half of how good today is comes from the card. The other half comes from the treats you bring Kaokai.'),
    tr('ก้าวก่ายนั่งเฝ้าไพ่ให้แล้ว ออกไปลุยได้เลยเหมียว', 'Kaokai is guarding your card. Go out and get it, meow.'),
    tr('ถ้าวันนี้เหนื่อย ให้นึกถึงก้าวก่ายนอนกลิ้งอยู่ แล้วจะยิ้มออก', 'If today gets tiring, picture Kaokai rolling around. You will smile.'),
    tr('ไพ่ประจำวันแม่นที่สุดตอนเช้า แต่ก้าวก่ายแม่นทั้งวันเหมียว', 'A daily card works best in the morning. Kaokai works all day, meow.'),
  ],
  yesno: () => [
    tr('ไพ่ตอบแล้ว ส่วนใจคุณตอบว่ายังไง ก้าวก่ายอยากรู้เหมือนกันเหมียว', 'The card has answered. What does your heart say? Kaokai is curious too, meow.'),
    tr('ถ้าคำตอบตรงใจ ก็ลุยเลย ถ้าไม่ตรงใจ ก็ถามตัวเองว่าจริงๆ อยากได้คำตอบไหน', 'If the answer feels right, go for it. If not, ask yourself which answer you were hoping for.'),
    tr('ก้าวก่ายตอบได้แค่ใช่ ไม่ใช่ กับ ขอขนมอีก', 'Kaokai only answers yes, no, and more treats please.'),
    tr('อย่าถามซ้ำจนกว่าจะได้คำตอบที่ชอบนะ ไพ่จะงอนเหมือนก้าวก่าย', 'Do not keep asking until you get the answer you like. The cards will sulk, just like Kaokai.'),
    tr('คำตอบนี้ก้าวก่ายเซ็นรับรองด้วยอุ้งเท้าแล้วเหมียว', 'Kaokai has signed off on this answer with a paw print, meow.'),
  ],
  horseshoe: () => [
    tr('ไพ่ 7 ใบเล่าเรื่องครบแล้ว ส่วนตอนจบ คุณเป็นคนเขียนเองนะเหมียว', 'Seven cards told the whole story. The ending is yours to write, meow.'),
    tr('เกือกม้าเป็นของนำโชค ก้าวก่ายเลยแขวนไว้ให้ที่หน้าประตูใจคุณแล้ว', 'Horseshoes bring luck. Kaokai has hung one on the door of your heart.'),
    tr('อ่านไพ่ 7 ใบเหนื่อยเหมือนกันนะ ขอขนมสักชิ้นเป็นค่าครูได้มั้ยเหมียว', 'Reading seven cards is tiring. Could Kaokai have a treat as a fee, meow?'),
    tr('ถ้าใบไหนอ่านแล้วสะดุดใจ ใบนั้นแหละคือสิ่งที่ต้องฟังที่สุด', 'Whichever card made you stop and think is the one to listen to most.'),
    tr('อุปสรรคมีไว้ข้าม คำแนะนำมีไว้ทำ ผลลัพธ์มีไว้ฉลองเหมียว', 'Obstacles are for jumping, advice is for following, outcomes are for celebrating, meow.'),
  ],
  love: () => [
    tr('เรื่องหัวใจไพ่บอกได้ครึ่งเดียว อีกครึ่งอยู่ที่คุณกล้าแค่ไหนเหมียว', 'Cards can only tell half of a love story. The other half is how brave you are, meow.'),
    tr('ก้าวก่ายเชียร์อยู่ แต่ถ้าไปเดตอย่าลืมห่อขนมกลับมาฝากด้วย', 'Kaokai is cheering for you. If you go on a date, bring back a snack.'),
    tr('ความรักก็เหมือนแมว ยิ่งไล่ยิ่งหนี นั่งเฉยๆ เดี๋ยวก็มาเอง', 'Love is like a cat. Chase it and it runs. Sit still and it comes to you.'),
    tr('ใครทำให้คุณยิ้มได้เท่าก้าวก่าย คนนั้นแหละใช่', 'Whoever makes you smile as much as Kaokai does is the one.'),
    tr('รักตัวเองก่อน แล้วค่อยรักคนอื่น ส่วนก้าวก่ายรักได้ตลอดเลยเหมียว', 'Love yourself first, then others. Kaokai you can love any time, meow.'),
  ],
};
let lastSay = '';
const pickSay = (lines) => {
  const pool = lines.length > 1 ? lines.filter(l => l !== lastSay) : lines;
  lastSay = pool[Math.floor(Math.random() * pool.length)];
  return lastSay;
};

function mount(el) {
  const { cards, positions: yearPos, catSays } = byLang(TH, EN);
  const { extra } = byLang(XTH, XEN);
  const { hs } = byLang(HTH, HEN);
  // สำรับเต็ม 78 ใบ: ชุดใหญ่ 22 + ชุดเล็ก 56
  const full = [...cards, ...byLang(MTH, MEN).minor];
  // ภาษาไทยแสดง "ชื่อไทย (The Name)" ภาษาอังกฤษแสดงชื่ออังกฤษอย่างเดียว
  const cardTitle = c => (isEn() ? c.name : `${c.th} (${c.name})`);
  const textOf = (c, key) => (key in c ? c[key] : key in extra[c.no] ? extra[c.no][key] : hs[c.no][key]);
  const all = spreads();
  let sp = all.find(s => s.id === store.get('tarotSpread', 'year')) || all[0];

  function setup() {
    const n = sp.n;
    const positions = sp.positions || yearPos;
    const rand = rngFor(sp.seed);
    // สำรับเต็ม 78 ใบ ผู้เล่นสับเอง (กดกี่ครั้งก็ได้) ตัดไพ่ แล้วคลี่เป็นพัดให้เลือก
    let deck = shuffleWith(full, rand);
    const chosen = [];
    // แบบหลายใบ บอกว่าใบถัดไปคือตำแหน่งอะไร
    const nextPick = k => tr(`เลือกใบที่ ${k + 1} จาก ${n}: ${positions[k].label}`, `Pick card ${k + 1} of ${n}: ${positions[k].label}`);

    el.innerHTML = `
      <h1>${tarotTitle()}</h1>
      <div class="focus-pick spread-pick" role="group" aria-label="${tr('เลือกแบบเปิดไพ่', 'Choose a spread')}">
        ${all.map(s => `<button type="button" class="focus-chip" data-spread="${s.id}" aria-pressed="${s.id === sp.id}">${s.chip}</button>`).join('')}
      </div>
      <p class="hint">${sp.hint}</p>
      <div class="spread-slots n-${n}">
        ${positions.map(p => `<div class="slot"><div class="slot-frame"></div><span>${p.label}</span></div>`).join('')}
      </div>
      <div class="ritual">
        <div class="stack" aria-hidden="true">${Array.from({ length: 6 }, () => `<div>${BACK}</div>`).join('')}</div>
        <div class="cut-piles" hidden>
          ${[0, 1, 2].map(i => `<button type="button" class="pile" data-pile="${i}" aria-label="${tr('กองที่', 'Pile')} ${i + 1}"><span class="pile-cards">${Array.from({ length: 3 }, () => `<span>${BACK}</span>`).join('')}</span><span class="pile-label">${tr('กอง', 'Pile')} ${i + 1}</span></button>`).join('')}
        </div>
      </div>
      <p class="hint pick-status" role="status">${tr('นึกถึงคำถามในใจ แล้วกดสับไพ่ทั้งสำรับ 78 ใบ', 'Keep your question in mind and shuffle all 78 cards.')}</p>
      <div class="actions ritual-actions">
        <button class="btn" type="button" data-shuffle>${tr('สับไพ่', 'Shuffle')}</button>
        <button class="btn-quiet" type="button" data-cut hidden>${tr('ตัดไพ่', 'Cut the deck')}</button>
      </div>
      <div class="fan" hidden><div class="fan-track"></div></div>
      <p class="hint fan-tip" hidden>${tr('ปัดซ้ายขวาดูไพ่ทั้ง 78 ใบ แล้วแตะใบที่รู้สึกว่าใช่', 'Swipe to see all 78 cards, then tap the one that feels right.')}</p>
      <div class="reading" aria-live="polite"></div>`;

    el.querySelector('.spread-pick').addEventListener('click', (e) => {
      const b = e.target.closest('[data-spread]');
      if (!b || b.dataset.spread === sp.id) return;
      sp = all.find(s => s.id === b.dataset.spread);
      store.set('tarotSpread', sp.id);
      setup();
    });

    const frames = el.querySelectorAll('.slot-frame');
    const status = el.querySelector('.pick-status');
    const deckEl = el.querySelector('.fan-track');
    const fanEl = el.querySelector('.fan');
    const ritual = el.querySelector('.ritual');
    const stack = el.querySelector('.stack');
    const piles = el.querySelector('.cut-piles');
    const shuffleBtn = el.querySelector('[data-shuffle]');
    const cutBtn = el.querySelector('[data-cut]');
    const ritualActions = el.querySelector('.ritual-actions');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let shuffles = 0;

    // 1) สับไพ่: กดกี่ครั้งก็ได้ ทุกครั้งสับต่อจากสำรับเดิม
    shuffleBtn.addEventListener('click', async () => {
      shuffleBtn.disabled = true;
      deck = shuffleWith(deck, rand);
      shuffles += 1;
      stack.classList.remove('is-shuffling'); void stack.offsetWidth; stack.classList.add('is-shuffling');
      if (reduced) await wait(150);
      else {
        // ข้อความเปลี่ยนตามจังหวะสับ ให้ลุ้นไปด้วย (ตรงกับคีย์เฟรม riffle ใน style.css ยาว 2.6 วิ)
        status.textContent = tr('กำลังสับไพ่ ตั้งจิตไว้นะ…', 'Shuffling. Keep your question in mind…');
        await wait(1150);
        status.textContent = tr('ไพ่กำลังเรียงตัวตามดวงคุณ…', 'The cards are finding their order…');
        await wait(950);
        status.textContent = tr('เกือบแล้ว…', 'Almost there…');
        await wait(500);
      }
      stack.classList.remove('is-shuffling');
      shuffleBtn.disabled = false;
      shuffleBtn.textContent = tr('สับอีกรอบ', 'Shuffle again');
      cutBtn.hidden = false;
      cutBtn.className = 'btn';
      shuffleBtn.className = 'btn-quiet';
      status.textContent = shuffles === 1
        ? tr('สับต่อได้จนกว่าจะรู้สึกว่าพอ แล้วกดตัดไพ่', 'Shuffle as long as you like, then cut the deck.')
        : tr(`สับไปแล้ว ${shuffles} รอบ พร้อมเมื่อไหร่ก็ตัดไพ่ได้เลย`, `Shuffled ${shuffles} times. Cut the deck when you are ready.`);
    });

    // 2) ตัดไพ่: แบ่ง 3 กอง ผู้เล่นเลือกกองที่จะวางไว้บนสุด
    cutBtn.addEventListener('click', () => {
      stack.hidden = true;
      piles.hidden = false;
      ritualActions.hidden = true;
      status.textContent = tr('แตะเลือก 1 กอง กองนั้นจะขึ้นไปอยู่บนสุดของสำรับ', 'Tap one pile. It goes on top of the deck.');
      piles.querySelector('.pile').focus();
    });
    piles.addEventListener('click', async (e) => {
      const b = e.target.closest('.pile');
      if (!b) return;
      const k = +b.dataset.pile;
      const cuts = [0, 26, 52, 78];
      const parts = [0, 1, 2].map(i => deck.slice(cuts[i], cuts[i + 1]));
      deck = [parts[k], ...parts.filter((_, i) => i !== k)].flat();
      piles.querySelectorAll('.pile').forEach(x => { x.disabled = true; x.classList.toggle('is-picked', x === b); });
      await wait(reduced ? 100 : 500);
      openFan();
    });

    // 3) คลี่ไพ่ 78 ใบเป็นพัด ปัดซ้ายขวาเลือกได้
    function openFan() {
      ritual.hidden = true;
      deckEl.innerHTML = deck.map((_, i) => `<button class="card-btn" type="button" data-i="${i}" aria-label="${tr('ไพ่คว่ำใบที่', 'Face-down card')} ${i + 1}">${BACK}</button>`).join('');
      fanEl.hidden = false;
      el.querySelector('.fan-tip').hidden = false;
      fanEl.scrollLeft = (fanEl.scrollWidth - fanEl.clientWidth) / 2;
      bend();
      status.textContent = n === 1 ? tr('เลือกไพ่ 1 ใบ', 'Pick a card') : n > 3 ? nextPick(0) : tr('เลือกใบแรก', 'Pick your first card');
    }
    // ไพ่กลางจอตั้งตรง ไพ่ที่ห่างออกไปเอียงและต่ำลง เหมือนพัดที่หมุนตามนิ้วปัด
    let bendQueued = false;
    function bend() {
      bendQueued = false;
      const box = fanEl.getBoundingClientRect();
      const mid = box.left + box.width / 2, half = Math.min(box.width / 2, 300);
      for (const b of deckEl.children) {
        const r = b.getBoundingClientRect();
        const d = Math.max(-1.6, Math.min(1.6, (r.left + r.width / 2 - mid) / half));
        b.style.setProperty('--r', `${(d * 16).toFixed(1)}deg`);
        b.style.setProperty('--y', `${(d * d * 22).toFixed(1)}px`);
      }
    }
    fanEl.addEventListener('scroll', () => { if (!bendQueued) { bendQueued = true; requestAnimationFrame(bend); } }, { passive: true });
    // ลากพัดด้วยเมาส์ได้เหมือนปัดนิ้ว (นิ้วบนมือถือเลื่อนเองอยู่แล้ว) ถ้าลากเกิน 6px ไม่นับเป็นการเลือกไพ่
    let drag = null, dragged = false;
    fanEl.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      drag = { x: e.clientX, left: fanEl.scrollLeft }; dragged = false;
    });
    fanEl.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!dragged && Math.abs(dx) > 6) { dragged = true; fanEl.classList.add('is-dragging'); fanEl.setPointerCapture(e.pointerId); }
      if (dragged) fanEl.scrollLeft = drag.left - dx;
    });
    const endDrag = () => { drag = null; fanEl.classList.remove('is-dragging'); };
    fanEl.addEventListener('pointerup', endDrag);
    fanEl.addEventListener('pointercancel', endDrag);
    fanEl.addEventListener('click', (e) => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; } }, true);
    fanEl.addEventListener('dragstart', e => e.preventDefault());
    // เมาส์บนคอม: หมุนล้อเลื่อนพัดไปซ้ายขวา
    fanEl.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const max = fanEl.scrollWidth - fanEl.clientWidth;
      if ((e.deltaY < 0 && fanEl.scrollLeft <= 0) || (e.deltaY > 0 && fanEl.scrollLeft >= max)) return;
      e.preventDefault();
      fanEl.scrollLeft += e.deltaY;
    }, { passive: false });
    const reading = el.querySelector('.reading');

    deckEl.addEventListener('click', async (e) => {
      const btn = e.target.closest('.card-btn');
      if (!btn || btn.disabled || chosen.length >= n) return;
      btn.disabled = true;
      const card = deck[+btn.dataset.i];
      const slot = frames[chosen.length];
      chosen.push(card);

      const t = document.createElement('div');
      t.className = 'tcard';
      t.innerHTML = faceHtml(card);
      slot.append(t);
      requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('is-flipped')));

      const left = n - chosen.length;
      status.textContent = n > 3 && left > 0 ? nextPick(chosen.length) : left === 2 ? tr('เลือกใบที่สอง', 'Pick your second card') : left === 1 ? tr('เลือกใบสุดท้าย', 'Pick your last card') : tr('น้องก้าวก่ายกำลังอ่านไพ่', 'Kaokai is reading your cards');
      if (left > 0) return;

      fanEl.classList.add('is-done');
      await wait(1000);
      fanEl.hidden = true;
      el.querySelector('.fan-tip').hidden = true;
      status.hidden = true;
      showReading(chosen, positions);
    });

    function showReading(chosen, positions) {
      const cat = pickSay(sp.id === 'year' ? catSays : SAYS[sp.id]());
      const ans = sp.id === 'yesno' ? textOf(chosen[0], 'ans') : '';
      reading.innerHTML = `
        ${chosen.map((c, i) => `
          <article class="has-art">
            <div class="art">${cardSVG(c)}</div>
            <div>
              <p class="pos">${positions[i].label}</p>
              ${ans ? `<p class="tarot-ans is-${ans}">${ANSWER[ans]()}</p>` : ''}
              <h2>${escapeHtml(cardTitle(c))}</h2>
              <p><em>${escapeHtml(c.theme)}</em></p>
              <p>${escapeHtml(textOf(c, positions[i].key))}</p>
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
      const short = c => (isEn() ? c.name : c.th);
      const one = n === 1;
      const title = sp.id === 'yesno' ? `${tr('ไพ่ตอบว่า', 'The cards say')} ${ANSWER[ans]()}`
        : sp.id === 'daily' ? tr('ไพ่ประจำวันของคุณ', 'Your card of the day')
        : sp.id === 'love' ? tr('ดวงความรักของคุณ', 'Your love reading')
        : sp.id === 'horseshoe' ? tr('ไพ่เกือกม้า 7 ใบ', 'Horseshoe spread')
        : tr('ไพ่ 3 ใบของคุณ', 'Your 3 cards');
      const rows = one
        ? [{ label: short(chosen[0]), text: textOf(chosen[0], positions[0].key) }]
        : chosen.map((c, i) => ({ label: positions[i].label, text: sp.id === 'horseshoe' ? tr(`${c.th}: ${c.theme}`, c.name) : sp.id === 'year' ? `${c.th}: ${c.theme}` : `${short(c)}: ${textOf(c, positions[i].key)}` }));
      bindShare(reading.querySelector('[data-save]'), reading.querySelector('.save-status'), () => ({
        heading: forName(tarotTitle(), tarotTitle()),
        title,
        images: chosen.map(c => cardSVG(c)),
        rows,
        note: `${kaokaiSays()} ${tr(cat, cat.split(/(?<=[.!?])\s+/)[0])}`,
        compact: !one && (sp.id === 'love' || sp.id === 'horseshoe' || isEn()),
        imageGap: sp.id === 'horseshoe' ? 12 : 30,
        imageSize: one ? [220, 352] : sp.id === 'horseshoe' ? [108, 173] : sp.id === 'love' ? [170, 272] : tr(undefined, [170, 272]),
      }), 'tarot-kaokai.png', tr(`เปิดไพ่ยิปซีกับน้องก้าวก่าย ได้ ${chosen.map(c => c.th).join(', ')}`, `My Christmas tarot with Kaokai: ${chosen.map(c => c.name).join(', ')}`));
    }
  }

  setup();
}

export default {
  id: 'tarot',
  name: () => tr('ไพ่ยิปซี', 'Tarot'),
  blurb: () => tr('ดวงปีหน้า รายวัน ความรัก ถามใจ เกือกม้า', 'Year, daily, love, yes/no, horseshoe'),
  icon,
  mount,
};
