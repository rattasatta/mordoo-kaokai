// ก้าวก่ายเสี่ยงทาย: ตั้งจิตอธิษฐาน แล้วประเคนของทั้ง 20 อย่างให้น้องก้าวก่ายเลือกเอง
// น้องไล่ดมทีละหมวด แต่ละหมวดหยิบได้ 1 อย่างหรือไม่หยิบเลยก็ได้
// ของที่หยิบ = ดวงปี 2570 ด้านนั้น น้องจะใส่/กิน/ถือ/เล่นของทุกชิ้นที่หยิบ ไม่หยิบอะไรเลย = หลับ
// รอบแรกของวันแม่นสุด (สุ่มแบบคงที่ตามโปรไฟล์) เล่นซ้ำได้แต่ความขลังลดลง

import * as TH from '../data/tribute-data.js';
import * as EN from '../data/tribute-data.en.js';
import { tr, byLang } from '../i18n.js';
import { escapeHtml, todayKey, store, wait, reducedMotion } from '../util.js';
import { rngFor, forName, kaokaiSays } from '../profile.js';
import { bindShare } from '../share.js';
import { itemSVG, itemBody } from '../tribute-art.js';
import { kaokaiLook } from '../kaokai-look.js';
import { theme } from '../theme.js';

// โอกาสที่น้องจะหยิบของในแต่ละหมวด (ไม่หยิบเลยทั้ง 4 หมวด ≈ 2.6% = ตอนจบหลับ)
const PICK_CHANCE = 0.6;
const MAGIC = [100, 70, 40];
const magicLabel = r => (!r ? tr('รอบแรกของวัน', 'First of the day') : MAGIC[r] ? tr(`ความขลัง ${MAGIC[r]}%`, `${MAGIC[r]}% magic`) : tr('ดูขำๆ', 'Just for fun'));
const teaseFor = (r) => {
  if (!r) return '';
  if (r === 1) return tr('ประเคนซ้ำได้นะ แต่รอบแรกแม่นสุดเหมียว', 'Offer again if you like, but the first one counts most, meow.');
  if (r === 2) return tr('ประเคนจนกว่าน้องจะหยิบของที่ชอบเหรอเหมียว', 'Offering till Kaokai picks your favourite, meow?');
  return tr('น้องก้าวก่ายอิ่มแล้ว อันนี้ดูขำๆ นะเหมียว', 'Kaokai is full now. This one is just for fun, meow.');
};

const icon = `<svg viewBox="0 0 92 112">
  <ellipse cx="46" cy="92" rx="40" ry="11" fill="#C4902C"/>
  <ellipse cx="46" cy="89" rx="40" ry="10" fill="#E6B54A"/>
  <ellipse cx="46" cy="88" rx="31" ry="6" fill="#F2D58C"/>
  <g transform="translate(16 30) scale(.5)">${itemBody('platu')}</g>
  <g transform="translate(46 24) scale(.5)">${itemBody('crown')}</g>
</svg>`;

function mount(el) {
  const D = byLang(TH, EN), { sleep } = D;
  // ของบางชิ้นสลับตามเทศกาล เช่น ปีใหม่ใช้ที่คาดผมดาวแทนหมวกกวางเรนเดียร์
  const swap = (D.swaps || {})[theme.tribute] || {};
  const cats = D.cats.map(c => ({ ...c, items: c.items.map(it => swap[it.id] || it) }));
  // state จากเวอร์ชันก่อนหน้า (ไม่มี took) ไม่นับ
  const today = () => { const st = store.get('tribute', null); return st && st.date === todayKey() && Array.isArray(st.took) ? st : null; };
  let busy = false;

  el.innerHTML = `
    <h1>${tr('ก้าวก่ายเสี่ยงทาย', "Kaokai's Pick")}</h1>
    <p class="hint">${tr('ตั้งจิตอธิษฐานถึงปี 2570 แล้วประเคนของให้น้องก้าวก่าย ของที่น้องหยิบคือดวงของคุณ', 'Make a wish for 2027, then offer these to Kaokai. Whatever Kaokai takes is your fortune.')}</p>
    <div class="tb-stage">
      <div class="tb-cat-look">${kaokaiLook({ label: tr('น้องก้าวก่าย', 'Kaokai') })}</div>
      <div class="tb-table">
        ${cats.map((c, ci) => `
          <div class="tb-row">
            <div class="tb-row-label">${escapeHtml(c.name)} <span>${tr('ดวง', '')}${escapeHtml(c.area)}</span></div>
            <div class="tb-dishes">
              ${c.items.map((it, ii) => `<div class="tb-dish" data-c="${ci}" data-i="${ii}" title="${escapeHtml(it.name)}">${itemSVG(it.id, it.name)}</div>`).join('')}
            </div>
          </div>`).join('')}
      </div>
    </div>
    <div class="actions tb-go"><button class="btn" type="button" data-go>${tr('ตั้งจิตแล้ว ประเคนของ', 'Wish made. Offer them')}</button></div>
    <p class="hint tb-status" role="status"></p>
    <div class="result" aria-live="polite"></div>`;

  const look = el.querySelector('.tb-cat-look');
  const table = el.querySelector('.tb-table');
  const rows = [...el.querySelectorAll('.tb-row')];
  const dishes = [...el.querySelectorAll('.tb-dish')];
  const dishAt = (ci, ii) => dishes[ci * 5 + ii];
  const goWrap = el.querySelector('.tb-go');
  const go = el.querySelector('[data-go]');
  const status = el.querySelector('.tb-status');
  const result = el.querySelector('.result');

  // ลุคของน้องจากของที่หยิบ (หยิบถึงหมวดไหนก็ใส่ถึงหมวดนั้น ใช้ตอนแต่งตัวทีละชิ้นด้วย)
  const lookOf = (took, upto = cats.length) => {
    const o = {};
    took.slice(0, upto).forEach((ii, ci) => { if (ii >= 0) o[cats[ci].id] = cats[ci].items[ii].id; });
    return o;
  };
  const picked = took => took.map((ii, ci) => (ii >= 0 ? { cat: cats[ci], item: cats[ci].items[ii] } : null)).filter(Boolean);
  const lookFor = (took) => {
    const got = picked(took);
    if (!got.length) return kaokaiLook({ sleep: true, label: sleep.name });
    return kaokaiLook({ ...lookOf(took), label: got.map(g => g.item.name).join(', ') });
  };
  const titleOf = (got) => (!got.length ? sleep.name : got.length === 1 ? tr(`น้องเลือก ${got[0].item.name}`, got[0].item.name) : tr(`น้องหยิบ ${got.length} อย่าง`, `Kaokai took ${got.length}`));

  function render(took, repeats) {
    const got = picked(took);
    const title = titleOf(got);
    const badge = !got.length ? sleep.area : got.length === 1 ? got[0].cat.area : tr(`${got.length} ดวง`, `${got.length} of 4`);
    const body = !got.length
      ? `<p>${escapeHtml(sleep.text)}</p><dl><dt>${tr('ทำปีนี้', 'This year')}</dt><dd>${escapeHtml(sleep.tip)}</dd></dl>`
      : cats.map((c, ci) => {
        const ii = took[ci];
        if (ii < 0) return `<section class="tb-fort is-skip"><h3>${tr('ดวง', '')}${escapeHtml(c.area)}</h3><p>${escapeHtml(c.skip)}</p></section>`;
        const it = c.items[ii];
        return `<section class="tb-fort"><h3>${tr('ดวง', '')}${escapeHtml(c.area)}: ${escapeHtml(it.name)}</h3><p>${escapeHtml(it.text)}</p><p class="tb-tip"><b>${tr('ทำปีนี้', 'This year')}</b> ${escapeHtml(it.tip)}</p></section>`;
      }).join('');
    result.innerHTML = `
      <article class="slip is-open">
        <div class="slip-magic${repeats ? ' is-repeat' : ''}">${magicLabel(repeats)}</div>
        ${repeats ? `<p class="slip-tease">${escapeHtml(teaseFor(repeats))}</p>` : ''}
        <div class="slip-head">
          <div class="slip-no">${escapeHtml(title)}</div>
          <div class="slip-level">${escapeHtml(badge)}</div>
        </div>
        ${body}
        <p class="slip-cat">${escapeHtml(kaokaiSays())} ${tr('ของที่น้องหยิบวันนี้คือสิ่งที่ดวงอยากบอกคุณที่สุด พรุ่งนี้มาประเคนใหม่ได้นะเหมียว', 'what I take today is what your stars most want to tell you. Come offer again tomorrow, meow.')}</p>
      </article>
      <div class="actions"><button class="btn" type="button" data-save></button><button class="btn-quiet" type="button" data-again>${tr('ประเคนอีกรอบ', 'Offer again')}</button></div>
      <p class="hint save-status" role="status"></p>`;
    result.querySelector('[data-again]').addEventListener('click', offer);
    const size = got.length >= 3 ? [276, 359] : got.length === 2 ? [290, 377] : [304, 396];
    bindShare(result.querySelector('[data-save]'), result.querySelector('.save-status'), () => ({
      heading: forName('ก้าวก่ายเสี่ยงทาย', "Kaokai's Pick"),
      title,
      images: [lookFor(took)],
      imageSize: size,
      mascot: false,
      stamp: magicLabel(repeats),
      rows: got.length
        ? got.map(g => ({ label: tr(`ดวง${g.cat.area}`, g.cat.area), text: got.length === 1 ? g.item.text : `${g.item.name}: ${g.item.short}` }))
          .concat(got.length === 1 ? [{ label: tr('ทำปีนี้', 'This year'), text: got[0].item.tip }] : [])
        : [{ label: sleep.area, text: sleep.text }, { label: tr('ทำปีนี้', 'This year'), text: sleep.tip }],
      note: `${kaokaiSays()} ${tr('มาประเคนของให้น้องเลือกบ้างนะเหมียว', 'come offer me something too, meow.')}`,
    }), 'kaokai-pick.png', got.length
      ? tr(`น้องก้าวก่ายหยิบ ${got.map(g => g.item.name).join(' ')} ให้ฉัน ดวงปี 2570 มาแล้ว`, `Kaokai picked ${got.map(g => g.item.name).join(', ')} for my 2027`)
      : tr('น้องก้าวก่ายหลับไปเลย ปีนี้ให้พักใจ', 'Kaokai fell asleep. This year is for rest.'));
  }

  function clearMarks() {
    dishes.forEach(d => d.classList.remove('is-sniff', 'is-chosen', 'is-dim'));
    rows.forEach(r => r.classList.remove('is-turn', 'is-skip'));
  }

  function showState(took, repeats) {
    clearMarks();
    took.forEach((ii, ci) => {
      rows[ci].classList.toggle('is-skip', ii < 0);
      cats[ci].items.forEach((_, j) => dishAt(ci, j).classList.add(j === ii ? 'is-chosen' : 'is-dim'));
    });
    look.innerHTML = lookFor(took);
    goWrap.hidden = true;
    status.textContent = '';
    render(took, repeats);
  }

  const draw = rand => cats.map(() => (rand() < PICK_CHANCE ? Math.floor(rand() * 5) : -1));

  const popLook = (html) => {
    look.innerHTML = html;
    look.classList.remove('is-pop'); void look.offsetWidth; look.classList.add('is-pop');
  };

  async function offer() {
    if (busy) return;
    busy = true;
    const prev = today();
    let took, repeats;
    if (!prev) {
      // รอบแรกของวัน: สุ่มแบบคงที่ตามชื่อ/วันเกิด/วันนี้
      took = draw(rngFor('tribute'));
      store.set('tribute', { date: todayKey(), took, repeats: 0 });
      repeats = 0;
    } else {
      prev.repeats += 1;
      store.set('tribute', prev);
      repeats = prev.repeats;
      took = draw(Math.random);
    }

    goWrap.hidden = true;
    result.innerHTML = '';
    clearMarks();
    look.innerHTML = kaokaiLook({ label: tr('น้องก้าวก่าย', 'Kaokai') });
    el.querySelector('.tb-stage').scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });

    table.classList.add('is-praying');
    status.textContent = tr('ตั้งจิตอธิษฐาน...', 'Make your wish...');
    await wait(1200);
    table.classList.remove('is-praying');

    // ไล่ทีละหมวด: ดมในแถวนั้น 2-3 ถาด แล้วหยิบ (แต่งตัวเพิ่มทีละชิ้น) หรือเดินผ่านไป
    for (let ci = 0; ci < cats.length; ci++) {
      const row = rows[ci];
      row.classList.add('is-turn');
      status.textContent = tr(`น้องก้าวก่ายดม${cats[ci].name}...`, `Kaokai sniffs the ${cats[ci].name.toLowerCase()}...`);
      const ii = took[ci];
      let last = -1;
      const hops = 2 + Math.floor(Math.random() * 2);
      for (let n = 0; n < hops; n++) {
        let j;
        do { j = Math.floor(Math.random() * 5); } while (j === last || j === ii);
        last = j;
        cats[ci].items.forEach((_, k) => dishAt(ci, k).classList.toggle('is-sniff', k === j));
        look.style.setProperty('--lean', `${(j - 2) * 14}%`);
        await wait(260 + n * 60);
      }
      cats[ci].items.forEach((_, k) => dishAt(ci, k).classList.remove('is-sniff'));
      if (ii >= 0) {
        look.style.setProperty('--lean', `${(ii - 2) * 14}%`);
        cats[ci].items.forEach((_, k) => dishAt(ci, k).classList.add(k === ii ? 'is-chosen' : 'is-dim'));
        status.textContent = tr(`หยิบ${cats[ci].items[ii].name}!`, `Took the ${cats[ci].items[ii].name.toLowerCase()}!`);
        await wait(250);
        popLook(kaokaiLook({ ...lookOf(took, ci + 1) }));
        await wait(700);
      } else {
        look.style.setProperty('--lean', '0%');
        row.classList.add('is-skip');
        cats[ci].items.forEach((_, k) => dishAt(ci, k).classList.add('is-dim'));
        status.textContent = tr('ไม่เอาหมวดนี้', 'Not this one');
        await wait(600);
      }
      row.classList.remove('is-turn');
    }
    look.style.setProperty('--lean', '0%');
    if (!took.some(ii => ii >= 0)) { popLook(lookFor(took)); await wait(500); }

    showState(took, repeats);
    busy = false;
  }

  go.addEventListener('click', offer);

  // กลับมาวันเดียวกัน: โชว์ผลรอบแรกของวันนี้
  const prev = today();
  if (prev) showState(prev.took, 0);
}

export default { id: 'tribute', name: () => tr('ก้าวก่ายเสี่ยงทาย', "Kaokai's pick"), blurb: () => tr('ประเคนของ ให้น้องเลือก', 'Offer gifts, Kaokai picks'), icon, mount };
