import { features, comingSoon } from './features/index.js';

const app = document.getElementById('app');
const back = document.querySelector('.back');
let cleanup = null;

function renderHome() {
  back.hidden = true;
  document.title = 'สำนักน้องก้าวก่าย — เสี่ยงทายรับคริสต์มาส';
  app.innerHTML = `
    <section class="home">
      <div class="plaque">
        <h1>สำนักน้องก้าวก่าย</h1>
      </div>
      <p class="lede"><span>คริสต์มาสนี้ ขอน้องก้าวก่ายก้าวก่ายดวงคุณหน่อย</span> <span>เลือกของบนโต๊ะหมอดู แล้วตั้งจิตถึงปี 2570</span></p>
      <img class="mascot" src="character/kaokai-santa.svg" alt="น้องก้าวก่ายแต่งชุดซานต้า ถือกระบอกเซียมซี" width="260" height="312">
      <nav class="fortune-table" aria-label="เลือกวิธีเสี่ยงทาย">
        ${features.map(f => `
          <a class="offering" href="#${f.id}">
            <span class="offering-icon" aria-hidden="true">${f.icon}</span>
            <span class="offering-name">${f.name}</span>
            <span class="offering-blurb">${f.blurb}</span>
          </a>`).join('')}
        ${comingSoon.map(name => `
          <div class="offering is-soon" aria-disabled="true">
            <span class="offering-icon" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="16" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 5"/></svg></span>
            <span class="offering-name">${name}</span>
            <span class="offering-blurb">เร็วๆ นี้</span>
          </div>`).join('')}
      </nav>
    </section>`;
}

function route() {
  if (cleanup) { cleanup(); cleanup = null; }
  const id = location.hash.slice(1);
  const feature = features.find(f => f.id === id);
  window.scrollTo(0, 0);
  if (!feature) { renderHome(); return; }
  back.hidden = false;
  document.title = `${feature.name} — สำนักน้องก้าวก่าย`;
  app.innerHTML = '';
  const el = document.createElement('section');
  el.className = `feature feature-${feature.id}`;
  app.append(el);
  cleanup = feature.mount(el, { goHome: () => { location.hash = ''; } }) || null;
  app.focus({ preventScroll: true });
}

window.addEventListener('hashchange', route);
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
