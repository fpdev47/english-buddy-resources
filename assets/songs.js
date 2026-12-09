/*
  Canciones (#canciones): lista, letra sincronizada tipo karaoke, notas, traducciones,
  práctica generada con la letra y reproductor fijo.

  · Letra: se pide a LRCLIB en el navegador (no está en el repositorio) y se guarda en caché.
    Se puede usar una letra propia («Más» → «Usar mi propia letra») o sincronizar a mano.
  · La línea que suena se marca sola y las palabras se van pintando mientras se cantan.
  · Pasa el mouse (o toca) una palabra: traducción, nota del profesor, reproducir la línea,
    traducir la línea o agregar una nota. Selecciona varias palabras para una nota de frase.
  · «Practicar con la letra»: completar mientras escuchas, ¿qué línea escuchaste?, ordenar la
    frase y ¿qué significa? (se generan con la letra, una ronda nueva cada vez).
  · Reproductor: línea anterior / play / siguiente, velocidad, pausa por línea, repetir línea,
    seguir la letra. Teclas: espacio, ← → (5 s), ↑ ↓ (línea), P, R.
  Datos de las canciones: data/songs.js.
*/
(function () {
  "use strict";
  const SONGS = window.YEB_SONGS || [];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const isEN = () => !(window.YEB_I18N && window.YEB_I18N.lang === "es");
  const L = (o) => (o && typeof o === "object" && !Array.isArray(o) ? (isEN() ? o.en : o.es) : Array.isArray(o) ? (isEN() ? o[1] : o[0]) : o) || "";
  const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const norm = (s) => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const IC = {
    play: "M8 5v14l11-7z", pause: "M8 5v14M16 5v14", prev: "M6 5v14M18 6l-8 6 8 6z", next: "M18 5v14M6 6l8 6-8 6z",
    lp: "M3 7h10M3 12h10M3 17h7M17 10v8M21 10v8", loop: "M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3M11 10l1.5-1v6", follow: "M12 5v14M5 12l7 7 7-7",
    tr: "M4 5h7M7.5 3v2M5 9c1.5 3 4 5 6 6M10 5c-.5 4-3 8-6 10M13 21l4-9 4 9M14.5 18h5", note: "M4 4h12l4 4v12H4zM8 12h8M8 16h5",
    more: "M5 12h.01M12 12h.01M19 12h.01", back: "M15 18l-6-6 6-6", ex: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z", plus: "M12 5v14M5 12h14", x: "M18 6 6 18M6 6l12 12",
    lyrics: "M4 6h16M4 12h16M4 18h10", game: "M6 12h4M8 10v4M15 11h.01M18 13h.01M7 6h10a5 5 0 0 1 0 12H7A5 5 0 0 1 7 6z"
  };

  const TXT = {
    en: {
      tab: "Songs", lvAll: "All", lvEasy: "Easy", lvMid: "Medium", lvHard: "Hard", lvLabel: "Filter by difficulty", title: "Learn with songs", intro: "Listen with synced lyrics, hover any word to see what it means, pause line by line and practice with the lyrics.",
      back: "All songs", vLyrics: "Lyrics", vPractice: "Practice with the lyrics", vGrammar: "Grammar exercises", vPracticeS: "Practice", vGrammarS: "Grammar",
      trAll: "Translation", notesOn: "Notes", more: "More", guide: "Class guide", before: "Before listening", whileL: "While listening", after: "After listening",
      loading: "Loading the synced lyrics…", lrcFail: "Couldn't load the lyrics automatically.", retry: "Try again", useOwn: "Use my own lyrics", useAuto: "Back to the automatic lyrics",
      ownT: "Paste the lyrics", ownHelp: "One line per line. [Chorus] for sections. LRC lines with times ([00:12.50] …) are synced automatically. Then use «Sync lines» if they have no times.",
      save: "Save", cancel: "Cancel", saved: "Lyrics saved.", sync: "Sync lines by hand", offset: "Adjust timing", offEarly: "Lyrics early", offLate: "Lyrics late",
      offHelp: (v) => `If the highlighted line comes before or after the singer, move it. Now: ${v > 0 ? "+" : ""}${v.toFixed(1)} s`,
      exportB: "Export notebook", importB: "Import notebook", source: "Synced lyrics: LRCLIB · translations: MyMemory",
      kinds: { vocab: "Vocabulary", grammar: "Grammar / tense", phrase: "Expression", pron: "Pronunciation", culture: "Culture", note: "Note" },
      notePh: "Explain it here…", del: "Delete note", playLine: "Play line", trLine: "Translate line", trUnder: "Show under the line", lineMeans: "The whole line:", addNote: "Add note", teacher: "Teacher's note", expression: "Expression", pPhrase: "What does this expression mean?", pPhraseI: "It's in the song. Choose its natural meaning (not word for word).", translating: "Translating…", trFail: "No translation right now.",
      syncOn: "Sync: play the song and tap «Mark» (or press Enter) when each highlighted line starts.", mark: "Mark", undoMark: "Undo", done: "Done", syncDone: "All lines have a time.",
      play: "Play", pause: "Pause", prevLine: "Previous line", nextLine: "Next line", speed: "Speed", linePause: "Pause each line", loop: "Repeat line", linePauseH: "Stops at the end of every line so you can repeat it. Press play to go on.", loopH: "Plays the same line again and again until you turn it off.", follow: "Follow the song", followHelp: "On: the line being sung is highlighted and the lyrics scroll with the song. Off: the lyrics stay still.", followOff: "Following the song: off", followOn: "Following the song: on", video: "Watch the music video",
      ytError: "This video can't play here.", openYT: "Open on YouTube", imported: "Notebook imported.", importErr: "That file isn't a song notebook.",
      otherSong: (t) => `This notebook is for «${t}». Import it anyway?`, stats: (n) => `${n} notes`, lastRound: (a, b, best) => `Practice: ${a}/${b} (best ${best})`, keys: "Keys: Space play/pause · ← → 5 s · ↑ ↓ line · P pause each line · R repeat line",
      focus: "Focus", selTip: "Select words to add a note for a whole phrase.",
      // Practice
      pIntro: "Exercises made with the lyrics. Each round is different.", newRound: "New round", score: (a, b) => `${a} / ${b} correct`,
      pCloze: "Complete while you listen", pClozeI: "Play the line and write the missing word.", sTable: "Words", sCloze: "Complete", sHeard: "Which line?", sOrder: "Order", sListen: "Listen & discover", sHunt: "Grammar hunt", sMatch: "Match", sPhrase: "Expressions", sMean: "Meaning", pNextPart: "Next",
      pListen: "Listen and discover", pListenI: "Three kinds of exercise, mixed: what comes next?, dictation and spot the mistake.",
      pNext: "What comes next?", pNextI: "Listen to the line and choose the one that follows.", pNextHear: "Hear the next line",
      pDict: "Dictation", pDictI: "Listen to the line and write it all.", pDictPh: "Write what you hear…", pDictScore: (f, n) => `${f} of ${n} words in the right place. Green = right, red = check it. Listen again.`,
      pErr: "Spot the mistake", pErrI: "One word is not what they sing. Listen and tap it.", pErrNo: "That one is right. Listen again.", pErrFound: "Found it!", pErrWas: (w, r) => `It says “${r}”, not “${w}”.`,
      pHunt: "Grammar hunt", pHuntI: "Listen to the line and tap all the words you're asked for.", pHuntAsk: "Tap", pHuntLeft: (n) => (n === 1 ? "1 left" : `${n} left`), pHuntDone: (b) => `Done, with ${b} mistake${b === 1 ? "" : "s"}.`, pHuntGave: "The dashed ones were missing.", pShow: "Show",
      pMatch: "Match", pMatchI: "Tap a phrase in English, then its meaning in Spanish.", pMatchDone: "Board complete!",
      pTable: "Which words did you hear?", pTableI: "Listen to the song and tap the words you hear. Green = it's in the song; red = it isn't.", pTableMsg: (f, n, b) => `You found ${f} of ${n}` + (b ? ` · ${b} not in the song` : ""), pTableShow: "Show the missing words", pTableTip: "Hover over (or tap) a green word to see where it is in the song.", pTableWhere: (w, n) => `“${w}” in the song` + (n > 1 ? ` (${n} times)` : "") + " · tap a line to hear it", pHeard: "Which line did you hear?", pHeardI: "Play it and choose the line you heard.",
      pOrder: "Put the line in order", pOrderI: "Tap the words in order. Play the line to check.", pMean: "What does it mean?", pMeanI: "Choose the best translation.",
      check: "Check", ok: "Correct!", close: "Almost: check the spelling.", again: "Not yet. Listen again.", answerIs: (a) => `Answer: ${a}`, reset: "Reset", needLyrics: "The lyrics are needed for this practice."
    },
    es: {
      tab: "Canciones", lvAll: "Todas", lvEasy: "Fáciles", lvMid: "Media", lvHard: "Difíciles", lvLabel: "Filtrar por dificultad", title: "Aprende con canciones", intro: "Escucha con la letra sincronizada, pasa el mouse por cualquier palabra para ver qué significa, pausa línea por línea y practica con la letra.",
      back: "Todas las canciones", vLyrics: "Letra", vPractice: "Practicar con la letra", vGrammar: "Ejercicios de gramática", vPracticeS: "Practicar", vGrammarS: "Gramática",
      trAll: "Traducción", notesOn: "Notas", more: "Más", guide: "Guía para clase", before: "Antes de escuchar", whileL: "Mientras escuchas", after: "Después de escuchar",
      loading: "Cargando la letra sincronizada…", lrcFail: "No se pudo cargar la letra automáticamente.", retry: "Intentar de nuevo", useOwn: "Usar mi propia letra", useAuto: "Volver a la letra automática",
      ownT: "Pega la letra", ownHelp: "Una línea por renglón. [Chorus] para las secciones. Las líneas LRC con tiempo ([00:12.50] …) se sincronizan solas. Si no tienen tiempo, usa «Sincronizar a mano».",
      save: "Guardar", cancel: "Cancelar", saved: "Letra guardada.", sync: "Sincronizar a mano", offset: "Ajustar tiempo", offEarly: "Letra antes", offLate: "Letra después",
      offHelp: (v) => `Si la línea marcada va antes o después del cantante, muévela. Ahora: ${v > 0 ? "+" : ""}${v.toFixed(1)} s`,
      exportB: "Exportar cuaderno", importB: "Importar cuaderno", source: "Letra sincronizada: LRCLIB · traducciones: MyMemory",
      kinds: { vocab: "Vocabulario", grammar: "Gramática / tiempo", phrase: "Expresión", pron: "Pronunciación", culture: "Cultura", note: "Nota" },
      notePh: "Explícalo aquí…", del: "Borrar nota", playLine: "Reproducir línea", trLine: "Traducir línea", trUnder: "Mostrar bajo la línea", lineMeans: "La línea completa:", addNote: "Agregar nota", teacher: "Nota del profesor", expression: "Expresión", pPhrase: "¿Qué significa esta expresión?", pPhraseI: "Está en la canción. Elige su significado natural (no palabra por palabra).", translating: "Traduciendo…", trFail: "Sin traducción por ahora.",
      syncOn: "Sincronizar: reproduce la canción y toca «Marcar» (o Enter) cuando empiece cada línea resaltada.", mark: "Marcar", undoMark: "Deshacer", done: "Listo", syncDone: "Todas las líneas tienen tiempo.",
      play: "Reproducir", pause: "Pausar", prevLine: "Línea anterior", nextLine: "Línea siguiente", speed: "Velocidad", linePause: "Pausa por línea", loop: "Repetir línea", linePauseH: "Se detiene al final de cada línea para que la repitas. Dale a reproducir para seguir.", loopH: "Repite la misma línea una y otra vez hasta que lo apagues.", follow: "Seguir la canción", followHelp: "Sí: se marca la línea que suena y la letra avanza con la canción. No: la letra se queda quieta.", followOff: "Seguir la canción: desactivado", followOn: "Seguir la canción: activado", video: "Ver el videoclip",
      ytError: "Este video no se puede reproducir aquí.", openYT: "Abrir en YouTube", imported: "Cuaderno importado.", importErr: "Ese archivo no es un cuaderno de canción.",
      otherSong: (t) => `Este cuaderno es de «${t}». ¿Importarlo igual?`, stats: (n) => `${n} notas`, lastRound: (a, b, best) => `Práctica: ${a}/${b} (mejor ${best})`, keys: "Teclas: Espacio reproducir/pausar · ← → 5 s · ↑ ↓ línea · P pausa por línea · R repetir línea",
      focus: "Enfoque", selTip: "Selecciona varias palabras para agregar una nota a una frase.",
      pIntro: "Ejercicios hechos con la letra. Cada ronda es distinta.", newRound: "Nueva ronda", score: (a, b) => `${a} / ${b} correctas`,
      pCloze: "Completa mientras escuchas", pClozeI: "Reproduce la línea y escribe la palabra que falta.", sTable: "Palabras", sCloze: "Completa", sHeard: "¿Qué línea?", sOrder: "Ordena", sListen: "Escucha y descubre", sHunt: "Caza gramatical", sMatch: "Emparejar", sPhrase: "Expresiones", sMean: "Significado", pNextPart: "Siguiente",
      pListen: "Escucha y descubre", pListenI: "Tres tipos de ejercicio mezclados: ¿qué viene después?, dictado y detecta el error.",
      pNext: "¿Qué viene después?", pNextI: "Escucha la línea y elige la que sigue.", pNextHear: "Escuchar la siguiente",
      pDict: "Dictado", pDictI: "Escucha la línea y escríbela completa.", pDictPh: "Escribe lo que escuchas…", pDictScore: (f, n) => `${f} de ${n} palabras en su lugar. Verde = bien, rojo = revísala. Escucha otra vez.`,
      pErr: "Detecta el error", pErrI: "Una palabra no es la que se canta. Escucha y tócala.", pErrNo: "Esa está bien. Escucha otra vez.", pErrFound: "¡La encontraste!", pErrWas: (w, r) => `Dice «${r}», no «${w}».`,
      pHunt: "Caza gramatical", pHuntI: "Escucha la línea y toca todas las palabras que se piden.", pHuntAsk: "Toca", pHuntLeft: (n) => (n === 1 ? "Falta 1" : `Faltan ${n}`), pHuntDone: (b) => `Listo, con ${b} error${b === 1 ? "" : "es"}.`, pHuntGave: "Las punteadas eran las que faltaban.", pShow: "Ver",
      pMatch: "Emparejar", pMatchI: "Toca una frase en inglés y luego su significado en español.", pMatchDone: "¡Tablero completo!",
      pTable: "¿Qué palabras escuchaste?", pTableI: "Escucha la canción y toca las palabras que oigas. Verde = está en la canción; rojo = no está.", pTableMsg: (f, n, b) => `Encontraste ${f} de ${n}` + (b ? ` · ${b} no están en la canción` : ""), pTableShow: "Ver las que faltan", pTableTip: "Pasa el mouse (o toca) una palabra verde para ver dónde está en la canción.", pTableWhere: (w, n) => `«${w}» en la canción` + (n > 1 ? ` (${n} veces)` : "") + " · toca una línea para oírla", pHeard: "¿Qué línea escuchaste?", pHeardI: "Reprodúcela y elige la línea que escuchaste.",
      pOrder: "Ordena la línea", pOrderI: "Toca las palabras en orden. Reproduce la línea para comprobar.", pMean: "¿Qué significa?", pMeanI: "Elige la mejor traducción.",
      check: "Revisar", ok: "¡Correcto!", close: "Casi: revisa cómo se escribe.", again: "Todavía no. Escucha otra vez.", answerIs: (a) => `Respuesta: ${a}`, reset: "Borrar", needLyrics: "Para esta práctica hace falta la letra."
    }
  };
  const tx = (k) => TXT[isEN() ? "en" : "es"][k];
  const KINDS = ["vocab", "grammar", "phrase", "pron", "culture", "note"];
  // A word, with its contraction if it has one (don't, I'm, heading')
  const WORD = /[A-Za-z]+(?:['’ʼ][A-Za-z]+)*/g;
  const STOP = new Set("the a an and or but so to of in on at for with from by is are was were be been am i you he she it we they me my your his her our their its this that these those oh ooh yeah la na hey uh no not do does did don't i'm you're it's that's can't won't just".split(" "));

  // ——— Expressions (data/song-phrases.js): found in each line, longest first ———
  const PH = window.YEB_SONG_PHRASES || [];
  const PH_RE = [];
  PH.forEach((e, k) => (e.f || []).forEach((form) => {
    const src = form.trim().split(/\s+/).map((w) => (w === "*" ? "[A-Za-z'’]+" : w.replace(/[.?+^$()[\]{}|\\]/g, "\\$&").replace(/'/g, "['’ʼ]?"))).join("\\s+");
    PH_RE.push({ k, re: new RegExp(`(?<![A-Za-z'’])${src}(?![A-Za-z'’])`, "gi"), len: form.length });
  }));
  PH_RE.sort((a, b) => b.len - a.len);
  const phCache = {};
  function phrasesIn(line) {
    if (line in phCache) return phCache[line];
    const found = [];
    PH_RE.forEach(({ k, re }) => {
      re.lastIndex = 0; let m;
      while ((m = re.exec(line))) {
        const a = m.index, b = a + m[0].length;
        if (!found.some((x) => a < x.end && b > x.start)) found.push({ start: a, end: b, k, text: m[0] });
        if (m[0].length === 0) re.lastIndex++;
      }
    });
    return (phCache[line] = found.sort((x, y) => x.start - y.start));
  }
  const phMeaning = (k) => { const e = PH[k], sp = e && e.songs && song && e.songs[song.id]; return sp ? L(sp) : e ? (isEN() ? e.en : e.es) : ""; };

  // ——— Storage ———
  // Each person's notebook (notes, timing, own lyrics, practice results) lives in their own session
  // (app.js → state.songs, synced with the cloud when Supabase is on). The automatic lyrics are the
  // same for everyone, so they're cached once per browser.
  let uid = "guest", store = null;
  const blank = () => ({ lyrics: "", times: {}, notes: [], src: "", offset: 0, prac: null });
  const LRC_KEY = (id) => `yeb-lrc2:${id}`;
  const lrcCache = (id) => { try { const d = JSON.parse(localStorage.getItem(LRC_KEY(id)) || "null"); return d && typeof d.lyrics === "string" ? d : null; } catch (e) { return null; } };
  function load(id) {
    let d = store && store.get(id);
    // Notebooks saved by the first version (one key per person and song)
    if (!d) { try { const old = JSON.parse(localStorage.getItem(`yeb-song:${uid}:${id}`) || "null"); if (old && typeof old.lyrics === "string") d = old; } catch (e) {} }
    const b = { ...blank(), ...(d || {}) };
    if (b.src !== "own") {
      const c = lrcCache(id);
      if (c && (!b.src || b.src === c.src)) { b.lyrics = c.lyrics; b.times = c.times; b.src = c.src; }
      else { b.lyrics = ""; b.times = {}; }
    }
    return b;
  }
  let saveT = 0;
  function save(now) {
    clearTimeout(saveT);
    const s = song, b = book;
    const run = () => {
      if (!store) return;
      const own = b.src === "own";
      store.set(s.id, { notes: b.notes, offset: b.offset || 0, src: b.src, prac: b.prac || null, ...(own ? { lyrics: b.lyrics, times: b.times } : {}) });
    };
    if (now) run(); else saveT = setTimeout(run, 400);
  }

  // ——— Lyrics ———
  const isSection = (s) => /^\s*[\[(][^\])]*[\])]\s*$/.test(s) && !/^\s*\[\d+:\d/.test(s);
  function parseLRC(text) {
    const times = {}, out = [];
    text.replace(/\r/g, "").split("\n").forEach((raw) => {
      const tags = [...raw.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)];
      const rest = raw.replace(/\[\d+:\d+(?:\.\d+)?\]/g, "").trim();
      if (tags.length) { tags.forEach((m) => { times[out.length] = +m[1] * 60 + +m[2]; out.push(rest); }); }
      else if (!/^\s*\[(ar|ti|al|by|length|offset|re|ve):/i.test(raw)) out.push(raw);
    });
    // Lines with an empty text and a time are pauses: keep them as gaps
    return { lyrics: out.join("\n"), times };
  }
  let linesCache = null, linesFor = null;
  const lines = () => { if (linesFor !== book.lyrics) { linesFor = book.lyrics; linesCache = book.lyrics.replace(/\r/g, "").split("\n"); } return linesCache; };
  const lyricIdx = () => lines().map((s, i) => (s.trim() && !isSection(s) ? i : -1)).filter((i) => i >= 0);
  const T = (i) => (book.times[i] == null ? null : book.times[i] + (book.offset || 0));
  const timedAll = () => Object.keys(book.times).map(Number).filter((i) => book.times[i] != null).sort((a, b) => book.times[a] - book.times[b]);
  const timed = () => timedAll().filter((i) => (lines()[i] || "").trim());

  // Versions with the audio's duration; among them, the one whose line times agree most with the
  // others (a badly synced version loses). Lines are compared by their text.
  function bestLRC(list, dur) {
    const close = list.filter((x) => Math.abs(x.duration - dur) <= 1.5);
    const pool = close.length ? close : list.slice().sort((a, b) => Math.abs(a.duration - dur) - Math.abs(b.duration - dur)).slice(0, 1);
    if (pool.length < 3) return pool[0];
    const maps = pool.map((x) => { const p = parseLRC(x.syncedLyrics), m = {}, ls = p.lyrics.split("\n"); Object.keys(p.times).forEach((i) => { const k = norm(ls[i] || ""); if (k && !(k in m)) m[k] = p.times[i]; }); return m; });
    const score = maps.map((m, a) => {
      const keys = Object.keys(m); if (keys.length < 5) return Infinity;
      let sum = 0, n = 0;
      keys.forEach((k) => { const others = maps.filter((o, b) => b !== a && k in o).map((o) => o[k]).sort((x, y) => x - y); if (others.length) { sum += Math.min(3, Math.abs(m[k] - others[Math.floor(others.length / 2)])); n++; } });
      return n ? sum / n : Infinity;
    });
    let best = 0; score.forEach((v, i) => { if (v < score[best]) best = i; });
    return pool[best];
  }
  let lrcState = "";   // "", "loading", "fail"
  async function fetchLRC() {
    const s = song, q = s.lrc || { track: s.title, artist: s.artist };
    lrcState = "loading"; renderMain();
    try {
      const r = await fetch(`https://lrclib.net/api/search?track_name=${encodeURIComponent(q.track)}&artist_name=${encodeURIComponent(q.artist)}`);
      const list = (await r.json()).filter((x) => x.syncedLyrics && !x.instrumental);
      if (!list.length) throw new Error("none");
      const pick = bestLRC(list, s.dur), p = parseLRC(pick.syncedLyrics);
      if (song !== s) return;
      try { localStorage.setItem(LRC_KEY(s.id), JSON.stringify({ lyrics: p.lyrics, times: p.times, src: `lrclib:${pick.id}` })); } catch (e) {}
      book.lyrics = p.lyrics; book.times = p.times; book.src = `lrclib:${pick.id}`; book.notes = book.notes.filter((n) => (p.lyrics.split("\n")[n.line] || "").length >= n.end);
      lrcState = ""; save(true);
    } catch (e) { if (song === s) lrcState = "fail"; }
    if (song === s) { renderMain(); armStop(); }
  }

  // ——— Translation (MyMemory), cached on this device ———
  const trMem = {};
  try { Object.keys(localStorage).forEach((k) => { if (k.startsWith("yeb-tr:")) localStorage.removeItem(k); }); } catch (e) {}
  // yeb-tr2: the first version kept community matches that were sometimes wrong or still in English
  const trKey = (t) => `yeb-tr2:${norm(t)}`;
  // A "translation" that is mostly the same English words is not a translation
  const trWords = (t) => String(t).toLowerCase().match(/[a-záéíóúñü']+/g) || [];
  function englishy(src, out) {
    const a = new Set(trWords(src)), b = trWords(out);
    if (!b.length) return true;
    return b.filter((w) => a.has(w)).length / b.length > 0.5;
  }
  const trGet = (t) => { const k = trKey(t); if (k in trMem) return trMem[k]; try { const v = localStorage.getItem(k); if (v != null) trMem[k] = v; return v; } catch (e) { return null; } };
  const trQueue = []; let trBusy = 0;
  function translate(text) {
    const c = trGet(text);
    if (c != null) return Promise.resolve(c);
    return new Promise((res) => { trQueue.push({ text, res }); pump(); });
  }
  function pump() {
    if (trBusy >= 2 || !trQueue.length) return;
    const { text, res } = trQueue.shift(); trBusy++;
    const c = trGet(text);
    if (c != null) { trBusy--; res(c); pump(); return; }
    fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|es`).then((r) => r.json()).then((d) => {
      const ok = d && d.responseStatus == 200 && d.responseData;
      let out = ok ? d.responseData.translatedText || "" : "";
      if (!out || /MYMEMORY WARNING|QUERY LENGTH/i.test(out)) out = "";
      else {
        const dec = (x) => String(x || "").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").trim();
        // The machine translation ("MT!") is more reliable than the community memory, which can be
        // another song's line or English left untouched
        const ms = Array.isArray(d.matches) ? d.matches : [];
        const mt = ms.find((m) => m["created-by"] === "MT!" && m.translation);
        out = dec(mt ? mt.translation : out);
        if (englishy(text, out)) { const alt = ms.map((m) => dec(m.translation)).find((x) => x && !englishy(text, x)); out = alt || ""; }
        const k = trKey(text); trMem[k] = out; try { localStorage.setItem(k, out); } catch (e) {}
      }
      res(out);
    }).catch(() => res("")).finally(() => { trBusy--; setTimeout(pump, 120); });
  }

  // ——— State ———
  let song = null, book = blank(), host = null, opts = {};
  let player = null, ready = false, tick = 0, cur = -1, stopAt = null, loopIdx = null, segEnd = null;
  let view = "lyrics", linePause = false, follow = true, showNotes = true, showTr = false, syncing = false, syncPtr = 0, syncHist = [], editing = false, menu = false, rate = 1;
  const openTr = new Set();
  function readPrefs() { const p = (store && store.prefs()) || {}; linePause = !!p.linePause; follow = p.follow !== false; showNotes = p.showNotes !== false; showTr = !!p.showTr; }
  const prefs = () => { if (store) store.setPrefs({ linePause, follow, showNotes, showTr }); };

  // ——— List ———
  // Difficulty from the level: starts at A1 = easy, starts at B = hard, the rest (A2–B1) = medium
  const LEVELS = [["easy", "lvEasy"], ["mid", "lvMid"], ["hard", "lvHard"]];
  const diffOf = (s) => (/^A1/.test(s.level) ? "easy" : /^B|^C/.test(s.level) ? "hard" : "mid");
  let lvFilter = "all";
  try { lvFilter = localStorage.getItem("yeb-sg-level") || "all"; } catch (e) {}
  function listHTML() {
    const count = (k) => SONGS.filter((s) => diffOf(s) === k).length;
    const groups = LEVELS.filter(([k]) => count(k));
    if (lvFilter !== "all" && !count(lvFilter)) lvFilter = "all";
    const chip = (k, label, n) => `<button type="button" class="sg-lv${lvFilter === k ? " on" : ""}" data-sg="lvl" data-v="${k}" aria-pressed="${lvFilter === k}">${esc(label)} <span>${n}</span></button>`;
    const shown = SONGS.filter((s) => lvFilter === "all" || diffOf(s) === lvFilter);
    return `<div class="sg-list-head"><h2>${esc(tx("title"))}</h2><p>${esc(tx("intro"))}</p></div>
      ${groups.length > 1 ? `<div class="sg-lvs" role="group" aria-label="${esc(tx("lvLabel"))}">${chip("all", tx("lvAll"), SONGS.length)}${groups.map(([k, key]) => chip(k, tx(key), count(k))).join("")}</div>` : ""}
      <div class="sg-grid">${shown.map((s) => {
        const b = load(s.id);
        return `<button type="button" class="sg-card" data-sg="open" data-id="${esc(s.id)}">
          <span class="sg-thumb"><img src="https://i.ytimg.com/vi/${esc(s.video || s.yt)}/mqdefault.jpg" alt="" loading="lazy"><span class="sg-play-ico">${svg(IC.play)}</span></span>
          <span class="sg-card-txt">
            <strong>${esc(s.title)}</strong><span class="sg-artist">${esc(s.artist)} · ${esc(s.year)}</span>
            <span class="sg-focus"><span class="level-pill">${esc(s.level)}</span> ${esc(L(s.focus))}</span>
            ${b.notes.length || b.prac ? `<span class="sg-stat">${[b.prac ? tx("lastRound")(b.prac.last, b.prac.total, b.prac.best) : "", b.notes.length ? tx("stats")(b.notes.length) : ""].filter(Boolean).map(esc).join(" · ")}</span>` : ""}
          </span>
        </button>`;
      }).join("")}</div>`;
  }

  // ——— Lyrics view ———
  // Words become spans (for hover, notes and the karaoke fill); the text stays exactly the same
  function lineHTML(s, i) {
    const notes = book.notes.filter((n) => n.line === i && n.end > n.start);
    const noteAt = (a, b) => notes.find((n) => a >= n.start && b <= n.end);
    const phs = phrasesIn(s), phAt = (a, b) => phs.find((p) => a >= p.start && b <= p.end);
    let html = "", k = 0;
    s.replace(/([A-Za-z0-9][A-Za-z0-9'’\-]*)|([^A-Za-z0-9]+)/g, (m, w, other, off) => {
      if (w) {
        const n = noteAt(off, off + w.length), p = phAt(off, off + w.length);
        html += `<span class="w${n ? ` hl k-${n.kind}` : ""}${p ? " ph" : ""}" data-k="${k++}" data-o="${off}"${n ? ` data-n="${n.id}"` : ""}${p ? ` data-pk="${p.k}" data-ps="${p.start}" data-pe="${p.end}"` : ""}>${esc(w)}</span>`;
      }
      else html += esc(other);
      return m;
    });
    const t = T(i), lnNotes = book.notes.filter((n) => n.line === i), tr = trGet(s);
    const trOn = showTr || openTr.has(i);
    return `<div class="sg-row${follow && i === cur ? " on" : ""}${syncing && i === syncPtr ? " ptr" : ""}" data-i="${i}">
      <span class="sg-time">${t != null ? fmt(t) : ""}</span>
      <div class="sg-lw"><div class="sg-line" data-i="${i}">${html}</div>${trOn ? `<div class="sg-tr" data-i="${i}">${tr != null ? esc(tr || tx("trFail")) : `<span class="sg-dim">${esc(tx("translating"))}</span>`}</div>` : ""}</div>
      <span class="sg-acts"><button type="button" data-sg="trline" title="${esc(tx("trLine"))}" aria-label="${esc(tx("trLine"))}"${openTr.has(i) ? ' aria-pressed="true"' : ""}>${svg(IC.tr)}</button><button type="button" data-sg="addline" title="${esc(tx("addNote"))}" aria-label="${esc(tx("addNote"))}">${svg(IC.plus)}</button></span>
      ${showNotes && lnNotes.length ? `<div class="sg-notes">${lnNotes.sort((a, b) => a.start - b.start).map(noteHTML).join("")}</div>` : ""}
    </div>`;
  }
  function noteHTML(n) {
    const s = lines()[n.line] || "", q = n.end > n.start ? s.slice(n.start, n.end) : "";
    return `<div class="sg-note k-${n.kind}" data-n="${n.id}">
      <div class="sg-note-top"><button type="button" class="sg-kind" data-sg="kind">${esc(tx("kinds")[n.kind])}</button>${q && q.length < s.length ? `<span class="sg-q">${esc(q)}</span>` : ""}
      <button type="button" class="sg-del" data-sg="del" title="${esc(tx("del"))}" aria-label="${esc(tx("del"))}">${svg(IC.x)}</button></div>
      <div class="sg-ntext" contenteditable="true" spellcheck="true" data-ph="${esc(tx("notePh"))}">${esc(n.text || "")}</div>
    </div>`;
  }
  function lyricsHTML() {
    if (editing) {
      return `<div class="sg-paper sg-edit"><h3>${esc(tx("ownT"))}</h3><p class="sg-muted">${esc(tx("ownHelp"))}</p>
        <textarea class="sg-ta" rows="16" spellcheck="false">${esc(book.src === "own" ? book.lyrics : "")}</textarea>
        <div class="sg-edit-btns"><button type="button" class="check-btn" data-sg="save-lyrics">${esc(tx("save"))}</button><button type="button" class="sg-ghost" data-sg="cancel-edit">${esc(tx("cancel"))}</button></div></div>`;
    }
    if (!book.lyrics.trim()) {
      if (lrcState === "fail") return `<div class="sg-paper sg-state"><p>${esc(tx("lrcFail"))}</p><div class="sg-edit-btns"><button type="button" class="check-btn" data-sg="retry">${esc(tx("retry"))}</button><button type="button" class="sg-ghost" data-sg="edit">${esc(tx("useOwn"))}</button></div></div>`;
      return `<div class="sg-paper sg-state"><span class="sg-spin" aria-hidden="true"></span><p>${esc(tx("loading"))}</p></div>`;
    }
    const ls = lines();
    return `<div class="sg-paper sg-karaoke${showNotes ? "" : " no-notes"}">
      ${syncing ? `<div class="sg-syncbar"><span>${esc(tx("syncOn"))}</span><button type="button" class="check-btn" data-sg="mark">${esc(tx("mark"))}</button><button type="button" class="sg-ghost" data-sg="unmark">${esc(tx("undoMark"))}</button><button type="button" class="sg-ghost" data-sg="sync">${esc(tx("done"))}</button></div>` : ""}
      ${ls.map((s, i) => (!s.trim() ? `<div class="sg-gap"></div>` : isSection(s) ? `<div class="sg-sec">${esc(s.trim().replace(/^[\[(]|[\])]$/g, ""))}</div>` : lineHTML(s, i))).join("")}
      <p class="sg-src">${esc(tx("source"))} · ${esc(tx("selTip"))}</p>
    </div>`;
  }

  // ——— Practice made from the lyrics ———
  let prac = null;
  // One line per idea: repeated or almost repeated lines (the chorus with «oh», «yeah», one word more…) count once
  const FILL = new Set("oh ooh ah yeah hey uh na la mm hmm whoa baby".split(" "));
  const core = (t) => norm(t).split(" ").filter((w) => w && !FILL.has(w));
  // Two lines are «alike» if one contains the other or they share most of their words
  function alike(k, c) {
    const ks = k.join(" "), cs = c.join(" "); if (ks.includes(cs) || cs.includes(ks)) return true;
    const set = new Set(c), inter = k.filter((w) => set.has(w)).length;
    return inter / new Set([...k, ...c]).size >= 0.6;
  }
  const alikeL = (i, j) => alike(core(lines()[i]), core(lines()[j]));
  function uniqLines() {
    const kept = [];
    return lyricIdx().filter((i) => {
      if (T(i) == null) return false;
      const c = core(lines()[i]); if (c.length < 3) return false;
      const cs = c.join(" "), set = new Set(c);
      const dup = kept.some((k) => alike(k, c));
      if (dup) return false; kept.push(c); return true;
    });
  }
  // n items spread from easiest to hardest (by score): a mix of easy and difficult ones, in that order
  function spread(items, n, score) {
    // A little randomness so each round picks different items of similar difficulty
    const s = items.map((x) => ({ x, v: score(x) + Math.random() * 3 })).sort((a, b) => a.v - b.v).map((o) => o.x);
    if (s.length <= n) return s;
    return Array.from({ length: n }, (_, k) => s[Math.round((k * (s.length - 1)) / (n - 1))]);
  }
  // Words that often appear in songs: options for «Which words did you hear?» (only the ones not in this song are used)
  const DECOY = ("heart love night dream fire rain light dance kiss smile tears world baby summer winter river ocean moon stars sky city road home "
    + "money party friend lonely broken forever tonight morning golden silver window phone shadow storm wild young happy crazy sweet "
    + "dark bright cold warm hands eyes lips skin voice song music radio car train beach island mountain garden flower angel devil "
    + "heaven secret promise memory lie truth time minute hour weekend holiday letter paper picture story careful honest perfect beautiful "
    + "falling running flying waiting dancing singing crying walking driving drinking breathing burning shining shaking touching holding "
    + "believe forget remember follow listen whisper scream wonder belong escape travel wake sleep hide chase catch break build "
    + "glass bottle table chair door floor street corner bridge tower castle king queen soldier stranger lover ghost tiger wolf bird").split(" ");
  function tableRound() {
    const inSong = new Set(), plain = new Set();
    lyricIdx().forEach((i) => (lines()[i].match(WORD) || []).forEach((w) => { inSong.add(w.toLowerCase().replace(/['’ʼ]/g, "")); if (/^[A-Za-z]+$/.test(w)) plain.add(w.toLowerCase()); }));
    const has = (w) => inSong.has(w) || inSong.has(w + "s") || inSong.has(w.replace(/s$/, "")) || inSong.has(w + "ing") || inSong.has(w.replace(/ing$/, ""));
    const real = shuffle([...plain].filter((w) => /^[a-z]{4,}$/.test(w) && !STOP.has(w))).slice(0, 12);
    const fake = shuffle(DECOY.filter((w) => !has(w))).slice(0, Math.max(10, 24 - real.length));
    const rnd = (a, b) => Math.round(a + Math.random() * (b - a));
    const where = (w) => lyricIdx().filter((i) => (lines()[i].match(WORD) || []).some((x) => x.toLowerCase().replace(/['’ʼ]/g, "") === w));
    const words = shuffle([...real.map((w) => ({ w, real: true, at: where(w) })), ...fake.map((w) => ({ w, real: false }))])
      .map((x) => ({ ...x, picked: false, r: rnd(-20, 20), z: rnd(0, 2) }));
    return { words, show: false };
  }
  function tally() {
    return PARTS.reduce((t, [id]) => { const st = partStats(id); return { total: t.total + st.n, answered: t.answered + st.done, good: t.good + st.good }; }, { total: 0, answered: 0, good: 0 });
  }
  function newRound() {
    const all = uniqLines();
    if (all.length < 6) { prac = { empty: true }; return; }
    // Each section picks its own lines from the whole song (a line can appear in two different sections)
    const take = (n, ok = () => true) => shuffle(all.filter(ok)).slice(0, n);
    // Complete: a different missing word in each line; from easy (short word, short line) to hard (long word, long line)
    const usedW = new Set(), clozeAll = [];
    shuffle(all).forEach((i) => {
      const words = (lines()[i].match(WORD) || []);
      if (words.length < 3) return;
      // Whole words only (no contractions like don't), not the very common ones, not one already asked
      const cands = shuffle(words.map((w, k) => ({ w, k })).filter((x) => /^[A-Za-z]{3,}$/.test(x.w) && !STOP.has(x.w.toLowerCase()) && !usedW.has(x.w.toLowerCase())));
      if (!cands.length) return;
      const pick = cands[0]; usedW.add(pick.w.toLowerCase());
      clozeAll.push({ i, word: pick.w, nth: pick.k, tries: 0, done: false, msg: "", lv: pick.w.length * 2 + words.length });
    });
    const cloze = spread(clozeAll, 12, (q) => q.lv);
    const others = uniqLines();
    const heard = take(12).map((i) => ({ i, opts: shuffle([i, ...shuffle(others.filter((x) => x !== i && norm(lines()[x]) !== norm(lines()[i]))).slice(0, 2)]), pick: null }));
    const order = spread(all.filter((i) => lines()[i].split(/\s+/).filter(Boolean).length >= 3), 12, (i) => lines()[i].split(/\s+/).length).map((i) => {
      const w = lines()[i].split(/\s+/).filter(Boolean).slice(0, 9);
      let sh = shuffle(w.map((x, k) => k)); if (sh.every((x, k) => x === k)) sh = sh.reverse();
      return { i, words: w, bank: sh, picked: [], done: false, msg: "" };
    });
    const mean = take(12).map((i) => ({ i, opts: shuffle([i, ...shuffle(others.filter((x) => x !== i && norm(lines()[x]) !== norm(lines()[i]))).slice(0, 2)]), pick: null }));
    // Expressions found in the lyrics (one question each, up to 4), with meanings of other expressions as options
    const seenK = new Set(), phQs = [];
    shuffle(lyricIdx()).forEach((i) => phrasesIn(lines()[i]).forEach((p) => { if (!seenK.has(p.k) && T(i) != null && phQs.length < 12) { seenK.add(p.k); phQs.push({ i, k: p.k, text: p.text }); } }));
    const phrase = phQs.map((q) => {
      const others = shuffle(PH.map((e, k) => k).filter((k) => k !== q.k && phMeaning(k) !== phMeaning(q.k))).slice(0, 2);
      return { ...q, opts: shuffle([q.k, ...others]), pick: null };
    });
    const part = prac && prac.part;
    prac = { cloze, heard, order, mean, phrase, table: tableRound(), listen: listenRound(all), hunt: huntRound(all), match: matchRound(all) };
    prac.part = part && partStats(part).n ? part : "table";
    // Translations for «What does it mean?»
    mean.forEach((q) => q.opts.forEach((o) => translate(lines()[o]).then(() => { if (view === "practice") renderPracticePart("mean"); })));
  }
  // Results of the current round (best and last), saved in the person's notebook
  function recordPractice() {
    if (!prac || prac.empty) return;
    const { total, answered, good } = tally();
    const pr0 = book.prac || { rounds: 0, best: 0 };
    if (!prac.counted && answered) { prac.counted = true; pr0.rounds = (pr0.rounds || 0) + 1; }
    book.prac = { ...pr0, last: good, total, best: Math.max(pr0.best || 0, good), at: Date.now() };
    save();
  }
  const answered = (ok) => { if (opts.onAnswer) opts.onAnswer(ok); recordPractice(); };
  const playBtn = (i) => `<button type="button" class="sg-pl" data-sg="seg" data-i="${i}" title="${esc(tx("playLine"))}" aria-label="${esc(tx("playLine"))}">${svg(IC.play)}</button>`;
  function clozeLine(q) {
    // Split the raw line (escaping after) so contractions count as one word, as in newRound
    let n = -1, out = "", last = 0;
    const line = lines()[q.i];
    line.replace(WORD, (w, off) => {
      n++; out += esc(line.slice(last, off)); last = off + w.length;
      out += n === q.nth ? (q.done ? `<b class="sg-ok">${esc(w)}</b>` : `<input class="sg-gapin" data-c="${q.i}" autocomplete="off" autocapitalize="none" spellcheck="false" size="${Math.max(4, w.length + 1)}" aria-label="?">`) : esc(w);
      return w;
    });
    return out + esc(line.slice(last));
  }

  function practiceHTML() {
    if (!book.lyrics.trim()) return `<div class="sg-paper sg-state"><p>${esc(tx("needLyrics"))}</p></div>`;
    if (!prac) newRound();
    if (prac.empty) return `<div class="sg-paper sg-state"><p>${esc(tx("needLyrics"))}</p></div>`;
    const { total, good } = tally();
    return `<div class="sg-prac">
      <div class="sg-prac-head"><p>${esc(tx("pIntro"))}</p><span class="sg-score">${esc(tx("score")(good, total))}</span><button type="button" class="sg-tool" data-sg="round">${svg("M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5")}${esc(tx("newRound"))}</button></div>
      ${pnavHTML()}
      ${(() => {
        const on = partsOn(), cur = on.find(([id]) => id === prac.part) || on[0];
        if (!cur) return "";
        prac.part = cur[0];
        const nx = on[on.indexOf(cur) + 1];
        return `<section class="sg-ps" data-part="${cur[0]}"><h3>${esc(tx(cur[1]))}</h3><p class="sg-muted">${esc(tx(cur[2]))}</p>${PART_BODY()[cur[0]]()}<div class="sg-ps-end">${nx ? `<button type="button" class="sg-tool" data-sg="ppart" data-p="${nx[0]}" data-top="1">${esc(tx("pNextPart"))}: ${esc(tx(nx[3]))} →</button>` : ""}</div></section>`;
      })()}
    </div>`;
  }
  const clozeHTML = () => prac.cloze.map((q, k) => `<div class="sg-pq${q.done ? " is-ok" : ""}" data-q="${k}">${playBtn(q.i)}<div class="sg-pq-body"><div class="sg-cz">${clozeLine(q)}</div>${q.done ? "" : `<button type="button" class="check-btn sg-sm" data-sg="cz-check" data-q="${k}">${esc(tx("check"))}</button>`}${q.msg ? `<p class="sg-fb${q.done ? " ok" : ""}">${esc(q.msg)}</p>` : ""}</div></div>`).join("");
  const heardHTML = () => prac.heard.map((q, k) => `<div class="sg-pq" data-q="${k}">${playBtn(q.i)}<div class="sg-pq-body sg-opts">${q.opts.map((o) => `<button type="button" class="sg-opt${q.pick != null ? (o === q.i ? " ok" : o === q.pick ? " bad" : "") : ""}" data-sg="heard" data-q="${k}" data-o="${o}"${q.pick != null ? " disabled" : ""}>${esc(lines()[o])}</button>`).join("")}</div></div>`).join("");
  const orderHTML = () => prac.order.map((q, k) => `<div class="sg-pq${q.done ? " is-ok" : ""}" data-q="${k}">${playBtn(q.i)}<div class="sg-pq-body">
      <div class="sg-ord-ans">${q.picked.map((w, p) => `<button type="button" class="sg-chip on" data-sg="ord-back" data-q="${k}" data-p="${p}"${q.done ? " disabled" : ""}>${esc(q.words[w])}</button>`).join("") || `<span class="sg-dim">…</span>`}</div>
      ${q.done ? "" : `<div class="sg-ord-bank">${q.bank.filter((w) => !q.picked.includes(w)).map((w) => `<button type="button" class="sg-chip" data-sg="ord-pick" data-q="${k}" data-w="${w}">${esc(q.words[w])}</button>`).join("")}</div>`}
      ${q.msg ? `<p class="sg-fb${q.done ? " ok" : ""}">${esc(q.msg)}</p>` : ""}</div></div>`).join("");
  const meanHTML = () => prac.mean.map((q, k) => {
    const ready2 = q.opts.every((o) => trGet(lines()[o]) != null);
    return `<div class="sg-pq" data-q="${k}">${playBtn(q.i)}<div class="sg-pq-body"><p class="sg-mean-q">${esc(lines()[q.i])}</p><div class="sg-opts">${ready2 ? q.opts.map((o) => `<button type="button" class="sg-opt${q.pick != null ? (o === q.i ? " ok" : o === q.pick ? " bad" : "") : ""}" data-sg="mean" data-q="${k}" data-o="${o}"${q.pick != null ? " disabled" : ""}>${esc(trGet(lines()[o]) || "—")}</button>`).join("") : `<span class="sg-dim">${esc(tx("translating"))}</span>`}</div></div></div>`;
  }).join("");
  const phraseHTML = () => prac.phrase.map((q, k) => `<div class="sg-pq" data-q="${k}">${playBtn(q.i)}<div class="sg-pq-body"><p class="sg-mean-q">«${esc(q.text)}»</p><div class="sg-opts">${q.opts.map((o) => `<button type="button" class="sg-opt${q.pick != null ? (o === q.k ? " ok" : o === q.pick ? " bad" : "") : ""}" data-sg="phrase" data-q="${k}" data-o="${o}"${q.pick != null ? " disabled" : ""}>${esc(phMeaning(o))}</button>`).join("")}</div></div></div>`).join("");
  const tableHTML = () => {
    const tb = prac.table, real = tb.words.filter((x) => x.real), found = real.filter((x) => x.picked).length, bad = tb.words.filter((x) => x.picked && !x.real).length;
    const chips = tb.words.map((x, k) => {
      const st = x.picked ? (x.real ? " ok" : " bad") : tb.show && x.real ? " miss" : "";
      const green = st === " ok" || st === " miss";
      const pos = tb.layW ? `left:${x.x}px;top:${x.y}px;` : "visibility:hidden;";
      return `<button type="button" class="sg-tw${st}" data-sg="tw" data-q="${k}" style="${pos}--r:${x.r}deg;--z:${x.z}"${green ? ` aria-describedby="sg-tw-tip"` : x.picked || tb.show ? " disabled" : ""}>${esc(x.w)}</button>`;
    }).join("");
    const done = found === real.length || tb.show;
    requestAnimationFrame(() => layoutTable());
    return `<div class="sg-pq sg-pq-table"><div class="sg-table"${tb.layW ? ` style="height:${tb.layH}px"` : ""}>${chips}</div>
      <div class="sg-tw-tip" id="sg-tw-tip" aria-live="polite">${tb.tip != null ? twTip(tb.tip) : real.some((x) => x.picked) || tb.show ? `<span class="sg-dim">${esc(tx("pTableTip"))}</span>` : ""}</div>
      <div class="sg-table-foot"><span class="sg-fb${found === real.length ? " ok" : ""}">${esc(tx("pTableMsg")(found, real.length, bad))}</span>${done ? "" : `<button type="button" class="sg-tool" data-sg="tw-show">${esc(tx("pTableShow"))}</button>`}</div></div>`;
  };
  // Scatter the words over the whole table at random, without overlapping (kept until the table changes width)
  function layoutTable(force) {
    const box = host && host.querySelector(".sg-table"), tb = prac && prac.table;
    if (!box || !tb) return;
    const W = box.clientWidth; if (!W) return;
    const chips = [...box.querySelectorAll(".sg-tw")];
    if (!force && tb.layW === W) { chips.forEach((c) => { const x = tb.words[+c.dataset.q]; c.style.left = x.x + "px"; c.style.top = x.y + "px"; c.style.visibility = ""; }); box.style.height = tb.layH + "px"; return; }
    const pad = W < 500 ? 8 : 14, gap = 12;
    const sz = chips.map((c) => ({ k: +c.dataset.q, w: c.offsetWidth + gap, h: c.offsetHeight + gap }));
    const area = sz.reduce((a, b) => a + b.w * b.h, 0);
    let H = Math.max(W < 500 ? 360 : 260, Math.round((area * 1.9) / W)), placed;
    for (let tries = 0; tries < 30; tries++, H += 24) {
      placed = []; let ok = true;
      for (const c of [...sz].sort((a, b) => b.w - a.w)) {
        let spot = null;
        for (let n = 0; n < 400 && !spot; n++) {
          const x = pad + Math.random() * Math.max(1, W - 2 * pad - c.w), y = pad + Math.random() * Math.max(1, H - 2 * pad - c.h);
          if (!placed.some((p) => x < p.x + p.w && x + c.w > p.x && y < p.y + p.h && y + c.h > p.y)) spot = { x, y };
        }
        if (!spot) { ok = false; break; }
        placed.push({ ...c, ...spot });
      }
      if (ok) break;
    }
    placed.forEach((p) => { const x = tb.words[p.k]; x.x = Math.round(p.x); x.y = Math.round(p.y); });
    tb.layW = W; tb.layH = H;
    layoutTable();
  }
  // Line(s) where a green word is, with its time; the word in bold
  function twTip(k) {
    const x = prac.table.words[k]; if (!x || !x.at) return "";
    const seen = new Set(), rows = x.at.filter((i) => { const n = norm(lines()[i]); if (seen.has(n)) return false; seen.add(n); return true; }).slice(0, 3);
    const bold = (line) => { let out = "", last = 0; line.replace(WORD, (w, off) => { out += esc(line.slice(last, off)) + (w.toLowerCase().replace(/['’ʼ]/g, "") === x.w ? `<b>${esc(w)}</b>` : esc(w)); last = off + w.length; return w; }); return out + esc(line.slice(last)); };
    return `<small>${esc(tx("pTableWhere")(x.w, x.at.length))}</small>` + rows.map((i) => `<button type="button" class="sg-tw-line" data-sg="tw-play" data-i="${i}">${T(i) != null ? `<span class="sg-tw-t">${fmt(T(i))}</span>` : ""}<span>${bold(lines()[i])}</span></button>`).join("");
  }
  function showTwTip(k) {
    const box = host && host.querySelector("#sg-tw-tip"); if (!box || !prac || !prac.table) return;
    prac.table.tip = k; box.innerHTML = twTip(k);
  }
  // ——— Grammar hunt: categories that can be found word by word ———
  const ING_NO = new Set("thing nothing something everything anything king ring sing bring spring wing string swing sling during morning evening ceiling darling sting cling fling wedding building".split(" "));
  const ED_NO = new Set("need feed speed bed red seed indeed shed bleed breed weed hundred sacred naked wicked proceed succeed exceed".split(" "));
  const IRR = new Set("was were had did went came saw said made took got gave knew thought told felt left found kept ran fell met brought bought sat stood lost held heard became began wrote broke chose drove flew forgot grew hid sang slept spoke spent threw understood woke wore won led paid sent built caught taught fought meant dreamt burnt".split(" "));
  const low = (w) => w.toLowerCase().replace(/[’ʼ]/g, "'");
  const HUNT = {
    ing: { es: "los verbos terminados en -ing", en: "the -ing verbs", t: (w) => /^[a-z]{2,}ing$/.test(low(w)) && !ING_NO.has(low(w)) },
    past: { es: "los verbos en pasado (was, went, loved…)", en: "the past tense verbs (was, went, loved…)", t: (w) => { const l = low(w); return IRR.has(l) || (/^[a-z]{3,}ed$/.test(l) && !ED_NO.has(l)); } },
    modal: { es: "los verbos modales y el futuro (will, can, could, 'll…)", en: "the modal verbs and the future (will, can, could, 'll…)", t: (w) => { const l = low(w); return /^(will|would|can|could|should|must|might|may|shall|won't|can't|couldn't|wouldn't|shouldn't|gonna)$/.test(l) || /'ll$/.test(l); } },
    neg: { es: "las palabras negativas (not, never, don't, can't…)", en: "the negative words (not, never, don't, can't…)", t: (w) => { const l = low(w); return /^(not|never|no|nothing|nobody|nowhere|none|ain't)$/.test(l) || /n't$/.test(l); } },
    contr: { es: "las contracciones (I'm, don't, we're…)", en: "the contractions (I'm, don't, we're…)", t: (w) => /[a-z]'[a-z]/i.test(low(w)) },
    subj: { es: "los pronombres sujeto (I, you, he, she, it, we, they)", en: "the subject pronouns (I, you, he, she, it, we, they)", t: (w) => /^(i|you|he|she|it|we|they)$/.test(low(w)) },
    poss: { es: "los posesivos (my, your, his, our, their, its)", en: "the possessives (my, your, his, our, their, its)", t: (w) => /^(my|your|his|our|their|its)$/.test(low(w)) },
    obj: { es: "los pronombres objeto (me, him, us, them)", en: "the object pronouns (me, him, us, them)", t: (w) => /^(me|him|us|them)$/.test(low(w)) },
    prep: { es: "las preposiciones (in, on, at, with, from…)", en: "the prepositions (in, on, at, with, from…)", t: (w) => /^(in|on|at|with|from|into|under|over|through|around|about|of|near|behind|across|without|between|inside|outside|underneath|above|below|upon)$/.test(low(w)) }
  };
  const HUNT_ORDER = ["ing", "past", "modal", "neg", "contr", "subj", "poss", "obj", "prep"];
  const tokens = (line) => { const out = []; line.replace(WORD, (w, off) => { out.push({ w, off }); return w; }); return out; };
  function huntRound(all) {
    const cats = (song.hunt && song.hunt.length ? song.hunt : HUNT_ORDER).filter((c) => HUNT[c]);
    const avail = cats.map((c) => ({ c, ls: shuffle(all.filter((i) => tokens(lines()[i]).some((t) => HUNT[c].t(t.w)))) })).filter((x) => x.ls.length >= 2).slice(0, 4);
    const used = new Set(), qs = [];
    for (let round = 0; qs.length < 12 && round < 12; round++) {
      avail.forEach((a) => { if (qs.length >= 12) return; const i = a.ls.find((x) => !used.has(x)); if (i == null) return; used.add(i); qs.push({ i, c: a.c, hits: [], bad: [], done: false, ok: false }); });
    }
    return qs.sort((a, b) => lines()[a.i].length - lines()[b.i].length);
  }
  const huntHTML = () => prac.hunt.map((q, k) => {
    const tk = tokens(lines()[q.i]), line = lines()[q.i];
    let out = "", last = 0;
    tk.forEach((t, n) => {
      const target = HUNT[q.c].t(t.w), st = q.hits.includes(n) ? " ok" : q.bad.includes(n) ? " bad" : q.done && target ? " miss" : "";
      out += esc(line.slice(last, t.off)) + `<button type="button" class="sg-hw${st}" data-sg="hw" data-q="${k}" data-n="${n}"${q.done ? " disabled" : ""}>${esc(t.w)}</button>`;
      last = t.off + t.w.length;
    });
    out += esc(line.slice(last));
    const need = tk.filter((t) => HUNT[q.c].t(t.w)).length;
    const msg = q.done ? (q.ok ? tx("ok") : q.gave ? tx("pHuntGave") : tx("pHuntDone")(q.bad.length)) : tx("pHuntLeft")(need - q.hits.length);
    return `<div class="sg-pq${q.done && q.ok ? " is-ok" : ""}" data-q="${k}">${playBtn(q.i)}<div class="sg-pq-body">
      <p class="sg-hunt-ask">${esc(tx("pHuntAsk"))} <b>${esc(L([HUNT[q.c].es, HUNT[q.c].en]))}</b></p>
      <div class="sg-hunt-line">${out}</div>
      <div class="sg-hunt-foot"><span class="sg-fb${q.done && q.ok ? " ok" : ""}">${esc(msg)}</span>${q.done ? "" : `<button type="button" class="sg-tool sg-sm" data-sg="hw-give" data-q="${k}">${esc(tx("pShow"))}</button>`}</div></div></div>`;
  }).join("");

  // ——— Listen and discover: what comes next? · dictation · spot the mistake ———
  function nextOf(i) {
    const li = lyricIdx();
    for (let p = li.indexOf(i) + 1; p < li.length; p++) { const j = li[p]; if (T(j) != null && core(lines()[j]).length >= 2 && !alikeL(i, j)) return j; }
    return null;
  }
  function wrongWord(w, line, pool) {
    const l = w.toLowerCase(), inLine = new Set(tokens(line).map((t) => t.w.toLowerCase()));
    const ok = (x) => x !== l && !inLine.has(x) && Math.abs(x.length - l.length) <= 2;
    const ing = /ing$/.test(l), ed = /ed$/.test(l);
    let c = pool.filter((x) => ok(x) && x[0] === l[0] && (!ing || /ing$/.test(x)) && (!ed || /ed$/.test(x)));
    if (!c.length) c = pool.filter((x) => ok(x) && (!ing || /ing$/.test(x)));
    if (!c.length) c = pool.filter(ok);
    const r = shuffle(c)[0] || "nothing";
    return w[0] === w[0].toUpperCase() ? r[0].toUpperCase() + r.slice(1) : r;
  }
  function listenRound(all) {
    const used = new Set(), wc = (i) => (lines()[i].match(WORD) || []).length;
    const songW = [...new Set(lyricIdx().flatMap((i) => (lines()[i].match(WORD) || []).map((w) => w.toLowerCase())))].filter((w) => /^[a-z]{3,}$/.test(w) && !STOP.has(w));
    const pool = [...new Set([...songW, ...DECOY])];
    const pick = (cands, n) => { const r = spread(cands.filter((i) => !used.has(i)), n, wc); r.forEach((i) => used.add(i)); return r; };
    const nexts = pick(all.filter((i) => nextOf(i) != null), 4).map((i) => {
      const j = nextOf(i);
      const others = shuffle(all.filter((x) => x !== i && x !== j && !alikeL(x, j) && !alikeL(x, i))).slice(0, 2);
      return { kind: "next", i, j, opts: shuffle([j, ...others]), pick: null, done: false, ok: false };
    });
    const dicts = pick(all.filter((i) => wc(i) >= 3 && wc(i) <= 12), 4).map((i) => ({ kind: "dict", i, val: "", tries: 0, done: false, ok: false, res: null }));
    const errs = pick(all.filter((i) => tokens(lines()[i]).some((t) => /^[A-Za-z]{4,}$/.test(t.w) && !STOP.has(t.w.toLowerCase()))), 4).map((i) => {
      const tk = tokens(lines()[i]), c = shuffle(tk.map((t, n) => ({ ...t, n })).filter((t) => /^[A-Za-z]{4,}$/.test(t.w) && !STOP.has(t.w.toLowerCase())))[0];
      return { kind: "err", i, nth: c.n, right: c.w, wrong: wrongWord(c.w, lines()[i], pool), picks: [], done: false, ok: false };
    });
    const out = [];
    for (let k = 0; k < 4; k++) [nexts[k], dicts[k], errs[k]].forEach((q) => q && out.push(q));
    return out;
  }
  // Dictation: the words they wrote, in green when they match the line (in order), in red when they don't
  function dictCheck(want, got) {
    // Contractions count the same written short or long (we're = we are)
    const exp = (t) => norm(t).replace(/\bwon't\b/g, "will not").replace(/\bcan't\b/g, "can not").replace(/\bcannot\b/g, "can not").replace(/n't\b/g, " not").replace(/'re\b/g, " are").replace(/'m\b/g, " am").replace(/'ll\b/g, " will").replace(/'ve\b/g, " have").replace(/\b(it|that|what|there|he|she|who|where|here)'s\b/g, "$1 is").replace(/\bgonna\b/g, "going to").replace(/\bwanna\b/g, "want to").replace(/\bgotta\b/g, "got to").replace(/'/g, "");
    const a = exp(want).split(" ").filter(Boolean), b = exp(got).split(" ").filter(Boolean);
    const L2 = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let x = a.length - 1; x >= 0; x--) for (let y = b.length - 1; y >= 0; y--) L2[x][y] = a[x] === b[y] ? L2[x + 1][y + 1] + 1 : Math.max(L2[x + 1][y], L2[x][y + 1]);
    const hitB = new Set(); let x = 0, y = 0;
    while (x < a.length && y < b.length) { if (a[x] === b[y]) { hitB.add(y); x++; y++; } else if (L2[x + 1][y] >= L2[x][y + 1]) x++; else y++; }
    return { words: b.map((w, k) => ({ w, ok: hitB.has(k) })), found: L2[0][0], total: a.length, perfect: L2[0][0] === a.length && b.length === a.length };
  }
  const KIND_L = { next: "pNext", dict: "pDict", err: "pErr" };
  const listenHTML = () => prac.listen.map((q, k) => {
    const head = `<p class="sg-qkind"><span>${esc(tx(KIND_L[q.kind]))}</span> ${esc(tx(KIND_L[q.kind] + "I"))}</p>`;
    let body = "";
    if (q.kind === "next") {
      body = `<p class="sg-mean-q">${esc(lines()[q.i])}</p><div class="sg-opts">${q.opts.map((o) => `<button type="button" class="sg-opt${q.pick != null ? (o === q.j ? " ok" : o === q.pick ? " bad" : "") : ""}" data-sg="nx" data-q="${k}" data-o="${o}"${q.pick != null ? " disabled" : ""}>${esc(lines()[o])}</button>`).join("")}</div>
        ${q.pick != null ? `<button type="button" class="sg-tool sg-sm" data-sg="seg" data-i="${q.j}">${svg(IC.play)}${esc(tx("pNextHear"))}</button>` : ""}`;
    } else if (q.kind === "dict") {
      const r = q.res;
      body = `${q.done && !q.ok ? `<p class="sg-mean-q">${esc(lines()[q.i])}</p>` : `<textarea class="sg-dict" data-q="${k}" rows="2" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${esc(tx("pDictPh"))}"${q.done ? " disabled" : ""}>${esc(q.val)}</textarea>`}
        ${r ? `<p class="sg-dict-res">${r.words.map((x) => `<span class="${x.ok ? "ok" : "bad"}">${esc(x.w)}</span>`).join(" ")}</p><p class="sg-fb${q.ok ? " ok" : ""}">${esc(q.ok ? tx("ok") : q.done ? tx("answerIs")(lines()[q.i]) : tx("pDictScore")(r.found, r.total))}</p>` : ""}
        ${q.done ? "" : `<button type="button" class="check-btn sg-sm" data-sg="dict-check" data-q="${k}">${esc(tx("check"))}</button>`}`;
    } else {
      const tk = tokens(lines()[q.i]), line = lines()[q.i];
      let out = "", last = 0;
      tk.forEach((t, n) => {
        const isErr = n === q.nth, st = q.picks.includes(n) ? " bad" : isErr && q.done ? " fixed" : "";
        const label = isErr ? (q.done ? `<s>${esc(q.wrong)}</s> <b>${esc(q.right)}</b>` : esc(q.wrong)) : esc(t.w);
        out += esc(line.slice(last, t.off)) + `<button type="button" class="sg-hw${st}" data-sg="er" data-q="${k}" data-n="${n}"${q.done ? " disabled" : ""}>${label}</button>`;
        last = t.off + t.w.length;
      });
      out += esc(line.slice(last));
      body = `<div class="sg-hunt-line">${out}</div>${q.msg ? `<p class="sg-fb${q.ok ? " ok" : ""}">${esc(q.msg)}</p>` : ""}`;
    }
    return `<div class="sg-pq${q.done && q.ok ? " is-ok" : ""}" data-q="${k}">${playBtn(q.i)}<div class="sg-pq-body">${head}${body}</div></div>`;
  }).join("");

  // ——— Match: song phrases with their meaning ———
  function matchRound(all) {
    const pairs = [], seen = new Set();
    shuffle(lyricIdx()).forEach((i) => phrasesIn(lines()[i]).forEach((p) => { if (pairs.length < 4 && !seen.has(p.k)) { seen.add(p.k); pairs.push({ en: p.text, k: p.k, i, done: false, miss: 0 }); } }));
    const short = all.filter((i) => { const n = (lines()[i].match(WORD) || []).length; return n >= 3 && n <= 7; });
    shuffle(short.length >= 8 ? short : all).forEach((i) => { if (pairs.length < 12 && !pairs.some((p) => norm(lines()[i]).includes(norm(p.en)) || norm(p.en) === norm(lines()[i]))) pairs.push({ en: lines()[i], i, done: false, miss: 0 }); });
    pairs.forEach((p) => { if (p.k == null) translate(p.en).then(() => { if (view === "practice" && prac && prac.part === "match") renderPracticePart("match"); }); });
    return { pairs, sel: null, wrong: null, boards: [] };
  }
  // Always the Spanish meaning (the exercise is English ↔ Spanish)
  const pairES = (p) => { if (p.k == null) return trGet(p.en); const e = PH[p.k], sp = e.songs && song && e.songs[song.id]; return sp ? sp[0] : e.es; };
  const matchHTML = () => {
    const m = prac.match, out = [];
    for (let b = 0; b * 6 < m.pairs.length; b++) {
      const idx = m.pairs.map((p, k) => k).slice(b * 6, b * 6 + 6);
      if (idx.some((k) => pairES(m.pairs[k]) == null)) { out.push(`<div class="sg-pq sg-pq-match"><span class="sg-dim">${esc(tx("translating"))}</span></div>`); continue; }
      if (!m.boards[b]) {
        const seenEs = new Set(), keep = idx.filter((k) => { const e = norm(pairES(m.pairs[k]) || ""); if (!e || seenEs.has(e)) return false; seenEs.add(e); return true; });
        idx.filter((k) => !keep.includes(k) || keep.length < 2).forEach((k) => { m.pairs[k].skip = true; });
        m.boards[b] = { en: shuffle(keep), es: shuffle(keep) };
      }
      const bd = m.boards[b];
      if (bd.en.length < 2) continue; // translations unavailable (daily limit): no board
      const doneAll = bd.en.every((k) => m.pairs[k].done);
      const cell = (side, k) => {
        const p = m.pairs[k], sel = m.sel && m.sel.side === side && m.sel.k === k, wr = m.wrong && m.wrong[side] === k;
        return `<button type="button" class="sg-mt${p.done ? " ok" : sel ? " sel" : wr ? " bad" : ""}" data-sg="mt" data-side="${side}" data-k="${k}"${p.done ? " disabled" : ""}>${esc(side === "en" ? p.en : pairES(p))}</button>`;
      };
      out.push(`<div class="sg-pq sg-pq-match"><div class="sg-match"><div class="sg-mcol">${bd.en.map((k) => cell("en", k)).join("")}</div><div class="sg-mcol es">${bd.es.map((k) => cell("es", k)).join("")}</div></div>${doneAll ? `<p class="sg-fb ok">${esc(tx("pMatchDone"))}</p>` : ""}</div>`);
    }
    return out.join("");
  };

  // ——— Sections of «Practice with the lyrics»: one at a time, with a menu and progress ———
  const PARTS = [
    ["table", "pTable", "pTableI", "sTable"], ["cloze", "pCloze", "pClozeI", "sCloze"], ["heard", "pHeard", "pHeardI", "sHeard"], ["order", "pOrder", "pOrderI", "sOrder"],
    ["listen", "pListen", "pListenI", "sListen"], ["hunt", "pHunt", "pHuntI", "sHunt"], ["match", "pMatch", "pMatchI", "sMatch"], ["phrase", "pPhrase", "pPhraseI", "sPhrase"], ["mean", "pMean", "pMeanI", "sMean"]
  ];
  function partStats(id) {
    const P = prac, r = (n, done, good) => ({ n, done, good });
    switch (id) {
      case "table": { const w = (P.table || { words: [] }).words, real = w.filter((x) => x.real); return r(real.length, Math.min(real.length, w.filter((x) => x.picked).length), real.filter((x) => x.picked).length); }
      case "cloze": return r(P.cloze.length, P.cloze.filter((q) => q.done).length, P.cloze.filter((q) => q.done && !q.revealed).length);
      case "heard": return r(P.heard.length, P.heard.filter((q) => q.pick != null).length, P.heard.filter((q) => q.pick === q.i).length);
      case "order": return r(P.order.length, P.order.filter((q) => q.done).length, P.order.filter((q) => q.done && !q.revealed).length);
      case "mean": return r(P.mean.length, P.mean.filter((q) => q.pick != null).length, P.mean.filter((q) => q.pick === q.i).length);
      case "phrase": return r(P.phrase.length, P.phrase.filter((q) => q.pick != null).length, P.phrase.filter((q) => q.pick === q.k).length);
      case "listen": case "hunt": return r(P[id].length, P[id].filter((q) => q.done).length, P[id].filter((q) => q.done && q.ok).length);
      case "match": { const ps = P.match.pairs.filter((p) => !p.skip); return r(ps.length, ps.filter((p) => p.done).length, ps.filter((p) => p.done && !p.miss).length); }
    }
    return r(0, 0, 0);
  }
  // Keep the current section visible in the menu (horizontal scroll only, the page doesn't move)
  function centerPnav() { const nav = $(".sg-pnav"), cur = nav && nav.querySelector('[aria-current="true"]'); if (cur) nav.scrollLeft = cur.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2; }
  const partsOn = () => PARTS.filter(([id]) => partStats(id).n > 0);
  const pnavHTML = () => `<nav class="sg-pnav" aria-label="${esc(tx("vPractice"))}">${partsOn().map(([id, , , s]) => { const st = partStats(id); return `<button type="button" data-sg="ppart" data-p="${id}" aria-current="${prac.part === id}" class="${st.done === st.n ? "full" : ""}"><span>${esc(tx(s))}</span><small>${st.done}/${st.n}</small></button>`; }).join("")}</nav>`;

  const PART_BODY = () => ({ cloze: clozeHTML, heard: heardHTML, order: orderHTML, mean: meanHTML, phrase: phraseHTML, table: tableHTML, listen: listenHTML, hunt: huntHTML, match: matchHTML });
  function renderPracticePart(part) {
    if (!host || !prac || prac.empty) return;
    const sec = host.querySelector(`.sg-ps[data-part="${part}"]`);
    if (sec) { sec.querySelectorAll(".sg-pq").forEach((x) => x.remove()); sec.querySelector(".sg-ps-end").insertAdjacentHTML("beforebegin", PART_BODY()[part]()); }
    const sc = host.querySelector(".sg-score"); if (sc) { const { total, good } = tally(); sc.textContent = tx("score")(good, total); }
    const nav = host.querySelector(".sg-pnav"); if (nav) { const x = nav.scrollLeft; nav.outerHTML = pnavHTML(); const n2 = host.querySelector(".sg-pnav"); if (n2) n2.scrollLeft = x; }
  }

  // ——— Page ———
  function songHTML() {
    const s = song, tk = s.tasks || {};
    const list = (arr) => `<ul>${(arr || []).map((x) => `<li>${esc(L(x))}</li>`).join("")}</ul>`;
    const pr = (v) => ` aria-pressed="${!!v}"`;
    return `<div class="sg-page">
      <button type="button" class="sg-back" data-sg="back">${svg(IC.back)}${esc(tx("back"))}</button>
      <div class="sg-head">
        <img class="sg-cover" src="https://i.ytimg.com/vi/${esc(s.video || s.yt)}/mqdefault.jpg" alt="">
        <div class="sg-head-txt">
          <h2>${esc(s.title)}</h2><p class="sg-artist">${esc(s.artist)} · ${esc(s.year)} · <span class="level-pill">${esc(s.level)}</span></p>
          <p class="sg-about">${esc(L(s.about))}</p>
          <p class="sg-focus"><strong>${esc(tx("focus"))}:</strong> ${esc(L(s.focus))}</p>
          ${s.video ? `<a class="sg-vlink" href="https://www.youtube.com/watch?v=${esc(s.video)}" target="_blank" rel="noopener">${svg("M8 5v14l11-7z")}${esc(tx("video"))}</a>` : ""}
          <details class="sg-guide"><summary>${esc(tx("guide"))}</summary>
            <div class="sg-guide-grid"><div><h4>${esc(tx("before"))}</h4>${list(tk.before)}</div><div><h4>${esc(tx("whileL"))}</h4>${list(tk.while)}</div><div><h4>${esc(tx("after"))}</h4>${list(tk.after)}</div></div>
          </details>
        </div>
      </div>
      <div class="sg-bar2">
        <div class="sg-views" role="tablist">
          <button type="button" role="tab" data-sg="view" data-v="lyrics" aria-selected="${view === "lyrics"}">${svg(IC.lyrics)}<span>${esc(tx("vLyrics"))}</span></button>
          <button type="button" role="tab" data-sg="view" data-v="practice" aria-selected="${view === "practice"}">${svg(IC.game)}<span class="l-long">${esc(tx("vPractice"))}</span><span class="l-short">${esc(tx("vPracticeS"))}</span></button>
          ${s.practice ? `<button type="button" role="tab" data-sg="view" data-v="grammar" aria-selected="${view === "grammar"}">${svg(IC.ex)}<span class="l-long">${esc(tx("vGrammar"))}</span><span class="l-short">${esc(tx("vGrammarS"))}</span></button>` : ""}
        </div>
        <div class="sg-opts2"${view !== "lyrics" ? " hidden" : ""}>
          <button type="button" class="sg-switch" role="switch" data-sg="follow" aria-checked="${follow}" title="${esc(tx("followHelp"))}"><span class="sg-sw" aria-hidden="true"></span><span class="sg-sw-l">${esc(tx("follow"))}</span></button>
          <button type="button" class="sg-tool" data-sg="tr"${pr(showTr)}>${svg(IC.tr)}<span>${esc(tx("trAll"))}</span></button>
          <button type="button" class="sg-tool" data-sg="notes"${pr(showNotes)}>${svg(IC.note)}<span>${esc(tx("notesOn"))}</span></button>
          <div class="sg-more-w"><button type="button" class="sg-tool" data-sg="menu" aria-expanded="${menu}">${svg(IC.more)}<span>${esc(tx("more"))}</span></button>
            <div class="sg-menu"${menu ? "" : " hidden"}>
              <div class="sg-off"><strong>${esc(tx("offset"))}</strong><small>${esc(tx("offHelp")(book.offset || 0))}</small>
                <div><button type="button" class="sg-ghost" data-sg="off" data-d="-0.5">− ${esc(tx("offEarly"))}</button><button type="button" class="sg-ghost" data-sg="off" data-d="0.5">+ ${esc(tx("offLate"))}</button></div></div>
              <button type="button" data-sg="edit">${esc(book.src === "own" ? tx("ownT") : tx("useOwn"))}</button>
              ${book.src === "own" ? `<button type="button" data-sg="auto">${esc(tx("useAuto"))}</button>` : ""}
              <button type="button" data-sg="sync">${esc(tx("sync"))}</button>
              <button type="button" data-sg="export">${esc(tx("exportB"))}</button>
              <button type="button" data-sg="import">${esc(tx("importB"))}</button>
            </div>
          </div>
        </div>
      </div>
      <div class="sg-main">${mainHTML()}</div>
      <p class="sg-keys">${esc(tx("keys"))}</p>
      <div class="sg-tool-pop" hidden>${KINDS.map((k) => `<button type="button" class="k-${k}" data-sg="mk" data-k="${k}">${esc(tx("kinds")[k])}</button>`).join("")}</div>
      <div class="sg-gloss" hidden></div>
      <input type="file" class="sg-file" accept=".json,application/json" hidden>
      <div class="sg-player" role="region" aria-label="Player">
        <div class="sg-prog" data-sg="prog"><div class="sg-prog-fill"></div><div class="sg-prog-knob"></div></div>
        <div class="sg-pl-row">
          <div class="sg-vid"><div id="sg-yt"></div><div class="sg-yterr" hidden><span>${esc(tx("ytError"))}</span><a href="https://www.youtube.com/watch?v=${esc(s.yt)}" target="_blank" rel="noopener">${esc(tx("openYT"))}</a></div></div>
          <div class="sg-np"><div class="sg-now">${esc(s.title)}</div><div class="sg-nxt">${esc(s.artist)}</div><div class="sg-tm"><span class="sg-t0">0:00</span> / <span class="sg-t1">${fmt(s.dur || 0)}</span></div></div>
          <div class="sg-main-btns">
            <button type="button" data-sg="pline" title="${esc(tx("prevLine"))}" aria-label="${esc(tx("prevLine"))}">${svg(IC.prev)}</button>
            <button type="button" class="sg-pp" data-sg="pp" title="${esc(tx("play"))}" aria-label="${esc(tx("play"))}">${svg(IC.play)}</button>
            <button type="button" data-sg="nline" title="${esc(tx("nextLine"))}" aria-label="${esc(tx("nextLine"))}">${svg(IC.next)}</button>
          </div>
          <div class="sg-side-btns">
            <button type="button" class="sg-rate" data-sg="rate" title="${esc(tx("speed"))}" aria-label="${esc(tx("speed"))}">${rate}×</button>
            <button type="button" class="sg-tog" data-sg="lp"${pr(linePause)} title="${esc(tx("linePauseH"))}" aria-label="${esc(tx("linePause"))}">${svg(IC.lp)}<span class="sg-bl">${esc(tx("linePause"))}</span></button>
            <button type="button" class="sg-tog" data-sg="loop"${pr(loopIdx != null)} title="${esc(tx("loopH"))}" aria-label="${esc(tx("loop"))}">${svg(IC.loop)}<span class="sg-bl">${esc(tx("loop"))}</span></button>
          </div>
        </div>
      </div>
    </div>`;
  }

  // Grammar exercises of the song, drawn by app.js inside the song page (the menu stays)
  const mainHTML = () => view === "practice" ? practiceHTML() : view === "grammar" && song && song.practice && opts.exercisesHTML ? `<div class="sg-grammar">${opts.exercisesHTML(song.practice)}</div>` : lyricsHTML();
  // The exercises' score bar sticks just below the song menu, so the menu never gets covered
  function stickBelowBar() {
    const bar = $(".sg-bar2"); if (!bar) return;
    host.style.setProperty("--sg-stick", Math.round(parseFloat(getComputedStyle(bar).top) + bar.offsetHeight) + "px");
  }
  function setView(v) { view = v; opts.onView && opts.onView(v); }
  // ——— Rendering ———
  const $ = (sel) => host && host.querySelector(sel);
  function renderMain() {
    const m = $(".sg-main"); if (!m) return;
    m.innerHTML = mainHTML();
    if (view === "grammar") { stickBelowBar(); opts.onGrammarShown && opts.onGrammarShown(); }
    host.querySelectorAll(".sg-views [data-v]").forEach((b) => b.setAttribute("aria-selected", b.dataset.v === view));
    const o2 = $(".sg-opts2"); if (o2) o2.hidden = view !== "lyrics";
    const tb = $('[data-sg="tr"]'); if (tb) tb.setAttribute("aria-pressed", showTr);
    const nb = $('[data-sg="notes"]'); if (nb) nb.setAttribute("aria-pressed", showNotes);
    cur = -1; if (ready) onTick();
    if (showTr && view === "lyrics") fillTranslations();
  }
  function renderMenu() {
    const w = $(".sg-more-w"); if (!w) return;
    const tmp = document.createElement("div"); tmp.innerHTML = songHTML();
    w.replaceWith(tmp.querySelector(".sg-more-w"));
  }
  function renderAll() {
    destroyPlayer();
    host.innerHTML = `<div class="sg">${song ? songHTML() : listHTML()}</div>`;
    document.documentElement.classList.toggle("sg-open", !!song);
    if (song) { makePlayer(); if ((!book.lyrics.trim() && book.src !== "own") || (!book.src && !Object.keys(book.times).length)) fetchLRC(); else if (showTr) fillTranslations(); }
  }
  // Line translations appear as they arrive
  function fillTranslations() {
    lyricIdx().forEach((i) => {
      if (!(showTr || openTr.has(i))) return;
      const s = lines()[i];
      if (trGet(s) != null) return;
      translate(s).then((v) => { const el = host && host.querySelector(`.sg-tr[data-i="${i}"]`); if (el && lines()[i] === s) el.textContent = v || tx("trFail"); });
    });
  }
  function toast(msg) {
    let el = document.querySelector(".sg-toast");
    if (!el) { el = document.createElement("div"); el.className = "sg-toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("on");
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2200);
  }

  // ——— YouTube player (no YouTube controls: ours are below) ———
  let apiWait = null;
  function loadAPI() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (apiWait) return apiWait;
    apiWait = new Promise((res) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) try { prev(); } catch (e) {} res(); };
      const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(s);
    });
    return apiWait;
  }
  function makePlayer() {
    const id = song.id;
    loadAPI().then(() => {
      if (!song || song.id !== id || !$("#sg-yt")) return;
      player = new YT.Player($("#sg-yt"), {
        videoId: song.yt, width: 320, height: 180,
        playerVars: { playsinline: 1, rel: 0, modestbranding: 1, controls: 0, disablekb: 1, iv_load_policy: 3, fs: 0 },
        events: {
          onReady: () => { ready = true; if (rate !== 1) player.setPlaybackRate(rate); updatePP(); onTick(); },
          onStateChange: (e) => { if (e.data === 1) armStop(); updatePP(); },
          onError: () => { const er = $(".sg-yterr"); if (er) er.hidden = false; }
        }
      });
    });
    clearInterval(tick); tick = setInterval(onTick, 50);
  }
  function destroyPlayer() {
    clearInterval(tick);
    try { if (player && player.destroy) player.destroy(); } catch (e) {}
    player = null; ready = false; cur = -1; stopAt = null; loopIdx = null; segEnd = null; syncing = false;
  }
  // YouTube reports the time only every ~265 ms: between two reports, the browser clock fills the gap,
  // so the highlighted line doesn't arrive late
  let clk = { t: -1, at: 0 };
  function now() {
    const t = ready && player.getCurrentTime ? player.getCurrentTime() : 0, p = performance.now();
    if (t !== clk.t) { clk = { t, at: p }; return t; }
    if (!playing()) return t;
    const rate = player.getPlaybackRate ? player.getPlaybackRate() || 1 : 1;
    return t + Math.min(0.45, ((p - clk.at) / 1000) * rate);
  }
  const LEAD = 0.15; // the line lights up a moment before it's sung, so the eye gets there on time
  const playing = () => ready && player.getPlayerState && player.getPlayerState() === 1;
  function seek(t, andPlay) { if (!ready) return; player.seekTo(Math.max(0, t), true); if (andPlay) player.playVideo(); setTimeout(armStop, 60); }
  function togglePlay() { if (!ready) return; segEnd = null; if (playing()) player.pauseVideo(); else player.playVideo(); }
  function updatePP() {
    const b = $(".sg-pp"); if (!b) return;
    const p = playing();
    b.innerHTML = svg(p ? IC.pause : IC.play);
    b.title = tx(p ? "pause" : "play"); b.setAttribute("aria-label", b.title);
    b.classList.toggle("is-on", p);
  }
  function lineAt(t) { let r = -1; for (const i of timed()) { if (T(i) <= t + LEAD) r = i; else break; } return r; }
  // End of a line = start of the next timed entry (also an empty pause entry)
  function lineEnd(i) { const tl = timedAll(), k = tl.indexOf(i); return k >= 0 && k < tl.length - 1 ? T(tl[k + 1]) : null; }
  function nextStart(i) { const tl = timed(), k = tl.indexOf(i); return k >= 0 && k < tl.length - 1 ? T(tl[k + 1]) : null; }
  function armStop() { stopAt = linePause ? lineEnd(lineAt(now())) : null; }
  function playSegment(i) { if (!ready || T(i) == null) return; segEnd = lineEnd(i) || T(i) + 5; player.seekTo(T(i), true); player.playVideo(); setCur(i); }
  function onTick() {
    if (!host || !host.isConnected) { destroyPlayer(); return; }
    if (!ready) return;
    const t = now(), d = player.getDuration ? player.getDuration() : 0;
    const f = $(".sg-prog-fill"), kn = $(".sg-prog-knob"), pct = d ? Math.min(100, (t / d) * 100) : 0;
    if (f && !dragging) { f.style.width = `${pct}%`; kn.style.left = `${pct}%`; }
    const t0 = $(".sg-t0"), t1 = $(".sg-t1"); if (t0) t0.textContent = fmt(t); if (t1 && d) t1.textContent = fmt(d);
    if (playing()) {
      if (segEnd != null) { if (t >= segEnd - 0.08) { player.pauseVideo(); segEnd = null; } }
      else if (loopIdx != null) { const end = lineEnd(loopIdx); if (end != null && t >= end - 0.08) { seek(T(loopIdx), true); return; } }
      else if (linePause && stopAt != null && t >= stopAt - 0.1) { player.pauseVideo(); const nx = stopAt; stopAt = null; const ni = lineAt(nx + 0.05); if (ni >= 0 && (lines()[ni] || "").trim()) player.seekTo(nx + 0.02, true); }
    }
    setCur(lineAt(t));
    karaoke(t);
  }
  // Words fill as they are sung (estimated from the line's duration)
  function karaoke(t) {
    if (!follow || cur < 0 || view !== "lyrics") return;
    const row = host.querySelector(`.sg-row[data-i="${cur}"]`); if (!row) return;
    const st = T(cur), en = Math.min(lineEnd(cur) || st + 4, st + 8), dur = Math.max(0.8, (en - st) * 0.9);
    const fr = (t + LEAD - st) / dur, ws = row.querySelectorAll(".sg-line .w"), total = lines()[cur].length || 1;
    ws.forEach((w) => w.classList.toggle("sung", +w.dataset.o / total <= fr));
  }
  function setCur(i) {
    if (i === cur) return;
    const prevRow = host.querySelector(".sg-row.on");
    if (prevRow) { prevRow.classList.remove("on"); prevRow.querySelectorAll(".w.sung").forEach((w) => w.classList.remove("sung")); }
    cur = i;
    const nowEl0 = $(".sg-now"), nxt0 = $(".sg-nxt");
    if (!follow) { if (nowEl0) nowEl0.textContent = song.title; if (nxt0) nxt0.textContent = song.artist; return; }
    // Past lines look dimmer
    const tl = timed(), k = tl.indexOf(i);
    host.querySelectorAll(".sg-row").forEach((r) => { const ri = tl.indexOf(+r.dataset.i); r.classList.toggle("past", k >= 0 && ri >= 0 && ri < k); });
    const nowEl = $(".sg-now"), nxt = $(".sg-nxt");
    const ni = k >= 0 && k < tl.length - 1 ? tl[k + 1] : -1;
    if (nowEl) nowEl.textContent = i >= 0 ? lines()[i] : song.title;
    if (nxt) nxt.textContent = i >= 0 ? (ni >= 0 ? lines()[ni] : "") : song.artist;
    const row = i >= 0 && host.querySelector(`.sg-row[data-i="${i}"]`);
    if (!row) return;
    row.classList.add("on");
    const a = document.activeElement;
    if (view === "lyrics" && !(a && (a.isContentEditable || a.tagName === "TEXTAREA")) && !glossOpen && !($(".sg-gloss") && !$(".sg-gloss").hidden)) {
      const r = row.getBoundingClientRect(), pl = $(".sg-player"), bottom = (pl ? pl.getBoundingClientRect().top : innerHeight);
      const target = 80 + (bottom - 80) * 0.38;
      if (Math.abs(r.top - target) > 40) scrollBy({ top: r.top - target, behavior: "smooth" });
    }
  }
  function stepLine(dir) {
    const tl = timed(); if (!tl.length) { seek(now() + dir * 5); return; }
    const t = now(), c = lineAt(t), k = tl.indexOf(c);
    let target;
    if (dir < 0) target = k > 0 && t - T(c) < 1.2 ? tl[k - 1] : c >= 0 ? c : tl[0];
    else target = k < tl.length - 1 ? tl[k + 1] : null;
    if (target != null) { segEnd = null; seek(T(target)); setCur(target); if (loopIdx != null) loopIdx = target; }
  }
  let dragging = false;
  function progTo(e) {
    const bar = $(".sg-prog"); if (!bar || !ready) return;
    const r = bar.getBoundingClientRect(), x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), d = player.getDuration();
    $(".sg-prog-fill").style.width = `${x * 100}%`; $(".sg-prog-knob").style.left = `${x * 100}%`;
    return x * d;
  }

  // ——— Hand sync ———
  function stamp(i) {
    if (i == null || i < 0) return;
    syncHist.push({ i, prev: book.times[i] });
    book.times[i] = Math.max(0, +(now() - 0.2 - (book.offset || 0)).toFixed(2));
    const li = lyricIdx(), k = li.indexOf(i);
    syncPtr = k >= 0 && k < li.length - 1 ? li[k + 1] : -1;
    save(); if (syncPtr < 0) { syncing = false; toast(tx("syncDone")); }
    renderMain();
    if (syncPtr >= 0) { const r = host.querySelector(`.sg-row[data-i="${syncPtr}"]`); if (r) r.scrollIntoView({ block: "center", behavior: "smooth" }); }
  }
  function unstamp() {
    const h = syncHist.pop(); if (!h) return;
    if (h.prev == null) delete book.times[h.i]; else book.times[h.i] = h.prev;
    syncPtr = h.i; save(); renderMain();
  }

  // ——— Notes ———
  const newId = () => Math.random().toString(36).slice(2, 9);
  function addNote(line, start, end, kind) {
    book.notes = book.notes.filter((x) => !(x.line === line && x.end > x.start && start < x.end && end > x.start && !x.text));
    const clash = book.notes.some((x) => x.line === line && x.end > x.start && start < x.end && end > x.start);
    const n = { id: newId(), line, start: clash ? 0 : start, end: clash ? 0 : end, kind, text: "" };
    book.notes.push(n);
    if (!showNotes) { showNotes = true; prefs(); }
    if (view !== "lyrics") view = "lyrics";
    save(); renderMain();
    const el = host.querySelector(`.sg-note[data-n="${n.id}"] .sg-ntext`);
    if (el) { el.focus(); el.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
  }
  let selInfo = null;
  function readSelection() {
    const sel = getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    const r = sel.getRangeAt(0);
    const el = (n) => (n.nodeType === 1 ? n : n.parentElement);
    const lineEl = el(r.startContainer).closest(".sg-line"), endEl = el(r.endContainer).closest(".sg-line");
    if (!lineEl || !host.contains(lineEl)) return null;
    const pre = document.createRange(); pre.selectNodeContents(lineEl); pre.setEnd(r.startContainer, r.startOffset);
    const text = lineEl.textContent;
    let start = pre.toString().length, end = endEl === lineEl ? start + r.toString().length : text.length;
    while (start < end && /\s/.test(text[start])) start++;
    while (end > start && /\s/.test(text[end - 1])) end--;
    while (start > 0 && /[\w'’-]/.test(text[start - 1])) start--;
    while (end < text.length && /[\w'’-]/.test(text[end])) end++;
    if (end <= start) return null;
    return { line: +lineEl.dataset.i, start, end, rect: r.getBoundingClientRect() };
  }
  function showPop() {
    const pop = $(".sg-tool-pop"); if (!pop) return;
    selInfo = readSelection();
    if (!selInfo || syncing) { pop.hidden = true; return; }
    hideGloss(true);
    pop.hidden = false;
    const w = pop.offsetWidth, x = Math.min(innerWidth - w - 8, Math.max(8, selInfo.rect.left + selInfo.rect.width / 2 - w / 2));
    const above = selInfo.rect.top - pop.offsetHeight - 10;
    pop.style.left = `${x}px`; pop.style.top = `${above > 8 ? above : selInfo.rect.bottom + 10}px`;
  }

  // ——— Word gloss: translation, teacher's note and quick actions ———
  let glossOpen = false, glossT = 0, glossWord = null;
  function showGloss(w, pinned) {
    const g = $(".sg-gloss"); if (!g || !w) return;
    glossWord = w; glossOpen = !!pinned;
    const row = w.closest(".sg-row"), i = +row.dataset.i, word = w.textContent;
    const n = w.dataset.n && book.notes.find((x) => x.id === w.dataset.n);
    const tr = trGet(word.toLowerCase()), line = lines()[i], ltr = trGet(line);
    const wait = `<span class="sg-dim">${esc(tx("translating"))}</span>`;
    const phHTML = w.dataset.pk != null ? `<div class="sg-g-ph"><small>${esc(tx("expression"))}</small><strong>${esc(line.slice(+w.dataset.ps, +w.dataset.pe))}</strong><span>${esc(phMeaning(+w.dataset.pk))}</span></div>` : "";
    row.querySelectorAll(".w.ph-on").forEach((x) => x.classList.remove("ph-on"));
    if (w.dataset.pk != null) row.querySelectorAll(`.w[data-ps="${w.dataset.ps}"]`).forEach((x) => x.classList.add("ph-on"));
    g.innerHTML = `${phHTML}<div class="sg-g-top"><strong>${esc(word)}</strong><span class="sg-g-tr">${tr != null ? esc(tr || "—") : wait}</span></div>
      <div class="sg-g-line"><small>${esc(tx("lineMeans"))}</small><span>${ltr != null ? esc(ltr || "—") : wait}</span></div>
      ${n && n.text ? `<div class="sg-g-note k-${n.kind}"><small>${esc(tx("teacher"))} · ${esc(tx("kinds")[n.kind])}</small>${esc(n.text)}</div>` : ""}
      <div class="sg-g-acts">
        ${T(i) != null ? `<button type="button" data-sg="g-play">${svg(IC.play)}${esc(tx("playLine"))}</button>` : ""}
        <button type="button" data-sg="g-tr">${svg(IC.tr)}${esc(tx("trUnder"))}</button>
        <button type="button" data-sg="g-note">${svg(IC.plus)}${esc(tx("addNote"))}</button>
      </div>`;
    g.dataset.i = i; g.dataset.o = w.dataset.o; g.dataset.len = word.length;
    g.hidden = false;
    const r = w.getBoundingClientRect(), gw = g.offsetWidth, gh = g.offsetHeight;
    g.style.left = `${Math.min(innerWidth - gw - 8, Math.max(8, r.left + r.width / 2 - gw / 2))}px`;
    // Above the word if it fits below the sticky menu; otherwise below it, without going under the player
    const bar = $(".sg-bar2"), pl = $(".sg-player"), topMin = Math.max(70, bar ? bar.getBoundingClientRect().bottom : 0) + 8;
    const botMax = (pl ? pl.getBoundingClientRect().top : innerHeight) - 8;
    let top = r.top - gh - 8 >= topMin ? r.top - gh - 8 : r.bottom + 8;
    if (top + gh > botMax) top = Math.max(topMin, botMax - gh);
    g.style.top = `${top}px`;
    if (tr == null) translate(word.toLowerCase()).then((v) => { if (glossWord === w && !g.hidden) { const s = g.querySelector(".sg-g-tr"); if (s) s.textContent = v || "—"; } });
    if (ltr == null) translate(line).then((v) => { if (glossWord === w && !g.hidden) { const s = g.querySelector(".sg-g-line span"); if (s) s.textContent = v || "—"; } });
  }
  function hideGloss(force) { const g = $(".sg-gloss"); if (g && (force || !glossOpen)) { g.hidden = true; glossOpen = false; glossWord = null; host && host.querySelectorAll(".w.ph-on").forEach((x) => x.classList.remove("ph-on")); } }

  // ——— Export / import ———
  function exportBook() {
    const data = { type: "yeb-song-notebook", song: song.id, title: song.title, lyrics: book.lyrics, times: book.times, notes: book.notes, src: book.src, offset: book.offset || 0 };
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    a.download = `notebook-${song.id}.json`; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  function importFile(file) {
    const rd = new FileReader();
    rd.onload = () => {
      let d; try { d = JSON.parse(rd.result); } catch (e) { d = null; }
      if (!d || d.type !== "yeb-song-notebook" || typeof d.lyrics !== "string") { toast(tx("importErr")); return; }
      if (d.song !== song.id && !confirm(tx("otherSong")(d.title || d.song))) return;
      book = { lyrics: d.lyrics, times: d.times && typeof d.times === "object" ? d.times : {}, notes: Array.isArray(d.notes) ? d.notes.filter((n) => n && n.id && KINDS.includes(n.kind)) : [], src: d.src || "own", offset: +d.offset || 0 };
      editing = false; prac = null; save(true); renderMain(); armStop(); toast(tx("imported"));
    };
    rd.readAsText(file);
  }

  // ——— Events (attached once) ———
  let wired = false;
  function wire() {
    if (wired) return; wired = true;
    document.addEventListener("click", (e) => {
      if (!host || !host.contains(e.target)) { if (menu && host && !e.target.closest(".sg-more-w")) { menu = false; renderMenu(); } return; }
      if (menu && !e.target.closest(".sg-more-w")) { menu = false; renderMenu(); }
      if (!e.target.closest(".sg-gloss") && !e.target.closest(".sg-line .w")) hideGloss(true);
      const b = e.target.closest("[data-sg]");
      const act = b && b.dataset.sg;
      if (!act) {
        if (!getSelection().isCollapsed) return;
        const w = e.target.closest(".sg-line .w");
        // Touch: tapping a word opens its gloss; mouse: the gloss shows on hover and a click plays the line
        if (w && lastPointer === "touch") { showGloss(w, true); return; }
        const line = e.target.closest(".sg-line");
        if (line) {
          const i = +line.dataset.i;
          if (syncing) stamp(i);
          else if (T(i) != null) { segEnd = null; seek(T(i), true); setCur(i); if (loopIdx != null) loopIdx = i; }
        }
        return;
      }
      const row = b.closest(".sg-row"), noteEl = b.closest(".sg-note"), q = prac && b.dataset.q != null ? +b.dataset.q : null;
      const g = $(".sg-gloss");
      switch (act) {
        case "open": song = SONGS.find((s) => s.id === b.dataset.id) || null; book = song ? load(song.id) : blank(); editing = false; setView("lyrics"); prac = null; lrcState = ""; openTr.clear(); renderAll(); scrollTo({ top: host.getBoundingClientRect().top + scrollY - 70 }); opts.onNav && opts.onNav(song && song.id); break;
        case "lvl": lvFilter = b.dataset.v; try { localStorage.setItem("yeb-sg-level", lvFilter); } catch (e) {} renderAll(); break;
        case "back": song = null; renderAll(); opts.onNav && opts.onNav(null); break;
        case "exercises": opts.onExercises && opts.onExercises(song.practice); break;
        case "view": setView(b.dataset.v); renderMain(); if (view !== "lyrics") { const bar = $(".sg-bar2"); if (bar && bar.getBoundingClientRect().top < 0) bar.scrollIntoView({ block: "start" }); } break;
        case "tr": showTr = !showTr; prefs(); renderMain(); break;
        case "notes": showNotes = !showNotes; prefs(); renderMain(); break;
        case "menu": menu = !menu; renderMenu(); break;
        case "off": book.offset = Math.round(((book.offset || 0) + +b.dataset.d) * 10) / 10; save(); menu = true; renderMenu(); renderMain(); armStop(); break;
        case "edit": menu = false; renderMenu(); editing = true; view = "lyrics"; syncing = false; renderMain(); { const ta = $(".sg-ta"); if (ta) ta.focus(); } break;
        case "cancel-edit": editing = false; renderMain(); break;
        case "auto": menu = false; book.lyrics = ""; book.times = {}; book.src = ""; prac = null; save(true); renderMenu(); fetchLRC(); break;
        case "retry": fetchLRC(); break;
        case "save-lyrics": {
          const v = ($(".sg-ta") || {}).value || "";
          if (/\[\d+:\d+/.test(v)) { const p = parseLRC(v); book.lyrics = p.lyrics; book.times = p.times; }
          else { book.lyrics = v.replace(/\r/g, "").replace(/\n{3,}/g, "\n\n").trim(); book.times = {}; }
          book.src = "own"; book.notes = []; book.offset = 0; editing = false; prac = null; save(true); renderMain(); renderMenu(); toast(tx("saved"));
          if (!timed().length && book.lyrics.trim()) { syncing = true; syncPtr = lyricIdx()[0]; syncHist = []; renderMain(); }
          break;
        }
        case "sync":
          menu = false; renderMenu();
          if (!book.lyrics.trim()) break;
          syncing = !syncing;
          if (syncing) { view = "lyrics"; const li = lyricIdx(); syncPtr = li[0]; syncHist = []; }
          renderMain(); break;
        case "mark": stamp(syncPtr); break;
        case "unmark": unstamp(); break;
        case "export": menu = false; renderMenu(); exportBook(); break;
        case "import": menu = false; renderMenu(); $(".sg-file").click(); break;
        case "trline": { const i = +row.dataset.i; if (openTr.has(i)) openTr.delete(i); else openTr.add(i); const tmp = document.createElement("div"); tmp.innerHTML = lineHTML(lines()[i], i); row.replaceWith(tmp.firstElementChild); fillTranslations(); break; }
        case "addline": addNote(+row.dataset.i, 0, (lines()[+row.dataset.i] || "").length, "note"); break;
        case "mk": if (selInfo) { const s = selInfo; getSelection().removeAllRanges(); $(".sg-tool-pop").hidden = true; addNote(s.line, s.start, s.end, b.dataset.k); } break;
        case "kind": {
          const n = book.notes.find((x) => x.id === noteEl.dataset.n); if (!n) break;
          n.kind = KINDS[(KINDS.indexOf(n.kind) + 1) % KINDS.length]; save();
          noteEl.className = `sg-note k-${n.kind}`; b.textContent = tx("kinds")[n.kind];
          host.querySelectorAll(`.w[data-n="${n.id}"]`).forEach((w) => { w.className = `w hl k-${n.kind}`; });
          break;
        }
        case "del": book.notes = book.notes.filter((x) => x.id !== noteEl.dataset.n); save(); renderMain(); break;
        case "g-play": playSegment(+g.dataset.i); hideGloss(true); break;
        case "g-tr": { const i = +g.dataset.i; openTr.add(i); hideGloss(true); const r2 = host.querySelector(`.sg-row[data-i="${i}"]`); if (r2) { const tmp = document.createElement("div"); tmp.innerHTML = lineHTML(lines()[i], i); r2.replaceWith(tmp.firstElementChild); } fillTranslations(); break; }
        case "g-note": { const i = +g.dataset.i, o = +g.dataset.o, len = +g.dataset.len; hideGloss(true); addNote(i, o, o + len, "vocab"); break; }
        // Practice
        case "seg": playSegment(+b.dataset.i); break;
        case "round": newRound(); renderMain(); break;
        case "cz-check": {
          const it = prac.cloze[q], inp = host.querySelector(`.sg-pq[data-q="${q}"] .sg-gapin`), v = norm(inp ? inp.value : "");
          const want = norm(it.word);
          it.tries++;
          if (v === want) { it.done = true; it.msg = tx("ok"); answered(true); }
          else if (v && lev(v, want) <= 2) it.msg = tx("close");
          else if (it.tries >= 3) { it.done = true; it.revealed = true; it.msg = tx("answerIs")(it.word); answered(false); }
          else it.msg = tx("again");
          renderPracticePart("cloze");
          if (!it.done) { const ni = host.querySelector(`.sg-pq[data-q="${q}"] .sg-gapin`); if (ni) { ni.value = inp ? inp.value : ""; ni.focus(); } }
          break;
        }
        case "tw": {
          const x = prac.table.words[q];
          if (x.real && (x.picked || prac.table.show)) { showTwTip(q); if (x.at[0] != null) playSegment(x.at[0]); break; }
          if (x.picked) break;
          x.picked = true; answered(x.real); if (x.real) prac.table.tip = q; renderPracticePart("table"); break;
        }
        case "tw-play": playSegment(+b.dataset.i); break;
        case "tw-show": prac.table.show = true; renderPracticePart("table"); break;
        case "heard": prac.heard[q].pick = +b.dataset.o; answered(prac.heard[q].pick === prac.heard[q].i); renderPracticePart("heard"); break;
        case "ppart": {
          prac.part = b.dataset.p; renderMain();
          centerPnav();
          if (b.dataset.top) { const ps = $(".sg-prac"); if (ps) scrollTo({ top: ps.getBoundingClientRect().top + scrollY - 130, behavior: "smooth" }); }
          break;
        }
        case "hw": {
          const it = prac.hunt[q], n = +b.dataset.n; if (it.done || it.hits.includes(n) || it.bad.includes(n)) break;
          const tk = tokens(lines()[it.i]);
          if (HUNT[it.c].t(tk[n].w)) it.hits.push(n); else it.bad.push(n);
          const need = tk.filter((t) => HUNT[it.c].t(t.w)).length;
          if (it.hits.length === need) { it.done = true; it.ok = it.bad.length === 0; answered(it.ok); }
          renderPracticePart("hunt"); break;
        }
        case "hw-give": { const it = prac.hunt[q]; if (it.done) break; it.done = true; it.gave = true; it.ok = false; answered(false); renderPracticePart("hunt"); break; }
        case "nx": { const it = prac.listen[q]; if (it.pick != null) break; it.pick = +b.dataset.o; it.done = true; it.ok = it.pick === it.j; answered(it.ok); renderPracticePart("listen"); break; }
        case "dict-check": {
          const it = prac.listen[q], ta = host.querySelector(`.sg-dict[data-q="${q}"]`); if (ta) it.val = ta.value;
          if (!it.val.trim()) break;
          it.tries++; it.res = dictCheck(lines()[it.i], it.val);
          if (it.res.perfect) { it.done = true; it.ok = true; answered(true); }
          else if (it.tries >= 3) { it.done = true; it.ok = false; answered(false); }
          renderPracticePart("listen");
          if (!it.done) { const t2 = host.querySelector(`.sg-dict[data-q="${q}"]`); if (t2) { t2.focus(); t2.setSelectionRange(t2.value.length, t2.value.length); } }
          break;
        }
        case "er": {
          const it = prac.listen[q], n = +b.dataset.n; if (it.done || it.picks.includes(n)) break;
          if (n === it.nth) { it.done = true; it.ok = it.picks.length === 0; it.msg = it.ok ? tx("ok") : tx("pErrFound"); answered(it.ok); }
          else { it.picks.push(n); it.msg = tx("pErrNo"); if (it.picks.length >= 3) { it.done = true; it.ok = false; it.msg = tx("pErrWas")(it.wrong, it.right); answered(false); } }
          renderPracticePart("listen"); break;
        }
        case "mt": {
          const m = prac.match, side = b.dataset.side, k = +b.dataset.k;
          if (m.pairs[k].done) break;
          m.wrong = null;
          if (!m.sel || m.sel.side === side) { m.sel = { side, k }; renderPracticePart("match"); break; }
          const a2 = m.sel.k; m.sel = null;
          if (a2 === k) { m.pairs[k].done = true; answered(!m.pairs[k].miss); renderPracticePart("match"); }
          else {
            m.pairs[side === "en" ? k : a2].miss++;
            m.wrong = side === "en" ? { en: k, es: a2 } : { en: a2, es: k };
            renderPracticePart("match");
            clearTimeout(m.t); m.t = setTimeout(() => { if (prac && prac.match === m) { m.wrong = null; renderPracticePart("match"); } }, 700);
          }
          break;
        }
        case "phrase": prac.phrase[q].pick = +b.dataset.o; answered(prac.phrase[q].pick === prac.phrase[q].k); renderPracticePart("phrase"); break;
        case "mean": prac.mean[q].pick = +b.dataset.o; answered(prac.mean[q].pick === prac.mean[q].i); renderPracticePart("mean"); break;
        case "ord-pick": case "ord-back": {
          const it = prac.order[q];
          if (act === "ord-pick") it.picked.push(+b.dataset.w); else it.picked.splice(+b.dataset.p, 1);
          it.msg = "";
          if (it.picked.length === it.words.length) {
            const got = norm(it.picked.map((w) => it.words[w]).join(" ")), want = norm(it.words.join(" "));
            if (got === want) { it.done = true; it.msg = tx("ok"); answered(true); } else { it.tries = (it.tries || 0) + 1; if (it.tries >= 3) { it.done = true; it.revealed = true; it.picked = it.words.map((x, k) => k); it.msg = tx("answerIs")(it.words.join(" ")); answered(false); } else it.msg = tx("again"); }
          }
          renderPracticePart("order"); break;
        }
        // Player
        case "pp": togglePlay(); break;
        case "pline": stepLine(-1); break;
        case "nline": stepLine(1); break;
        case "rate": rate = rate === 1 ? 0.75 : rate === 0.75 ? 0.5 : 1; b.textContent = `${rate}×`; if (ready) player.setPlaybackRate(rate); break;
        case "lp": linePause = !linePause; prefs(); b.setAttribute("aria-pressed", linePause); armStop(); toast(tx("linePause") + (linePause ? " ✓" : " ✗")); break;
        case "loop": loopIdx = loopIdx == null ? (lineAt(now()) >= 0 ? lineAt(now()) : null) : null; b.setAttribute("aria-pressed", loopIdx != null); toast(tx("loop") + (loopIdx != null ? " ✓" : " ✗")); break;
        case "follow": {
          follow = !follow; prefs(); b.setAttribute("aria-checked", follow); toast(tx(follow ? "followOn" : "followOff"));
          if (!follow) { host.querySelectorAll(".sg-row.on, .sg-row.past").forEach((r) => r.classList.remove("on", "past")); host.querySelectorAll(".w.sung").forEach((w) => w.classList.remove("sung")); }
          cur = -2; onTick(); break;
        }
      }
    });
    // Press Enter in a gap = check
    document.addEventListener("keydown", (e) => {
      if (!host || !e.target.classList || !e.target.classList.contains("sg-gapin") || e.key !== "Enter") return;
      e.preventDefault(); const q = e.target.closest(".sg-pq").dataset.q; const b = host.querySelector(`[data-sg="cz-check"][data-q="${q}"]`); if (b) b.click();
    }, true);
    let lastPointer = "mouse";
    document.addEventListener("pointerdown", (e) => { lastPointer = e.pointerType || "mouse"; }, true);
    // Hover a word (mouse): its gloss
    document.addEventListener("mouseover", (e) => {
      if (!song || !host || lastPointer === "touch") return;
      const w = e.target.closest && e.target.closest(".sg-line .w");
      if (w && host.contains(w)) { clearTimeout(glossT); glossT = setTimeout(() => { if (getSelection().isCollapsed && !syncing) showGloss(w, false); }, 260); }
      else if (!e.target.closest || !e.target.closest(".sg-gloss")) { clearTimeout(glossT); glossT = setTimeout(() => hideGloss(false), 200); }
    });
    document.addEventListener("mouseover", (e) => {
      const c = e.target.closest && e.target.closest(".sg-tw.ok, .sg-tw.miss");
      if (c && host && host.contains(c)) showTwTip(+c.dataset.q);
    });
    document.addEventListener("focusin", (e) => {
      const c = e.target.closest && e.target.closest(".sg-tw.ok, .sg-tw.miss");
      if (c && host && host.contains(c)) showTwTip(+c.dataset.q);
    });
    let twResize; window.addEventListener("resize", () => { clearTimeout(twResize); twResize = setTimeout(() => { layoutTable(); if (host && view === "grammar") stickBelowBar(); }, 200); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (prac && prac.table && !prac.table.picked) layoutTable(true); });
    document.addEventListener("input", (e) => {
      if (host && e.target.classList && e.target.classList.contains("sg-dict") && prac && prac.listen) { const it = prac.listen[+e.target.dataset.q]; if (it) it.val = e.target.value; }
    });
    document.addEventListener("keydown", (e) => {
      if (!host || !e.target.classList || !e.target.classList.contains("sg-dict") || e.key !== "Enter" || e.shiftKey) return;
      e.preventDefault(); const b = host.querySelector(`[data-sg="dict-check"][data-q="${e.target.dataset.q}"]`); if (b) b.click();
    }, true);
    document.addEventListener("input", (e) => {
      if (!host || !host.contains(e.target) || !e.target.classList.contains("sg-ntext")) return;
      const n = book.notes.find((x) => x.id === e.target.closest(".sg-note").dataset.n);
      if (n) { n.text = e.target.innerText.replace(/\n+$/, ""); save(); }
    });
    document.addEventListener("change", (e) => {
      if (host && host.contains(e.target) && e.target.classList.contains("sg-file") && e.target.files[0]) { importFile(e.target.files[0]); e.target.value = ""; }
    });
    // Progress bar: click or drag
    document.addEventListener("pointerdown", (e) => {
      const bar = e.target.closest && e.target.closest(".sg-prog"); if (!bar || !host || !host.contains(bar)) return;
      dragging = true; bar.setPointerCapture(e.pointerId); progTo(e);
      const mv = (ev) => progTo(ev), up = (ev) => { dragging = false; const t = progTo(ev); if (t != null) { segEnd = null; seek(t); } bar.removeEventListener("pointermove", mv); bar.removeEventListener("pointerup", up); };
      bar.addEventListener("pointermove", mv); bar.addEventListener("pointerup", up);
    });
    document.addEventListener("paste", (e) => {
      if (!host || !e.target.closest || !e.target.closest(".sg-ntext")) return;
      e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData || window.clipboardData).getData("text"));
    });
    let selT = 0;
    document.addEventListener("selectionchange", () => { if (!song || !host || !host.isConnected) return; clearTimeout(selT); selT = setTimeout(showPop, 220); });
    // Only the person scrolling closes the gloss (not the lyrics following the song)
    ["wheel", "touchmove"].forEach((ev) => addEventListener(ev, () => { if (song && $(".sg-gloss") && !$(".sg-gloss").hidden) hideGloss(true); }, { passive: true }));
    document.addEventListener("keydown", (e) => {
      if (!song || !host || !host.isConnected) return;
      const a = e.target;
      if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) { if (e.key === "Escape") a.blur(); return; }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      if (k === " ") { if (a && a.tagName === "BUTTON") return; e.preventDefault(); togglePlay(); }
      else if (k === "ArrowLeft") { e.preventDefault(); segEnd = null; seek(now() - 5); }
      else if (k === "ArrowRight") { e.preventDefault(); segEnd = null; seek(now() + 5); }
      else if (k === "ArrowUp") { e.preventDefault(); stepLine(-1); }
      else if (k === "ArrowDown") { e.preventDefault(); stepLine(1); }
      else if (k === "Enter" && syncing) { e.preventDefault(); stamp(syncPtr); }
      else if (k === "Backspace" && syncing) { e.preventDefault(); unstamp(); }
      else if (k === "Escape") { if (syncing) { syncing = false; renderMain(); } hideGloss(true); }
      else if (k === "p" || k === "P") { const b = $('[data-sg="lp"]'); if (b) b.click(); }
      else if (k === "r" || k === "R") { const b = $('[data-sg="loop"]'); if (b) b.click(); }
    });
  }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 3) return 9;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }

  window.YEB_SONGS_UI = {
    has: () => SONGS.length > 0,
    tab: () => tx("tab"),
    exists: (id) => SONGS.some((s) => s.id === id),
    index: () => SONGS.map((s) => ({ id: s.id, title: s.title, artist: s.artist, level: s.level, focus: L(s.focus), about: L(s.about) })),
    mount(el, o) {
      wire();
      host = el; opts = o || {}; uid = opts.uid || "guest"; store = opts.store || null; readPrefs();
      song = SONGS.find((s) => s.id === opts.songId) || null;
      book = song ? load(song.id) : blank(); editing = false; prac = null; lrcState = ""; menu = false; openTr.clear();
      view = ["lyrics", "practice", "grammar"].includes(opts.view) && song && (opts.view !== "grammar" || song.practice) ? opts.view : "lyrics";
      renderAll();
      if (view === "grammar") { stickBelowBar(); opts.onGrammarShown && opts.onGrammarShown(); }
    },
    unmount() { destroyPlayer(); host = null; song = null; document.documentElement.classList.remove("sg-open"); const g = document.querySelector(".sg-gloss"); if (g) g.hidden = true; }
  };
})();
