/* Gemensamma hjälpfunktioner för startsidan och läsläget */
window.SCENER = window.SCENER || {};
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
  // En bild ur bildbiblioteket (bilder.js)
  bild(namn) { return `<svg viewBox="0 0 100 100" aria-hidden="true">${(window.BILDER || {})[namn] || ""}</svg>`; },
  // En kapitelscen (registreras av berättelsefilen)
  scen(namn, etikett) {
    const s = window.SCENER[namn];
    return s ? `<svg viewBox="0 0 400 220" role="img" aria-label="${etikett || "Bild till kapitlet"}">${s}</svg>` : "";
  }
};
