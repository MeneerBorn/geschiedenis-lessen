// Gedeelde hulpfuncties voor viewer, quiz en begrippen.
const QUIZ = {}, BEGRIPPEN = {};

const Leer = {
  // Laad de lesdata van een deck (quizvragen en begrippen).
  laadDeck(deckId) {
    const files = [`data/quiz/${deckId}.js`, `data/extra/${deckId}.js`];
    return Promise.all(files.map(src => new Promise(res => {
      const s = document.createElement('script');
      s.src = `${src}?v=${Date.now()}`;
      s.onload = s.onerror = res;
      document.body.appendChild(s);
    })));
  },

  vindDeck() {
    const p = new URLSearchParams(location.search);
    const klas = KLASSEN.find(k => k.id === p.get('klas'));
    const deck = klas && klas.decks.find(d => (d.id || d.slidesId) === p.get('deck'));
    return { klas, deck, params: p };
  },

  // Namen van de paragrafen, in volgorde (1.1, 1.2, 1.3 ...)
  deelNamen(deck) {
    return [...new Set(deck.slides.map(s => s.deel))];
  },

  // Alle oefenbare vragen van een deck: quizvragen + begrippen als vraag
  alleVragen(deck) {
    const lijst = [];
    for (const qs of Object.values(QUIZ[deck.id] || {})) lijst.push(...qs);
    lijst.push(...Leer.begripVragen(deck));
    return lijst;
  },
  begripVragen(deck) {
    return (BEGRIPPEN[deck.id] || []).map(b => ({ v: `Wat betekent: ${b.term}?`, a: b.uitleg, begrip: true }));
  },

  // Stabiele sleutel voor een vraag, op basis van de tekst
  id(q) {
    let h = 5381;
    for (const c of q.v) h = ((h << 5) + h + c.charCodeAt(0)) | 0;
    return (h >>> 0).toString(36);
  },

  // ---- onthouden wat je nog niet wist (alleen op dit apparaat) ----
  _key: deckId => `herhaal:${deckId}`,
  herhaalIds(deckId) {
    try { return JSON.parse(localStorage.getItem(Leer._key(deckId))) || []; } catch { return []; }
  },
  _bewaar(deckId, ids) {
    try { localStorage.setItem(Leer._key(deckId), JSON.stringify([...new Set(ids)])); } catch {}
  },
  nogNietGeweten(deckId, q) { Leer._bewaar(deckId, [...Leer.herhaalIds(deckId), Leer.id(q)]); },
  nuGeweten(deckId, q) { const id = Leer.id(q); Leer._bewaar(deckId, Leer.herhaalIds(deckId).filter(x => x !== id)); },
  herhaalVragen(deck) {
    const ids = new Set(Leer.herhaalIds(deck.id));
    return Leer.alleVragen(deck).filter(q => ids.has(Leer.id(q)));
  },

  esc: s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },

  kleurLabel(el, deck) {
    const kleur = deck.kleur || 'var(--accent)';
    el.style.background = `color-mix(in oklch, ${kleur} 22%, var(--surface-page))`;
    el.style.borderColor = kleur;
  },
};
