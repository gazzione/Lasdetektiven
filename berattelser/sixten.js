(window.BERATTELSER = window.BERATTELSER || {})["sixten"] = {
  titel: "Var är Sixten?",
  undertitel: "Klassens hamster är borta. Följ spåret genom skolan!",
  niva: "Lättläst",            // visas som filter på startsidan
  arskurs: "Åk 1–3",
  farg: "#2448c9",             // färg på kort och rubrikband
  bild: "tass",                // tass | nyckel | kaka | stjarna | bok
  ledtradInfo: "Du behöver ledtrådarna i kapitel 4!",
  kapitel: [
    {
      titel: "Sixten är borta",
      stycken: [
        ["Det är måndag morgon.", "Maja kommer in i klassrummet.", "Hon går fram till buren.", "Där bor Sixten.", "Sixten är klassens hamster."],
        ["Men buren är tom!", "Luckan står öppen."],
        ["– Sixten är borta! ropar Maja."],
        ["Ali springer fram.", "Han tittar på golvet.", "– Kolla, säger Ali.", "– Det ligger spån på golvet.", "Spånet går mot dörren."],
        ["Maja tar fram sitt förstoringsglas.", "– Nu är vi detektiver, säger hon.", "– Vi ska hitta Sixten!"]
      ],
      fragor: [
        { typ: "text", fraga: "Vilket djur är Sixten?", svar: ["En katt", "En hamster", "En fisk"], ratt: 1, tips: [4] },
        { typ: "text", fraga: "Vad ligger på golvet?", svar: ["Sand", "Snö", "Spån"], ratt: 2, tips: [11] }
      ],
      ledtrad: "Spån på golvet går mot dörren."
    },
    {
      titel: "Spåret i korridoren",
      stycken: [
        ["Maja och Ali går ut i korridoren.", "De följer spånet.", "Spånet tar slut vid trappan."],
        ["Där står Bo.", "Bo är vaktmästare.", "Han har en stor kvast."],
        ["– Har du sett en hamster? frågar Maja.", "– Nej, säger Bo.", "– Men jag sopade hela korridoren för en liten stund sedan."],
        ["Ali tittar på spånet.", "– Bo har sopat, viskar Ali.", "– Men spånet ligger kvar.", "Maja tänker.", "Vad betyder det?"]
      ],
      fragor: [
        { typ: "text", fraga: "Vem är Bo?", svar: ["Kock", "Vaktmästare", "Lärare"], ratt: 1, tips: [4] },
        { typ: "tank", fraga: "Bo har sopat. Varför ligger spånet ändå kvar?", svar: ["Bo sopade dåligt", "Sixten sprang där efter att Bo sopat", "Ali tappade spån"], ratt: 1, tips: [8, 11] }
      ],
      ledtrad: "Sixten sprang i korridoren nyss."
    },
    {
      titel: "Bitmärken i matsalen",
      stycken: [
        ["Nästa stopp är matsalen.", "Det luktar gott där."],
        ["Lena är kock.", "Hon står och skär grönsaker.", "Hon ser arg ut."],
        ["– Någon har ätit av min gurka, säger Lena.", "– Och en morot är borta!"],
        ["Maja tittar noga på gurkan.", "Där finns små, små bitmärken.", "Ali hittar en påse med frön på golvet.", "Det är ett hål i påsen."],
        ["Frön ligger i en rad.", "Raden går till dörren till gympasalen."]
      ],
      fragor: [
        { typ: "text", fraga: "Vad saknar Lena?", svar: ["Gurka och morot", "Bröd och ost", "Äpple och banan"], ratt: 0, tips: [5, 6] },
        { typ: "text", fraga: "Vart går raden med frön?", svar: ["Till skolgården", "Till biblioteket", "Till gympasalen"], ratt: 2, tips: [12] },
        { typ: "tank", fraga: "Vem har nog gjort de små bitmärkena?", svar: ["Lena", "Ett litet djur", "Ali"], ratt: 1, tips: [8] }
      ],
      ledtrad: "Små bitmärken i gurkan. Frön leder till gympasalen."
    },
    {
      titel: "Prasslet i gympasalen",
      stycken: [
        ["Gympasalen är stor och tyst.", "Ali tänder ljuset.", "– Sixten? viskar Maja."],
        ["Först hörs ingenting.", "Sen hör de ett ljud.", "Prassel, prassel!", "Det kommer från hörnet."],
        ["I hörnet står en bollkorg.", "Där finns också mattor och en låda med västar."],
        ["Ali tittar i bollkorgen.", "Bara bollar.", "Maja tittar under mattorna.", "Inget där heller."],
        ["Då ser Maja något orange.", "En liten bit morot sticker ut ur lådan med västar."]
      ],
      fragor: [
        { typ: "text", fraga: "Vilket ljud hör de?", svar: ["Prassel", "Musik", "En hund som skäller"], ratt: 0, tips: [5] },
        { typ: "text", fraga: "Var sticker moroten ut?", svar: ["Ur bollkorgen", "Ur lådan med västar", "Under mattan"], ratt: 1, tips: [14] },
        { typ: "detektiv", fraga: "Lös fallet! Vem åt av Lenas gurka och morot?", svar: ["Bo", "Sixten", "Lena"], ratt: 1, tips: [], tipsText: "Titta i detektivboken. Vem gör små bitmärken?" }
      ],
      ledtrad: "En bit morot sticker ut ur lådan med västar."
    },
    {
      titel: "Fallet är löst",
      stycken: [
        ["Maja lyfter försiktigt på en väst.", "Där ligger Sixten!", "Han har byggt ett mjukt bo."],
        ["Runt honom ligger gurka, morot och frön.", "– Han har gjort ett eget skafferi! skrattar Ali."],
        ["Maja bär Sixten tillbaka till klassrummet.", "Ali tittar på luckan till buren.", "En skruv sitter löst.", "– Det var så han kom ut, säger Ali."],
        ["Bo kommer och lagar luckan.", "Lena ger Sixten en liten bit gurka.", "Sen somnar Sixten i sitt bo."]
      ],
      fragor: [
        { typ: "text", fraga: "Var låg Sixten?", svar: ["Under en väst", "I bollkorgen", "I matsalen"], ratt: 0, tips: [0, 1] },
        { typ: "tank", fraga: "Hur kom Sixten ut ur buren?", svar: ["Någon släppte ut honom", "En skruv på luckan satt löst", "Han hoppade över"], ratt: 1, tips: [7, 8] }
      ]
    }
  ],
  slut: {
    rubrik: "Fallet är löst, detektiv!",
    text: "Prata med en kompis: Vilken ledtråd var viktigast? Varför?"
  }
};
