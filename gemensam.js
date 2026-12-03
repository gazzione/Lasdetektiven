/* Gemensamma hjälpfunktioner för startsidan och läsläget */
window.LD = {
  // Laddar berättelsefiler från mappen berattelser/ och kör cb när alla är klara
  load(ids, cb) {
    let n = ids.length;
    if (!n) return cb();
    ids.forEach(id => {
      const s = document.createElement("script");
      s.src = "berattelser/" + id + ".js";
      s.onload = s.onerror = () => { if (--n === 0) cb(); };
      document.head.appendChild(s);
    });
  },
  // Sparat läge per berättelse (bara i den här webbläsaren)
  get(id) { try { return JSON.parse(localStorage.getItem("lasdetektiv-" + id)); } catch (e) { return null; } },
  set(id, v) { try { localStorage.setItem("lasdetektiv-" + id, JSON.stringify(v)); } catch (e) {} },
  // Enkla bilder som berättelser kan välja med  bild: "tass" | "nyckel" | "kaka" | "stjarna" | "bok"
  icon(name) {
    const paw = '<g><ellipse cx="0" cy="4" rx="7" ry="6"/><circle cx="-7" cy="-5" r="2.8"/><circle cx="-2.5" cy="-9" r="2.8"/><circle cx="2.5" cy="-9" r="2.8"/><circle cx="7" cy="-5" r="2.8"/></g>';
    const I = {
      tass: `<circle cx="50" cy="44" r="30" fill="#ffffff2a" stroke="#fff" stroke-width="7"/><rect x="72" y="62" width="11" height="34" rx="5.5" fill="#ffd84a" transform="rotate(-40 77 79)"/><g fill="#fff" transform="translate(51 47) rotate(60) scale(1.5)">${paw}</g>`,
      nyckel: `<circle cx="36" cy="50" r="18" fill="none" stroke="#fff" stroke-width="8"/><path d="M54 50h34M78 50v14M88 50v10" stroke="#ffd84a" stroke-width="8" stroke-linecap="round"/>`,
      kaka: `<circle cx="50" cy="50" r="32" fill="#ffd84a"/><g fill="#7a4a1d"><circle cx="38" cy="40" r="4"/><circle cx="58" cy="36" r="3.5"/><circle cx="62" cy="58" r="4"/><circle cx="42" cy="62" r="3.5"/></g><path d="M74 28a32 32 0 0 1 8 22h-12z" fill="#ffffff55"/>`,
      stjarna: `<path d="M50 14l10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z" fill="#ffd84a"/>`,
      bok: `<path d="M18 26c12-4 22-2 32 6v46c-10-8-20-10-32-6z" fill="#fff"/><path d="M82 26c-12-4-22-2-32 6v46c10-8 20-10 32-6z" fill="#ffd84a"/>`
    };
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${I[name] || I.tass}</svg>`;
  }
};
