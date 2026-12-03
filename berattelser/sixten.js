/* Berättelse: Var är Sixten?
   Scenerna ritas här och använder bilderna i bilder.js.
   Klickytor för "hitta i bilden" är grupper med data-hit="namn". */
(function () {
  const C = window.BILDFARG;
  const rum = (golv = C.floor) => `<rect width="400" height="220" fill="${C.wall}"/><rect y="168" width="400" height="52" fill="${golv}"/>`;
  const span = pts => pts.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r || 5}" ry="2.2" fill="${C.shav}"/>`).join("");

  Object.assign(window.SCENER, {
    "sixten-1": `${rum()}
      <rect x="26" y="28" width="92" height="70" rx="6" fill="#cfe3e6" stroke="#fffaf0" stroke-width="6"/><path d="M72 28 V98 M26 63 H118" stroke="#fffaf0" stroke-width="4"/>
      <rect x="336" y="58" width="50" height="112" rx="4" fill="${C.woodD}"/><circle cx="344" cy="116" r="3.5" fill="${C.yel}"/>
      <rect x="128" y="120" width="124" height="10" rx="3" fill="${C.wood}"/><rect x="138" y="130" width="8" height="40" fill="${C.woodD}"/><rect x="234" y="130" width="8" height="40" fill="${C.woodD}"/>
      ${P("burTom", 148, 46, 80)}
      ${span([[214, 176, 4], [238, 180], [262, 176], [286, 181], [306, 177], [326, 180, 6]])}
      ${P("maja", 262, 86, 84)}`,

    "sixten-2": `${rum()}
      <g fill="${C.sage}"><rect x="170" y="70" width="34" height="98" rx="3"/><rect x="208" y="70" width="34" height="98" rx="3"/><rect x="246" y="70" width="34" height="98" rx="3"/></g>
      <g fill="#93ad8e"><rect x="180" y="82" width="14" height="4" rx="2"/><rect x="218" y="82" width="14" height="4" rx="2"/><rect x="256" y="82" width="14" height="4" rx="2"/></g>
      <g fill="${C.woodD}"><rect x="10" y="168" width="110" height="10"/><rect x="10" y="150" width="88" height="18"/><rect x="10" y="132" width="66" height="18"/><rect x="10" y="114" width="44" height="18"/></g>
      <path d="M10 114 L120 60" stroke="${C.wood}" stroke-width="5" stroke-linecap="round"/>
      ${span([[128, 184, 4], [152, 188], [178, 184], [206, 189], [232, 185]])}
      ${P("bo", 290, 74, 100)}${P("ali", 92, 100, 72)}`,

    "sixten-3": `${rum()}
      <rect x="316" y="58" width="58" height="112" rx="4" fill="${C.woodD}"/><rect x="302" y="30" width="86" height="22" rx="5" fill="${C.green}"/>
      <text x="345" y="46" text-anchor="middle" font-family="ABeeZee,sans-serif" font-size="13" fill="#fffaf0">Gympasal</text>
      ${P("lena", 140, 40, 100)}
      <rect x="20" y="118" width="210" height="52" rx="4" fill="${C.sage}"/><rect x="14" y="110" width="222" height="12" rx="4" fill="${C.wood}"/>
      <rect x="40" y="100" width="80" height="12" rx="3" fill="#e9dcc0"/>${P("gurkaMorot", 44, 52, 60)}
      ${P("fron", 214, 146, 54)}
      <g fill="#6b4a2a">${[278, 290, 302, 314, 326, 338].map((x, i) => `<ellipse cx="${x}" cy="${194 - (i % 2) * 4}" rx="3" ry="2"/>`).join("")}</g>`,

    "sixten-4": `<rect width="400" height="220" fill="${C.wall}"/><rect y="168" width="400" height="52" fill="#dcbf8f"/>
      <path d="M0 184 H400 M0 202 H400" stroke="#c9a873" stroke-width="2"/>
      <g stroke="${C.wood}" stroke-width="6"><path d="M24 30 V168 M104 30 V168"/></g>
      <g stroke="${C.wood}" stroke-width="4">${[44, 64, 84, 104, 124, 144].map(y => `<path d="M24 ${y} H104"/>`).join("")}</g>
      <g data-hit="korg" aria-label="Bollkorgen">
        <circle cx="152" cy="114" r="13" fill="${C.red}"/><circle cx="178" cy="110" r="14" fill="${C.yel}"/><circle cx="202" cy="116" r="12" fill="${C.blue}"/>
        <rect x="134" y="118" width="84" height="54" rx="6" fill="${C.blueD}"/><path d="M134 136 H218 M134 154 H218 M162 118 V172 M190 118 V172" stroke="#4b6a8c" stroke-width="2.5"/>
      </g>
      <g data-hit="matta" aria-label="Mattorna">
        <rect x="230" y="152" width="84" height="18" rx="5" fill="${C.blue}"/><rect x="234" y="136" width="78" height="17" rx="5" fill="#6d93b5"/><rect x="232" y="120" width="82" height="17" rx="5" fill="${C.blue}"/>
      </g>
      <g data-hit="lada" aria-label="Lådan med västar">
        <path d="M318 120 Q326 100 336 118 Q344 100 354 120" fill="${C.red}"/><path d="M344 120 Q354 98 364 118 Q372 104 378 120" fill="${C.yel}"/>
        <rect x="310" y="118" width="74" height="54" rx="5" fill="${C.wood}"/><rect x="310" y="118" width="74" height="9" fill="${C.woodD}"/>
        <path d="M372 134 L398 124 L396 138 Z" fill="${C.car}"/>
        <path d="M397 126 l1 -9 M395 127 l-4 -8" stroke="${C.leaf}" stroke-width="3" stroke-linecap="round"/>
      </g>`,

    "sixten-5": `${rum()}
      ${P("maja", 34, 80, 92)}${P("ali", 274, 80, 92)}
      ${P("vastHamster", 128, 60, 140)}
      ${P("gurkaBit", 140, 174, 40)}${P("morot", 228, 170, 34)}
      <text x="250" y="84" font-family="ABeeZee,sans-serif" font-size="20" fill="${C.green}">z</text><text x="264" y="66" font-family="ABeeZee,sans-serif" font-size="15" fill="${C.green}">z</text>`
  });

  (window.BERATTELSER = window.BERATTELSER || {})["sixten"] = {
    titel: "Var är Sixten?",
    undertitel: "Klassens hamster är borta. Följ spåret genom skolan!",
    niva: "Lättläst",
    arskurs: "Åk 1–3",
    omslag: "hamster",
    ledtradInfo: "Samla klistermärken. Du behöver dem i kapitel 4!",
    kapitel: [
      {
        titel: "Sixten är borta", scen: "sixten-1", scenText: "Maja står vid en tom bur. Spån ligger på golvet.",
        stycken: [
          ["Det är måndag morgon.", "Maja kommer in i klassrummet.", "Hon går fram till buren.", "Där bor Sixten.", "Sixten är klassens hamster."],
          ["Men buren är tom!", "Luckan står öppen."],
          ["– Sixten är borta! ropar Maja."],
          ["Ali springer fram.", "Han tittar på golvet.", "– Kolla, säger Ali.", "– Det ligger spån på golvet.", "Spånet går mot dörren."],
          ["Maja tar fram sitt förstoringsglas.", "– Nu är vi detektiver, säger hon.", "– Vi ska hitta Sixten!"]
        ],
        fragor: [
          { typ: "text", fraga: "Vilket djur är Sixten?", svar: [{ bild: "katt", text: "Katt" }, { bild: "hamster", text: "Hamster" }, { bild: "fisk", text: "Fisk" }], ratt: 1, tips: [4] },
          { typ: "text", fraga: "Vad ligger på golvet?", svar: ["Sand", "Snö", "Spån"], ratt: 2, tips: [11] }
        ],
        ledtrad: "Spån går mot dörren", ledtradBild: "spanhog"
      },
      {
        titel: "Spåret i korridoren", scen: "sixten-2", scenText: "Bo står i korridoren med en kvast. Spånet slutar vid trappan.",
        stycken: [
          ["Maja och Ali går ut i korridoren.", "De följer spånet.", "Spånet tar slut vid trappan."],
          ["Där står Bo.", "Bo är vaktmästare.", "Han har en stor kvast."],
          ["– Har du sett en hamster? frågar Maja.", "– Nej, säger Bo.", "– Men jag sopade hela korridoren för en liten stund sedan."],
          ["Ali tittar på spånet.", "– Bo har sopat, viskar Ali.", "– Men spånet ligger kvar.", "Maja tänker.", "Vad betyder det?"]
        ],
        fragor: [
          { typ: "text", fraga: "Vem är Bo?", svar: [{ bild: "lena", text: "Kock" }, { bild: "bo", text: "Vaktmästare" }, { bild: "larare", text: "Lärare" }], ratt: 1, tips: [4] },
          { typ: "tank", fraga: "Bo har sopat. Varför ligger spånet ändå kvar?", svar: ["Bo sopade dåligt", "Sixten sprang där efter att Bo sopat", "Ali tappade spån"], ratt: 1, tips: [8, 11] }
        ],
        ledtrad: "Sixten sprang här nyss", ledtradBild: "tassar"
      },
      {
        titel: "Bitmärken i matsalen", scen: "sixten-3", scenText: "Lena i köket. En påse med frön har ett hål. Frön leder till gympasalen.",
        stycken: [
          ["Nästa stopp är matsalen.", "Det luktar gott där."],
          ["Lena är kock.", "Hon står och skär grönsaker.", "Hon ser arg ut."],
          ["– Någon har ätit av min gurka, säger Lena.", "– Och en morot är borta!"],
          ["Maja tittar noga på gurkan.", "Där finns små, små bitmärken.", "Ali hittar en påse med frön på golvet.", "Det är ett hål i påsen."],
          ["Frön ligger i en rad.", "Raden går till dörren till gympasalen."]
        ],
        fragor: [
          { typ: "text", fraga: "Vad saknar Lena?", svar: [{ bild: "gurkaMorot", text: "Gurka och morot" }, { bild: "brodOst", text: "Bröd och ost" }, { bild: "appleBanan", text: "Äpple och banan" }], ratt: 0, tips: [5, 6] },
          { typ: "text", fraga: "Vart går raden med frön?", svar: ["Till skolgården", "Till biblioteket", "Till gympasalen"], ratt: 2, tips: [12] },
          { typ: "tank", fraga: "Vem har nog gjort de små bitmärkena?", svar: ["Lena", "Ett litet djur", "Ali"], ratt: 1, tips: [8] }
        ],
        ledtrad: "Små bitmärken i gurkan", ledtradBild: "gurkaBit"
      },
      {
        titel: "Prasslet i gympasalen", scen: "sixten-4", scenText: "Gympasalen med ribbstolar, en bollkorg, mattor och en låda med västar.",
        stycken: [
          ["Gympasalen är stor och tyst.", "Ali tänder ljuset.", "– Sixten? viskar Maja."],
          ["Först hörs ingenting.", "Sen hör de ett ljud.", "Prassel, prassel!", "Det kommer från hörnet."],
          ["I hörnet står en bollkorg.", "Där finns också mattor och en låda med västar."],
          ["Ali tittar i bollkorgen.", "Bara bollar.", "Maja tittar under mattorna.", "Inget där heller."],
          ["Då ser Maja något orange.", "En liten bit morot sticker ut ur lådan."]
        ],
        fragor: [
          { typ: "text", fraga: "Vilket ljud hör de?", svar: ["Prassel", "Musik", "En hund som skäller"], ratt: 0, tips: [5] },
          { typ: "hitta", fraga: "Var sticker moroten ut? Klicka i bilden!", scen: "sixten-4", ratt: "lada", tips: [14], tipsText: "Leta efter något orange." },
          { typ: "detektiv", fraga: "Lös fallet! Vem åt av Lenas gurka och morot?", svar: [{ bild: "bo", text: "Bo" }, { bild: "hamster", text: "Sixten" }, { bild: "lena", text: "Lena" }], ratt: 1, tips: [], tipsText: "Titta på klistermärkena i detektivboken. Vem gör små bitmärken?" }
        ],
        ledtrad: "Morot i lådan med västar", ledtradBild: "morot"
      },
      {
        titel: "Fallet är löst", scen: "sixten-5", scenText: "Sixten sover i lådan med västar. Maja och Ali är glada.",
        stycken: [
          ["Maja lyfter försiktigt på en väst.", "Där ligger Sixten!", "Han har byggt ett mjukt bo."],
          ["Runt honom ligger gurka, morot och frön.", "– Han har gjort ett eget skafferi! skrattar Ali."],
          ["Maja bär Sixten tillbaka till klassrummet.", "Ali tittar på luckan till buren.", "En skruv sitter löst.", "– Det var så han kom ut, säger Ali."],
          ["Bo kommer och lagar luckan.", "Lena ger Sixten en liten bit gurka.", "Sen somnar Sixten i sitt bo."]
        ],
        fragor: [
          { typ: "text", fraga: "Var låg Sixten?", svar: ["Under en väst", "I bollkorgen", "I matsalen"], ratt: 0, tips: [0, 1] },
          { typ: "tank", fraga: "Hur kom Sixten ut ur buren?", svar: ["Någon släppte ut honom", "En skruv på luckan satt löst", "Han hoppade över"], ratt: 1, tips: [7, 8] },
          { typ: "ordna", fraga: "Vad hände först? Tryck på bilderna i rätt ordning.", ordna: [{ bild: "burTom", text: "Buren är tom" }, { bild: "gurkaBit", text: "Bitmärken i gurkan" }, { bild: "vastHamster", text: "Sixten sover i västarna" }], tipsText: "Tänk på kapitel 1, 3 och 5." }
        ]
      }
    ],
    slut: { rubrik: "Fallet är löst, detektiv!", text: "Prata med en kompis: Vilken ledtråd var viktigast? Varför?" }
  };
})();
