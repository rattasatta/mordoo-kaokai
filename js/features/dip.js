// ล้วงขนมเสี่ยงทาย: น้องก้าวก่ายเดินวนรอบโหลขนม แล้วจุ่มมือล้วงขนมสามเหลี่ยมที่มีเลข 0-9 ขึ้นมา 3 ชิ้น
// ชิ้นที่ 1 ทำนายการเงิน ชิ้นที่ 2 ความรัก ชิ้นที่ 3 การงาน เลขสามตัวรวมกันเป็นเลขนำโชค
// รอบแรกของวันแม่นสุด (สุ่มแบบคงที่ตามโปรไฟล์) ล้วงใหม่ได้แต่ความขลังลดลง

import * as TH from '../data/dip-data.js';
import * as EN from '../data/dip-data.en.js';
import { tr, byLang } from '../i18n.js';
import { escapeHtml, todayKey, store, wait } from '../util.js';
import { rngFor, forName, kaokaiSays } from '../profile.js';
import { bindShare } from '../share.js';
import { kaokaiLook } from '../kaokai-look.js';
import { triSnack, triSVG, jarSVG } from '../dip-art.js';

const MAGIC = [100, 70, 40];
const magicLabel = r => (!r ? tr('รอบแรกของวัน', 'First of the day') : MAGIC[r] ? tr(`ความขลัง ${MAGIC[r]}%`, `${MAGIC[r]}% magic`) : tr('ดูขำๆ', 'Just for fun'));
const teaseFor = (r) => {
  if (!r) return '';
  if (r === 1) return tr('ล้วงใหม่ได้นะ แต่รอบแรกแม่นสุดเหมียว', 'Dip again if you like, but the first one counts most, meow.');
  if (r === 2) return tr('ล้วงจนกว่าจะได้เลขถูกใจเหรอเหมียว', 'Dipping till you like the number, meow?');
  return tr('ขนมใกล้หมดโหลแล้ว อันนี้ดูขำๆ นะเหมียว', 'The jar is nearly empty. This one is just for fun, meow.');
};

const icon = `<svg viewBox="0 0 92 112">
  <g transform="translate(14 30) scale(.32)">${jarSVG.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
  <g transform="translate(46 4) scale(.36)">${triSnack('7', { tilt: 12 })}</g>
</svg>`;

function mount(el) {
  const { areas, digits } = byLang(TH, EN);
  const today = () => { const st = store.get('dip', null); return st && st.date === todayKey() && Array.isArray(st.digits) ? st : null; };
  const kaokai = (hold = '') => kaokaiLook({ hold, label: tr('น้องก้าวก่าย', 'Kaokai') });

  el.innerHTML = `
    <h1>${tr('ล้วงขนมเสี่ยงทาย', "Kaokai's Lucky Dip")}</h1>
    <p class="hint">${tr('ให้น้องก้าวก่ายล้วงขนมจากโหล 3 ชิ้น แต่ละชิ้นมีเลขติดมา ทำนายการเงิน ความรัก และการงาน', 'Kaokai dips into the jar three times. Each snack has a number that reads your money, love and work.')}</p>
    <div class="dp-stage">
      <div class="dp-jar">${jarSVG}</div>
      <div class="dp-cat">${kaokai()}</div>
    </div>
    <div class="dp-slots">
      ${areas.map((a, k) => `<div class="dp-slot" data-k="${k}"><span class="dp-tri">${triSVG('?', tr('ยังไม่ได้ล้วง', 'Not yet'))}</span><span class="dp-slot-label">${escapeHtml(a)}</span></div>`).join('')}
    </div>
    <div class="actions dp-go"><button class="btn" type="button" data-go>${tr('ให้น้องล้วง', 'Let Kaokai dip')}</button></div>
    <p class="hint dp-status" role="status"></p>
    <div class="result" aria-live="polite"></div>`;

  const cat = el.querySelector('.dp-cat');
  const jar = el.querySelector('.dp-jar');
  const slots = [...el.querySelectorAll('.dp-slot')];
  const goWrap = el.querySelector('.dp-go');
  const go = el.querySelector('[data-go]');
  const status = el.querySelector('.dp-status');
  const result = el.querySelector('.result');

  let round = null; // { digits, repeats, k }
  let busy = false;

  const setSlot = (k, d, fresh) => {
    const tri = slots[k].querySelector('.dp-tri');
    tri.innerHTML = triSVG(d === null ? '?' : String(d), d === null ? tr('ยังไม่ได้ล้วง', 'Not yet') : String(d));
    tri.classList.toggle('is-new', !!fresh);
    slots[k].classList.toggle('is-filled', d !== null);
  };
  const pos = (p) => { cat.classList.remove('pos-behind', 'pos-dip', 'pos-up'); if (p) cat.classList.add(`pos-${p}`); };

  function render(ds, repeats) {
    const num = ds.join('');
    result.innerHTML = `
      <article class="slip is-open">
        <div class="slip-magic${repeats ? ' is-repeat' : ''}">${magicLabel(repeats)}</div>
        ${repeats ? `<p class="slip-tease">${escapeHtml(teaseFor(repeats))}</p>` : ''}
        <div class="slip-head">
          <div class="slip-no"><span class="dp-num">${num}</span></div>
          <div class="slip-level">${tr('เลขมงคล', 'Lucky')}</div>
        </div>
        ${ds.map((d, k) => `<section class="tb-fort"><h3>${tr('ดวง', '')}${escapeHtml(areas[k])}: ${d} ${escapeHtml(digits[d].key)}</h3><p>${escapeHtml(digits[d][['money', 'love', 'work'][k]])}</p></section>`).join('')}
        <p class="slip-cat">${escapeHtml(kaokaiSays())} ${tr('ขนมสามชิ้นนี้น้องล้วงมาให้คุณคนเดียว พรุ่งนี้มาให้น้องล้วงใหม่นะเหมียว', 'I dipped these three just for you. Come back tomorrow for a new dip, meow.')}</p>
      </article>
      <div class="actions"><button class="btn" type="button" data-save></button><button class="btn-quiet" type="button" data-again>${tr('ล้วงใหม่', 'Dip again')}</button></div>
      <p class="hint save-status" role="status"></p>`;
    result.querySelector('[data-again]').addEventListener('click', () => { startRound(); });
    bindShare(result.querySelector('[data-save]'), result.querySelector('.save-status'), () => ({
      heading: forName('ล้วงขนมเสี่ยงทาย', "Kaokai's Lucky Dip"),
      title: num,
      images: ds.map(d => triSVG(String(d))),
      imageSize: [170, 170],
      stamp: magicLabel(repeats),
      rows: ds.map((d, k) => ({ label: tr(`ดวง${areas[k]}`, areas[k]), text: `${d} ${digits[d].key}: ${digits[d][['money', 'love', 'work'][k]]}` })),
      note: `${kaokaiSays()} ${tr('มาให้น้องล้วงขนมให้บ้างนะเหมียว', 'come let me dip for you too, meow.')}`,
    }), 'kaokai-dip.png', tr(`น้องก้าวก่ายล้วงขนมได้เลข ${num} ให้ฉัน`, `Kaokai dipped the number ${num} for me`));
  }

  function showDone(ds, repeats) {
    ds.forEach((d, k) => setSlot(k, d, false));
    goWrap.hidden = true;
    status.textContent = '';
    render(ds, repeats);
  }

  // เริ่มรอบใหม่: สุ่มเลขทั้งสามตัวไว้ก่อนแล้วบันทึกทันที (รีเฟรชหน้าแล้วสุ่มใหม่ไม่ได้)
  function startRound() {
    const prev = today();
    const draw = rand => [0, 1, 2].map(() => Math.floor(rand() * 10));
    if (!prev) {
      round = { digits: draw(rngFor('dip')), repeats: 0, k: 0 };
      store.set('dip', { date: todayKey(), digits: round.digits, repeats: 0 });
    } else {
      prev.repeats += 1;
      store.set('dip', prev);
      round = { digits: draw(Math.random), repeats: prev.repeats, k: 0 };
    }
    result.innerHTML = '';
    slots.forEach((_, k) => setSlot(k, null));
    goWrap.hidden = false;
    go.textContent = tr('ให้น้องล้วง', 'Let Kaokai dip');
    status.textContent = '';
    el.querySelector('.dp-stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function dip() {
    if (busy) return;
    if (!round) startRound();
    busy = true;
    go.disabled = true;
    const k = round.k;
    const d = round.digits[k];

    status.textContent = tr('น้องก้าวก่ายเดินวนรอบโหล...', 'Kaokai circles the jar...');
    cat.classList.add('is-walk');
    await wait(2000);
    cat.classList.remove('is-walk');

    status.textContent = tr('จุ่ม!', 'Dip!');
    pos('behind'); await wait(380);
    pos('dip'); jar.classList.add('is-rattle'); await wait(520);
    jar.classList.remove('is-rattle');
    pos('up'); await wait(360);
    cat.innerHTML = kaokai(triSnack(String(d)));
    pos(null); await wait(700);

    status.textContent = tr(`ได้เลข ${d}!`, `It's a ${d}!`);
    setSlot(k, d, true);
    await wait(500);
    cat.innerHTML = kaokai();

    round.k += 1;
    busy = false;
    go.disabled = false;
    if (round.k < 3) {
      go.textContent = tr(`ล้วงชิ้นที่ ${round.k + 1}`, `Dip snack ${round.k + 1}`);
    } else {
      await wait(400);
      showDone(round.digits, round.repeats);
      round = null;
      result.querySelector('.slip').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  go.addEventListener('click', dip);

  // กลับมาวันเดียวกัน: โชว์เลขรอบแรกของวันนี้ (ถ้าล้วงไม่ครบ ก็เฉลยให้เลย)
  const prev = today();
  if (prev) showDone(prev.digits, 0);
}

export default { id: 'dip', name: () => tr('ล้วงขนมเสี่ยงทาย', 'Lucky dip'), blurb: () => tr('ล้วงขนม 3 ชิ้น ทายดวง', 'Three snacks, three fortunes'), icon, mount };
