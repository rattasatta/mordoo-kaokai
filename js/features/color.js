import { birthDays, dayKeys } from '../data/color-data.js';
import { escapeHtml, store } from '../util.js';
import { bindShare } from '../share.js';
import { cat } from '../tarot-art.js';

const icon = `<svg viewBox="0 0 92 112">
  <path d="M22 40 L36 30 Q46 38 56 30 L70 40 L80 58 L68 64 L66 104 L26 104 L24 64 L12 58 Z" fill="#C8102E" stroke="#E6B54A" stroke-width="2.5"/>
  <rect x="25" y="70" width="42" height="9" fill="#FFFAF2"/>
  <g fill="#2F6B4F"><circle cx="32" cy="74.5" r="2.5"/><circle cx="46" cy="74.5" r="2.5"/><circle cx="60" cy="74.5" r="2.5"/></g>
  <circle cx="46" cy="52" r="5" fill="#E6B54A"/>
</svg>`;

function outfitCat(d) {
  const outfit = `
    <path d="M-28 6 Q-30 40 -16 44 L16 44 Q30 40 28 6 Q20 -6 0 -6 Q-20 -6 -28 6 Z" fill="${d.luck.hex}"/>
    <path d="M-29 22 Q0 28 29 22 L29 29 Q0 35 -29 29 Z" fill="${d.charm.hex}"/>
    <path d="M-16 -4 Q0 6 16 -4" fill="none" stroke="#FFFAF2" stroke-width="4" stroke-linecap="round"/>
    <rect x="-11" y="30" width="22" height="16" rx="2" fill="${d.wealth.hex}" stroke="#E6B54A" stroke-width="1.5"/>
    <path d="M0 30 L0 46 M-11 38 L11 38" stroke="#E6B54A" stroke-width="2"/>
    <path d="M0 30 q-6 -7 -9 -2 q2 4 9 2 q6 -7 9 -2 q-2 4 -9 2" fill="#E6B54A"/>`;
  const hat = `
    <path d="M-4 -58 L12 -100 L24 -54 Z" fill="${d.charm.hex}" stroke="#FFFAF2" stroke-width="1.5"/>
    <circle cx="12" cy="-101" r="5.5" fill="#FFFAF2"/>
    <g fill="#FFFAF2"><circle cx="9" cy="-80" r="2"/><circle cx="15" cy="-68" r="2"/><circle cx="6" cy="-64" r="2"/></g>`;
  return `<svg viewBox="0 0 200 260" role="img" aria-label="น้องก้าวก่ายในชุดปาร์ตี้สี${d.luck.name}">
    <ellipse cx="100" cy="242" rx="70" ry="12" fill="rgba(0,0,0,.25)"/>
    ${cat({ x: 100, y: 172, s: 1.55, eye: 'happy', outfit, front: hat })}
  </svg>`;
}

const swatch = (c) => `<span class="chip"><span class="swatch" style="background:${c.hex}"></span>${c.name}</span>`;

function mount(el) {
  const last = store.get('birthday', null);

  el.innerHTML = `
    <h1>สีมงคลชุดปาร์ตี้</h1>
    <p class="hint">บอกน้องก้าวก่ายว่าคุณเกิดวันอะไร แล้วจะแนะนำสีชุดไปปาร์ตี้คริสต์มาสให้ปังทั้งคืน</p>
    <div class="daypick" role="group" aria-label="เลือกวันเกิด">
      ${birthDays.map(d => `<button class="daychip" type="button" data-k="${d.key}" aria-pressed="false"><span class="dot" style="background:${d.dot}"></span>${d.label}</button>`).join('')}
    </div>
    <details class="birth-calc">
      <summary>จำไม่ได้ว่าเกิดวันอะไร</summary>
      <div class="birth-row">
        <label>วันเกิด <input type="date" name="bd" min="1920-01-01" max="2026-12-31"></label>
        <label class="check"><input type="checkbox" name="night"> เกิดหลัง 18.00 น.</label>
        <button class="btn-quiet" type="button" data-calc>หาวันเกิด</button>
      </div>
      <p class="hint calc-msg" role="status"></p>
    </details>
    <div class="result" aria-live="polite"></div>`;

  const result = el.querySelector('.result');
  const chips = el.querySelectorAll('.daychip');

  function show(key, scroll = true) {
    const d = birthDays.find(b => b.key === key);
    store.set('birthday', key);
    chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.k === key)));
    result.innerHTML = `
      <article class="slip is-open outfit">
        <div class="slip-head">
          <div class="slip-no">คนเกิดวัน${escapeHtml(d.label)}</div>
        </div>
        <div class="outfit-art">${outfitCat(d)}</div>
        <dl>
          <dt>สีหลักของชุด</dt><dd>${swatch(d.luck)} เสริมดวงทั้งคืน</dd>
          <dt>สีเสริมเสน่ห์</dt><dd>${swatch(d.charm)} ใส่เป็นหมวก ผ้าพันคอ หรือเครื่องประดับ</dd>
          <dt>สีเรียกทรัพย์</dt><dd>${swatch(d.wealth)} กระเป๋าหรือกล่องของขวัญ</dd>
          <dt>สีที่ควรเลี่ยง</dt><dd>${d.avoid.map(swatch).join(' ')}</dd>
          <dt>ของขวัญนำโชค</dt><dd>${escapeHtml(d.gift)}</dd>
        </dl>
        <p class="slip-cat">ก้าวก่ายบอกว่า: ${escapeHtml(d.tip)}</p>
      </article>
      <div class="actions"><button class="btn" type="button" data-save>บันทึกรูปไปแชร์</button></div>
      <p class="hint save-status" role="status"></p>`;
    bindShare(result.querySelector('[data-save]'), result.querySelector('.save-status'), () => ({
      heading: 'สีมงคลชุดปาร์ตี้',
      title: `คนเกิดวัน${d.label}`,
      rows: [
        { label: 'สีหลัก', text: d.luck.name },
        { label: 'เสริมเสน่ห์', text: d.charm.name },
        { label: 'เรียกทรัพย์', text: d.wealth.name },
        { label: 'ควรเลี่ยง', text: d.avoid.map(c => c.name).join(' ') },
        { label: 'ของขวัญ', text: d.gift },
      ],
      note: `ก้าวก่ายบอกว่า: ${d.tip}`,
    }), `color-kaokai-${d.key}.png`, `สีชุดปาร์ตี้คริสต์มาสของคนเกิดวัน${d.label} จากน้องก้าวก่าย`);
    if (scroll) result.querySelector('.slip').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  el.querySelector('.daypick').addEventListener('click', (e) => {
    const c = e.target.closest('.daychip');
    if (c) show(c.dataset.k);
  });

  el.querySelector('[data-calc]').addEventListener('click', () => {
    const v = el.querySelector('input[name=bd]').value;
    const msg = el.querySelector('.calc-msg');
    if (!v) { msg.textContent = 'ใส่วันเดือนปีเกิดก่อน แล้วกดหาวันเกิดอีกครั้ง'; return; }
    const [y, m, d] = v.split('-').map(Number);
    let key = dayKeys[new Date(y, m - 1, d).getDay()];
    if (key === 'wed' && el.querySelector('input[name=night]').checked) key = 'wedn';
    const label = birthDays.find(b => b.key === key).label;
    msg.textContent = `คุณเกิดวัน${label}`;
    show(key);
  });

  if (last) show(last, false);
}

export default { id: 'color', name: 'สีมงคลชุดปาร์ตี้', blurb: 'ใส่สีอะไรไปปาร์ตี้ให้ปัง', icon, mount };
