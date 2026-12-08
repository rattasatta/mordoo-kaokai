import { escapeHtml, store, pick } from '../util.js';
import { forName, kaokaiSays } from '../profile.js';
import { bindShare } from '../share.js';
import { tr, byLang } from '../i18n.js';

const icon = `<svg viewBox="0 0 92 112">
  <polygon points="46,6 50,16 60,16 52,22 55,32 46,26 37,32 40,22 32,16 42,16" fill="#E6B54A"/>
  <polygon points="46,22 72,58 20,58" fill="#2F6B4F"/>
  <polygon points="46,40 80,84 12,84" fill="#2F6B4F"/>
  <polygon points="46,60 86,104 6,104" fill="#367A5A"/>
  <circle cx="38" cy="52" r="4" fill="#C8102E"/><circle cx="56" cy="74" r="4" fill="#E6B54A"/><circle cx="30" cy="94" r="4" fill="#5AA9E6"/><circle cx="64" cy="96" r="4" fill="#E87FA3"/>
</svg>`;

// ตำแหน่งลูกบอลบนต้นไม้ (พิกัดใน viewBox 300x380)
const SLOTS = [
  [140, 112], [168, 118],
  [112, 170], [150, 178], [190, 166],
  [88, 232], [128, 240], [172, 236], [212, 228],
  [64, 296], [104, 304], [146, 300], [190, 306], [234, 294],
  [150, 140], [120, 205],
];
const MAX = SLOTS.length;

const ORNAMENTS = [
  { th: 'แดง', en: 'Red', hex: '#C8102E' },
  { th: 'ทอง', en: 'Gold', hex: '#E6B54A' },
  { th: 'ฟ้า', en: 'Sky blue', hex: '#5AA9E6' },
  { th: 'ชมพู', en: 'Pink', hex: '#E87FA3' },
  { th: 'ม่วง', en: 'Purple', hex: '#7A4FA0' },
];

const BLESSINGS_TH = [
  'ก้าวก่ายแขวนให้แล้ว ซานต้าผ่านมาเห็นแน่นอน',
  'คำอธิษฐานนี้ก้าวก่ายเฝ้าให้ทุกคืนเลยเหมียว',
  'ขอให้สมหวังภายในปี 2570 ก้าวก่ายเป็นพยาน',
  'ลูกบอลนี้ส่องแสงแรงมาก แปลว่าจักรวาลได้ยินแล้ว',
  'ก้าวก่ายช่วยเป่าเพี้ยงให้อีกแรง เพี้ยง!',
  'อธิษฐานแล้วต้องลงมือทำด้วยนะ ก้าวก่ายเชียร์อยู่',
];

const BLESSINGS_EN = [
  'Kaokai hung it up for you. Santa will definitely see it.',
  'Kaokai will guard this wish every night, meow.',
  'May it come true in 2027. Kaokai is your witness.',
  'This ornament is glowing bright. The universe heard you.',
  'Kaokai adds an extra puff of luck. Poof!',
  'Wishing is step one. Now go make it happen. Kaokai is cheering.',
];

const treeSVG = () => `<svg viewBox="0 0 300 380" aria-hidden="true">
  <rect x="135" y="318" width="30" height="34" rx="3" fill="#6B3A22"/>
  <polygon points="150,205 282,322 18,322" fill="#2A5E45"/>
  <polygon points="150,150 256,262 44,262" fill="#2F6B4F"/>
  <polygon points="150,95 230,197 70,197" fill="#367A5A"/>
  <polygon points="150,48 206,132 94,132" fill="#3D8665"/>
  <g fill="none" stroke="#E6B54A" stroke-width="3" opacity=".9">
    <path d="M108 118 Q150 136 196 116"/>
    <path d="M84 182 Q150 206 218 180"/>
    <path d="M60 246 Q150 274 242 244"/>
    <path d="M36 306 Q150 338 266 304"/>
  </g>
  <polygon points="150,14 158,34 180,34 162,47 169,68 150,55 131,68 138,47 120,34 142,34" fill="#E6B54A"/>
  <rect x="66" y="330" width="44" height="34" rx="3" fill="#C8102E"/><rect x="85" y="330" width="6" height="34" fill="#E6B54A"/>
  <rect x="196" y="338" width="38" height="26" rx="3" fill="#5AA9E6"/><rect x="212" y="338" width="6" height="26" fill="#FFFAF2"/>
</svg>`;

function mount(el) {
  const BLESSINGS = byLang(BLESSINGS_TH, BLESSINGS_EN);
  const oName = o => tr(o.th, o.en);
  let wishes = store.get('wishes', []);

  el.innerHTML = `
    <h1>${tr('ต้นไม้ขอพร', 'Wishing Tree')}</h1>
    <p class="hint">${tr('เขียนคำอธิษฐานสำหรับปีใหม่ เลือกสีลูกบอล แล้วแขวนบนต้นคริสต์มาส', 'Write a wish for the new year, pick an ornament colour, and hang it on the Christmas tree.')}</p>
    <div class="tree-wrap">
      ${treeSVG()}
      <div class="ornaments"></div>
    </div>
    <form class="wish-form">
      <label for="wish-text">${tr('คำอธิษฐานของคุณ', 'Your wish')}</label>
      <textarea id="wish-text" name="wish" maxlength="80" rows="2" placeholder="${tr('เช่น ขอให้ได้ไปเที่ยวญี่ปุ่นกับครอบครัว', 'e.g. A trip to Japan with my family')}" required></textarea>
      <div class="wish-row">
        <div class="ornament-pick" role="radiogroup" aria-label="${tr('สีลูกบอล', 'Ornament colour')}">
          ${ORNAMENTS.map((o, i) => `<label class="orb-opt"><input type="radio" name="color" value="${i}" ${i === 0 ? 'checked' : ''}><span style="background:${o.hex}" title="${oName(o)}"></span><span class="sr">${oName(o)}</span></label>`).join('')}
        </div>
        <span class="count" aria-live="polite">0/80</span>
      </div>
      <div class="actions"><button class="btn" type="submit">${tr('แขวนคำอธิษฐาน', 'Hang my wish')}</button></div>
      <p class="hint form-msg" role="status"></p>
    </form>
    <div class="result" aria-live="polite"></div>
    <p class="hint privacy">${tr('คำอธิษฐานเก็บไว้ในเครื่องนี้เท่านั้น ไม่มีใครเห็นนอกจากคุณ', 'Wishes are saved on this device only. Nobody else can see them.')}</p>`;

  const orn = el.querySelector('.ornaments');
  const form = el.querySelector('.wish-form');
  const result = el.querySelector('.result');
  const textarea = form.querySelector('textarea');
  const count = form.querySelector('.count');

  function renderOrnaments(newIndex = -1) {
    orn.innerHTML = wishes.map((w, i) => {
      const [x, y] = SLOTS[i];
      return `<button type="button" class="orb ${i === newIndex ? 'is-new' : ''}" data-i="${i}"
        style="left:${(x / 300) * 100}%;top:${(y / 380) * 100}%;--orb:${ORNAMENTS[w.c].hex}"
        aria-label="${tr('คำอธิษฐาน:', 'Wish:')} ${escapeHtml(w.t)}"></button>`;
    }).join('');
  }

  function showWish(i, blessing) {
    const w = wishes[i];
    const when = new Date(w.at).toLocaleDateString(tr('th-TH', 'en-GB'), { day: 'numeric', month: 'long' });
    const bless = blessing || pick(BLESSINGS);
    result.innerHTML = `
      <article class="slip is-open">
        <div class="slip-head"><div class="slip-no">${tr('คำอธิษฐาน', 'My wish')}</div><span class="orb-big" style="--orb:${ORNAMENTS[w.c].hex}"></span></div>
        <p class="slip-verse">${escapeHtml(w.t)}</p>
        <p class="wish-when">${tr('แขวนเมื่อ', 'Hung on')} ${when}</p>
        <p class="slip-cat">${escapeHtml(kaokaiSays())} ${escapeHtml(bless)}</p>
      </article>
      <div class="actions">
        <button class="btn" type="button" data-save></button>
        <button class="btn-quiet" type="button" data-remove>${tr('เอาลงจากต้นไม้', 'Take it down')}</button>
      </div>
      <p class="hint save-status" role="status"></p>`;
    bindShare(result.querySelector('[data-save]'), result.querySelector('.save-status'), () => ({
      heading: forName('ต้นไม้ขอพร', 'Wishing Tree'),
      title: tr('คำอธิษฐานของฉัน', 'My wish'),
      verse: w.t,
      rows: [{ label: tr('แขวนเมื่อ', 'Hung on'), text: when }],
      note: `${kaokaiSays()} ${bless}`,
    }), 'wish-kaokai.png', tr('แขวนคำอธิษฐานบนต้นไม้ขอพรของน้องก้าวก่ายแล้ว', 'I hung a wish on Kaokai\'s wishing tree'));
    result.querySelector('[data-remove]').addEventListener('click', () => {
      wishes.splice(i, 1);
      store.set('wishes', wishes);
      renderOrnaments();
      result.innerHTML = '';
      form.querySelector('.form-msg').textContent = tr('เอาคำอธิษฐานลงแล้ว', 'Wish taken down');
    });
    result.querySelector('.slip').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  textarea.addEventListener('input', () => { count.textContent = `${textarea.value.length}/80`; });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = textarea.value.trim();
    const msg = form.querySelector('.form-msg');
    if (!t) { msg.textContent = tr('พิมพ์คำอธิษฐานก่อน แล้วกดแขวนอีกครั้ง', 'Type a wish first, then tap Hang my wish again.'); textarea.focus(); return; }
    const c = +form.querySelector('input[name=color]:checked').value;
    if (wishes.length >= MAX) wishes.shift();
    wishes.push({ t, c, at: Date.now() });
    store.set('wishes', wishes);
    renderOrnaments(wishes.length - 1);
    textarea.value = '';
    count.textContent = '0/80';
    msg.textContent = wishes.length >= MAX ? tr('ต้นไม้เต็มแล้ว ลูกบอลที่เก่าที่สุดจะถูกแทนที่', 'The tree is full. The oldest ornament will be replaced.') : tr('แขวนคำอธิษฐานแล้ว แตะลูกบอลเพื่ออ่านอีกครั้ง', 'Wish hung. Tap an ornament to read it again.');
    showWish(wishes.length - 1);
  });

  orn.addEventListener('click', (e) => {
    const b = e.target.closest('.orb');
    if (b) showWish(+b.dataset.i);
  });

  renderOrnaments();
}

export default { id: 'wish', name: () => tr('ต้นไม้ขอพร', 'Wishing tree'), blurb: () => tr('แขวนคำอธิษฐานรับปีใหม่', 'Hang a wish for the new year'), icon, mount };
