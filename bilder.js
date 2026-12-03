/* Bildbibliotek för Läsdetektiverna.
   Varje bild ritas i rutan 0 0 100 100. Scener (400 × 220) läggs till av berättelsefilerna.
   LD.bild(namn) ger en hel <svg>. P(namn, x, y, storlek) placerar en bild inuti en scen. */
(function () {
  const C = {
    wall: "#ece3cf", floor: "#d9c8a5", wood: "#b98a5a", woodD: "#8f6842", sage: "#a9c2a4", green: "#2f5d47",
    ham: "#e3a35c", hamD: "#c98444", belly: "#f7e2bd", pink: "#eaa0a0", eye: "#2b2118", skin: "#f1c9a2",
    cuc: "#6f9f4f", cucD: "#4f7d37", car: "#ec8a3c", leaf: "#6aa155", white: "#fffaf0", yel: "#f2d27a",
    gray: "#8e8a84", blue: "#7fa7c9", blueD: "#5d7fa3", red: "#d9655b", paper: "#fbf8f1", shav: "#e8cf98"
  };
  const shadow = (y = 92, rx = 30) => `<ellipse cx="50" cy="${y}" rx="${rx}" ry="5" fill="#00000018"/>`;

  function person({ shirt, hair = "", hat = "", prop = "", face = "smile" }) {
    const mouth = face === "o" ? `<ellipse cx="50" cy="44" rx="2.6" ry="3.2" fill="${C.eye}"/>`
      : `<path d="M45 42 Q50 46.5 55 42" fill="none" stroke="${C.eye}" stroke-width="2" stroke-linecap="round"/>`;
    return `${shadow(95, 24)}<rect x="28" y="54" width="44" height="42" rx="18" fill="${shirt}"/>
      <circle cx="50" cy="36" r="16" fill="${C.skin}"/>${hair}
      <circle cx="44" cy="35" r="1.9" fill="${C.eye}"/><circle cx="56" cy="35" r="1.9" fill="${C.eye}"/>
      <circle cx="40" cy="41" r="2.6" fill="${C.pink}" opacity=".55"/><circle cx="60" cy="41" r="2.6" fill="${C.pink}" opacity=".55"/>
      ${mouth}${hat}${prop}`;
  }

  const B = {
    hamster: `${shadow(90)}<circle cx="31" cy="40" r="9" fill="${C.hamD}"/><circle cx="31" cy="40" r="4.5" fill="${C.pink}"/>
      <circle cx="69" cy="40" r="9" fill="${C.hamD}"/><circle cx="69" cy="40" r="4.5" fill="${C.pink}"/>
      <ellipse cx="50" cy="62" rx="32" ry="26" fill="${C.ham}"/><ellipse cx="50" cy="72" rx="19" ry="15" fill="${C.belly}"/>
      <circle cx="40" cy="55" r="3.6" fill="${C.eye}"/><circle cx="60" cy="55" r="3.6" fill="${C.eye}"/>
      <circle cx="41.2" cy="53.8" r="1.2" fill="#fff"/><circle cx="61.2" cy="53.8" r="1.2" fill="#fff"/>
      <ellipse cx="50" cy="62" rx="3" ry="2.2" fill="${C.pink}"/>
      <circle cx="34" cy="64" r="4" fill="${C.pink}" opacity=".5"/><circle cx="66" cy="64" r="4" fill="${C.pink}" opacity=".5"/>
      <ellipse cx="40" cy="87" rx="6" ry="3.5" fill="${C.pink}"/><ellipse cx="60" cy="87" rx="6" ry="3.5" fill="${C.pink}"/>`,

    katt: `${shadow(92)}<path d="M74 78 Q94 70 86 50" fill="none" stroke="${C.gray}" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="50" cy="74" rx="26" ry="18" fill="${C.gray}"/>
      <polygon points="32,36 30,14 46,28" fill="${C.gray}"/><polygon points="68,36 70,14 54,28" fill="${C.gray}"/>
      <polygon points="34,32 33,20 42,28" fill="${C.pink}"/><polygon points="66,32 67,20 58,28" fill="${C.pink}"/>
      <circle cx="50" cy="44" r="20" fill="${C.gray}"/>
      <ellipse cx="42" cy="42" rx="4" ry="5" fill="#b9d27a"/><ellipse cx="58" cy="42" rx="4" ry="5" fill="#b9d27a"/>
      <ellipse cx="42" cy="42" rx="1.5" ry="4" fill="${C.eye}"/><ellipse cx="58" cy="42" rx="1.5" ry="4" fill="${C.eye}"/>
      <polygon points="47,50 53,50 50,54" fill="${C.pink}"/>
      <path d="M38 52 H24 M38 55 L25 59 M62 52 H76 M62 55 L75 59" stroke="#5f5b55" stroke-width="1.4"/>`,

    fisk: `<circle cx="80" cy="22" r="4" fill="none" stroke="${C.blue}" stroke-width="2"/><circle cx="88" cy="12" r="2.6" fill="none" stroke="${C.blue}" stroke-width="2"/>
      <polygon points="68,52 94,34 94,70" fill="#e06f2a"/><ellipse cx="44" cy="52" rx="30" ry="20" fill="#f08a3c"/>
      <path d="M40 34 Q52 22 60 36" fill="#e06f2a"/><path d="M50 52 q6 -8 0 -16 M58 54 q6 -9 0 -18" fill="none" stroke="#e06f2a" stroke-width="2.4"/>
      <circle cx="28" cy="48" r="5.5" fill="#fff"/><circle cx="27" cy="48" r="3" fill="${C.eye}"/>
      <path d="M16 58 q4 3 8 0" fill="none" stroke="${C.eye}" stroke-width="2" stroke-linecap="round"/>`,

    bo: person({ shirt: C.blueD,
      hat: `<path d="M33 31 Q50 12 67 31 Z" fill="${C.green}"/><rect x="58" y="27.5" width="17" height="5" rx="2.5" fill="${C.green}"/>`,
      prop: `<path d="M84 34 L78 92" stroke="${C.wood}" stroke-width="4.5" stroke-linecap="round"/><polygon points="68,88 88,88 92,100 64,100" fill="${C.yel}"/>` }),

    lena: person({ shirt: "#f4efe4",
      hat: `<rect x="37" y="18" width="26" height="10" rx="3" fill="#fff"/><circle cx="42" cy="17" r="7" fill="#fff"/><circle cx="50" cy="13" r="8" fill="#fff"/><circle cx="58" cy="17" r="7" fill="#fff"/>`,
      prop: `<rect x="36" y="64" width="28" height="32" rx="6" fill="${C.sage}"/>`,
      hair: `<path d="M35 34 Q36 26 42 25 M65 34 Q64 26 58 25" stroke="#7a4a2a" stroke-width="5" fill="none" stroke-linecap="round"/>` }),

    larare: person({ shirt: "#b97a94",
      hair: `<path d="M34 34 Q34 18 50 18 Q66 18 66 34 Q60 24 50 25 Q40 24 34 34Z" fill="#4a3427"/>`,
      hat: `<circle cx="44" cy="35" r="5" fill="none" stroke="${C.eye}" stroke-width="1.6"/><circle cx="56" cy="35" r="5" fill="none" stroke="${C.eye}" stroke-width="1.6"/><path d="M49 35 H51" stroke="${C.eye}" stroke-width="1.6"/>`,
      prop: `<rect x="56" y="64" width="24" height="18" rx="2" fill="${C.blue}" transform="rotate(-8 68 73)"/><path d="M68 64 V82" stroke="#fff" stroke-width="1.5" transform="rotate(-8 68 73)"/>` }),

    maja: person({ shirt: C.yel, face: "o",
      hair: `<path d="M34 34 Q34 18 50 18 Q66 18 66 34 Q58 22 44 26 Q38 28 34 34Z" fill="#a0522d"/><circle cx="30" cy="34" r="6" fill="#a0522d"/><circle cx="70" cy="34" r="6" fill="#a0522d"/>`,
      prop: `<circle cx="80" cy="62" r="8" fill="none" stroke="${C.green}" stroke-width="3.5"/><path d="M75 68 L68 76" stroke="${C.green}" stroke-width="4" stroke-linecap="round"/>` }),

    ali: person({ shirt: C.sage,
      hair: `<g fill="#2b2118"><circle cx="38" cy="26" r="7"/><circle cx="46" cy="21" r="7"/><circle cx="55" cy="21" r="7"/><circle cx="63" cy="26" r="7"/><circle cx="35" cy="33" r="5"/><circle cx="65" cy="33" r="5"/></g>` }),

    gurkaMorot: `${shadow(90, 36)}<g transform="rotate(-18 38 60)"><rect x="8" y="50" width="62" height="20" rx="10" fill="${C.cuc}"/>
      <circle cx="24" cy="57" r="1.6" fill="${C.cucD}"/><circle cx="40" cy="63" r="1.6" fill="${C.cucD}"/><circle cx="54" cy="56" r="1.6" fill="${C.cucD}"/></g>
      <path d="M66 22 q-6 -12 -2 -16 M72 22 q0 -14 4 -16 M78 22 q6 -10 10 -10" stroke="${C.leaf}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M60 22 H86 L74 90 Z" fill="${C.car}"/><path d="M66 36 H74 M70 52 H78 M70 68 H75" stroke="#c96d24" stroke-width="2.4" stroke-linecap="round"/>`,

    brodOst: `${shadow(90, 38)}<path d="M8 76 Q8 38 36 38 Q64 38 64 76 Z" fill="#d9a35f"/>
      <path d="M22 50 l6 6 M34 46 l6 6 M46 50 l6 6" stroke="#b9823f" stroke-width="3" stroke-linecap="round"/>
      <polygon points="50,82 94,82 94,52" fill="${C.yel}"/><circle cx="80" cy="72" r="4" fill="#e3bb55"/><circle cx="88" cy="62" r="2.5" fill="#e3bb55"/><circle cx="68" cy="77" r="2.5" fill="#e3bb55"/>`,

    appleBanan: `${shadow(90, 38)}<circle cx="32" cy="62" r="22" fill="${C.red}"/><path d="M32 40 q2 -10 8 -12" stroke="#6b4a2a" stroke-width="3" fill="none"/>
      <ellipse cx="42" cy="30" rx="7" ry="4" fill="${C.leaf}" transform="rotate(-30 42 30)"/><circle cx="24" cy="54" r="5" fill="#fff" opacity=".35"/>
      <path d="M56 40 Q66 82 94 74 Q72 66 66 36 Z" fill="${C.yel}"/><path d="M56 40 l2 -6" stroke="#6b4a2a" stroke-width="3" stroke-linecap="round"/>`,

    spanhog: `${shadow(86, 38)}<g fill="${C.shav}"><ellipse cx="30" cy="76" rx="14" ry="6" transform="rotate(-15 30 76)"/><ellipse cx="56" cy="78" rx="16" ry="6" transform="rotate(10 56 78)"/>
      <ellipse cx="44" cy="68" rx="15" ry="6" transform="rotate(-5 44 68)"/><ellipse cx="70" cy="70" rx="12" ry="5" transform="rotate(20 70 70)"/><ellipse cx="50" cy="60" rx="11" ry="5"/></g>
      <g fill="none" stroke="#c9a96a" stroke-width="2"><path d="M24 74 q8 -4 14 2"/><path d="M50 76 q8 -5 14 2"/><path d="M42 66 q6 -4 12 1"/></g>
      <g fill="#c9a96a"><circle cx="16" cy="40" r="2.2"/><circle cx="24" cy="30" r="2"/><circle cx="34" cy="22" r="2.2"/><circle cx="46" cy="18" r="2"/></g>`,

    tassar: `<g fill="${C.ham}"><g transform="translate(22 78) rotate(-30)"><ellipse cx="0" cy="4" rx="7" ry="6"/><circle cx="-7" cy="-5" r="2.8"/><circle cx="-2.5" cy="-9" r="2.8"/><circle cx="2.5" cy="-9" r="2.8"/><circle cx="7" cy="-5" r="2.8"/></g>
      <g transform="translate(44 58) rotate(-20)"><ellipse cx="0" cy="4" rx="7" ry="6"/><circle cx="-7" cy="-5" r="2.8"/><circle cx="-2.5" cy="-9" r="2.8"/><circle cx="2.5" cy="-9" r="2.8"/><circle cx="7" cy="-5" r="2.8"/></g>
      <g transform="translate(62 40) rotate(-30)"><ellipse cx="0" cy="4" rx="7" ry="6"/><circle cx="-7" cy="-5" r="2.8"/><circle cx="-2.5" cy="-9" r="2.8"/><circle cx="2.5" cy="-9" r="2.8"/><circle cx="7" cy="-5" r="2.8"/></g>
      <g transform="translate(82 20) rotate(-20)"><ellipse cx="0" cy="4" rx="7" ry="6"/><circle cx="-7" cy="-5" r="2.8"/><circle cx="-2.5" cy="-9" r="2.8"/><circle cx="2.5" cy="-9" r="2.8"/><circle cx="7" cy="-5" r="2.8"/></g></g>`,

    gurkaBit: `${shadow(80, 40)}<mask id="bitmask"><rect width="100" height="100" fill="#fff"/><circle cx="93" cy="41" r="6" fill="#000"/><circle cx="95" cy="52" r="6" fill="#000"/><circle cx="92" cy="63" r="6" fill="#000"/><circle cx="85" cy="36" r="4" fill="#000"/></mask>
      <g mask="url(#bitmask)"><rect x="8" y="38" width="84" height="30" rx="15" fill="${C.cuc}"/><rect x="74" y="40" width="20" height="26" fill="#cfe5a8"/></g>
      <ellipse cx="22" cy="53" rx="8" ry="11" fill="#b9d98f"/><circle cx="22" cy="53" r="2" fill="#8fbf62"/>
      <g fill="${C.cucD}"><circle cx="40" cy="46" r="1.8"/><circle cx="54" cy="58" r="1.8"/><circle cx="66" cy="46" r="1.8"/></g>`,

    morot: `${shadow(90, 18)}<path d="M40 22 q-10 -12 -4 -18 M50 20 q0 -14 4 -18 M58 22 q10 -10 14 -8" stroke="${C.leaf}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M34 22 H66 L52 92 Z" fill="${C.car}"/><path d="M42 36 H52 M48 52 H58 M48 70 H54" stroke="#c96d24" stroke-width="3" stroke-linecap="round"/>`,

    fron: `${shadow(90, 34)}<path d="M24 26 H66 L74 86 H16 Z" fill="#d7b98a"/><path d="M24 26 L28 18 H62 L66 26" fill="#c4a36f"/>
      <circle cx="62" cy="72" r="6" fill="#7a5a32"/><g fill="#6b4a2a"><ellipse cx="74" cy="80" rx="3" ry="2"/><ellipse cx="82" cy="86" rx="3" ry="2" transform="rotate(30 82 86)"/><ellipse cx="90" cy="82" rx="3" ry="2"/><ellipse cx="86" cy="92" rx="3" ry="2" transform="rotate(-20 86 92)"/></g>
      <text x="44" y="56" text-anchor="middle" font-family="ABeeZee,sans-serif" font-size="11" fill="#7a5a32">FRÖN</text>`,

    burTom: `${shadow(94, 42)}<path d="M14 84 V44 Q14 18 50 18 Q86 18 86 44 V84" fill="none" stroke="#9aa79c" stroke-width="3"/>
      <g stroke="#9aa79c" stroke-width="2.2"><path d="M26 84 V30 M38 84 V22 M50 84 V18 M62 84 V22 M74 84 V30"/></g>
      <rect x="10" y="80" width="80" height="12" rx="4" fill="${C.green}"/>
      <g fill="${C.shav}"><ellipse cx="30" cy="78" rx="8" ry="3"/><ellipse cx="54" cy="79" rx="9" ry="3"/><ellipse cx="72" cy="78" rx="6" ry="3"/></g>
      <rect x="86" y="46" width="12" height="30" rx="2" fill="none" stroke="#9aa79c" stroke-width="2.6" transform="skewY(-20)"/>`,

    vastHamster: `${shadow(94, 44)}<path d="M18 46 Q26 30 36 44 Q44 30 52 46" fill="${C.red}"/><path d="M48 46 Q58 26 70 44 Q78 32 84 46" fill="${C.yel}"/>
      <ellipse cx="50" cy="50" rx="18" ry="12" fill="${C.ham}"/><circle cx="38" cy="42" r="5" fill="${C.hamD}"/><circle cx="62" cy="42" r="5" fill="${C.hamD}"/>
      <path d="M42 50 q3 2 6 0 M52 50 q3 2 6 0" stroke="${C.eye}" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="55" rx="2" ry="1.5" fill="${C.pink}"/>
      <rect x="10" y="54" width="80" height="38" rx="5" fill="${C.wood}"/><rect x="10" y="54" width="80" height="8" fill="${C.woodD}"/>
      <path d="M84 52 L96 44 L88 60 Z" fill="${C.car}"/>`,

    stjarna: `<path d="M50 10l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3z" fill="${C.yel}"/>`,
    lupp: `<rect x="62" y="60" width="12" height="34" rx="6" fill="${C.yel}" transform="rotate(-40 68 77)"/><circle cx="44" cy="44" r="28" fill="#ffffff33" stroke="#fff" stroke-width="7"/>`
  };

  window.BILDER = Object.assign(window.BILDER || {}, B);
  window.BILDFARG = C;
  // Placerar en bild i en scen: x, y = övre vänstra hörnet, s = storlek
  window.P = (namn, x, y, s) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 100 100" overflow="visible">${(window.BILDER[namn] || "")}</svg>`;
})();
