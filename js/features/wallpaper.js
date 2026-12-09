// วอลเปเปอร์มงคล 2570: เลือกภาพมงคลตามเรื่องที่อยากเสริม กดภาพเพื่อดูว่าของในภาพมูยังไง แล้วบันทึกเป็นรูปขนาดจอมือถือ
// เลขมงคล 3 หรือ 6 ตัว = เลขที่มีที่มา (วันเกิด เลขศาสตร์ เลขประจำภาพ) คละกับเลขที่ "ขอพลังจักรวาล" สุ่มมา พร้อมคำอวยพร
// ทุกอย่างทำในเครื่อง ไม่ส่งข้อมูลไปไหน
import { areas, wallpapers, blessings, areaWord } from '../data/wallpaper-data.js';
import { tr, isEn } from '../i18n.js';
import { store, escapeHtml, reducedMotion } from '../util.js';
import { getProfile, weekdayOf, profileName } from '../profile.js';
import { shareCanvas } from '../share.js';

const W = 1290, H = 2796;
const BODY = 'Mitr';
// เลขประจำวันเกิดแบบไทย (อาทิตย์ 1 ... เสาร์ 7, พุธกลางคืน 8)
const DAY_NUM = [1, 2, 3, 4, 5, 6, 7];

const icon = `<svg viewBox="0 0 92 112">
  <rect x="24" y="12" width="44" height="88" rx="9" fill="#1D2C70" stroke="#E6B54A" stroke-width="4"/>
  <rect x="29" y="20" width="34" height="72" rx="4" fill="#2E4FB0"/>
  <path d="M46 34 l3 6 l6.6 1 l-4.8 4.6 l1.2 6.6 l-6 -3.2 l-6 3.2 l1.2 -6.6 l-4.8 -4.6 l6.6 -1z" fill="#F2D58C"/>
  <circle cx="46" cy="70" r="11" fill="#DDB27C"/><path d="M37 64 l2 -8 l6 5z M55 64 l-2 -8 l6 5z" fill="#DDB27C"/>
  <g fill="#3A8774"><circle cx="42" cy="69" r="2.3"/><circle cx="50" cy="69" r="2.3"/></g>
  <rect x="40" y="15" width="12" height="2.5" rx="1.2" fill="#0A0F28"/>
</svg>`;

const src = (id, small) => `/img/wp/${id}${small ? '-s' : ''}.jpg`;
const text = (w) => (isEn() ? w.en : w.th);
const rand = (n) => Math.floor(Math.random() * n);

// พลังจักรวาล: เลขสุ่ม 6 ตัว ลำดับการคละ และคำอวยพร เก็บไว้จนกว่าจะขอใหม่
function newCosmic() {
  return { digits: Array.from({ length: 6 }, () => rand(10)), mix: Math.random(), bless: rand(blessings.length) };
}

// เลขที่มีที่มา: วันเกิด, เลขศาสตร์ (รวมทุกหลักของวันเดือนปีเกิดจนเหลือหลักเดียว), เลขประจำภาพ
function rootedNums(w) {
  const p = getProfile();
  const day = weekdayOf(p?.birth);
  const out = [];
  if (day != null) out.push({ n: day === 3 && p.wedNight ? 8 : DAY_NUM[day], from: 'day' });
  out.push({ n: w.num, from: 'pic' });
  if (day != null) {
    let s = p.birth.replace(/\D/g, '').split('').reduce((a, c) => a + +c, 0);
    while (s > 9) s = String(s).split('').reduce((a, c) => a + +c, 0);
    out.push({ n: s, from: 'num' });
  }
  return out;
}

// รวมเลข: 3 ตัวใช้เลขที่มีที่มาไม่เกิน 2 ตัว 6 ตัวใช้ไม่เกิน 3 ตัว ที่เหลือเป็นเลขจักรวาล แล้วคละตำแหน่งตามที่สุ่มไว้
function luckyNums(w, count, cosmic) {
  const rooted = rootedNums(w).slice(0, count === 3 ? 2 : 3);
  const list = [...rooted, ...cosmic.digits.slice(0, count - rooted.length).map(n => ({ n, from: 'cosmic' }))];
  let seed = Math.floor(cosmic.mix * 2 ** 31) || 1;
  for (let i = list.length - 1; i > 0; i--) {
    seed = (seed * 48271) % 2147483647;
    const j = seed % (i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

const blessingFor = (w, cosmic) => {
  const [th, en] = blessings[cosmic.bless % blessings.length];
  const [wTh, wEn] = areaWord[w.area];
  const name = profileName();
  const line = tr(th.replace('{area}', wTh), en.replace('{area}', wEn));
  return name ? tr(`${name} ${line}`, `${name}, ${line.charAt(0).toLowerCase()}${line.slice(1)}`) : line;
};

const loadImg = (url) => new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = url; });

// รูปขนาดเต็ม + (ถ้าเลือก) เลขมงคลในเหรียญทองเหนือขอบล่าง เว้นมุมล่างให้ปุ่มไฟฉายกับกล้อง
export async function render(w, nums) {
  const img = await loadImg(src(w.id));
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, W, H);
  if (nums.length) {
    try { await document.fonts.load(`500 60px ${BODY}`); } catch { /* ใช้ฟอนต์เครื่อง */ }
    // แค่ตัวเลขในเหรียญทอง ไม่มีคำกำกับ มีเงาบาง ๆ ให้อ่านออกทั้งบนภาพสว่างและมืด
    const y = H - 330, r = nums.length > 3 ? 48 : 54, gap = nums.length > 3 ? 22 : 30;
    let x = (W - (nums.length * r * 2 + (nums.length - 1) * gap)) / 2;
    ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.font = `500 ${Math.round(r * 1.15)}px ${BODY}, sans-serif`;
    for (const n of nums) {
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.45)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 4;
      ctx.fillStyle = '#F2D58C'; ctx.beginPath(); ctx.arc(x + r, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // ขอบสองชั้น (น้ำตาลเข้มนอก ครีมใน) ให้เหรียญเด่นทั้งบนภาพสีทองและภาพมืด
      ctx.strokeStyle = 'rgba(74, 42, 8, 0.7)'; ctx.lineWidth = 4; ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 247, 230, 0.9)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x + r, y, r - 5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#4A2A08'; ctx.fillText(String(n), x + r, y + 3);
      x += r * 2 + gap;
    }
    ctx.font = `300 30px ${BODY}, sans-serif`; ctx.fillStyle = 'rgba(255, 247, 230, 0.8)';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'; ctx.shadowBlur = 8;
    ctx.fillText('duang.kaokai.cc', W / 2, y + r + 46);
    ctx.shadowBlur = 0;
  }
  return c;
}

const FROM = {
  day: ['เลขวันเกิด', 'birth day'],
  num: ['เลขศาสตร์', 'numerology'],
  pic: ['เลขประจำภาพ', 'picture number'],
  cosmic: ['พลังจักรวาล', 'from the universe'],
};

function mount(el) {
  const saved = store.get('wallpaper', {});
  const st = {
    id: wallpapers.some(w => w.id === saved.id) ? saved.id : null,
    area: areas.some(a => a.id === saved.area) ? saved.area : 'all',
    count: [0, 3, 6].includes(saved.count) ? saved.count : (saved.nums === false ? 0 : 3),
    cosmic: saved.cosmic?.digits?.length === 6 ? saved.cosmic : null,
  };
  const save = () => store.set('wallpaper', st);
  const countLabel = { 0: tr('ไม่ใส่', 'None'), 3: tr('3 ตัว', '3 digits'), 6: tr('6 ตัว', '6 digits') };

  el.innerHTML = `
    <h1>${tr('วอลเปเปอร์มงคล 2570', 'Lucky wallpapers for 2027')}</h1>
    <p class="hint">${tr('ทุกภาพมีของมงคลซ่อนอยู่ กดที่ภาพเพื่อดูว่ามูยังไง ปังเรื่องไหน แล้วบันทึกไปตั้งเป็นหน้าจอล็อก', 'Every picture hides lucky symbols. Tap one to see what each means and what it boosts, then save it for your lock screen.')}</p>
    <div class="status-row wp-filter" role="radiogroup" aria-label="${tr('เรื่องที่อยากเสริม', 'What to boost')}">${areas.map(a => `<label class="status-chip"><input type="radio" name="area" value="${a.id}"${a.id === st.area ? ' checked' : ''}><span>${tr(a.th, a.en)}</span></label>`).join('')}</div>
    <div class="wp-grid"></div>
    <p class="hint wp-how">${tr('ตั้งเป็นหน้าจอ: เปิดรูปในแอปรูปภาพ แล้วเลือก "ใช้เป็นภาพพื้นหลัง" (iPhone) หรือ "ตั้งเป็นวอลเปเปอร์" (Android)', 'To set it: open the image in your Photos app and choose "Use as Wallpaper" (iPhone) or "Set as wallpaper" (Android).')}</p>
    <p class="hint wp-note">${tr('ความหมายและเลขมงคลไว้มูกันสนุก ๆ ไม่ใช่เลขเด็ด', 'Meanings and numbers are folk fun, not tips for winning anything.')}</p>
    <dialog class="wp-sheet" aria-labelledby="wp-name">
      <button class="wp-close" type="button" data-close aria-label="${tr('ปิด', 'Close')}">&times;</button>
      <div class="wp-sheet-body">
        <div class="wp-preview"><img alt="" width="360" height="780"><div class="wp-nums" aria-hidden="true"></div></div>
        <div class="wp-info">
          <h2 class="wp-name" id="wp-name"></h2>
          <p class="wp-hook"></p>
          <h3 class="wp-sub">${tr('มูยังไง', 'What each symbol means')}</h3>
          <ul class="wp-items"></ul>
          <p class="wp-tip"></p>
          <section class="wp-lucky" aria-labelledby="wp-lucky-h">
            <h3 class="wp-sub" id="wp-lucky-h">${tr('เลขมงคลบนภาพ', 'Lucky numbers on the picture')}</h3>
            <div class="status-row wp-count" role="radiogroup" aria-label="${tr('จำนวนเลข', 'How many digits')}">${[0, 3, 6].map(n => `<label class="status-chip"><input type="radio" name="count" value="${n}"${n === st.count ? ' checked' : ''}><span>${countLabel[n]}</span></label>`).join('')}</div>
            <div class="wp-cosmic">
              <div class="wp-digits" aria-live="polite"></div>
              <p class="wp-legend hint"></p>
              <button class="btn btn-quiet wp-pray" type="button" data-cosmic></button>
              <p class="wp-bless" hidden></p>
            </div>
          </section>
          <div class="actions"><button class="btn" type="button" data-save>${tr('บันทึกวอลเปเปอร์', 'Save wallpaper')}</button></div>
          <p class="hint save-status" role="status"></p>
        </div>
      </div>
    </dialog>`;

  const $ = (s) => el.querySelector(s);
  const grid = $('.wp-grid'), sheet = $('.wp-sheet'), status = $('.save-status');
  const cur = () => wallpapers.find(x => x.id === st.id);
  let spinning = false;

  function drawGrid() {
    const list = wallpapers.filter(w => st.area === 'all' || w.area === st.area);
    grid.innerHTML = list.map(w => `<button class="wp-thumb" type="button" data-id="${w.id}">
      <img src="${src(w.id, true)}" alt="" loading="lazy" width="360" height="780">
      <span class="wp-thumb-name">${escapeHtml(text(w).name)}</span>
      <span class="wp-thumb-hook">${escapeHtml(text(w).hook)}</span></button>`).join('');
  }

  // เลขที่จะลงบนภาพ ถ้ายังไม่ได้ขอพลัง เลขจักรวาลจะเป็น ? รอไว้
  const currentNums = () => (st.count ? luckyNums(cur(), st.count, st.cosmic || { digits: Array(6).fill(null), mix: 0.5 }) : []);

  function fillNums() {
    const w = cur();
    const list = currentNums();
    const show = (d) => (d.n == null ? '?' : d.n);
    $('.wp-nums').innerHTML = list.map(d => `<b>${show(d)}</b>`).join('');
    $('.wp-cosmic').hidden = !st.count;
    if (!st.count) return;
    $('.wp-digits').innerHTML = list.map(d => `<span class="wp-digit is-${d.from}" title="${tr(...FROM[d.from])}">${show(d)}</span>`).join('');
    const kinds = [...new Set(list.map(d => d.from))].filter(k => k !== 'cosmic');
    $('.wp-legend').innerHTML = `<span><i class="wp-dot is-rooted"></i>${kinds.map(k => tr(...FROM[k])).join(tr(' ', ', '))}</span>`
      + `<span><i class="wp-dot is-cosmic"></i>${tr('เลขที่จักรวาลส่งมา', 'sent by the universe')}</span>`
      + (getProfile()?.birth ? '' : `<span>${tr('กรอกวันเกิดที่หน้าแรก จะได้เลขวันเกิดกับเลขศาสตร์ด้วย', 'Add your birthday on the home page for birth-day and numerology digits')}</span>`);
    $('[data-cosmic]').textContent = st.cosmic ? tr('ขอพลังจักรวาลใหม่', 'Ask the universe again') : tr('ขอพลังจักรวาล', 'Ask the universe');
    const bless = $('.wp-bless');
    bless.hidden = !st.cosmic;
    if (st.cosmic) bless.innerHTML = `<b>${tr('จักรวาลอวยพร', 'The universe says')}</b>${escapeHtml(blessingFor(w, st.cosmic))}`;
  }

  async function askUniverse() {
    if (spinning) return;
    spinning = true;
    const btn = $('[data-cosmic]');
    btn.disabled = true;
    st.cosmic = newCosmic();
    if (!reducedMotion()) {
      // เลขจักรวาลหมุนวนก่อนค่อย ๆ หยุดทีละตัว
      const list = currentNums();
      $('.wp-digits').innerHTML = list.map(d => `<span class="wp-digit is-${d.from}">${d.from === 'cosmic' ? '?' : d.n}</span>`).join('');
      const cells = [...$('.wp-digits').children];
      const cosmicIdx = list.map((d, i) => (d.from === 'cosmic' ? i : -1)).filter(i => i >= 0);
      $('.wp-bless').hidden = true;
      const t0 = performance.now();
      await new Promise(done => {
        const tick = (t) => {
          const el2 = t - t0;
          cosmicIdx.forEach((i, k) => {
            const stopAt = 700 + k * 220;
            if (!cells[i]) return;
            cells[i].textContent = el2 < stopAt ? rand(10) : list[i].n;
          });
          if (el2 < 700 + cosmicIdx.length * 220) requestAnimationFrame(tick); else done();
        };
        requestAnimationFrame(tick);
      });
    }
    save();
    fillNums();
    $('.wp-bless').classList.remove('is-new'); void $('.wp-bless').offsetWidth; $('.wp-bless').classList.add('is-new');
    btn.disabled = false;
    spinning = false;
  }

  function open(id) {
    st.id = id; save();
    const w = cur();
    const t = text(w);
    const img = $('.wp-preview img');
    img.src = src(w.id, true);           // รูปย่อขึ้นก่อน แล้วค่อยสลับเป็นรูปคม
    const big = new Image(); big.onload = () => { if (st.id === w.id) img.src = big.src; }; big.src = src(w.id);
    img.alt = t.name;
    $('.wp-name').textContent = t.name;
    $('.wp-hook').textContent = t.hook;
    $('.wp-items').innerHTML = t.items.map(([thing, why]) => `<li><b>${escapeHtml(thing)}</b><span>${escapeHtml(why)}</span></li>`).join('');
    $('.wp-tip').innerHTML = `<b>${tr('ทริคมูให้ปัง', 'Luck tip')}</b> ${escapeHtml(t.tip)}`;
    fillNums();
    status.textContent = '';
    if (!sheet.open) sheet.showModal();
    $('.wp-sheet-body').scrollTop = 0;
  }

  grid.addEventListener('click', (e) => { const b = e.target.closest('.wp-thumb'); if (b) open(b.dataset.id); });
  el.addEventListener('change', (e) => {
    const { name, value } = e.target;
    if (name === 'area') { st.area = value; drawGrid(); save(); }
    else if (name === 'count') { st.count = +value; save(); fillNums(); }
  });
  $('[data-cosmic]').addEventListener('click', askUniverse);
  $('[data-close]').addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });   // กดพื้นหลังเพื่อปิด
  sheet.addEventListener('close', () => grid.querySelector(`[data-id="${st.id}"]`)?.focus());

  const btn = $('[data-save]');
  btn.addEventListener('click', async () => {
    const w = cur();
    btn.disabled = true;
    if (st.count && !st.cosmic) await askUniverse();      // ยังไม่ได้ขอพลัง ขอให้ก่อนบันทึก
    status.textContent = tr('กำลังเตรียมรูป', 'Preparing the image');
    try {
      const canvas = await render(w, currentNums().map(d => d.n));
      const r = await shareCanvas(canvas, `kaokai-wallpaper-${w.id}.png`, tr('วอลเปเปอร์มงคล 2570 จากสำนักก้าวก่าย', 'Lucky 2027 wallpaper from Kaokai'));
      status.textContent = r === 'downloaded' ? tr('บันทึกแล้ว เปิดในแอปรูปภาพแล้วตั้งเป็นหน้าจอได้เลย', 'Saved. Open it in Photos and set it as your wallpaper.')
        : r === 'shared' ? tr('ถ้าจะตั้งเป็นหน้าจอ เลือก "บันทึกรูปภาพ" ในเมนูแชร์', 'To set it as wallpaper, choose "Save Image" in the share menu.') : '';
    } catch {
      status.textContent = tr('โหลดรูปไม่สำเร็จ ลองกดอีกครั้ง', 'The image didn’t load. Try again.');
    }
    btn.disabled = false;
  });

  drawGrid();
}

export default { id: 'wallpaper', name: () => tr('วอลเปเปอร์มงคล', 'Lucky wallpaper'), blurb: () => tr('ภาพมงคลตั้งหน้าจอ เสริมโชค', 'Lucky pictures for your lock screen'), icon, mount };
