import { features, comingSoon } from './features/index.js';
import { tr, lang, setLang, siteName } from './i18n.js';
import { getProfile, setProfile, clearProfile, accuracy, bornDayOf, zodiacOf, animalOf, statusLabel, weekdayOf } from './profile.js';
import { escapeHtml, todayKey } from './util.js';

const app = document.getElementById('app');
const back = document.querySelector('.back');
let cleanup = null;

// ปุ่มสลับภาษาที่หัวเว็บ และข้อความที่อยู่ใน index.html
const toggle = document.createElement('button');
toggle.type = 'button';
toggle.className = 'lang-toggle';
document.querySelector('.top').append(toggle);
toggle.addEventListener('click', () => setLang(lang === 'en' ? 'th' : 'en'));

function renderChrome() {
  toggle.textContent = tr('EN', 'ไทย');
  toggle.setAttribute('aria-label', tr('Switch to English', 'เปลี่ยนเป็นภาษาไทย'));
  toggle.lang = tr('en', 'th');
  back.textContent = tr('กลับไปที่สำนัก', 'Back to the house');
  document.querySelector('.foot p').textContent = tr('เสี่ยงทายเพื่อความสนุก ใช้วิจารณญาณในการตัดสินใจนะเหมียว', 'Fortunes are just for fun. Use your own judgement, meow.');
}

// การ์ดโปรไฟล์บนหน้าแรก: ไม่บังคับสักช่อง ยิ่งกรอกเยอะ ดวงยิ่งตรงตัว
const ACC_LABEL = () => [
  tr('ยังสุ่มอยู่', 'Just guessing'),
  tr('พอเดาได้', 'Getting warmer'),
  tr('พอเดาได้', 'Getting warmer'),
  tr('แม่นขึ้นเยอะ', 'Pretty close'),
  tr('แม่นสุดๆ', 'Spot on'),
];

function meterHtml(score) {
  return `
    <div class="accuracy" role="img" aria-label="${tr('ความแม่น', 'Accuracy')} ${score}/4">
      <span class="accuracy-name">${tr('ความแม่น', 'Accuracy')}</span>
      <span class="accuracy-word">${ACC_LABEL()[score]}</span>
      <span class="accuracy-bar">${[0, 1, 2, 3].map(i => `<i class="${i < score ? 'on' : ''}"></i>`).join('')}</span>
    </div>`;
}

// สิ่งที่รู้จากวันเกิด เป็นป้ายเล็กๆ
function factsHtml(p) {
  const facts = [bornDayOf(p), zodiacOf(p.birth), animalOf(p.birth), statusLabel(p.status)].filter(Boolean);
  return facts.map(f => `<span class="fact">${escapeHtml(f)}</span>`).join('');
}

function profileHtml(editing) {
  const p = getProfile();
  if (p && !editing) {
    const score = accuracy(p);
    return `
      <div class="profile-card is-set">
        <p class="pc-who"><span>${tr('ดวงของ', 'Fortunes for')}</span> <b>${p.name ? escapeHtml(p.name) : tr('คุณ', 'you')}</b></p>
        ${p.birth || p.status ? `<p class="profile-facts">${factsHtml(p)}</p>` : ''}
        ${meterHtml(score)}
        <div class="profile-actions">
          <button type="button" class="link-btn" data-edit>${score < 4 ? tr('กรอกเพิ่มให้แม่นขึ้น', 'Add more for a closer reading') : tr('แก้ไข', 'Edit')}</button>
          <button type="button" class="link-btn is-quiet" data-clear>${tr('ลบข้อมูล', 'Remove')}</button>
        </div>
      </div>`;
  }
  const radio = (v) => `<label class="status-chip"><input type="radio" name="status" value="${v}"${p?.status === v ? ' checked' : ''}><span>${statusLabel(v)}</span></label>`;
  return `
    <details class="profile-card"${editing ? ' open' : ''}>
      <summary>
        <span class="pc-title">${tr('ดูดวงเฉพาะคุณ', 'Your own reading')}</span>
        <span class="pc-sub">${tr('บอกน้องก้าวก่ายอีกนิด ดวงจะแม่นขึ้น ไม่บังคับสักช่อง', 'Tell Kaokai a little more for a closer reading. Every field is optional.')}</span>
        <span class="pc-cta" aria-hidden="true">${tr('เริ่มเลย', 'Start')}</span>
      </summary>
      <form class="profile-form">
        <label class="field">${tr('ชื่อเล่น', 'Nickname')} <small>${tr('น้องก้าวก่ายจะเรียกชื่อ และใส่ชื่อบนรูปที่แชร์', 'Kaokai calls you by name, and it goes on your share image')}</small>
          <input name="name" maxlength="12" autocomplete="nickname" value="${escapeHtml(p?.name || '')}"></label>
        <label class="field">${tr('วันเกิด', 'Birthday')} <small>${tr('ใช้ดูวันเกิด ราศี ปีนักษัตร และเลขมงคล', 'Gives your birth day, star sign, Chinese year and lucky numbers')}</small>
          <input type="date" name="birth" min="1920-01-01" max="${todayKey()}" value="${p?.birth || ''}"></label>
        <p class="profile-facts" aria-live="polite"></p>
        <label class="check wed-night" hidden><input type="checkbox" name="wedNight"${p?.wedNight ? ' checked' : ''}> ${tr('เกิดหลัง 6 โมงเย็น (พุธกลางคืน)', 'Born after 6 pm (Wednesday night)')}</label>
        <fieldset class="status-pick">
          <legend>${tr('สถานะหัวใจ', 'Love life')} <small>${tr('คำทำนายความรักจะพูดถึงคุณตรงๆ', 'Love readings speak to where you are')}</small></legend>
          <div class="status-row">${['single', 'talking', 'taken'].map(radio).join('')}</div>
        </fieldset>
        <div class="profile-meter"></div>
        <button class="btn" type="submit">${tr('บันทึกดวงของฉัน', 'Save my profile')}</button>
        <p class="profile-note">${tr('เก็บไว้ในเครื่องนี้เท่านั้น ไม่ส่งไปที่ไหน', 'Saved on this device only, never sent anywhere.')}</p>
      </form>
    </details>`;
}

function bindProfile(slot, editing = false) {
  slot.innerHTML = profileHtml(editing);
  const form = slot.querySelector('.profile-form');
  if (form) {
    const read = () => {
      const f = new FormData(form);
      return { name: String(f.get('name') || '').trim(), birth: f.get('birth') || '', status: f.get('status') || '', wedNight: f.get('wedNight') === 'on' };
    };
    // อัปเดตสิ่งที่รู้จากวันเกิดและแถบความแม่นทันทีที่กรอก
    const live = () => {
      const v = read();
      form.querySelector('.wed-night').hidden = weekdayOf(v.birth) !== 3;
      form.querySelector('.profile-facts').innerHTML = v.birth ? factsHtml({ ...v, status: '' }) : '';
      form.querySelector('.profile-meter').innerHTML = meterHtml(accuracy(v));
    };
    form.addEventListener('input', live);
    form.addEventListener('change', live);
    live();
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      setProfile(read());
      bindProfile(slot);
    });
  }
  slot.querySelector('[data-edit]')?.addEventListener('click', () => { bindProfile(slot, true); slot.querySelector('input')?.focus(); });
  slot.querySelector('[data-clear]')?.addEventListener('click', () => { clearProfile(); bindProfile(slot); });
}

function renderHome() {
  back.hidden = true;
  document.title = `${siteName()} — ${tr('เสี่ยงทายรับคริสต์มาส', 'Christmas fortunes')}`;
  app.innerHTML = `
    <section class="home">
      <div class="plaque">
        <h1>${siteName()}</h1>
      </div>
      <p class="lede">${tr('<span>คริสต์มาสนี้ ขอน้องก้าวก่ายก้าวก่ายดวงคุณหน่อย</span> <span>เลือกของบนโต๊ะหมอดู แล้วตั้งจิตถึงปี 2570</span>', '<span>This Christmas, let Kaokai meddle with your fortune.</span> <span>Pick something from the fortune table and think of 2027.</span>')}</p>
      <div class="profile-slot"></div>
      <img class="mascot" src="character/kaokai-santa.svg" alt="${tr('น้องก้าวก่ายแต่งชุดซานต้า ถือกระบอกเซียมซี', 'Kaokai the cat in a Santa suit, holding a fortune-stick cup')}" width="260" height="312">
      <nav class="fortune-table" aria-label="${tr('เลือกวิธีเสี่ยงทาย', 'Choose a fortune')}">
        ${features.map(f => `
          <a class="offering" href="#${f.id}">
            <span class="offering-icon" aria-hidden="true">${f.icon}</span>
            <span class="offering-name">${f.name()}</span>
            <span class="offering-blurb">${f.blurb()}</span>
            <span class="table-legs" aria-hidden="true"></span>
          </a>`).join('')}
        ${comingSoon.map(name => `
          <div class="offering is-soon" aria-disabled="true">
            <span class="offering-icon" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="16" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 5"/></svg></span>
            <span class="offering-name">${name}</span>
            <span class="offering-blurb">${tr('เร็วๆ นี้', 'Coming soon')}</span>
            <span class="table-legs" aria-hidden="true"></span>
          </div>`).join('')}
      </nav>
    </section>`;
  bindProfile(app.querySelector('.profile-slot'));
}

function route() {
  renderChrome();
  if (cleanup) { cleanup(); cleanup = null; }
  const id = location.hash.slice(1);
  const feature = features.find(f => f.id === id);
  window.scrollTo(0, 0);
  if (!feature) { renderHome(); return; }
  back.hidden = false;
  document.title = `${feature.name()} — ${siteName()}`;
  app.innerHTML = '';
  const el = document.createElement('section');
  el.className = `feature feature-${feature.id}`;
  app.append(el);
  cleanup = feature.mount(el, { goHome: () => { location.hash = ''; } }) || null;
  app.focus({ preventScroll: true });
}

window.addEventListener('hashchange', route);
window.addEventListener('langchange', route);
route();

// หิมะเบาๆ (ปิดเองถ้าผู้ใช้ตั้งค่าลดการเคลื่อนไหว)
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const snow = document.querySelector('.snow');
  for (let i = 0; i < 28; i++) {
    const s = document.createElement('i');
    s.style.left = `${Math.random() * 100}%`;
    s.style.animationDuration = `${9 + Math.random() * 10}s`;
    s.style.animationDelay = `${-Math.random() * 18}s`;
    s.style.setProperty('--size', `${2 + Math.random() * 4}px`);
    s.style.setProperty('--drift', `${-20 + Math.random() * 40}px`);
    snow.append(s);
  }
}
