// รูปของขวัญที่หล่นออกมาจากถุงเท้า 1 รูปต่อ 1 ชิ้นใน socks-data.js (อ้างด้วยชื่อ gift)
// ทุกรูปอยู่ใน viewBox 120x120 เส้นขอบสีน้ำตาลเข้มแบบการ์ตูน ให้เข้ากับน้องก้าวก่าย

const RED = '#C8102E', RED_D = '#8E0B20', GOLD = '#E6B54A', GOLD_D = '#C4902C', CREAM = '#FFFAF2',
  PAPER = '#F3E2BE', GREEN = '#3F9A5C', GREEN_D = '#2C7344', GLASS = '#CFE9F2', BROWN = '#8B4A2B', INK = '#2B1B12';
const N = 'stroke="none"';

const art = {
  'กระดิ่งทอง': `
    <path d="M60 28 C44 28 38 42 38 58 L36 76 Q34 81 30 83 L90 83 Q86 81 84 76 L82 58 C82 42 76 28 60 28Z" fill="${GOLD}"/>
    <path d="M48 42 Q44 54 44 68" stroke="#FFF1C2" stroke-width="5" fill="none"/>
    <circle cx="60" cy="93" r="7" fill="${GOLD_D}"/>
    <rect x="27" y="80" width="66" height="9" rx="4.5" fill="${GOLD_D}"/>
    <path d="M60 26 Q44 12 45 27 Q49 34 60 26Z" fill="${RED}"/><path d="M60 26 Q76 12 75 27 Q71 34 60 26Z" fill="${RED}"/>
    <circle cx="60" cy="26" r="4.5" fill="${RED_D}"/>`,

  'ขนมปังขิง': `
    <path d="M45 52 L27 57 Q20 61 24 68 Q28 73 35 69 L44 65 L42 86 L32 99 Q29 106 36 107 Q41 108 45 104 L60 90 L75 104 Q79 108 84 107 Q91 106 88 99 L78 86 L76 65 L85 69 Q92 73 96 68 Q100 61 93 57 L75 52Z" fill="#B8743C"/>
    <circle cx="60" cy="35" r="17" fill="#B8743C"/>
    <g stroke="${CREAM}" stroke-width="2.5" fill="none"><path d="M28 60 l3 5 l3 -5 l3 5"/><path d="M83 60 l3 5 l3 -5 l3 5"/><path d="M33 100 l3 4 l3 -4 l3 4"/><path d="M78 100 l3 4 l3 -4 l3 4"/><path d="M53 41 Q60 46 67 41"/></g>
    <circle cx="54" cy="32" r="2.6" fill="${INK}" ${N}/><circle cx="66" cy="32" r="2.6" fill="${INK}" ${N}/>
    <circle cx="60" cy="63" r="4" fill="${RED}"/><circle cx="60" cy="76" r="4" fill="${GREEN}"/>`,

  'ดาวกระดาษ': `
    <path d="M60 12 L60 22" stroke="${GOLD_D}" stroke-width="2.5"/>
    <polygon points="60,22 70,48 98,50 76,67 84,94 60,79 36,94 44,67 22,50 50,48" fill="#F2C230"/>
    <polygon points="60,22 70,48 60,62" fill="#FFDB66" ${N}/><polygon points="98,50 76,67 60,62" fill="#FFDB66" ${N}/>
    <polygon points="84,94 60,79 60,62" fill="#FFDB66" ${N}/><polygon points="36,94 44,67 60,62" fill="#FFDB66" ${N}/><polygon points="22,50 50,48 60,62" fill="#FFDB66" ${N}/>
    <g stroke="#D9A21B" stroke-width="1.5"><path d="M60 62 L60 22 M60 62 L98 50 M60 62 L84 94 M60 62 L36 94 M60 62 L22 50"/></g>
    <polygon points="60,22 70,48 98,50 76,67 84,94 60,79 36,94 44,67 22,50 50,48" fill="none"/>`,

  'ถุงมือไหมพรม': `
    <path d="M44 58 Q28 52 25 63 Q23 74 44 77Z" fill="${RED}"/>
    <path d="M42 86 L42 42 Q42 18 62 18 Q82 18 82 42 L82 86Z" fill="${RED}"/>
    <g fill="${CREAM}" ${N}><circle cx="52" cy="44" r="3.2"/><circle cx="62" cy="40" r="3.2"/><circle cx="72" cy="44" r="3.2"/></g>
    <path d="M44 60 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6" stroke="${CREAM}" stroke-width="3" fill="none"/>
    <rect x="37" y="82" width="50" height="20" rx="6" fill="${CREAM}"/>
    <g stroke="#E3D5BC" stroke-width="2"><path d="M45 86 v12 M53 86 v12 M61 86 v12 M69 86 v12 M77 86 v12"/></g>
    <rect x="37" y="82" width="50" height="20" rx="6" fill="none"/>`,

  'ลูกบอลแก้ว': `
    <circle cx="60" cy="52" r="35" fill="${GLASS}"/>
    <ellipse cx="60" cy="77" rx="27" ry="7" fill="${CREAM}" ${N}/>
    <polygon points="60,36 73,72 47,72" fill="${GREEN}"/>
    <path d="M58 33 l2 -5 l2 5 l5 0 l-4 3 l2 5 l-5 -3 l-5 3 l2 -5 l-4 -3z" fill="${GOLD}" stroke-width="1.5"/>
    <g fill="${CREAM}" ${N}><circle cx="40" cy="44" r="2"/><circle cx="80" cy="40" r="2"/><circle cx="76" cy="60" r="1.8"/><circle cx="44" cy="62" r="1.8"/><circle cx="66" cy="28" r="1.6"/></g>
    <path d="M38 38 Q44 26 56 23" stroke="${CREAM}" stroke-width="4.5" fill="none" opacity=".9"/>
    <circle cx="60" cy="52" r="35" fill="none"/>
    <rect x="30" y="80" width="60" height="9" rx="3" fill="#A65E36"/>
    <path d="M33 89 L87 89 L95 106 L25 106Z" fill="${BROWN}"/>
    <path d="M44 98 h32" stroke="${GOLD}" stroke-width="3"/>`,

  'โกโก้ร้อนหนึ่งซอง': `
    <rect x="32" y="16" width="56" height="88" rx="6" fill="#7A4A2B"/>
    <path d="M32 26 h56" /><path d="M34 21 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3" stroke="#B88660" stroke-width="1.5" fill="none"/>
    <ellipse cx="60" cy="66" rx="21" ry="24" fill="${PAPER}"/>
    <path d="M52 58 Q49 53 52 48 M60 58 Q57 53 60 48 M68 58 Q65 53 68 48" stroke="#B8743C" stroke-width="2.2" fill="none"/>
    <path d="M70 66 Q78 66 78 71 Q78 76 70 76" stroke="${RED_D}" stroke-width="3.5" fill="none"/>
    <path d="M48 62 h22 v14 q0 6 -6 6 h-10 q-6 0 -6 -6z" fill="${RED}"/>
    <ellipse cx="59" cy="62" rx="11" ry="2.6" fill="#5E3820" stroke-width="2"/>
    <circle cx="55" cy="61" r="2.6" fill="${CREAM}" stroke-width="1.5"/>`,

  'กุญแจดอกเล็ก': `<g transform="rotate(-24 60 60)">
    <circle cx="38" cy="58" r="18" fill="${GOLD}"/>
    <circle cx="38" cy="58" r="7" fill="${CREAM}"/>
    <path d="M55 53 L100 53 L100 63 L55 63Z" fill="${GOLD}"/>
    <path d="M84 63 v13 h7 v-13 M94 63 v9 h6 v-9" fill="${GOLD}"/>
    <path d="M58 56 h36" stroke="#FFF1C2" stroke-width="2.5"/>
    <path d="M30 41 Q18 30 22 44 Q26 48 30 41Z" fill="${RED}"/><path d="M30 41 Q38 28 40 40 Q36 46 30 41Z" fill="${RED}"/>
    <path d="M29 43 L24 56 M31 43 L32 55" stroke="${RED}" stroke-width="3"/></g>`,

  'ริบบิ้นแดง': `
    <path d="M55 60 L38 98 L49 94 L55 104 L60 64Z" fill="${RED_D}"/><path d="M65 60 L82 98 L71 94 L65 104 L60 64Z" fill="${RED_D}"/>
    <path d="M60 54 C40 28 16 36 22 56 C27 70 46 66 60 54Z" fill="${RED}"/>
    <path d="M60 54 C80 28 104 36 98 56 C93 70 74 66 60 54Z" fill="${RED}"/>
    <path d="M56 54 C44 44 34 44 32 52 M64 54 C76 44 86 44 88 52" stroke="${RED_D}" stroke-width="2.5" fill="none"/>
    <path d="M30 46 Q34 40 42 40" stroke="#F06A7C" stroke-width="3" fill="none"/>
    <rect x="51" y="45" width="18" height="19" rx="6" fill="${RED}"/>`,

  'เหรียญช็อกโกแลต': `
    <circle cx="74" cy="50" r="27" fill="${GOLD}"/>
    <circle cx="74" cy="50" r="20" fill="none" stroke="${GOLD_D}" stroke-width="2.5"/>
    <path d="M74 38 l3 8 l8 0 l-6 5 l2 8 l-7 -5 l-7 5 l2 -8 l-6 -5 l8 0z" fill="#F2CF73" stroke="${GOLD_D}" stroke-width="2"/>
    <circle cx="48" cy="74" r="27" fill="#6B3E22"/>
    <circle cx="48" cy="74" r="20" fill="none" stroke="#8A5432" stroke-width="2.5"/>
    <path d="M42 66 Q48 62 54 66" stroke="#8A5432" stroke-width="2.5" fill="none"/>
    <path d="M48 47 A27 27 0 0 1 75 74 L66 72 L70 64 L60 62 L63 54 L54 55Z" fill="${GOLD}"/>
    <path d="M56 50 L60 55 M66 58 L70 62" stroke="#FFF1C2" stroke-width="2" fill="none"/>`,

  'เทียนหอมกลิ่นสน': `
    <path d="M60 18 Q71 32 60 42 Q49 32 60 18Z" fill="#F2C230"/>
    <path d="M60 28 Q65 35 60 40 Q55 35 60 28Z" fill="#E8762A" ${N}/>
    <path d="M60 42 v8" stroke="${INK}" stroke-width="2.5"/>
    <rect x="34" y="48" width="52" height="56" rx="9" fill="#F5EBD6"/>
    <rect x="31" y="46" width="58" height="9" rx="4" fill="#D9CBAE"/>
    <path d="M40 60 h40" stroke="#E6D7B8" stroke-width="4"/>
    <rect x="34" y="70" width="52" height="20" fill="${GREEN}"/>
    <g stroke="${CREAM}" stroke-width="2" fill="none"><path d="M60 74 v13 M60 77 l-6 4 M60 77 l6 4 M60 82 l-7 4 M60 82 l7 4"/></g>
    <rect x="34" y="48" width="52" height="56" rx="9" fill="none"/>`,

  'ตุ๊กตาหิมะจิ๋ว': `
    <path d="M38 70 L20 58 M82 70 L100 56 M24 61 l-6 -2 M96 59 l6 -3" stroke="${BROWN}" stroke-width="3.5"/>
    <circle cx="60" cy="84" r="25" fill="${CREAM}"/>
    <circle cx="60" cy="47" r="18" fill="${CREAM}"/>
    <path d="M42 60 Q60 68 78 60 L78 67 Q60 75 42 67Z" fill="${RED}"/>
    <path d="M66 66 L72 86 L64 86 L60 68Z" fill="${RED}"/>
    <rect x="47" y="18" width="26" height="17" rx="2" fill="${INK}"/><rect x="40" y="32" width="40" height="6" rx="3" fill="${INK}"/>
    <rect x="47" y="27" width="26" height="4" fill="${RED}" ${N}/>
    <circle cx="54" cy="45" r="2.6" fill="${INK}" ${N}/><circle cx="66" cy="45" r="2.6" fill="${INK}" ${N}/>
    <path d="M60 49 L74 52 L60 54Z" fill="#E8762A" stroke-width="2"/>
    <g fill="${INK}" ${N}><circle cx="60" cy="80" r="2.8"/><circle cx="60" cy="91" r="2.8"/></g>`,

  'ไม้เท้าลูกกวาด': `
    <path d="M72 104 L72 42 Q72 22 55 22 Q38 22 38 38" stroke="#5A3A22" stroke-width="23" fill="none"/>
    <path d="M72 104 L72 42 Q72 22 55 22 Q38 22 38 38" stroke="${CREAM}" stroke-width="17" fill="none"/>
    <path d="M72 104 L72 42 Q72 22 55 22 Q38 22 38 38" stroke="${RED}" stroke-width="17" stroke-dasharray="8 9" stroke-linecap="butt" fill="none"/>
    <path d="M67 100 L67 46" stroke="${CREAM}" stroke-width="2.5" opacity=".7"/>
    <path d="M72 64 Q86 52 96 60 Q86 70 72 64Z" fill="${GREEN}"/><path d="M72 64 Q80 78 72 88 Q64 76 72 64Z" fill="${GREEN}"/>
    <circle cx="72" cy="64" r="5" fill="${RED}"/>`,

  'การ์ดอวยพร': `
    <g transform="rotate(8 60 66)"><rect x="22" y="42" width="76" height="54" rx="4" fill="${RED}"/>
    <path d="M22 44 L60 72 L98 44" fill="none" stroke="${RED_D}" stroke-width="3"/></g>
    <g transform="rotate(-7 60 56)"><rect x="34" y="18" width="52" height="70" rx="4" fill="${CREAM}"/>
    <polygon points="60,32 74,64 46,64" fill="${GREEN}"/><rect x="56" y="64" width="8" height="7" fill="${BROWN}"/>
    <path d="M58 28 l2 -5 l2 5 l5 0 l-4 3 l2 5 l-5 -3 l-5 3 l2 -5 l-4 -3z" fill="${GOLD}" stroke-width="1.5"/>
    <g fill="${RED}" ${N}><circle cx="54" cy="52" r="2.4"/><circle cx="65" cy="57" r="2.4"/><circle cx="58" cy="44" r="2.2"/></g>
    <path d="M44 78 h32" stroke="#D9CBAE" stroke-width="2.5"/></g>`,

  'กระพรวนแมว': `
    <path d="M12 38 Q60 62 108 38 L108 50 Q60 74 12 50Z" fill="${RED}"/>
    <path d="M16 44 Q60 66 104 44" stroke="${GOLD}" stroke-width="2" stroke-dasharray="3 5" fill="none"/>
    <rect x="54" y="56" width="12" height="9" rx="3" fill="${GOLD_D}"/>
    <circle cx="60" cy="82" r="23" fill="${GOLD}"/>
    <path d="M38 78 Q60 86 82 78" stroke="${GOLD_D}" stroke-width="2.5" fill="none"/>
    <circle cx="60" cy="88" r="3.8" fill="${INK}" ${N}/><path d="M60 90 v13" stroke="${INK}" stroke-width="3"/>
    <path d="M47 70 Q51 64 58 63" stroke="#FFF1C2" stroke-width="3.5" fill="none"/>`,

  'นาฬิกาทราย': `
    <path d="M38 26 v68 M82 26 v68" stroke="${BROWN}" stroke-width="5"/>
    <path d="M45 26 Q45 50 58 60 Q45 70 45 94 L75 94 Q75 70 62 60 Q75 50 75 26Z" fill="${GLASS}"/>
    <path d="M49 40 L71 40 Q69 52 60 58 Q51 52 49 40Z" fill="${GOLD}" stroke-width="2"/>
    <path d="M48 93 Q60 72 72 93Z" fill="${GOLD}" stroke-width="2"/>
    <path d="M60 58 v26" stroke="${GOLD}" stroke-width="2"/>
    <path d="M50 32 Q50 44 56 52" stroke="${CREAM}" stroke-width="3" fill="none"/>
    <rect x="30" y="17" width="60" height="10" rx="3" fill="#A65E36"/><rect x="30" y="93" width="60" height="10" rx="3" fill="#A65E36"/>`,

  'ผ้าพันคอสีเขียว': `
    <path d="M58 54 L71 57 L64 98 L48 95Z" fill="${GREEN_D}"/>
    <path d="M66 52 L81 52 L86 99 L69 100Z" fill="${GREEN}"/>
    <g stroke="${CREAM}" stroke-width="4"><path d="M68 68 L83 67 M69 80 L84 80"/><path d="M57 68 L68 70 M55 80 L66 82"/></g>
    <g stroke="${GREEN}" stroke-width="2.5"><path d="M71 101 v7 M76 101 v7 M81 101 v7 M86 101 v6"/><path d="M50 97 l-1 7 M55 98 l-1 7 M60 99 l-1 7"/></g>
    <path d="M26 34 Q60 52 94 34 L96 50 Q60 68 24 50Z" fill="${GREEN}"/>
    <g stroke="${CREAM}" stroke-width="4" fill="none"><path d="M40 43 Q41 51 40 57 M80 43 Q79 51 80 57"/></g>
    <path d="M26 34 Q60 52 94 34 L96 50 Q60 68 24 50Z" fill="none"/>`,

  'แผนที่เดินทาง': `
    <polygon points="22,30 46,22 46,92 22,100" fill="${PAPER}"/>
    <polygon points="46,22 72,30 72,100 46,92" fill="#E3CC9B"/>
    <polygon points="72,30 98,22 98,92 72,100" fill="${PAPER}"/>
    <path d="M26 46 Q36 40 42 50 Q38 60 28 58Z" fill="#9FD3A8" stroke-width="2"/>
    <path d="M76 70 Q88 64 94 74 Q90 84 80 82Z" fill="#9FD3A8" stroke-width="2"/>
    <path d="M30 86 Q44 60 58 72 Q72 84 84 50" stroke="${RED}" stroke-width="3" stroke-dasharray="1 7" fill="none"/>
    <path d="M27 82 l6 6 M33 82 l-6 6" stroke="${RED}" stroke-width="3"/>
    <path d="M84 50 Q76 40 76 34 A8 8 0 0 1 92 34 Q92 40 84 50Z" fill="${RED}"/>
    <circle cx="84" cy="34" r="3" fill="${CREAM}" ${N}/>`,

  'กล่องดนตรี': `
    <path d="M28 56 L34 28 L94 28 L92 56Z" fill="${RED_D}"/>
    <path d="M34 50 L38 33 L89 33 L88 50Z" fill="#E7D3A7" stroke-width="2"/>
    <path d="M58 48 Q62 40 66 48" stroke="${GOLD_D}" stroke-width="2.5" fill="none"/>
    <rect x="26" y="56" width="68" height="42" rx="4" fill="${RED}"/>
    <rect x="26" y="68" width="68" height="7" fill="${GOLD}" stroke-width="2"/>
    <circle cx="60" cy="86" r="3" fill="${INK}" ${N}/><path d="M60 87 v5" stroke="${INK}" stroke-width="2.5"/>
    <path d="M94 80 h10 v-12" stroke="${INK}" stroke-width="3" fill="none"/><circle cx="104" cy="66" r="4" fill="${GOLD}"/>
    <g fill="${GOLD}" stroke-width="2"><ellipse cx="44" cy="20" rx="5" ry="4"/><ellipse cx="76" cy="14" rx="5" ry="4"/></g>
    <path d="M49 20 V6 L58 9 M81 14 V2" stroke="${GOLD_D}" stroke-width="2.5" fill="none"/>`,

  'ใบมิสเซิลโท': `
    <path d="M60 6 V34" stroke="${GOLD_D}" stroke-width="2.5"/>
    <path d="M60 50 Q36 38 22 58 Q42 68 60 50Z" fill="${GREEN}"/>
    <path d="M60 50 Q84 38 98 58 Q78 68 60 50Z" fill="${GREEN}"/>
    <path d="M60 52 Q42 70 46 96 Q66 78 60 52Z" fill="${GREEN_D}"/>
    <path d="M60 52 Q78 70 74 96 Q54 78 60 52Z" fill="${GREEN}"/>
    <g stroke="#7CC48F" stroke-width="2" fill="none"><path d="M58 51 Q42 52 30 58 M62 51 Q78 52 90 58 M60 56 Q52 72 50 88 M61 56 Q68 72 70 88"/></g>
    <g fill="${CREAM}" stroke-width="2.5"><circle cx="54" cy="56" r="5.5"/><circle cx="66" cy="56" r="5.5"/><circle cx="60" cy="64" r="5.5"/></g>
    <path d="M60 38 Q48 26 47 38 Q51 44 60 38Z" fill="${RED}"/><path d="M60 38 Q72 26 73 38 Q69 44 60 38Z" fill="${RED}"/>
    <circle cx="60" cy="39" r="4" fill="${RED_D}"/>`,

  'กระปุกออมสินหมู': `
    <rect x="33" y="82" width="11" height="16" rx="3" fill="#E88FA3"/><rect x="68" y="82" width="11" height="16" rx="3" fill="#E88FA3"/>
    <path d="M21 62 Q12 58 16 52 Q20 48 23 54" stroke="#E88FA3" stroke-width="3" fill="none"/>
    <ellipse cx="57" cy="66" rx="36" ry="28" fill="#F2A7B8"/>
    <polygon points="68,42 77,29 83,46" fill="#E88FA3"/>
    <ellipse cx="94" cy="68" rx="8" ry="10" fill="#E88FA3"/>
    <g fill="#B85A72" ${N}><ellipse cx="92" cy="65" rx="1.8" ry="2.6"/><ellipse cx="97" cy="71" rx="1.8" ry="2.6"/></g>
    <circle cx="80" cy="58" r="3" fill="${INK}" ${N}/>
    <path d="M36 54 Q40 46 48 44" stroke="#FBD3DC" stroke-width="4" fill="none"/>
    <rect x="49" y="39" width="18" height="5" rx="2.5" fill="${INK}"/>
    <circle cx="58" cy="22" r="10" fill="${GOLD}"/><path d="M58 17 v10" stroke="${GOLD_D}" stroke-width="2.5"/>`,

  'ไฟประดับหนึ่งสาย': `
    <path d="M6 44 Q34 66 60 50 Q86 34 114 54" stroke="#2F5A3A" stroke-width="3.5" fill="none"/>
    ${[[20, 53, RED, -18], [40, 58, '#F2C230', -4], [60, 50, GREEN, 6], [80, 41, '#5AA9E6', 10], [100, 46, '#E87FA3', -6]].map(([x, y, c, r]) => `
      <g transform="rotate(${r} ${x} ${y})"><circle cx="${x}" cy="${y + 17}" r="15" fill="${c}" opacity=".22" ${N}/>
      <rect x="${x - 4.5}" y="${y}" width="9" height="7" rx="1.5" fill="#2F5A3A" stroke-width="2"/>
      <ellipse cx="${x}" cy="${y + 17}" rx="7.5" ry="11" fill="${c}"/>
      <path d="M${x - 3} ${y + 11} q-1 5 0 9" stroke="${CREAM}" stroke-width="2.2" fill="none" opacity=".8"/></g>`).join('')}`,

  'ขนนกสีขาว': `
    <path d="M86 18 Q108 40 84 66 Q66 86 40 92 Q38 70 54 50 Q68 30 86 18Z" fill="${CREAM}"/>
    <path d="M71 34 l7 -3 M60 52 l-8 2" stroke="#5A3A22" stroke-width="2.5"/>
    <g stroke="#D8CCB4" stroke-width="2" fill="none"><path d="M74 38 Q84 36 92 32 M68 48 Q80 48 92 46 M62 58 Q72 60 84 62 M54 68 Q62 72 72 74 M66 40 Q58 44 54 52 M58 54 Q50 58 46 68"/></g>
    <path d="M30 104 Q56 66 86 20" stroke="#C9BBA0" stroke-width="3.5" fill="none"/>`,

  'แว่นขยายจิ๋ว': `
    <path d="M74 74 L99 99" stroke="#5A3A22" stroke-width="17"/>
    <path d="M74 74 L99 99" stroke="${BROWN}" stroke-width="11"/>
    <path d="M80 80 L95 95" stroke="#A65E36" stroke-width="3"/>
    <circle cx="52" cy="52" r="28" fill="${GLASS}" opacity=".85" stroke-width="10" stroke="#5A3A22"/>
    <circle cx="52" cy="52" r="28" fill="none" stroke="${GOLD}" stroke-width="5"/>
    <path d="M36 44 Q40 34 50 31" stroke="${CREAM}" stroke-width="4.5" fill="none"/>
    <circle cx="61" cy="60" r="3" fill="${CREAM}" ${N}/>`,

  'ขนมแมวหนึ่งซอง': `
    <g transform="rotate(14 76 64)"><rect x="60" y="20" width="32" height="80" rx="4" fill="${RED}"/>
    <rect x="60" y="20" width="32" height="9" fill="${RED_D}"/></g>
    <rect x="34" y="16" width="38" height="88" rx="4" fill="#F2C230"/>
    <rect x="34" y="16" width="38" height="10" fill="#E0A21E"/>
    <path d="M36 21 l3 -3 l3 3 l3 -3 l3 3 l3 -3 l3 3 l3 -3 l3 3 l3 -3 l3 3 l3 -3" stroke="#B87D12" stroke-width="1.4" fill="none"/>
    <polygon points="42,58 34,51 34,65" fill="#5AA9E6" stroke-width="2.5"/>
    <ellipse cx="55" cy="58" rx="13" ry="8.5" fill="#5AA9E6" stroke-width="2.5"/>
    <circle cx="61" cy="56" r="1.8" fill="${INK}" ${N}/>
    <g fill="#E87FA3" ${N}><ellipse cx="53" cy="88" rx="5" ry="4.2"/><circle cx="46" cy="81" r="2.3"/><circle cx="51" cy="78" r="2.3"/><circle cx="57" cy="78" r="2.3"/><circle cx="62" cy="81" r="2.3"/></g>`,
};

export function giftSVG(name) {
  const body = art[name];
  if (!body) return '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="${name}">
    <circle cx="60" cy="62" r="54" fill="${GOLD}" opacity=".16"/>
    <g fill="${GOLD}" opacity=".9"><path d="M14 22 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2z"/><path d="M104 84 l1.6 4.4 l4.4 1.6 l-4.4 1.6 l-1.6 4.4 l-1.6 -4.4 l-4.4 -1.6 l4.4 -1.6z"/></g>
    <g stroke="#5A3A22" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${body}</g>
  </svg>`;
}

export const giftNames = Object.keys(art);
