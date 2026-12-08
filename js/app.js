import { features, comingSoon } from './features/index.js';
import { tr, lang, setLang, siteName } from './i18n.js';
import { getProfile, setProfile, clearProfile } from './profile.js';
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

// การ์ดโปรไฟล์บนหน้าแรก: ใส่ชื่อเล่น + วันเกิด แล้วทุกฟีเจอร์จะดูดวงเฉพาะคนนั้น
const fmtBirth = (b) => new Date(b + 'T00:00').toLocaleDateString(tr('th-TH', 'en-GB'), { day: 'numeric', month: 'short', year: 'numeric' });

function profileHtml(editing) {
  const p = getProfile();
  if (p && !editing) {
    return `
      <div class="profile-card is-set">
        <p class="profile-who">${tr('ดวงของ', 'Fortunes for')} <b>${escapeHtml(p.name)}</b>${p.birth ? `<span>${tr('เกิด', 'born')} ${fmtBirth(p.birth)}</span>` : ''}</p>
        <div class="profile-actions">
          <button type="button" class="link-btn" data-edit>${tr('แก้ไข', 'Edit')}</button>
          <button type="button" class="link-btn" data-clear>${tr('ลบข้อมูล', 'Remove')}</button>
        </div>
      </div>`;
  }
  return `
    <details class="profile-card"${editing ? ' open' : ''}>
      <summary>${tr('ให้น้องก้าวก่ายดูดวงเฉพาะคุณ', 'Let Kaokai read your own fortune')}</summary>
      <form class="profile-form">
        <label>${tr('ชื่อเล่น', 'Nickname')} <input name="name" maxlength="12" required autocomplete="nickname" value="${escapeHtml(p?.name || '')}"></label>
        <label>${tr('วันเกิด (ไม่ใส่ก็ได้)', 'Birthday (optional)')} <input type="date" name="birth" min="1920-01-01" max="${todayKey()}" value="${p?.birth || ''}"></label>
        <button class="btn" type="submit">${tr('ดูดวงของฉัน', 'Read my fortune')}</button>
        <p class="profile-note">${tr('เก็บไว้ในเครื่องนี้เท่านั้น ไม่ส่งไปที่ไหน คนเดิมเปิดวันเดียวกันจะได้คำทำนายเดิม', 'Saved on this device only, never sent anywhere. Same person, same day, same fortune.')}</p>
      </form>
    </details>`;
}

function bindProfile(slot, editing = false) {
  slot.innerHTML = profileHtml(editing);
  slot.querySelector('.profile-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    setProfile({ name: f.get('name'), birth: f.get('birth') });
    bindProfile(slot);
  });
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
