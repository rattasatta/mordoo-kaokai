// ทำให้รูปน้องก้าวก่ายนอนหงาย (รูปนิ่ง) ขยับได้ด้วย WebGL: บิดภาพเฉพาะจุดแบบเรียลไทม์
//   - ขนลู่ตามมือ: เก็บ "สนามการเลื่อน" ความละเอียดต่ำ มือลากผ่านตรงไหนขนตรงนั้นถูกดันไปตามทิศมือ แล้วค่อย ๆ คืนตัว
//   - อาการฟิน: หัวเอียงไปมาช้า ๆ หูกระดิก ท้องหายใจ มือหน้านวด (แมวฟินชอบทำ) หางสะบัด
//   - ตอนฝัน (ก่อนให้เลข): ตาที่หลับอยู่ขยุบขยิบถี่ ๆ เป็นพัก ๆ เหมือนแมวฝัน หัวนิ่งลง
//     ทุกอย่างแรงขึ้นตามค่า purr (0..1) ที่หน้าเว็บส่งมา
// ตำแหน่งต่าง ๆ เป็นสัดส่วนของรูป img/pet/belly.webp (กว้าง 0..1, สูง 0..1) ถ้าเปลี่ยนรูปต้องวัดใหม่
// ใช้ไม่ได้ (ไม่มี WebGL หรือผู้ใช้ลดการเคลื่อนไหว) ก็คืน null แล้วหน้าเว็บใช้รูปนิ่งต่อไป

const P = {
  head: [0.80, 0.72], neck: [0.69, 0.50], headR: 0.19,
  earL: [0.664, 0.877], earLBase: [0.688, 0.83], earR: [0.948, 0.868], earRBase: [0.924, 0.82], earR_: 0.05,
  belly: [0.55, 0.32], bellyR: 0.22,
  pawA: [0.592, 0.47], pawB: [0.745, 0.42], pawR: 0.05,
  tail: [0.072, 0.55], tailBase: [0.144, 0.40], tailR: 0.11,
  eyeL: [0.749, 0.803], eyeR: [0.851, 0.766], eyeRad: 0.032,
};
const GW = 48, GH = 25;      // ความละเอียดสนามขนลู่
const FIELD_MAX = 0.013;     // ขนเลื่อนได้มากสุด (สัดส่วนความกว้างรูป)

const VERT = `attribute vec2 a; varying vec2 v;
void main(){ v = vec2(a.x * .5 + .5, .5 - a.y * .5); gl_Position = vec4(a, 0., 1.); }`;

const v2 = ([x, y]) => `vec2(${x.toFixed(4)}, ${y.toFixed(4)})`;
const FRAG = `precision mediump float;
uniform sampler2D uImg, uField;
uniform float uAsp, uHead, uEarL, uEarR, uBreath, uKnead, uTail, uEyeL, uEyeR;
varying vec2 v;
float m(vec2 p, vec2 c, float r){ vec2 d = (p - c) * vec2(1., uAsp); return exp(-dot(d, d) / (r * r)); }
vec2 rot(vec2 p, vec2 o, float a){
  vec2 d = (p - o) * vec2(1., uAsp); float s = sin(a), c = cos(a);
  return (vec2(c * d.x - s * d.y, s * d.x + c * d.y) - d) / vec2(1., uAsp);
}
void main(){
  vec2 p = v, off = vec2(0.);
  off += rot(p, ${v2(P.neck)}, uHead) * m(p, ${v2(P.head)}, ${P.headR});
  off += rot(p, ${v2(P.earLBase)}, uEarL) * m(p, ${v2(P.earL)}, ${P.earR_});
  off += rot(p, ${v2(P.earRBase)}, -uEarR) * m(p, ${v2(P.earR)}, ${P.earR_});
  off += (p - ${v2(P.belly)}) * uBreath * m(p, ${v2(P.belly)}, ${P.bellyR});
  off += vec2(0., uKnead) * m(p, ${v2(P.pawA)}, ${P.pawR}) + vec2(0., -uKnead) * m(p, ${v2(P.pawB)}, ${P.pawR});
  off += rot(p, ${v2(P.tailBase)}, uTail) * m(p, ${v2(P.tail)}, ${P.tailR});
  off += (p - ${v2(P.eyeL)}) * vec2(.35, 1.) * uEyeL * m(p, ${v2(P.eyeL)}, ${P.eyeRad});
  off += (p - ${v2(P.eyeR)}) * vec2(.35, 1.) * uEyeR * m(p, ${v2(P.eyeR)}, ${P.eyeRad});
  vec4 f = texture2D(uField, p);
  off += (f.xy * 2. - 1.) * vec2(${FIELD_MAX}, ${FIELD_MAX} / uAsp);
  vec2 q = p - off;
  if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) { gl_FragColor = vec4(0.); return; }
  gl_FragColor = texture2D(uImg, q);
}`;

export function furStage(img) {
  const canvas = document.createElement('canvas');
  canvas.className = 'pt-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;

  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aLoc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(aLoc);
  gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);

  const tex = (unit) => {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };
  tex(0);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  tex(1);
  const fieldX = new Float32Array(GW * GH), fieldY = new Float32Array(GW * GH);
  const bytes = new Uint8Array(GW * GH * 4);
  const upload = () => {
    for (let i = 0; i < GW * GH; i++) {
      bytes[i * 4] = Math.round((fieldX[i] * 0.5 + 0.5) * 255);
      bytes[i * 4 + 1] = Math.round((fieldY[i] * 0.5 + 0.5) * 255);
      bytes[i * 4 + 3] = 255;
    }
    gl.activeTexture(gl.TEXTURE1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, GW, GH, 0, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
  };
  upload();

  const U = {};
  for (const n of ['uImg', 'uField', 'uAsp', 'uHead', 'uEarL', 'uEarR', 'uBreath', 'uKnead', 'uTail', 'uEyeL', 'uEyeR']) U[n] = gl.getUniformLocation(prog, n);
  gl.uniform1i(U.uImg, 0);
  gl.uniform1i(U.uField, 1);
  const asp = img.naturalHeight / img.naturalWidth;
  gl.uniform1f(U.uAsp, asp);

  const resize = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(img.clientWidth * dpr), h = Math.round(img.clientHeight * dpr);
    if (w && h && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  };

  // ---- สถานะการขยับ ----
  let purr = 0, raf = 0, last = performance.now(), t = 0, breathPhase = 0, kneadPhase = 0;
  const ears = [{ at: -9, amp: 0, next: 2 + Math.random() * 3 }, { at: -9, amp: 0, next: 3.5 + Math.random() * 3 }];
  let headPhase = Math.random() * 10;
  let dream = 0, dreamTarget = 0, burst = 0, burstEnd = 0;

  function rub(u, v, du, dv) {
    // ดันขนรอบจุดที่มืออยู่ไปตามทิศมือ (หน่วยสัดส่วนรูป)
    const r = 0.075, r2 = r * r;
    const gx = du / FIELD_MAX * 0.5, gy = dv / (FIELD_MAX / asp) * 0.5;
    const x0 = Math.max(0, Math.floor((u - r) * GW)), x1 = Math.min(GW - 1, Math.ceil((u + r) * GW));
    const ry = r / asp;
    const y0 = Math.max(0, Math.floor((v - ry) * GH)), y1 = Math.min(GH - 1, Math.ceil((v + ry) * GH));
    for (let j = y0; j <= y1; j++) {
      for (let i = x0; i <= x1; i++) {
        const dx = (i + 0.5) / GW - u, dy = ((j + 0.5) / GH - v) * asp;
        const w = Math.exp(-(dx * dx + dy * dy) / r2);
        if (w < 0.02) continue;
        const k = j * GW + i;
        fieldX[k] = Math.max(-1, Math.min(1, fieldX[k] + gx * w));
        fieldY[k] = Math.max(-1, Math.min(1, fieldY[k] + gy * w));
      }
    }
    wake();
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now; t += dt;
    resize();

    // ขนคืนตัวช้า ๆ เหมือนขนเด้งกลับหลังมือผ่าน
    const decay = Math.pow(0.15, dt); // คืนตัวเหลือ 15% ใน 1 วินาที
    for (let i = 0; i < fieldX.length; i++) {
      fieldX[i] *= decay; fieldY[i] *= decay;
    }
    upload();

    // หายใจ: ปกติช้าเบา ฟินแล้วลึกและถี่ขึ้น
    breathPhase += dt * Math.PI * 2 * (0.32 + 0.3 * purr);
    gl.uniform1f(U.uBreath, Math.sin(breathPhase) * (0.005 + 0.008 * purr));
    // หัวเอียงไปมาช้า ๆ แบบเคลิ้ม (ตอนเฉย ๆ ขยับนิดเดียว)
    dream += (dreamTarget - dream) * Math.min(1, dt * 3);
    headPhase += dt * (1 - 0.7 * dream);
    gl.uniform1f(U.uHead, (0.003 + 0.025 * purr) * Math.sin(headPhase * 1.1) + 0.008 * purr * Math.sin(headPhase * 2.6 + 1));
    // มือหน้านวดสลับซ้ายขวา เฉพาะตอนฟินมาก
    const kn = Math.max(0, (purr - 0.45) / 0.55);
    kneadPhase += dt * Math.PI * 2 * 1.6;
    gl.uniform1f(U.uKnead, 0.006 * kn * Math.sin(kneadPhase));
    // หางสะบัดช้า ๆ
    gl.uniform1f(U.uTail, 0.02 * Math.sin(t * 0.9) + 0.045 * purr * Math.sin(t * 2.3));
    // หูกระดิกเป็นพัก ๆ ฟินแล้วกระดิกบ่อยขึ้น
    ears.forEach((e, k) => {
      if (t >= e.next) {
        e.at = t; e.amp = 0.16 + Math.random() * 0.1;
        e.next = t + (purr > 0.3 ? 2 + Math.random() * 3 : 4 + Math.random() * 5);
        if (Math.random() < 0.3) ears[1 - k].next = Math.min(ears[1 - k].next, t + 0.12);
      }
      const s = t - e.at;
      const ang = s < 0.8 ? e.amp * Math.exp(-s * 7) * Math.sin(s * 32) : 0;
      gl.uniform1f(k ? U.uEarR : U.uEarL, ang);
    });

    // ฝัน: ตาขยุบขยิบเป็นชุด ๆ (กระตุกถี่ ๆ ครึ่งวินาที พักแป๊บ แล้วกระตุกใหม่) สองตาไม่พร้อมกันเป๊ะ
    let eL = 0, eR = 0;
    if (dream > 0.02) {
      if (t > burstEnd + burst) { burstEnd = t + 0.35 + Math.random() * 0.5; burst = 0.15 + Math.random() * 0.45; }
      const on = t < burstEnd ? 1 : 0;
      const a = dream * on * 0.32;
      eL = a * Math.sin(t * 2 * Math.PI * 11) * (0.6 + 0.4 * Math.sin(t * 7.3));
      eR = a * Math.sin(t * 2 * Math.PI * 11 + 0.9) * (0.6 + 0.4 * Math.sin(t * 6.1 + 2));
    }
    gl.uniform1f(U.uEyeL, eL);
    gl.uniform1f(U.uEyeR, eR);

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    raf = visible ? requestAnimationFrame(frame) : 0;
  }
  const wake = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  // หยุดวาดตอนเลื่อนพ้นจอหรือสลับแท็บ ประหยัดแบตมือถือ
  let visible = true;
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting && !document.hidden; if (visible) wake(); });
  io.observe(img);
  const onVis = () => { visible = !document.hidden; if (visible) wake(); };
  document.addEventListener('visibilitychange', onVis);

  img.after(canvas);
  img.classList.add('is-gl');
  resize();
  wake();

  return {
    rub,
    setPurr(p) { purr = p; if (p > 0.01) wake(); },
    setDream(on) { dreamTarget = on ? 1 : 0; wake(); },
    destroy() {
      cancelAnimationFrame(raf); raf = 0;
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      canvas.remove();
      img.classList.remove('is-gl');
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
