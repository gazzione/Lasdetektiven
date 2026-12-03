/*
  MALL FÖR EN NY BERÄTTELSE
  1. Kopiera den här filen och döp om den, t.ex. "kakburken.js" (små bokstäver, inga mellanslag, inga å/ä/ö).
  2. Ändra "mall" på raden nedan till samma namn, t.ex. "kakburken".
  3. Skriv berättelsen. Varje stycke är en lista med meningar.
  4. Lägg till namnet i berattelser/lista.js.

  OM TIPS:
  Meningarna räknas från 0, genom hela kapitlet (inte per stycke).
  tips: [4] betyder att mening nummer 4 blir gul när eleven svarar fel.
  Exempel: stycke 1 har meningarna 0, 1, 2. Stycke 2 börjar då på 3.

  FRÅGETYPER:
  "text"      = svaret står i texten
  "tank"      = eleven får tänka själv utifrån texten
  "detektiv"  = lös fallet med hjälp av ledtrådarna (använd tipsText i stället för tips)

  ratt: 0 = första svaret, 1 = andra, 2 = tredje.
*/
(window.BERATTELSER = window.BERATTELSER || {})["mall"] = {
  titel: "Titel på berättelsen",
  undertitel: "En mening som lockar till läsning.",
  niva: "Lättläst",
  arskurs: "Åk 1–3",
  farg: "#b8417a",
  bild: "nyckel",
  ledtradInfo: "Ledtrådarna hjälper dig att lösa fallet.",
  kapitel: [
    {
      titel: "Kapitel ett",
      stycken: [
        ["Första meningen.", "Andra meningen.", "Tredje meningen."],
        ["Nytt stycke.", "En mening till."]
      ],
      fragor: [
        { typ: "text", fraga: "En fråga där svaret står i texten?", svar: ["Rätt svar", "Fel svar", "Fel svar"], ratt: 0, tips: [1] },
        { typ: "tank", fraga: "En fråga där man tänker själv?", svar: ["Fel svar", "Rätt svar", "Fel svar"], ratt: 1, tips: [3, 4] }
      ],
      ledtrad: "Ledtråden eleven får när kapitlet är klart."
    }
  ],
  slut: {
    rubrik: "Fallet är löst!",
    text: "En fråga att prata om med en kompis."
  }
};
