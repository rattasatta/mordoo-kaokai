// ดวงแรกของปี 2570: ก่อนเที่ยงคืนวันที่ 31 ธ.ค. หน้านี้เป็นนาฬิกานับถอยหลัง ข้ามเที่ยงคืนแล้วเปิดได้ครั้งเดียว ได้ผลเดิมตลอด
// เปิดภายใน 15 นาทีแรกของปี (เวลาไทย) ได้ตรา "เปิดทันเที่ยงคืน" เพิ่ม
import * as TH from '../data/first-data.js';
import * as EN from '../data/first-data.en.js';
import { tr, byLang } from '../i18n.js';
import { escapeHtml, store, reducedMotion } from '../util.js';
import { getProfile, isPersonal, seededRng, forName, kaokaiSays } from '../profile.js';
import { bindShare } from '../share.js';
import { nowMs, NEW_YEAR } from '../clock.js';
import { mountCountdown, isNewYear, FIRST_KEY } from '../countdown.js';

const ON_TIME = 15 * 60 * 1000;

const icon = `<svg viewBox="0 0 92 112">
  <rect x="16" y="22" width="60" height="80" rx="6" fill="#F3E2BE" stroke="#E6B54A" stroke-width="5"/>
  <rect x="24" y="30" width="44" height="64" rx="3" fill="none" stroke="#C4902C" stroke-width="1.5" stroke-dasharray="3 3"/>
  <path d="M46 40 l4.7 9.4 l10.3 1.5 l-7.5 7.3 l1.8 10.3 l-9.3 -4.9 l-9.3 4.9 l1.8 -10.3 l-7.5 -7.3 l10.3 -1.5z" fill="#E6B54A" stroke="#8a5a14" stroke-width="1.5"/>
  <text x="46" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#8E0B20" font-family="sans-serif">2570</text>
  <g fill="#F2D58C"><circle cx="12" cy="18" r="3"/><circle cx="82" cy="14" r="2.5"/><circle cx="84" cy="40" r="2"/></g>
</svg>`;

// คนเดิมได้ใบเดิม: กรอกชื่อหรือวันเกิดไว้ใช้ข้อมูลนั้น ไม่กรอกก็สุ่มครั้งเดียวตอนเปิด แล้วจำไว้ในเครื่อง
function pickIndex(n) {
  if (isPersonal()) {
    const p = getProfile();
    return Math.floor(seededRng(`${(p.name || '').toLowerCase()}|${p.birth || ''}|first-2570`)() * n);
  }
  return Math.floor(Math.random() * n);
}

function slipHtml(f, rec) {
  return `
    <article class="slip is-open first-slip">
      <div class="first-stamps">
        <span>${tr('ดวงแรกของปี 2570', 'First fortune of 2027')}</span>
        ${rec.onTime ? `<span class="is-gold">${tr('เปิดทันเที่ยงคืน', 'Opened at midnight')}</span>` : ''}
      </div>
      <div class="slip-head"><div class="slip-no">${escapeHtml(f.word)}</div></div>
      <p class="first-text">${escapeHtml(f.text)}</p>
      <dl>
        <dt>${tr('สิ่งที่ควรทำ', 'Do this')}</dt><dd>${escapeHtml(f.advice)}</dd>
        <dt>${tr('สีนำโชค', 'Lucky colour')}</dt><dd><i class="first-swatch" style="background:${f.color.hex}"></i>${escapeHtml(f.color.name)}</dd>
      </dl>
      <p class="slip-cat">${escapeHtml(kaokaiSays())} ${tr('ใบนี้เปิดได้ครั้งเดียวนะ เป็นของคุณไปทั้งปีเลยเหมียว', 'you only get to open this once. It is yours for the whole year, meow.')}</p>
    </article>
    <div class="actions"><button class="btn" type="button" data-save></button></div>
    <p class="hint save-status" role="status"></p>`;
}

function mount(el) {
  const { fortunes } = byLang(TH, EN);
  let stop = () => {};

  const paint = () => {
    stop();
    const rec = store.get(FIRST_KEY, null);
    el.innerHTML = `
      <h1>${tr('ดวงแรกของปี 2570', 'First fortune of 2027')}</h1>
      <p class="hint">${tr('ใบพิเศษที่เปิดได้หลังเที่ยงคืนวันขึ้นปีใหม่ เปิดได้ครั้งเดียว แล้วจะเป็นดวงของคุณไปทั้งปี', 'A special fortune that opens after midnight on New Year\'s Eve. You only open it once, and it stays yours all year.')}</p>
      <div class="first-body"></div>`;
    const body = el.querySelector('.first-body');

    if (!isNewYear()) {
      body.innerHTML = `<img class="mascot first-mascot" src="character/kaokai-newyear.svg" alt="${tr('น้องก้าวก่ายรอเคาท์ดาวน์', 'Kaokai waiting for the countdown')}" width="200" height="244"><div class="cd-slot"></div>`;
      stop = mountCountdown(body.querySelector('.cd-slot'), { link: false, note: false, onMidnight: paint });
      return;
    }

    if (!rec) {
      body.innerHTML = `
        <img class="mascot first-mascot" src="character/kaokai-newyear.svg" alt="${tr('น้องก้าวก่ายถือซองดวงแรกของปี', 'Kaokai holding your first fortune')}" width="200" height="244">
        <div class="actions"><button class="btn" type="button" data-open>${tr('เปิดดวงแรกของปี', 'Open your first fortune')}</button></div>`;
      body.querySelector('[data-open]').addEventListener('click', () => {
        const at = nowMs();
        store.set(FIRST_KEY, { i: pickIndex(fortunes.length), at, onTime: at - NEW_YEAR < ON_TIME });
        paint();
        if (!reducedMotion()) el.querySelector('.first-slip')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      return;
    }

    const f = fortunes[rec.i % fortunes.length];
    body.innerHTML = slipHtml(f, rec);
    bindShare(body.querySelector('[data-save]'), body.querySelector('.save-status'), () => ({
      heading: forName('ดวงแรกของปี 2570', 'First Fortune of 2027'),
      title: f.word,
      stamp: rec.onTime ? tr('เปิดทันเที่ยงคืน', 'Opened at midnight') : tr('ดวงแรกของปี', 'First of the year'),
      rows: [
        { label: tr('ภาพรวม', 'The year'), text: f.text },
        { label: tr('ควรทำ', 'Do this'), text: f.advice },
        { label: tr('สีนำโชค', 'Colour'), text: f.color.name },
      ],
      note: `${kaokaiSays()} ${tr('ใบนี้เปิดได้ครั้งเดียว เป็นของคุณไปทั้งปี', 'opened once, yours all year.')}`,
    }), 'first-kaokai-2570.png', tr(`ดวงแรกของปี 2570 ของฉันคือ "${f.word}" เปิดของคุณกับน้องก้าวก่ายได้เลย`, `My first fortune of 2027 is "${f.word}". Open yours with Kaokai the cat.`));
  };

  paint();
  return () => stop();
}

export default { id: 'first', name: () => tr('ดวงแรกของปี', 'First fortune'), blurb: () => tr('เปิดได้หลังเที่ยงคืน ครั้งเดียวเท่านั้น', 'Opens after midnight, just once'), icon, mount };
