// สร้างรูปผลลัพธ์ขนาด 1080x1350 (สัดส่วนโพสต์ IG/Facebook) แล้วแชร์หรือบันทึก
// ใช้ร่วมกันได้ทุกฟีเจอร์: renderCard({ heading, title, badge, verse, rows, note })

import { tr, lang, siteName } from './i18n.js';
import { theme } from './theme.js';

const W = 1080, H = 1350;
const C = {
  pine: theme.share.bg, pineDeep: theme.share.bgDeep, lacquer: '#B81D2B', lacquerDeep: '#861422',
  gold: '#E6B54A', goldSoft: '#F2D58C', paper: '#F3E2BE', ink: '#2B1B12', snow: '#FFFCF5',
};
const DISPLAY = '"Chonburi", "Leelawadee UI", "Thonburi", serif';
const BODY = '"Mitr", "Leelawadee UI", "Thonburi", sans-serif';

let mascotPromise;
function mascot() {
  mascotPromise ||= new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = theme.mascot;
  });
  return mascotPromise;
}

const segmenter = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter('th', { granularity: 'word' }) : null;

function wrap(ctx, text, maxWidth) {
  const lines = [];
  for (const para of String(text).split('\n')) {
    const words = segmenter ? [...segmenter.segment(para)].map(s => s.segment) : [...para];
    let line = '';
    for (const w of words) {
      const test = line + w;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line.trimEnd());
        line = w.trimStart();
      } else {
        line = test;
      }
    }
    lines.push(line);
  }
  return lines;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

const loadImage = (src) => new Promise((resolve) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = () => resolve(null);
  img.src = src;
});

const svgImage = (svg) => new Promise((resolve) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = () => resolve(null);
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
});

export async function renderCard({ heading, title, badge, verse, images = [], imageSize = [190, 304], imageGap = 30, rows = [], note, compact = false, stamp = '', mascot: showMascot = true, table = null, months = null, hero = null }) {
  await document.fonts.ready;
  // hero: รูปใหญ่มุมขวาบนข้างหัวเรื่อง แทนน้องก้าวก่ายซานต้า เช่น รูปน้องนอนหงายในหน้าลูบพุง { src, w, h }
  const heroImg = hero ? await loadImage(hero.src) : null;
  if (heroImg) showMascot = false;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');

  // background: pine night + candle glow + snow
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, C.pine); bg.addColorStop(1, C.pineDeep);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W / 2, 240, 10, W / 2, 240, 600);
  glow.addColorStop(0, 'rgba(230,181,74,0.22)'); glow.addColorStop(1, 'rgba(230,181,74,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,252,245,0.5)';
  for (let i = 0; i < 70; i++) {
    ctx.beginPath();
    ctx.arc((i * 397) % W, (i * 613) % H, 2 + (i % 4), 0, Math.PI * 2);
    ctx.fill();
  }

  // plaque
  ctx.textAlign = 'center';
  ctx.font = `64px ${DISPLAY}`;
  // หัวป้ายมีชื่อคนต่อท้ายได้ ยาวเกินก็ย่อตัวอักษรลง
  let hs = 64;
  while (ctx.measureText(heading).width > W - 240 && hs > 34) ctx.font = `${--hs}px ${DISPLAY}`;
  const plaqueW = Math.min(ctx.measureText(heading).width + 120, W - 120);
  const px = (W - plaqueW) / 2;
  roundRect(ctx, px - 10, 60, plaqueW + 20, 140, 26); ctx.fillStyle = C.gold; ctx.fill();
  roundRect(ctx, px, 70, plaqueW, 120, 20);
  const pg = ctx.createLinearGradient(0, 70, 0, 190); pg.addColorStop(0, '#C9232F'); pg.addColorStop(1, C.lacquerDeep);
  ctx.fillStyle = pg; ctx.fill();
  ctx.fillStyle = C.goldSoft; ctx.fillText(heading, W / 2, 130 + hs * 0.34);

  // paper panel
  const panelX = 80, panelY = 250, panelW = W - 160, panelH = 940;
  const mascotOnTop = images.length > 0 || !!table || !!months;
  // ฟีเจอร์ที่รูปหลักเป็นน้องก้าวก่ายอยู่แล้ว ส่ง mascot: false ไม่ต้องวาดซ้ำ
  const reserve = mascotOnTop && showMascot;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 20;
  roundRect(ctx, panelX, panelY, panelW, panelH, 10); ctx.fillStyle = C.paper; ctx.fill();
  ctx.restore();
  ctx.fillStyle = 'rgba(184,29,43,0.55)';
  ctx.fillRect(panelX + 28, panelY + 24, 4, panelH - 48);
  ctx.fillRect(panelX + panelW - 32, panelY + 24, 4, panelH - 48);

  // ตราประทับเอียงๆ คร่อมขอบบนของกระดาษ เช่น "ใบแรกของวัน" / "ความขลัง 70%"
  if (stamp) {
    ctx.save();
    ctx.translate(panelX + 46, panelY + 4);
    ctx.rotate(-0.06);
    ctx.font = `500 32px ${BODY}`;
    const sw = ctx.measureText(stamp).width + 40;
    roundRect(ctx, 0, -28, sw, 52, 10);
    ctx.fillStyle = C.paper; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = C.lacquer; ctx.stroke();
    ctx.fillStyle = C.lacquer; ctx.textAlign = 'left';
    ctx.fillText(stamp, 20, 9);
    ctx.restore();
  }

  const left = panelX + 70, textW = panelW - 140;
  let y = panelY + 100;

  ctx.textAlign = 'left';
  ctx.fillStyle = C.lacquerDeep;
  ctx.font = `68px ${DISPLAY}`;
  for (const line of wrap(ctx, title, textW - (badge || reserve ? 200 : 0))) { ctx.fillText(line, left, y); y += 84; }

  if (badge) {
    const bx = panelX + panelW - 140, by = panelY + 110;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(-0.14);
    ctx.beginPath(); ctx.arc(0, 0, 78, 0, Math.PI * 2); ctx.fillStyle = C.lacquer; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = C.paper; ctx.beginPath(); ctx.arc(0, 0, 66, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = C.paper; ctx.textAlign = 'center'; ctx.font = `40px ${DISPLAY}`;
    // ย่อตัวอักษรให้พอดีวงกลม (คำภาษาอังกฤษยาวกว่า)
    const bw = ctx.measureText(badge).width;
    const bs = bw > 116 ? Math.max(24, Math.floor(40 * 116 / bw)) : 40;
    ctx.font = `${bs}px ${DISPLAY}`;
    ctx.fillText(badge, 0, bs * 0.35);
    ctx.restore();
  }

  if (heroImg) {
    ctx.save(); ctx.shadowColor = 'rgba(43,27,18,0.25)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
    ctx.drawImage(heroImg, panelX + panelW - 50 - hero.w, panelY + 18, hero.w, hero.h);
    canvas.hero = { x: panelX + panelW - 50 - hero.w, y: panelY + 18, w: hero.w, h: hero.h };
    ctx.restore();
    y = Math.max(y, panelY + hero.h + 64);
  }
  y = Math.max(y, panelY + 210);
  ctx.fillStyle = 'rgba(43,27,18,0.18)'; ctx.fillRect(left, y - 30, textW, 3);

  if (images.length) {
    const imgs = await Promise.all(images.map(svgImage));
    const [cw, ch] = imageSize, gap = imageGap;
    const total = imgs.length * cw + (imgs.length - 1) * gap;
    let ix = (W - total) / 2;
    for (const im of imgs) {
      if (im) {
        ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
        ctx.drawImage(im, ix, y - 6, cw, ch);
        ctx.restore();
      }
      ix += cw + gap;
    }
    y += ch + 44;
  }

  // ตารางสี เช่น สีเสื้อ 7 วัน: แถวละวัน ช่องละจุดสีพร้อมชื่อสี
  if (table) {
    y += 30; // เว้นที่ให้น้องก้าวก่ายมุมขวาบน ไม่ให้ทับหัวตาราง
    // ความสูงแถวย่อตามที่เหลือเหนือข้อความท้ายรูป (หัวข้อหรือ note ยาวสองบรรทัดก็ยังพอ)
    ctx.font = `400 34px ${BODY}`;
    const nLines = note ? wrap(ctx, note, textW).length : 0;
    const bottom = panelY + panelH - 70 - Math.max(0, nLines - 1) * 50 - 80;
    const labelW = 150, colW = (textW - labelW) / table.head.length;
    const rowH = Math.min(76, Math.floor((bottom - y - 26) / table.rows.length));
    ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(43,27,18,0.6)'; ctx.font = `500 28px ${BODY}`;
    table.head.forEach((h, i) => ctx.fillText(h, left + labelW + colW * (i + 0.5), y + 4));
    y += 26;
    for (const r of table.rows) {
      ctx.textAlign = 'left';
      ctx.fillStyle = r.dot || C.lacquer; ctx.beginPath(); ctx.arc(left + 12, y + rowH / 2 - 2, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.lacquerDeep; ctx.font = `500 30px ${BODY}`;
      ctx.fillText(r.label, left + 30, y + rowH / 2 + 8);
      r.cells.forEach((cs, i) => {
        const cx = left + labelW + colW * (i + 0.5);
        const tight = rowH < 66; // แถวเตี้ย ย่อจุดสีกับชื่อสีลง
        const rr = cs.length > 1 ? (tight ? 9 : 13) : (tight ? 12 : 17), step = rr * 2 + 6;
        cs.forEach((c, j) => {
          const x = cx + (j - (cs.length - 1) / 2) * step;
          ctx.beginPath(); ctx.arc(x, y + (tight ? 16 : rr + 6), rr, 0, Math.PI * 2);
          ctx.fillStyle = c.hex; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(43,27,18,0.3)'; ctx.stroke();
        });
        ctx.textAlign = 'center'; ctx.fillStyle = C.ink;
        const name = cs.map(c => c.name).join(' ');
        let fs = tight ? 20 : 24; ctx.font = `300 ${fs}px ${BODY}`;
        while (ctx.measureText(name).width > colW - 8 && fs > 16) ctx.font = `300 ${--fs}px ${BODY}`;
        ctx.fillText(name, cx, y + rowH - (tight ? 6 : 10));
      });
      ctx.fillStyle = 'rgba(43,27,18,0.1)'; ctx.fillRect(left, y + rowH, textW, 2);
      y += rowH;
    }
    ctx.textAlign = 'left';
    y += 30;
  }

  // ดวง 12 เดือน: ตาราง 3 คอลัมน์ 4 แถว ช่องละเดือน มีชื่อเดือน ดาว และคำสั้นๆ
  if (months) {
    y += 10;
    ctx.font = `400 34px ${BODY}`;
    const nLines = note ? wrap(ctx, note, textW).length : 0;
    const bottom = panelY + panelH - 70 - Math.max(0, nLines - 1) * 50 - 80;
    const cols = 3, gap = 14, cw = (textW - gap * (cols - 1)) / cols;
    const rowsN = Math.ceil(months.length / cols);
    const ch = Math.min(170, Math.floor((bottom - y - gap * (rowsN - 1)) / rowsN));
    months.forEach((mo, k) => {
      const cx = left + (k % cols) * (cw + gap), cy = y + Math.floor(k / cols) * (ch + gap);
      roundRect(ctx, cx, cy, cw, ch, 14); ctx.fillStyle = 'rgba(255,252,245,0.6)'; ctx.fill();
      ctx.fillStyle = mo.color; ctx.fillRect(cx, cy + 12, 6, ch - 24);
      ctx.textAlign = 'left'; ctx.fillStyle = C.lacquerDeep; ctx.font = `500 30px ${BODY}`;
      ctx.fillText(mo.name, cx + 20, cy + 40);
      ctx.textAlign = 'right'; ctx.font = `24px ${BODY}`;
      ctx.fillStyle = 'rgba(43,27,18,0.2)'; ctx.fillText('★'.repeat(5 - mo.stars), cx + cw - 14, cy + 38);
      const off = ctx.measureText('★'.repeat(5 - mo.stars)).width;
      ctx.fillStyle = '#C98A12'; ctx.fillText('★'.repeat(mo.stars), cx + cw - 14 - off, cy + 38);
      ctx.textAlign = 'left'; ctx.fillStyle = C.ink;
      // คำสั้นใต้ชื่อเดือน: ยาวเกินก็ขึ้นบรรทัดสอง และย่อตัวอักษรจนลงในช่อง
      const tagTop = cy + 84, fits = (n, f) => tagTop + Math.round(f * 1.2) * (n - 1) + 10 <= cy + ch;
      let fs = 28; ctx.font = `400 ${fs}px ${BODY}`;
      let lines = wrap(ctx, mo.tag, cw - 34);
      while ((lines.length > 2 || !fits(lines.length, fs) || lines.some(l => ctx.measureText(l).width > cw - 34)) && fs > 18) { ctx.font = `400 ${--fs}px ${BODY}`; lines = wrap(ctx, mo.tag, cw - 34); }
      lines.slice(0, 2).forEach((l, i) => ctx.fillText(l, cx + 20, tagTop + Math.round(fs * 1.2) * i));
    });
    y += rowsN * (ch + gap) + 20;
  }

  if (verse) {
    const big = rows.length <= 1;
    const vs = big ? 60 : compact ? 38 : 44;
    ctx.textAlign = 'center'; ctx.fillStyle = C.ink; ctx.font = `${vs}px ${DISPLAY}`;
    if (big) y += 60;
    for (const line of wrap(ctx, verse, textW)) { y += 30; ctx.fillText(line, W / 2, y + 20); y += vs + 2; }
    if (big) y += 50;
    y += 30;
    ctx.textAlign = 'left';
  }

  // note sits bottom-left beside the mascot; rows fill the space above it
  let noteLines = [];
  let noteTop = panelY + panelH - 40;
  if (note) {
    ctx.font = `400 34px ${BODY}`;
    noteLines = wrap(ctx, note, mascotOnTop || !showMascot ? textW : textW - 250);
    noteTop = panelY + panelH - 70 - (noteLines.length - 1) * 50;
  }

  // ย่อขนาดตัวอักษรทีละขั้นจนทุกแถวลงพอดี (ข้อความอังกฤษยาวกว่าไทย)
  const gapAfter = rows.length > 6 ? 4 : mascotOnTop ? 12 : 22; // 7 แถว (ไพ่เกือกม้า) ชิดกันขึ้น
  const layout = (font, partial = false) => {
    const lineH = Math.round(font * 1.45);
    let yy = y; const out = [];
    for (const { label, text } of rows) {
      ctx.font = `500 ${font}px ${BODY}`;
      const labelW = Math.max(ctx.measureText(label).width + 26, font * 4.5);
      ctx.font = `300 ${font}px ${BODY}`;
      const lines = wrap(ctx, text, textW - labelW);
      if (yy + 20 + (lines.length - 1) * lineH > noteTop - 70) { if (partial) break; return null; }
      out.push({ label, labelW, lines, y: yy });
      yy += lines.length * lineH + gapAfter;
    }
    return { font, lineH, out };
  };
  let rowFont = compact ? 34 : 38, plan = layout(rowFont);
  while (!plan && rowFont > 25) plan = layout(--rowFont);
  if (!plan) plan = layout(rowFont, true); // ยังไม่พอจริงๆ ก็วาดเท่าที่ลง
  {
    for (const r of plan.out) {
      ctx.font = `500 ${plan.font}px ${BODY}`; ctx.fillStyle = C.lacquerDeep;
      ctx.fillText(r.label, left, r.y + 20);
      ctx.font = `300 ${plan.font}px ${BODY}`; ctx.fillStyle = C.ink;
      r.lines.forEach((l, i) => ctx.fillText(l, left + r.labelW, r.y + 20 + i * plan.lineH));
    }
  }

  if (noteLines.length) {
    ctx.font = `400 34px ${BODY}`; ctx.fillStyle = C.ink;
    ctx.fillStyle = 'rgba(43,27,18,0.2)'; ctx.fillRect(left, noteTop - 58, mascotOnTop || !showMascot ? textW : textW - 250, 3);
    ctx.fillStyle = C.ink;
    let ny = noteTop;
    for (const l of noteLines) { ctx.fillText(l, left, ny); ny += 50; }
  }

  const img = showMascot ? await mascot() : null;
  if (img) {
    if (mascotOnTop) ctx.drawImage(img, panelX + panelW - 210, panelY + 14, 160, 192);
    else ctx.drawImage(img, panelX + panelW - 270, panelY + panelH - 310, 260, 312);
  }

  ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,252,245,0.75)'; ctx.font = `300 32px ${BODY}`;
  ctx.fillText(tr('เสี่ยงทายกับน้องก้าวก่ายได้ที่ ', 'Get your fortune from Kaokai at ') + siteName(), W / 2, H - 60);

  return canvas;
}

// มือถือส่วนใหญ่แชร์ไฟล์รูปผ่านเมนูแชร์ของเครื่องได้ (LINE, IG, Facebook ฯลฯ) ส่วนคอมจะดาวน์โหลดแทน
const canShareFiles = (() => {
  try { return !!navigator.canShare && navigator.canShare({ files: [new File([''], 'a.png', { type: 'image/png' })] }); } catch { return false; }
})();

// ลิงก์ของหน้าฟีเจอร์ปัจจุบัน ถ้าเป็นภาษาอังกฤษแนบ ?lang=en ให้คนเปิดได้ภาษาเดียวกัน
const pageUrl = () => `${location.origin}${location.pathname}${lang === 'en' ? '?lang=en' : ''}`;

// แถวปุ่มแชร์ลิงก์ไปโซเชียล
// ปุ่มแชร์แบบมินิมอล: วงกลมไอคอนล้วน สีเดียวกันหมด ชื่อแอปอยู่ใน aria-label/title
const ICONS = {
  line: '<path d="M12 4C7 4 3 7.2 3 11.2c0 3.6 3.2 6.6 7.5 7.1.3.1.7.2.8.5.1.2 0 .6 0 .8l-.1.8c0 .2-.2.9.8.5s5.4-3.2 7.4-5.5c1.4-1.5 2.1-3 2.1-4.7C21 7.2 17 4 12 4z" fill="currentColor"/><path d="M7.5 9.6v3.3h1.8M10.6 9.6v3.3M12.4 12.9V9.6l2.2 3.3V9.6M17.4 9.6h-1.7v3.3h1.7M15.7 11.25h1.5" stroke="var(--social-bg, #1c3a2c)" stroke-width="1.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  fb: '<path d="M13.4 21v-7.5h2.5l.4-3h-2.9V8.7c0-.9.3-1.5 1.5-1.5h1.5V4.5c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.3H8v3h2.5V21z" fill="currentColor"/>',
  x: '<path d="M5 4.5h3.6l10.4 15H15.4zM18.6 4.5l-5.3 6M10.6 13.4 5.3 19.5" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round" stroke-linecap="round"/>',
  threads: '<path d="M16.6 11.1c-.3-2.3-1.9-3.5-4.3-3.5-1.7 0-3 .7-3.7 2M16.6 11.1c2.4 1 3 3.6 1.7 5.6-1.2 1.9-3.4 2.8-6.1 2.8C7.7 19.5 5 16.6 5 12s2.7-7.5 7.2-7.5c3.6 0 5.9 1.8 6.7 4.6M16.6 11.1c-3.4-.9-6.9-.2-6.8 2.1.1 1.5 1.6 2.2 3.1 2.1 2.3-.2 3.7-1.7 3.7-4.2" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
  ig: '<rect x="4" y="4" width="16" height="16" rx="4.5" stroke="currentColor" stroke-width="1.7" fill="none"/><circle cx="12" cy="12" r="3.7" stroke="currentColor" stroke-width="1.7" fill="none"/><circle cx="16.9" cy="7.1" r="1.1" fill="currentColor"/>',
  link: '<path d="M10.2 13.8a3.6 3.6 0 0 0 5.1 0l2.9-2.9a3.6 3.6 0 0 0-5.1-5.1l-1.2 1.2M13.8 10.2a3.6 3.6 0 0 0-5.1 0l-2.9 2.9a3.6 3.6 0 0 0 5.1 5.1l1.2-1.2" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
const linkBtn = (cls, name, href, k) => `<a class="social-btn ${cls}" href="${href}" target="_blank" rel="noopener" aria-label="${name}" title="${name}">${icon(k)}</a>`;

function socialRow(text, extra = '') {
  const url = pageUrl();
  const t = encodeURIComponent(text);
  const u = encodeURIComponent(url);
  const both = encodeURIComponent(`${text}\n${url}`);
  const copy = tr('คัดลอกลิงก์', 'Copy link');
  return `
    <div class="social" aria-label="${tr('แชร์', 'Share')}">
      ${linkBtn('is-line', 'LINE', `https://line.me/R/share?text=${both}`, 'line')}
      ${linkBtn('is-fb', 'Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`, 'fb')}
      ${linkBtn('is-x', 'X', `https://twitter.com/intent/tweet?text=${t}&url=${u}`, 'x')}
      ${linkBtn('is-threads', 'Threads', `https://www.threads.net/intent/post?text=${both}`, 'threads')}
      ${extra}
      <button class="social-btn is-copy" type="button" data-copy="${url.replace(/"/g, '&quot;')}" aria-label="${copy}" title="${copy}">${icon('link')}</button>
    </div>`;
}

async function copyLink(text, statusEl) {
  const url = pageUrl();
  try {
    await navigator.clipboard.writeText(`${text}\n${url}`);
    statusEl.textContent = tr('คัดลอกลิงก์แล้ว วางในแชทหรือโพสต์ได้เลย', 'Link copied. Paste it in a chat or post.');
  } catch {
    statusEl.textContent = `${tr('คัดลอกไม่ได้ ลองคัดลอกลิงก์นี้เอง:', 'Could not copy. Copy this link yourself:')} ${url}`;
  }
}

// กล่องชวนเพื่อนมาเล่น: ปุ่มเปิดเมนูแชร์ของเครื่อง (เฉพาะเครื่องที่มี) + แถวปุ่มโซเชียล แชร์ลิงก์ของหน้าที่อยู่
// หน้าแรกใช้ค่าเริ่มต้น ฟีเจอร์อื่นส่งหัวข้อ คำโปรย ข้อความแชร์ และชื่อปุ่มของตัวเองมาได้
export function bindInvite(slot, { heading, lead, text = theme.invite(), button } = {}) {
  slot.innerHTML = `
    <section class="invite">
      <h2>${heading || tr('ชวนเพื่อนมาเสี่ยงทาย', 'Bring your friends along')}</h2>
      <p>${lead || tr('ใครยังไม่ได้ให้น้องก้าวก่ายดูดวง ส่งไปชวนเลย', 'Know someone who needs Kaokai to meddle? Send them the link.')}</p>
      <div class="actions"><button class="btn" type="button" data-invite>${button || tr('ชวนเพื่อนมาเล่น', 'Invite friends')}</button></div>
      ${socialRow(text)}
      <p class="hint invite-status" role="status"></p>
    </section>`;
  const statusEl = slot.querySelector('.invite-status');
  slot.querySelector('[data-copy]').addEventListener('click', () => copyLink(text, statusEl));
  // เครื่องที่ไม่มีเมนูแชร์ (ส่วนใหญ่เป็นคอม) ปุ่มนี้จะซ้ำกับคัดลอกลิงก์ เลยซ่อนไป
  if (!navigator.share) { slot.querySelector('[data-invite]').closest('.actions').remove(); return; }
  slot.querySelector('[data-invite]').addEventListener('click', async () => {
    try { await navigator.share({ title: siteName(), text, url: pageUrl() }); } catch (e) { if (e.name !== 'AbortError') copyLink(text, statusEl); }
  });
}

// ผูกปุ่มแชร์รูป: สร้างรูปแล้วแชร์/ดาวน์โหลด พร้อมแถวปุ่มแชร์ลิงก์ไปโซเชียล
// social: false = ไม่ต้องมีแถวปุ่มแชร์ลิงก์ (หน้าที่มีกล่องชวนเพื่อนอยู่แล้ว จะได้ไม่ซ้ำกันสองที่)
// Instagram ไม่มีลิงก์แชร์บนเว็บแบบ LINE/Facebook รับแต่รูป
// ปุ่มนี้ทำรูปขนาดสตอรี่ (9:16) แล้วส่งเข้าเมนูแชร์ของมือถือ (เลือก Instagram ได้) หรือบันทึกรูปบนคอม
const IG_BTN = `<button class="social-btn is-ig" type="button" data-ig aria-label="${tr('Instagram สตอรี่', 'Instagram story')}" title="Instagram">${icon('ig')}</button>`;
export async function storyCanvas(card) {
  const SW = 1080, SH = 1920;
  const c = Object.assign(document.createElement('canvas'), { width: SW, height: SH });
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, SH);
  g.addColorStop(0, C.pineDeep); g.addColorStop(.5, C.pine); g.addColorStop(1, C.pineDeep);
  ctx.fillStyle = g; ctx.fillRect(0, 0, SW, SH);
  // ดาวระยิบ ตำแหน่งคงที่ ทุกรูปหน้าตาเหมือนกัน
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 70; i++) {
    ctx.globalAlpha = .25 + rnd() * .5; ctx.fillStyle = rnd() < .3 ? C.goldSoft : C.snow;
    ctx.beginPath(); ctx.arc(rnd() * SW, rnd() * SH, 1.5 + rnd() * 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // การ์ด 4:5 เต็มความกว้าง วางกลาง ขอบบนล่างค่อย ๆ จางเข้าพื้นหลัง (ไม่เห็นรอยต่อ) เว้นบนล่างไว้ให้สติกเกอร์ของสตอรี่
  const ch = SW * card.height / card.width, cy = Math.round((SH - ch) / 2 - 30);
  const fade = Object.assign(document.createElement('canvas'), { width: SW, height: ch });
  const fx = fade.getContext('2d');
  fx.drawImage(card, 0, 0, SW, ch);
  const m = fx.createLinearGradient(0, 0, 0, ch);
  m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(70 / ch, '#000'); m.addColorStop(1 - 70 / ch, '#000'); m.addColorStop(1, 'rgba(0,0,0,0)');
  fx.globalCompositeOperation = 'destination-in'; fx.fillStyle = m; fx.fillRect(0, 0, SW, ch);
  ctx.drawImage(fade, 0, cy);
  if (card.hero) {
    kawaiiStory(ctx, { ...card.hero, y: card.hero.y + cy }, SW, cy, ch);
  } else {
    ctx.textAlign = 'center'; ctx.fillStyle = C.goldSoft;
    ctx.font = `400 44px ${BODY}`;
    ctx.fillText(location.host, SW / 2, cy + ch + 110);
  }
  return c;
}
// ---- ของตกแต่งน่ารัก ๆ สำหรับสตอรี่ที่มีรูปน้องนอนหงาย (หน้าลูบพุง) ----
const PINK = '#FF8FB1', PINK_SOFT = '#FFC4D6', CREAM = '#FFF6E8';
function heart(ctx, x, y, s, fill, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 32, s / 32);
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-26, -6, -14, -28, 0, -14);
  ctx.bezierCurveTo(14, -28, 26, -6, 0, 10);
  ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(120,40,70,.35)'; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-8, -12, 4, 2.4, -0.6, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
  ctx.restore();
}
function sparkleAt(ctx, x, y, r, fill) {
  ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, -r);
  for (let i = 1; i <= 4; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 2, m = a - Math.PI / 4;
    ctx.quadraticCurveTo(Math.cos(m) * r * .2, Math.sin(m) * r * .2, Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.fillStyle = fill; ctx.fill(); ctx.restore();
}
function paw(ctx, x, y, s, fill, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = fill;
  ctx.beginPath(); ctx.ellipse(0, s * .25, s * .42, s * .34, 0, 0, Math.PI * 2); ctx.fill();
  for (const [tx, ty] of [[-.42, -.22], [-.15, -.48], [.15, -.48], [.42, -.22]]) {
    ctx.beginPath(); ctx.ellipse(tx * s, ty * s, s * .14, s * .18, tx * .6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function bubble(ctx, cx, cy, text, font) {
  ctx.font = font;
  const w = ctx.measureText(text).width + 90, h = 104;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
  roundRect(ctx, cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fillStyle = CREAM; ctx.fill();
  ctx.restore();
  ctx.lineWidth = 6; ctx.strokeStyle = PINK; roundRect(ctx, cx - w / 2, cy - h / 2, w, h, h / 2); ctx.stroke();
  // หางบับเบิลชี้ลงไปหาน้อง
  ctx.beginPath(); ctx.moveTo(cx + w * .18, cy + h / 2 - 3); ctx.lineTo(cx + w * .28, cy + h / 2 + 34); ctx.lineTo(cx + w * .3, cy + h / 2 - 3);
  ctx.fillStyle = CREAM; ctx.fill(); ctx.stroke();
  ctx.fillStyle = CREAM; ctx.fillRect(cx + w * .18 + 4, cy + h / 2 - 6, w * .12 - 8, 6);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#C2416B';
  ctx.fillText(text, cx, cy + 2);
  ctx.textBaseline = 'alphabetic';
  return w;
}
function kawaiiStory(ctx, r, SW, cy, ch) {
  // แก้มชมพูใต้ตาน้อง (ตำแหน่งตาจากรูป img/pet/belly.webp: ซ้าย .749,.803 ขวา .851,.766)
  for (const [u, v] of [[.722, .872], [.882, .836]]) {
    const bx = r.x + u * r.w, by = r.y + v * r.h, br = r.w * .028;
    const g = ctx.createRadialGradient(bx, by, 0, bx, by, br);
    g.addColorStop(0, 'rgba(255,120,160,.75)'); g.addColorStop(1, 'rgba(255,120,160,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(bx, by, br * 1.3, br, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Zzz ลอยเหนือหัวน้อง
  ctx.save(); ctx.textAlign = 'center'; ctx.fillStyle = '#7B8CDE'; ctx.strokeStyle = CREAM; ctx.lineWidth = 8; ctx.lineJoin = 'round';
  [[.8, .4, 34], [.86, .24, 44], [.93, .07, 56]].forEach(([u, v, s]) => {
    ctx.font = `600 ${s}px ${BODY}`;
    ctx.strokeText('z', r.x + u * r.w, r.y + v * r.h); ctx.fillText('z', r.x + u * r.w, r.y + v * r.h);
  });
  ctx.restore();
  // หัวใจลอยขึ้นจากพุง
  heart(ctx, r.x + r.w * .4, r.y + r.h * .14, 54, PINK, -.25);
  heart(ctx, r.x + r.w * .52, r.y - r.h * .02, 40, PINK_SOFT, .2);
  heart(ctx, r.x + r.w * .29, r.y + r.h * .0, 32, PINK_SOFT, -.15);
  // ประกายระยิบรอบตัวน้อง
  sparkleAt(ctx, r.x + r.w * .06, r.y + r.h * .3, 22, '#FFE08A');
  sparkleAt(ctx, r.x + r.w * .64, r.y + r.h * .1, 16, '#FFFFFF');
  sparkleAt(ctx, r.x + r.w * .18, r.y + r.h * .95, 14, '#FFE08A');

  // ด้านบน: บับเบิลคำพูดน่ารัก + หัวใจ ประกาย
  const topY = cy * .5 + 10;
  const bw = bubble(ctx, SW / 2, topY, tr('ลูบพุงเค้าหน่อยน้า~', 'Rub my belly, pretty please~'), `500 52px ${BODY}`);
  heart(ctx, SW / 2 - bw / 2 - 40, topY - 30, 54, PINK, -.3);
  heart(ctx, SW / 2 + bw / 2 + 36, topY + 26, 40, PINK_SOFT, .3);
  sparkleAt(ctx, SW / 2 - bw / 2 - 10, topY + 50, 18, '#FFE08A');
  sparkleAt(ctx, SW / 2 + bw / 2 + 20, topY - 46, 22, '#FFFFFF');
  // รอยเท้าแมวเดินขึ้นมาตามมุม
  [[90, cy - 30, -.5], [150, cy - 110, -.35], [960, cy + ch + 50, .4], [1010, cy + ch + 140, .5]].forEach(([x, y, a], i) =>
    paw(ctx, x, y, 34, i % 2 ? 'rgba(255,196,214,.55)' : 'rgba(255,196,214,.4)', a));
  // ด้านล่าง: ป้ายเว็บแบบเม็ดยาสีชมพู มีรอยเท้าแมวนำหน้า
  const by = cy + ch + 100;
  ctx.font = `500 42px ${BODY}`;
  const label = location.host, lw = ctx.measureText(label).width + 140;
  roundRect(ctx, SW / 2 - lw / 2, by - 44, lw, 88, 44); ctx.fillStyle = PINK; ctx.fill();
  paw(ctx, SW / 2 - lw / 2 + 50, by, 30, CREAM, -.3);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFFFFF';
  ctx.fillText(label, SW / 2 + 22, by + 2);
  ctx.textBaseline = 'alphabetic';
}

function bindIg(row, getArgs, filename, shareText, statusEl) {
  const btn = row.querySelector('[data-ig]');
  btn.addEventListener('click', async () => {
    // คัดลอกลิงก์ทันทีตอนแตะ (ต้องทำก่อน await อื่น เบราว์เซอร์ยอมให้คัดลอกเฉพาะตอนผู้ใช้เพิ่งแตะ)
    // ไปถึงสติกเกอร์ลิงก์ใน IG จะได้กดวางได้เลย ลิงก์ล้วน ๆ ไม่มีข้อความ เพราะช่องสติกเกอร์รับแค่ลิงก์
    const url = pageUrl();
    const copied = navigator.clipboard?.writeText(url).then(() => true, () => false) ?? Promise.resolve(false);
    btn.disabled = true;
    statusEl.textContent = tr('กำลังทำรูปขนาดสตอรี่', 'Making a story-size image');
    const story = await storyCanvas(await renderCard(getArgs()));
    const ok = await copied;
    const sticker = ok
      ? tr('คัดลอกลิงก์ไว้ให้แล้ว แตะสติกเกอร์ลิงก์ใน IG แล้วกดวางได้เลย', 'Link copied: add a link sticker in Instagram and paste it.')
      : tr(`แปะสติกเกอร์ลิงก์ ${url} ให้เพื่อนกดมาเล่นได้`, `Add a link sticker for ${url} so friends can tap through.`);
    // หน้าเว็บสั่งเปิด IG พร้อมรูปตรง ๆ ไม่ได้ (ทำได้เฉพาะแอป) ทางที่สั้นที่สุดคือเมนูแชร์ของเครื่อง บอกให้ชัดว่าต้องกดอะไร
    if (canShareFiles) statusEl.textContent = `${tr('ในเมนูที่ขึ้นมา แตะไอคอน Instagram แล้วเลือกสตอรี่', 'In the menu that opens, tap Instagram, then choose Stories.')} ${sticker}`;
    const r = await shareCanvas(story, filename.replace(/\.png$/, '-story.png'), shareText);
    statusEl.textContent = r === 'shared'
      ? `${tr('แชร์แล้ว', 'Shared.')} ${sticker}`
      : r === 'downloaded'
        ? `${tr('บันทึกรูปขนาดสตอรี่แล้ว เปิด Instagram แล้วลงสตอรี่ได้เลย', 'Story image saved. Post it to your Instagram story.')} ${sticker}`
        : ok ? tr('คัดลอกลิงก์ไว้ให้แล้ว', 'Link copied.') : '';
    btn.disabled = false;
  });
}

// ไม่มีปุ่มบันทึกรูปแยกแล้ว: ปุ่ม Instagram เป็นที่แชร์รูปที่เดียว (รูปขนาดสตอรี่ ส่งเข้าเมนูแชร์บนมือถือ บันทึกรูปบนคอม)
// button = ที่วางเดิมของปุ่มบันทึกรูป แถวแชร์จะขึ้นตรงนั้น แล้วเอาปุ่มออก (ถ้าแถว .actions ว่างก็เอาออกด้วย)
// igInto: แถวแชร์ที่มีอยู่แล้ว (เช่น กล่องชวนเพื่อนในหน้าลูบพุง) ใส่ปุ่ม Instagram เข้าแถวนั้นแทน จะได้มีแถวเดียว
export function bindShare(button, statusEl, getArgs, filename, text, { social = true, igInto = null } = {}) {
  const shareText = typeof text === 'function' ? text() : text;
  const actions = button?.closest('.actions') || button;
  if (igInto) {
    const copy = igInto.querySelector('[data-copy]');
    copy ? copy.insertAdjacentHTML('beforebegin', IG_BTN) : igInto.insertAdjacentHTML('beforeend', IG_BTN);
    bindIg(igInto, getArgs, filename, shareText, statusEl);
  } else {
    // social: false ยังมีปุ่ม Instagram (เป็นการแชร์รูป ไม่ใช่ลิงก์ เลยไม่ซ้ำกับกล่องชวนเพื่อน)
    actions.insertAdjacentHTML('afterend', social ? socialRow(shareText, IG_BTN) : `<div class="social">${IG_BTN}</div>`);
    const row = actions.nextElementSibling;
    if (social) row.querySelector('[data-copy]').addEventListener('click', () => copyLink(shareText, statusEl));
    bindIg(row, getArgs, filename, shareText, statusEl);
  }
  if (!button) return;
  button.remove();
  if (actions !== button && !actions.children.length) actions.remove();
}

export async function shareCanvas(canvas, filename, text) {
  const blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
  const file = new File([blob], filename, { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text });
      return 'shared';
    } catch (e) {
      if (e.name === 'AbortError') return 'cancelled';
    }
  }
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return 'downloaded';
}
