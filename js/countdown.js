// นับถอยหลังเข้าปี 2570 ใช้ทั้งบนหน้าแรกและหน้าดวงแรกของปี
// ถึงเที่ยงคืนตอนที่เปิดหน้าอยู่: พลุแตกเต็มจอ แล้วเปลี่ยนเป็นปุ่มเปิดดวงแรกของปี
import { tr } from './i18n.js';
import { store, reducedMotion } from './util.js';
import { nowMs, NEW_YEAR } from './clock.js';
import { playShow } from './fireworks.js';

export const FIRST_KEY = 'first.2570';
export const isNewYear = () => nowMs() >= NEW_YEAR;

const pad = n => String(n).padStart(2, '0');

function partsLeft(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
}

function beforeHtml(showNote) {
  const p = partsLeft(NEW_YEAR - nowMs());
  const cell = (v, label) => `<span class="cd-cell"><b>${v}</b><small>${label}</small></span>`;
  return `
    <p class="cd-label">${tr('นับถอยหลังสู่ปี 2570', 'Counting down to 2027')}</p>
    <div class="cd-time" role="timer" aria-live="off">
      ${p.d ? cell(p.d, tr('วัน', 'days')) : ''}${cell(pad(p.h), tr('ชั่วโมง', 'hrs'))}${cell(pad(p.m), tr('นาที', 'min'))}${cell(pad(p.s), tr('วินาที', 'sec'))}
    </div>
    ${showNote ? `<p class="cd-note">${tr('เที่ยงคืนตรง มาเปิดดวงแรกของปีพร้อมกันที่นี่', 'At midnight, open your first fortune of the year right here.')}</p>
    <div class="cd-remind">
      <button class="btn-quiet" type="button" data-ics>${tr('เตือนฉันในปฏิทิน', 'Remind me in my calendar')}</button>
      <a class="btn-quiet" href="${googleCalUrl()}" target="_blank" rel="noopener">Google Calendar</a>
    </div>` : ''}`;
}

function afterHtml(link) {
  const opened = !!store.get(FIRST_KEY, null);
  return `
    <p class="cd-hny">${tr('สวัสดีปีใหม่ 2570', 'Happy New Year 2027')}</p>
    ${link ? `<a class="btn" href="/first" data-nav>${opened ? tr('ดูดวงแรกของปีของคุณ', 'See your first fortune') : tr('เปิดดวงแรกของปี', 'Open your first fortune')}</a>` : ''}
    <p><button class="link-btn" type="button" data-replay>${tr('ดูพลุอีกครั้ง', 'Watch the fireworks again')}</button></p>`;
}

// ── นัดเตือนเคาท์ดาวน์ 23:55 คืนวันที่ 31 ธ.ค. (เวลาไทย) ไม่ส่งข้อมูลไปไหน สร้างไฟล์ในเครื่อง ──
const EV = { start: '20261231T165500Z', end: '20261231T171500Z', url: 'https://duang.kaokai.cc/first' };
const evTitle = () => tr('เคาท์ดาวน์เปิดดวงแรกของปีกับน้องก้าวก่าย', 'Countdown: open your first fortune with Kaokai');
const evText = () => tr('เที่ยงคืนตรง เปิดดวงแรกของปี 2570 ได้ครั้งเดียว', 'At midnight, open your one-time first fortune of 2027');

function googleCalUrl() {
  const q = new URLSearchParams({ action: 'TEMPLATE', text: evTitle(), dates: `${EV.start}/${EV.end}`, details: `${evText()}\n${EV.url}`, location: EV.url });
  return `https://calendar.google.com/calendar/render?${q}`;
}

function downloadIcs() {
  const esc = s => s.replace(/[\\,;]/g, m => `\\${m}`);
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//kaokai//countdown//TH', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', 'UID:countdown-2570@duang.kaokai.cc', 'DTSTAMP:20261209T000000Z',
    `DTSTART:${EV.start}`, `DTEND:${EV.end}`, `SUMMARY:${esc(evTitle())}`, `DESCRIPTION:${esc(evText())}\\n${EV.url}`, `URL:${EV.url}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(evTitle())}`, 'TRIGGER:PT0M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  a.download = 'kaokai-countdown-2570.ics';
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

// slot: ที่วางนาฬิกา, link: มีปุ่มไปหน้าดวงแรกของปีไหม, onMidnight: เรียกตอนข้ามเที่ยงคืน
// คืนฟังก์ชันหยุดนาฬิกา
export function mountCountdown(slot, { link = true, note = true, onMidnight } = {}) {
  slot.classList.add('cd');
  const paint = () => {
    const done = isNewYear();
    slot.classList.toggle('is-done', done);
    slot.innerHTML = done ? afterHtml(link) : beforeHtml(note);
    slot.querySelector('[data-replay]')?.addEventListener('click', celebrate);
    slot.querySelector('[data-ics]')?.addEventListener('click', downloadIcs);
    return done;
  };
  let done = paint();
  if (done) return () => {};
  const timer = setInterval(() => {
    if (isNewYear()) {
      clearInterval(timer);
      done = paint();
      celebrate();
      onMidnight?.();
      return;
    }
    const t = slot.querySelector('.cd-time');
    if (t) t.outerHTML = beforeHtml(false).match(/<div class="cd-time"[\s\S]*?<\/div>/)[0];
  }, 1000);
  return () => clearInterval(timer);
}

// โชว์พลุเต็มจอพร้อมข้อความสวัสดีปีใหม่ (ตั้งค่าลดการเคลื่อนไหวไว้ จะเห็นแค่ข้อความ)
let showing = null;
export function celebrate() {
  if (showing) return;
  const box = document.createElement('div');
  box.className = 'fx-party';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = `<canvas></canvas><p class="fx-party-text">${tr('สวัสดีปีใหม่ 2570', 'Happy New Year 2027')}</p>`;
  document.body.append(box);
  showing = box;
  requestAnimationFrame(() => box.classList.add('is-on'));
  const text = box.querySelector('.fx-party-text');
  const finish = () => {
    box.classList.remove('is-on');
    setTimeout(() => { box.remove(); showing = null; }, 900);
  };
  if (reducedMotion()) {
    text.classList.add('is-on');
    setTimeout(finish, 3500);
    return;
  }
  playShow(box.querySelector('canvas'), {
    onFirstBurst: () => text.classList.add('is-on'),
    onEnd: finish,
  });
}
