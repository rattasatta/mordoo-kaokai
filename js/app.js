import { features, comingSoon } from './features/index.js';
import { tr, lang, setLang, siteName } from './i18n.js';
import { getProfile, setProfile, clearProfile, accuracy, bornDayOf, zodiacOf, animalOf, statusLabel, weekdayOf } from './profile.js';
import { escapeHtml, todayKey } from './util.js';
import { bindInvite } from './share.js';
import { theme, applyTheme, startEffect } from './theme.js';
import { mountCountdown } from './countdown.js';
import { liveMascot } from './mascot-live.js';
import { PAGES, pageTitle } from './seo.js';
import { watchUpdates, isStale } from './update.js';

applyTheme();

const app = document.getElementById('app');
const back = document.querySelector('.back');
let cleanup = null;

// ปุ่มสลับภาษาที่หัวเว็บ และข้อความที่อยู่ใน index.html
const toggle = document.createElement('button');
toggle.type = 'button';
toggle.className = 'lang-toggle';
// ลิงก์ไปเว็บพี่น้อง moo.kaokai.cc (ฝั่งนั้นมีลิงก์ "สำนักก้าวก่าย ↗" กลับมาที่นี่)
const sister = document.createElement('a');
sister.className = 'sister';
sister.href = 'https://moo.kaokai.cc/';
document.querySelector('.top').append(sister, toggle);
toggle.addEventListener('click', () => setLang(lang === 'en' ? 'th' : 'en'));

function renderChrome() {
  toggle.textContent = tr('EN', 'ไทย');
  toggle.setAttribute('aria-label', tr('Switch to English', 'เปลี่ยนเป็นภาษาไทย'));
  toggle.lang = tr('en', 'th');
  sister.textContent = tr('มูทั่วโลก ↗', 'Mu trips ↗');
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
      <span class="accuracy-bar">${[0, 1, 2, 3].map(i => `<i class="${i < score ? 'on' : ''}"></i>`).join('')}</span>
      <span class="accuracy-word">${ACC_LABEL()[score]}</span>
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
        <p class="profile-who">${tr('ดวงของ', 'Fortunes for')} <b>${p.name ? escapeHtml(p.name) : tr('คุณ', 'you')}</b></p>
        ${p.birth || p.status ? `<p class="profile-facts">${factsHtml(p)}</p>` : ''}
        ${meterHtml(score)}
        <div class="profile-actions">
          <button type="button" class="link-btn" data-edit>${score < 4 ? tr('กรอกเพิ่มให้แม่นขึ้น', 'Add more for a closer reading') : tr('แก้ไข', 'Edit')}</button>
          <button type="button" class="link-btn" data-clear>${tr('ลบข้อมูล', 'Remove')}</button>
        </div>
      </div>`;
  }
  const radio = (v) => `<label class="status-chip"><input type="radio" name="status" value="${v}"${p?.status === v ? ' checked' : ''}><span>${statusLabel(v)}</span></label>`;
  return `
    <details class="profile-card"${editing ? ' open' : ''}>
      <summary>${tr('ให้น้องก้าวก่ายดูดวงเฉพาะคุณ', 'Let Kaokai read your own fortune')}</summary>
      <p class="profile-pitch">${tr('ยิ่งบอกเยอะ น้องก้าวก่ายยิ่งก้าวก่ายได้แม่น ไม่บังคับสักช่อง', 'The more you tell Kaokai, the closer the reading. Every field is optional.')}</p>
      <form class="profile-form">
        <label>${tr('ชื่อเล่น', 'Nickname')} <small>${tr('ให้น้องก้าวก่ายเรียกชื่อ และใส่ชื่อบนรูปที่แชร์', 'Kaokai calls you by name, and it goes on your share image')}</small>
          <input name="name" maxlength="12" autocomplete="nickname" value="${escapeHtml(p?.name || '')}"></label>
        <label>${tr('วันเกิด', 'Birthday')} <small>${tr('ใช้ดูวันเกิด ราศี ปีนักษัตร และเลขมงคล', 'Gives your birth day, star sign, Chinese year and lucky numbers')}</small>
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
  document.title = `${siteName()} — ${theme.tagline()}`;
  app.innerHTML = `
    <section class="home">
      <div class="plaque">
        <h1>${siteName()}</h1>
      </div>
      <p class="lede">${theme.lede()}</p>
      ${theme.id === 'newyear' ? '<div class="cd-slot cd-home"></div>' : ''}
      <div class="profile-slot"></div>
      <img class="mascot" src="${theme.homeMascot}" alt="${theme.homeMascotAlt()}" width="260" height="312">
      <nav class="fortune-table" aria-label="${tr('เลือกวิธีเสี่ยงทาย', 'Choose a fortune')}">
        ${features.filter(f => !theme.hide.includes(f.id)).map(f => `
          <a class="offering" href="/${f.id}" data-nav>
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
      <div class="invite-slot"></div>
    </section>`;
  bindProfile(app.querySelector('.profile-slot'));
  bindInvite(app.querySelector('.invite-slot'));
  // ธีมปีใหม่: นาฬิกานับถอยหลังสู่ปี 2570 ข้ามเที่ยงคืนแล้วกลายเป็นปุ่มเปิดดวงแรกของปี
  const cd = app.querySelector('.cd-slot');
  const stopCountdown = cd ? mountCountdown(cd) : null;
  // น้องก้าวก่ายตามองตามเมาส์หรือนิ้ว กดแล้วยิ้ม
  const stopMascot = liveMascot(app.querySelector('.mascot'));
  cleanup = () => { stopCountdown?.(); stopMascot(); };
}

// ที่อยู่ของแต่ละเกมเป็น /tarot, /months ฯลฯ (เดิมเป็น #tarot) ให้ Web Analytics แยกนับรายเกมได้
// Cloudflare Pages ส่ง index.html ให้ทุกที่อยู่ที่ไม่มีไฟล์จริง (ไม่มี 404.html) เปิดตรงหรือรีเฟรชจึงใช้ได้
const pathId = () => decodeURIComponent(location.pathname).replace(/^\/+|\/+$/g, '');

// ลิงก์เก่าแบบ #tarot ที่เคยแชร์ไว้ ย้ายไปที่อยู่ใหม่ /tarot (คง ?lang= ?theme= ไว้)
function fromLegacyHash() {
  const id = location.hash.slice(1);
  if (!id || !features.some(f => f.id === id)) return false;
  history.replaceState(null, '', `/${id}${location.search}`);
  return true;
}

function go(path) {
  // มีเว็บเวอร์ชันใหม่แล้ว: โหลดหน้าใหม่ทั้งหน้า จะได้โค้ดใหม่ (js/update.js)
  if (isStale()) { location.assign(`${path}${location.search}`); return; }
  history.pushState(null, '', `${path}${location.search}`);
  route();
}

function route() {
  renderChrome();
  if (cleanup) { cleanup(); cleanup = null; }
  fromLegacyHash();
  const id = pathId();
  const feature = features.find(f => f.id === id);
  window.scrollTo(0, 0);
  if (!feature) {
    if (id) history.replaceState(null, '', `/${location.search}`); // ที่อยู่ที่ไม่มีเกมนี้ กลับหน้าแรก
    renderHome();
    return;
  }
  back.hidden = false;
  // ภาษาไทยใช้หัวข้อเดียวกับที่ส่งให้เครื่องมือค้นหา (js/seo.js)
  document.title = lang === 'th' && PAGES[feature.id] ? pageTitle(feature.id) : `${feature.name()} — ${siteName()}`;
  app.innerHTML = '';
  const el = document.createElement('section');
  el.className = `feature feature-${feature.id}`;
  app.append(el);
  cleanup = feature.mount(el, { goHome: () => go('/') }) || null;
  app.focus({ preventScroll: true });
}

// ลิงก์ภายในเว็บ (data-nav) เปลี่ยนหน้าโดยไม่โหลดใหม่ ส่วนกดค้าง/เปิดแท็บใหม่ยังทำงานปกติ
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-nav]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  go(a.getAttribute('href'));
});
window.addEventListener('popstate', () => (isStale() ? location.reload() : route()));
window.addEventListener('hashchange', () => { if (fromLegacyHash()) route(); });
window.addEventListener('langchange', route);
route();
watchUpdates();

// ฉากหลังตามธีม (หิมะ พลุ ฯลฯ) ปิดเองถ้าผู้ใช้ตั้งค่าลดการเคลื่อนไหว
startEffect(document.querySelector('.snow'));
