# สร้างรูปน้องก้าวก่ายสำหรับหน้าแรก: เหมือนรูปธีมเดิมทุกอย่าง แต่เปลี่ยนกระบอกเซียมซีเป็นลูกแก้วพยากรณ์บนฐานทอง
# (หน้าเซียมซีกับรูปแชร์ยังใช้รูปถือกระบอกเซียมซีเหมือนเดิม)
# ใช้: python -I tools/make-home-mascot.py
import pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
CHAR = ROOT / 'character'

STYLE = """    .kk-orb-glow { transform-box: fill-box; transform-origin: center; animation: orbglow 3.2s ease-in-out infinite; }
    .kk-orb-mist { transform-box: fill-box; transform-origin: center; animation: orbmist 9s linear infinite; }
    .kk-orb-star { animation: twinkle 2.4s ease-in-out infinite; }
    .kk-orb-star.s2 { animation-delay: .8s; } .kk-orb-star.s3 { animation-delay: 1.6s; }
    @keyframes orbglow { 0%,100% { opacity: .55; transform: scale(1); } 50% { opacity: .95; transform: scale(1.08); } }
    @keyframes orbmist { to { transform: rotate(360deg); } }
    @keyframes twinkle { 0%,100% { opacity: .25; } 50% { opacity: 1; } }
"""

DEFS = """    <radialGradient id="orb" cx="38%" cy="32%" r="72%">
      <stop offset="0" stop-color="#e9dcff"/>
      <stop offset="0.35" stop-color="#9a7cf0"/>
      <stop offset="0.75" stop-color="#4b33a8"/>
      <stop offset="1" stop-color="#241660"/>
    </radialGradient>
    <radialGradient id="orbHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0.55" stop-color="#b9a3ff" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#b9a3ff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="orbBase" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f6d77e"/>
      <stop offset="1" stop-color="#b9842c"/>
    </linearGradient>
    <clipPath id="orbClip"><circle cx="200" cy="404" r="36"/></clipPath>
"""

ORB = """  <!-- crystal ball on a little gold stand -->
  <g class="kk-orb">
    <path d="M150 440 Q154 426 172 424 L228 424 Q246 426 250 440 Z" fill="url(#orbBase)"/>
    <rect x="136" y="436" width="128" height="14" rx="7" fill="#c9952f"/>
    <g transform="translate(200 396) scale(1.25) translate(-200 -404)">
    <circle class="kk-orb-glow" cx="200" cy="404" r="58" fill="url(#orbHalo)"/>
    <circle cx="200" cy="404" r="36" fill="url(#orb)"/>
    <g clip-path="url(#orbClip)">
      <g class="kk-orb-mist" opacity="0.55">
        <path d="M168 410 C182 392 204 418 232 396" fill="none" stroke="#e7dcff" stroke-width="5" stroke-linecap="round"/>
        <path d="M172 424 C190 410 210 430 228 414" fill="none" stroke="#c8b6ff" stroke-width="3.5" stroke-linecap="round"/>
      </g>
      <path class="kk-orb-star" d="M212 392 l2.2 5 l5 2.2 l-5 2.2 l-2.2 5 l-2.2 -5 l-5 -2.2 l5 -2.2z" fill="#fff6c8"/>
      <path class="kk-orb-star s2" d="M188 416 l1.6 3.6 l3.6 1.6 l-3.6 1.6 l-1.6 3.6 l-1.6 -3.6 l-3.6 -1.6 l3.6 -1.6z" fill="#fff6c8"/>
      <circle class="kk-orb-star s3" cx="219" cy="417" r="2" fill="#fff6c8"/>
    </g>
    <ellipse cx="188" cy="388" rx="11" ry="7" fill="#fff" opacity="0.7" transform="rotate(-30 188 388)"/>
    <circle cx="183" cy="400" r="2.6" fill="#fff" opacity="0.6"/>
    <circle cx="200" cy="404" r="36" fill="none" stroke="#2a1b6e" stroke-opacity="0.35" stroke-width="2"/>
    </g>
  </g>

"""

for name in ('kaokai-santa', 'kaokai-newyear'):
    src = (CHAR / f'{name}.svg').read_text(encoding='utf-8')
    out = src.replace('  </style>', STYLE + '  </style>', 1).replace('  </defs>', DEFS + '  </defs>', 1)
    out, n = re.subn(r'  <!-- siam-si cup -->.*?(?=  <!-- tiny front paws -->)', lambda m: ORB, out, count=1, flags=re.S)
    assert n == 1, name
    out = out.replace('aria-label="น้องก้าวก่ายในชุดซานต้า"', 'aria-label="น้องก้าวก่ายในชุดซานต้า ถือลูกแก้วพยากรณ์"')
    (CHAR / f'{name}-orb.svg').write_text(out, encoding='utf-8')
    print('wrote', f'{name}-orb.svg')
