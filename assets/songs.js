/*
  Canciones (#canciones): lista de canciones, cuaderno de la canción y reproductor fijo.

  · Cuaderno: la letra (la pega cada persona; no se publica), notas sobre palabras o frases
    (vocabulario, gramática / tiempo, expresión, pronunciación, cultura, nota libre) y el tiempo
    de inicio de cada línea. Selecciona texto en la letra → elige el tipo de nota → escribe.
    Todo se guarda en el navegador; «Exportar» / «Importar» pasa el cuaderno a otra persona.
  · Sincronizar: con la canción sonando, toca «Marcar» (o Enter) cuando empieza cada línea.
    También acepta letras en formato LRC ([01:23.45] línea).
  · Reproductor fijo abajo: play / pausa, ±5 s, línea anterior / siguiente, velocidad,
    «Pausa por línea» (se detiene al final de cada línea), repetir línea y seguir la letra.
    Teclado: espacio, ← →, ↑ ↓, P (pausa por línea), R (repetir línea), Enter (marcar al sincronizar).
  Datos de las canciones: data/songs.js. Ejercicios: data/exercises-songs.js.
*/
(function () {
  "use strict";
  const SONGS = window.YEB_SONGS || [];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const isEN = () => !(window.YEB_I18N && window.YEB_I18N.lang === "es");
  const L = (o) => (o && typeof o === "object" && !Array.isArray(o) ? (isEN() ? o.en : o.es) : Array.isArray(o) ? (isEN() ? o[1] : o[0]) : o) || "";
  const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

  const TXT = {
    en: {
      tab: "Songs", title: "Learn with songs", intro: "Choose a song: listen with the lyrics, pause line by line, take notes on every word and practice the grammar.",
      back: "All songs", exercises: "Exercises", editLyrics: "Edit lyrics", sync: "Sync lines", exportB: "Export notebook", importB: "Import notebook",
      notesOn: "Notes", follow: "Follow lyrics", guide: "How to use this song in class", before: "Before listening", whileL: "While listening", after: "After listening",
      noLyricsT: "Add the lyrics to start your notebook",
      noLyrics: "Song lyrics have copyright, so they aren't published on this site. Paste them here (from the official lyric video or a lyrics website): they stay on this device, with your notes. If your teacher sent you a notebook file, import it.",
      findLyrics: "Find the lyrics", pastePh: "Paste the lyrics here, one line per line.\nSection names in brackets work too: [Chorus]\nLRC lines with times also work: [00:12.50] …",
      save: "Save", cancel: "Cancel", lyricsSaved: "Lyrics saved.",
      editWarn: "Notes and times stay with the lines that don't change.",
      selectHint: "Tip: select words in the lyrics to add a note. Tap a line to play it.",
      kinds: { vocab: "Vocabulary", grammar: "Grammar / tense", phrase: "Expression", pron: "Pronunciation", culture: "Culture", note: "Note" },
      notePh: "Explain it here…", del: "Delete note", addLineNote: "Add a note to this line",
      syncOn: "Sync: play the song and tap «Mark» (or press Enter) when each highlighted line starts.", mark: "Mark", undoMark: "Undo", done: "Done",
      syncDone: "All lines have a time.", needTimes: "Sync the lines to follow the lyrics and pause line by line.",
      play: "Play", pause: "Pause", back5: "Back 5 s", fwd5: "Forward 5 s", prevLine: "Previous line", nextLine: "Next line", speed: "Speed",
      linePause: "Pause each line", loop: "Repeat line", ytError: "This video can't play here.", openYT: "Open on YouTube",
      imported: "Notebook imported.", importErr: "That file isn't a song notebook.", otherSong: (t) => `This notebook is for «${t}». Import it anyway?`,
      replaceQ: "Replace your lyrics, notes and times with the ones in the file?",
      stats: (n, t) => `${n} notes · ${t ? "synced" : "not synced"}`, empty: "No lyrics yet", keys: "Keys: Space play/pause · ← → 5 s · ↑ ↓ line · P pause each line · R repeat",
      focus: "Focus", level: "Level"
    },
    es: {
      tab: "Canciones", title: "Aprende con canciones", intro: "Elige una canción: escúchala con la letra, pausa línea por línea, toma notas de cada palabra y practica la gramática.",
      back: "Todas las canciones", exercises: "Ejercicios", editLyrics: "Editar letra", sync: "Sincronizar", exportB: "Exportar cuaderno", importB: "Importar cuaderno",
      notesOn: "Notas", follow: "Seguir la letra", guide: "Cómo usar esta canción en clase", before: "Antes de escuchar", whileL: "Mientras escuchas", after: "Después de escuchar",
      noLyricsT: "Agrega la letra para empezar tu cuaderno",
      noLyrics: "Las letras de canciones tienen derechos de autor, así que no se publican en esta página. Pégala aquí (del video oficial con letra o de una página de letras): queda guardada en este dispositivo, con tus notas. Si tu profesor te mandó un archivo de cuaderno, impórtalo.",
      findLyrics: "Buscar la letra", pastePh: "Pega la letra aquí, una línea por renglón.\nTambién sirven secciones entre corchetes: [Chorus]\nY líneas LRC con tiempo: [00:12.50] …",
      save: "Guardar", cancel: "Cancelar", lyricsSaved: "Letra guardada.",
      editWarn: "Las notas y los tiempos se quedan en las líneas que no cambies.",
      selectHint: "Tip: selecciona palabras de la letra para agregar una nota. Toca una línea para reproducirla.",
      kinds: { vocab: "Vocabulario", grammar: "Gramática / tiempo", phrase: "Expresión", pron: "Pronunciación", culture: "Cultura", note: "Nota" },
      notePh: "Explícalo aquí…", del: "Borrar nota", addLineNote: "Agregar una nota a esta línea",
      syncOn: "Sincronizar: reproduce la canción y toca «Marcar» (o Enter) cuando empiece cada línea resaltada.", mark: "Marcar", undoMark: "Deshacer", done: "Listo",
      syncDone: "Todas las líneas tienen tiempo.", needTimes: "Sincroniza las líneas para seguir la letra y pausar línea por línea.",
      play: "Reproducir", pause: "Pausar", back5: "Atrás 5 s", fwd5: "Adelante 5 s", prevLine: "Línea anterior", nextLine: "Línea siguiente", speed: "Velocidad",
      linePause: "Pausa por línea", loop: "Repetir línea", ytError: "Este video no se puede reproducir aquí.", openYT: "Abrir en YouTube",
      imported: "Cuaderno importado.", importErr: "Ese archivo no es un cuaderno de canción.", otherSong: (t) => `Este cuaderno es de «${t}». ¿Importarlo igual?`,
      replaceQ: "¿Reemplazar tu letra, notas y tiempos por los del archivo?",
      stats: (n, t) => `${n} notas · ${t ? "sincronizada" : "sin sincronizar"}`, empty: "Sin letra todavía", keys: "Teclas: Espacio reproducir/pausar · ← → 5 s · ↑ ↓ línea · P pausa por línea · R repetir",
      focus: "Enfoque", level: "Nivel"
    }
  };
  const tx = (k) => TXT[isEN() ? "en" : "es"][k];
  const KINDS = ["vocab", "grammar", "phrase", "pron", "culture", "note"];

  // ——— Storage: one notebook per person and song ———
  let uid = "guest";
  const key = (id) => `yeb-song:${uid}:${id}`;
  const blank = () => ({ lyrics: "", times: {}, notes: [] });
  function load(id) {
    try { const d = JSON.parse(localStorage.getItem(key(id)) || "null"); return d && typeof d.lyrics === "string" ? { ...blank(), ...d } : blank(); } catch (e) { return blank(); }
  }
  let saveT = 0;
  function save(now) {
    clearTimeout(saveT);
    const run = () => { try { localStorage.setItem(key(song.id), JSON.stringify(book)); } catch (e) {} };
    if (now) run(); else saveT = setTimeout(run, 300);
  }

  // ——— Lyrics: lines, sections and LRC times ———
  const isSection = (s) => /^\s*[\[(][^\])]*[\])]\s*$/.test(s) && !/^\s*\[\d+:\d/.test(s);
  function parseLRC(text) {
    const times = {}, out = [];
    text.replace(/\r/g, "").split("\n").forEach((raw) => {
      const m = raw.match(/^\s*\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)$/);
      if (m) { times[out.length] = +m[1] * 60 + +m[2]; out.push(m[3]); } else if (!/^\s*\[(ar|ti|al|by|length|offset):/i.test(raw)) out.push(raw);
    });
    return { lyrics: out.join("\n"), times };
  }
  const lines = () => book.lyrics.replace(/\r/g, "").split("\n");
  const lyricIdx = () => lines().map((s, i) => (s.trim() && !isSection(s) ? i : -1)).filter((i) => i >= 0);
  const timed = () => Object.keys(book.times).map(Number).filter((i) => book.times[i] != null).sort((a, b) => book.times[a] - book.times[b]);

  // Keep notes and times on the lines that didn't change when the lyrics are edited
  function remap(oldText, newText) {
    const a = oldText.split("\n"), b = newText.split("\n"), used = new Set(), map = {};
    a.forEach((s, i) => {
      if (!s.trim()) return;
      let j = b.findIndex((x, k) => !used.has(k) && x === s && Math.abs(k - i) < 40);
      if (j < 0) j = b.findIndex((x, k) => !used.has(k) && x === s);
      if (j >= 0) { used.add(j); map[i] = j; }
    });
    const times = {};
    Object.keys(book.times).forEach((i) => { if (map[i] != null) times[map[i]] = book.times[i]; });
    book.times = times;
    book.notes = book.notes.filter((n) => map[n.line] != null).map((n) => ({ ...n, line: map[n.line] }));
  }

  // ——— State ———
  let song = null, book = blank(), host = null, opts = {};
  let player = null, ready = false, tick = 0, cur = -1, stopAt = null, loopIdx = null;
  let linePause = false, follow = true, showNotes = true, syncing = false, syncPtr = 0, syncHist = [], editing = false;
  try { const p = JSON.parse(localStorage.getItem("yeb-song-prefs") || "{}"); linePause = !!p.linePause; follow = p.follow !== false; showNotes = p.showNotes !== false; } catch (e) {}
  const prefs = () => { try { localStorage.setItem("yeb-song-prefs", JSON.stringify({ linePause, follow, showNotes })); } catch (e) {} };

  // ——— List ———
  function listHTML() {
    return `<div class="sg-list-head"><h2>${esc(tx("title"))}</h2><p>${esc(tx("intro"))}</p></div>
      <div class="sg-grid">${SONGS.map((s) => {
        const b = load(s.id), n = b.notes.length, syncedNow = Object.keys(b.times).length > 0;
        return `<button type="button" class="sg-card" data-sg="open" data-id="${esc(s.id)}">
          <span class="sg-thumb"><img src="https://i.ytimg.com/vi/${esc(s.yt)}/hqdefault.jpg" alt="" loading="lazy"><span class="sg-play-ico">${svg("M8 5v14l11-7z")}</span></span>
          <span class="sg-card-txt">
            <strong>${esc(s.title)}</strong><span class="sg-artist">${esc(s.artist)} · ${esc(s.year)}</span>
            <span class="sg-focus"><span class="level-pill">${esc(s.level)}</span> ${esc(L(s.focus))}</span>
            <span class="sg-stat">${esc(b.lyrics.trim() ? tx("stats")(n, syncedNow) : tx("empty"))}</span>
          </span>
        </button>`;
      }).join("")}</div>`;
  }

  // ——— Song page ———
  function lineHTML(s, i) {
    const notes = book.notes.filter((n) => n.line === i).sort((a, b) => a.start - b.start);
    // Highlighted spans (overlaps are skipped)
    let html = "", pos = 0;
    notes.filter((n) => n.end > n.start).forEach((n) => {
      if (n.start < pos || n.end > s.length) return;
      html += esc(s.slice(pos, n.start)) + `<mark class="sg-hl k-${n.kind}" data-n="${n.id}">${esc(s.slice(n.start, n.end))}</mark>`;
      pos = n.end;
    });
    html += esc(s.slice(pos));
    const t = book.times[i];
    return `<div class="sg-row${i === cur ? " on" : ""}${syncing && i === syncPtr ? " ptr" : ""}" data-i="${i}">
      <button type="button" class="sg-time${t != null ? " has" : ""}" data-sg="seek" tabindex="-1">${t != null ? fmt(t) : "·"}</button>
      <div class="sg-line" data-i="${i}">${html}</div>
      <button type="button" class="sg-addn" data-sg="addline" title="${esc(tx("addLineNote"))}" aria-label="${esc(tx("addLineNote"))}">${svg("M12 5v14M5 12h14")}</button>
      <div class="sg-notes">${notes.map(noteHTML).join("")}</div>
    </div>`;
  }
  function noteHTML(n) {
    const s = lines()[n.line] || "", q = n.end > n.start ? s.slice(n.start, n.end) : "";
    return `<div class="sg-note k-${n.kind}" data-n="${n.id}">
      <div class="sg-note-top"><button type="button" class="sg-kind" data-sg="kind">${esc(tx("kinds")[n.kind])}</button>${q && q.length < s.length ? `<span class="sg-q">${esc(q)}</span>` : ""}
      <button type="button" class="sg-del" data-sg="del" title="${esc(tx("del"))}" aria-label="${esc(tx("del"))}">${svg("M18 6 6 18M6 6l12 12")}</button></div>
      <div class="sg-ntext" contenteditable="true" spellcheck="true" data-ph="${esc(tx("notePh"))}">${esc(n.text || "")}</div>
    </div>`;
  }
  function bookHTML() {
    if (editing || !book.lyrics.trim()) {
      const first = !book.lyrics.trim();
      const q = encodeURIComponent(`${song.title} ${song.artist} lyrics`);
      return `<div class="sg-paper sg-edit">
        ${first ? `<h3>${esc(tx("noLyricsT"))}</h3><p class="sg-muted">${esc(tx("noLyrics"))}</p>
        <div class="sg-edit-links"><a class="link-go" href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener">${svg("M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4")}${esc(tx("findLyrics"))}</a>
        <button type="button" class="link-go" data-sg="import">${svg("M12 3v12M7 10l5 5 5-5M5 21h14")}${esc(tx("importB"))}</button></div>` : `<p class="sg-muted">${esc(tx("editWarn"))}</p>`}
        <textarea class="sg-ta" rows="16" placeholder="${esc(tx("pastePh"))}" spellcheck="false">${esc(book.lyrics)}</textarea>
        <div class="sg-edit-btns"><button type="button" class="check-btn" data-sg="save-lyrics">${esc(tx("save"))}</button>${first ? "" : `<button type="button" class="sg-ghost" data-sg="cancel-edit">${esc(tx("cancel"))}</button>`}</div>
      </div>`;
    }
    const ls = lines();
    return `<div class="sg-paper${showNotes ? "" : " no-notes"}">
      ${syncing ? `<div class="sg-syncbar"><span>${esc(tx("syncOn"))}</span><button type="button" class="check-btn" data-sg="mark">${esc(tx("mark"))}</button><button type="button" class="sg-ghost" data-sg="unmark">${esc(tx("undoMark"))}</button><button type="button" class="sg-ghost" data-sg="sync">${esc(tx("done"))}</button></div>`
        : !timed().length ? `<p class="sg-tip">${esc(tx("needTimes"))} <button type="button" class="sg-link" data-sg="sync">${esc(tx("sync"))}</button></p>` : `<p class="sg-tip">${esc(tx("selectHint"))}</p>`}
      ${ls.map((s, i) => (!s.trim() ? `<div class="sg-gap"></div>` : isSection(s) ? `<div class="sg-sec">${esc(s.trim().replace(/^[\[(]|[\])]$/g, ""))}</div>` : lineHTML(s, i))).join("")}
    </div>`;
  }
  function songHTML() {
    const s = song, tk = s.tasks || {};
    const list = (arr) => `<ul>${(arr || []).map((x) => `<li>${esc(L(x))}</li>`).join("")}</ul>`;
    const on = (v) => (v ? ' aria-pressed="true"' : ' aria-pressed="false"');
    return `<div class="sg-page">
      <button type="button" class="sg-back" data-sg="back">${svg("M15 18l-6-6 6-6")}${esc(tx("back"))}</button>
      <div class="sg-head">
        <img class="sg-cover" src="https://i.ytimg.com/vi/${esc(s.yt)}/mqdefault.jpg" alt="">
        <div class="sg-head-txt">
          <h2>${esc(s.title)}</h2><p class="sg-artist">${esc(s.artist)} · ${esc(s.year)}</p>
          <p class="sg-about">${esc(L(s.about))}</p>
          <p class="sg-focus"><span class="level-pill">${esc(s.level)}</span> <strong>${esc(tx("focus"))}:</strong> ${esc(L(s.focus))}</p>
        </div>
      </div>
      <div class="sg-tools">
        ${s.practice ? `<button type="button" class="sg-cta" data-sg="exercises">${svg("M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z")}${esc(tx("exercises"))}</button>` : ""}
        <button type="button" class="sg-tool" data-sg="edit">${svg("M4 6h16M4 12h16M4 18h10")}${esc(tx("editLyrics"))}</button>
        <button type="button" class="sg-tool" data-sg="sync"${on(syncing)}>${svg("M12 8v4l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z")}${esc(tx("sync"))}</button>
        <button type="button" class="sg-tool" data-sg="notes"${on(showNotes)}>${svg("M4 4h12l4 4v12H4zM8 12h8M8 16h5")}${esc(tx("notesOn"))}</button>
        <button type="button" class="sg-tool" data-sg="export">${svg("M12 15V3M7 8l5-5 5 5M5 21h14")}${esc(tx("exportB"))}</button>
        <button type="button" class="sg-tool" data-sg="import">${svg("M12 3v12M7 10l5 5 5-5M5 21h14")}${esc(tx("importB"))}</button>
      </div>
      <details class="sg-guide"><summary>${esc(tx("guide"))}</summary>
        <div class="sg-guide-grid"><div><h4>${esc(tx("before"))}</h4>${list(tk.before)}</div><div><h4>${esc(tx("whileL"))}</h4>${list(tk.while)}</div><div><h4>${esc(tx("after"))}</h4>${list(tk.after)}</div></div>
      </details>
      <div class="sg-book">${bookHTML()}</div>
      <p class="sg-keys">${esc(tx("keys"))}</p>
      <div class="sg-tool-pop" hidden>${KINDS.map((k) => `<button type="button" class="k-${k}" data-sg="mk" data-k="${k}">${esc(tx("kinds")[k])}</button>`).join("")}</div>
      <input type="file" class="sg-file" accept=".json,application/json" hidden>
      <div class="sg-player" role="region" aria-label="Player">
        <div class="sg-vid"><div id="sg-yt"></div><div class="sg-yterr" hidden><span>${esc(tx("ytError"))}</span><a href="https://www.youtube.com/watch?v=${esc(s.yt)}" target="_blank" rel="noopener">${esc(tx("openYT"))}</a></div></div>
        <div class="sg-ctl">
          <div class="sg-now">${esc(s.title)} · ${esc(s.artist)}</div>
          <div class="sg-bar"><span class="sg-t0">0:00</span><input type="range" class="sg-seek" min="0" max="1000" value="0" aria-label="Seek"><span class="sg-t1">0:00</span></div>
          <div class="sg-btns">
            <button type="button" data-sg="pline" title="${esc(tx("prevLine"))}" aria-label="${esc(tx("prevLine"))}">${svg("M6 5v14M18 6l-8 6 8 6z")}</button>
            <button type="button" data-sg="b5" title="${esc(tx("back5"))}" aria-label="${esc(tx("back5"))}">${svg("M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5")}<i>5</i></button>
            <button type="button" class="sg-pp" data-sg="pp" title="${esc(tx("play"))}" aria-label="${esc(tx("play"))}">${svg("M8 5v14l11-7z")}</button>
            <button type="button" data-sg="f5" title="${esc(tx("fwd5"))}" aria-label="${esc(tx("fwd5"))}">${svg("M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5")}<i>5</i></button>
            <button type="button" data-sg="nline" title="${esc(tx("nextLine"))}" aria-label="${esc(tx("nextLine"))}">${svg("M18 5v14M6 6l8 6-8 6z")}</button>
            <span class="sg-sep"></span>
            <select class="sg-speed" aria-label="${esc(tx("speed"))}" title="${esc(tx("speed"))}">${[0.5, 0.75, 1].map((v) => `<option value="${v}"${v === 1 ? " selected" : ""}>${v}×</option>`).join("")}</select>
            <button type="button" class="sg-tog" data-sg="lp"${on(linePause)} title="${esc(tx("linePause"))}">${svg("M9 6v12M15 6v12")}<span>${esc(tx("linePause"))}</span></button>
            <button type="button" class="sg-tog" data-sg="loop"${on(loopIdx != null)} title="${esc(tx("loop"))}">${svg("M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3")}<span>${esc(tx("loop"))}</span></button>
            <button type="button" class="sg-tog" data-sg="follow"${on(follow)} title="${esc(tx("follow"))}">${svg("M12 5v14M5 12l7 7 7-7")}<span>${esc(tx("follow"))}</span></button>
          </div>
        </div>
      </div>
    </div>`;
  }

  // ——— Rendering ———
  const $ = (sel) => host && host.querySelector(sel);
  function renderBook() {
    const b = $(".sg-book"); if (!b) return;
    b.innerHTML = bookHTML();
    const tools = host.querySelectorAll(".sg-tools [aria-pressed]");
    tools.forEach((x) => x.setAttribute("aria-pressed", x.dataset.sg === "sync" ? syncing : x.dataset.sg === "notes" ? showNotes : x.getAttribute("aria-pressed")));
  }
  function renderAll() {
    destroyPlayer();
    host.innerHTML = `<div class="sg">${song ? songHTML() : listHTML()}</div>`;
    document.documentElement.classList.toggle("sg-open", !!song);
    if (song) makePlayer();
  }
  function toast(msg) {
    let el = document.querySelector(".sg-toast");
    if (!el) { el = document.createElement("div"); el.className = "sg-toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("on");
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2200);
  }

  // ——— YouTube player ———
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
        playerVars: { playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: () => { ready = true; updateUI(); },
          onStateChange: (e) => { if (e.data === 1) { armStop(); } updatePP(); },
          onError: () => { const er = $(".sg-yterr"); if (er) er.hidden = false; }
        }
      });
    });
    clearInterval(tick); tick = setInterval(onTick, 150);
  }
  function destroyPlayer() {
    clearInterval(tick);
    try { if (player && player.destroy) player.destroy(); } catch (e) {}
    player = null; ready = false; cur = -1; stopAt = null; loopIdx = null; syncing = false;
  }
  const now = () => (ready && player.getCurrentTime ? player.getCurrentTime() : 0);
  const playing = () => ready && player.getPlayerState && player.getPlayerState() === 1;
  function seek(t, andPlay) { if (!ready) return; player.seekTo(Math.max(0, t), true); if (andPlay) player.playVideo(); setTimeout(armStop, 60); }
  function togglePlay() { if (!ready) return; if (playing()) player.pauseVideo(); else player.playVideo(); }
  function updatePP() {
    const b = $(".sg-pp"); if (!b) return;
    const p = playing();
    b.innerHTML = p ? svg("M8 5v14M16 5v14") : svg("M8 5v14l11-7z");
    b.title = b.ariaLabel = tx(p ? "pause" : "play");
    b.setAttribute("aria-label", tx(p ? "pause" : "play"));
  }
  // Line at a time, and the start of the line after it
  function lineAt(t) { let r = -1; timed().forEach((i) => { if (book.times[i] <= t + 0.05) r = i; }); return r; }
  function nextStart(i) { const tl = timed(), k = tl.indexOf(i); return k >= 0 && k < tl.length - 1 ? book.times[tl[k + 1]] : null; }
  function armStop() { stopAt = linePause ? nextStart(lineAt(now())) : null; }
  function onTick() {
    if (!host || !host.isConnected) { destroyPlayer(); return; }
    if (!ready) return;
    const t = now(), d = player.getDuration ? player.getDuration() : 0;
    const sk = $(".sg-seek");
    if (sk && !sk._drag) sk.value = d ? Math.round((t / d) * 1000) : 0;
    const t0 = $(".sg-t0"), t1 = $(".sg-t1"); if (t0) t0.textContent = fmt(t); if (t1) t1.textContent = fmt(d);
    if (playing()) {
      // Repeat line
      if (loopIdx != null) { const end = nextStart(loopIdx); if (end != null && t >= end - 0.1) { seek(book.times[loopIdx], true); return; } }
      // Pause at the end of each line (and wait at the start of the next one)
      else if (linePause && stopAt != null && t >= stopAt - 0.12) { player.pauseVideo(); player.seekTo(stopAt + 0.02, true); stopAt = null; setCur(lineAt(t + 0.2)); return; }
    }
    setCur(lineAt(t));
  }
  function setCur(i) {
    if (i === cur) return;
    cur = i;
    host.querySelectorAll(".sg-row.on").forEach((r) => r.classList.remove("on"));
    const row = i >= 0 && host.querySelector(`.sg-row[data-i="${i}"]`);
    const nowEl = $(".sg-now");
    if (nowEl) nowEl.textContent = i >= 0 ? lines()[i] : `${song.title} · ${song.artist}`;
    if (!row) return;
    row.classList.add("on");
    // Follow: keep the current line in view (not while writing a note)
    const a = document.activeElement;
    if (follow && !(a && (a.isContentEditable || a.tagName === "TEXTAREA"))) {
      const r = row.getBoundingClientRect(), pl = $(".sg-player"), bottom = (pl ? pl.getBoundingClientRect().top : innerHeight) - 30;
      if (r.top < 90 || r.bottom > bottom) scrollBy({ top: r.top - (bottom + 90) / 2 + r.height / 2, behavior: "smooth" });
    }
  }
  function updateUI() { updatePP(); onTick(); }
  function stepLine(dir) {
    const tl = timed(); if (!tl.length) { seek(now() + dir * 5); return; }
    const t = now(), c = lineAt(t), k = tl.indexOf(c);
    let target;
    if (dir < 0) target = k > 0 && t - book.times[c] < 1.2 ? tl[k - 1] : c >= 0 ? c : tl[0];
    else target = k < tl.length - 1 ? tl[k + 1] : null;
    if (target != null) { seek(book.times[target]); setCur(target); if (loopIdx != null) loopIdx = target; }
  }

  // ——— Sync ———
  function stamp(i) {
    if (i == null || i < 0) return;
    syncHist.push({ i, prev: book.times[i] });
    book.times[i] = Math.max(0, +(now() - 0.2).toFixed(2));
    const li = lyricIdx(), k = li.indexOf(i);
    syncPtr = k >= 0 && k < li.length - 1 ? li[k + 1] : -1;
    save();
    renderBook();
    if (syncPtr < 0) { syncing = false; renderBook(); toast(tx("syncDone")); }
    else { const r = host.querySelector(`.sg-row[data-i="${syncPtr}"]`); if (r) r.scrollIntoView({ block: "center", behavior: "smooth" }); }
  }
  function unstamp() {
    const h = syncHist.pop(); if (!h) return;
    if (h.prev == null) delete book.times[h.i]; else book.times[h.i] = h.prev;
    syncPtr = h.i; save(); renderBook();
  }
  function toggleSync() {
    syncing = !syncing;
    if (syncing) {
      const li = lyricIdx();
      syncPtr = li.find((i) => book.times[i] == null); if (syncPtr == null) syncPtr = li[0];
      syncHist = [];
    }
    renderBook();
    const pre = host.querySelector('.sg-tools [data-sg="sync"]'); if (pre) pre.setAttribute("aria-pressed", syncing);
  }

  // ——— Notes ———
  const newId = () => Math.random().toString(36).slice(2, 9);
  function addNote(line, start, end, kind) {
    const n = { id: newId(), line, start, end, kind, text: "" };
    // A new highlight can't overlap another one on the same line
    if (end > start && book.notes.some((x) => x.line === line && x.end > x.start && start < x.end && end > x.start)) {
      book.notes = book.notes.filter((x) => !(x.line === line && x.end > x.start && start < x.end && end > x.start && !x.text));
      if (book.notes.some((x) => x.line === line && x.end > x.start && start < x.end && end > x.start)) { n.start = n.end = 0; }
    }
    book.notes.push(n);
    if (!showNotes) { showNotes = true; prefs(); }
    save(); renderBook();
    const el = host.querySelector(`.sg-note[data-n="${n.id}"] .sg-ntext`);
    if (el) { el.focus(); el.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
  }
  let selInfo = null;
  function readSelection() {
    const sel = getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    const r = sel.getRangeAt(0);
    const lineEl = (r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentElement).closest(".sg-line");
    const endEl = (r.endContainer.nodeType === 1 ? r.endContainer : r.endContainer.parentElement).closest(".sg-line");
    if (!lineEl || !host.contains(lineEl)) return null;
    const pre = document.createRange(); pre.selectNodeContents(lineEl); pre.setEnd(r.startContainer, r.startOffset);
    const text = lineEl.textContent;
    let start = pre.toString().length, end = endEl === lineEl ? start + r.toString().length : text.length;
    // Trim spaces and widen to whole words
    while (start < end && /\s/.test(text[start])) start++;
    while (end > start && /\s/.test(text[end - 1])) end--;
    while (start > 0 && /[\w'’]/.test(text[start - 1])) start--;
    while (end < text.length && /[\w'’]/.test(text[end])) end++;
    if (end <= start) return null;
    return { line: +lineEl.dataset.i, start, end, rect: r.getBoundingClientRect() };
  }
  function showPop() {
    const pop = $(".sg-tool-pop"); if (!pop) return;
    selInfo = readSelection();
    if (!selInfo || syncing) { pop.hidden = true; return; }
    pop.hidden = false;
    const w = pop.offsetWidth, x = Math.min(innerWidth - w - 8, Math.max(8, selInfo.rect.left + selInfo.rect.width / 2 - w / 2));
    const above = selInfo.rect.top - pop.offsetHeight - 10;
    pop.style.left = `${x}px`; pop.style.top = `${above > 8 ? above : selInfo.rect.bottom + 10}px`;
  }

  // ——— Export / import ———
  function exportBook() {
    const data = { type: "yeb-song-notebook", song: song.id, title: song.title, lyrics: book.lyrics, times: book.times, notes: book.notes };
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
      if (book.lyrics.trim() && !confirm(tx("replaceQ"))) return;
      book = { lyrics: d.lyrics, times: d.times && typeof d.times === "object" ? d.times : {}, notes: Array.isArray(d.notes) ? d.notes.filter((n) => n && n.id && KINDS.includes(n.kind)) : [] };
      editing = false; save(true); renderBook(); armStop(); toast(tx("imported"));
    };
    rd.readAsText(file);
  }

  // ——— Events (attached once) ———
  let wired = false;
  function wire() {
    if (wired) return; wired = true;
    document.addEventListener("click", (e) => {
      if (!host || !host.contains(e.target)) return;
      const b = e.target.closest("[data-sg]");
      const act = b && b.dataset.sg;
      if (!act) {
        // Tap a line: play it (or mark its time while syncing)
        const line = e.target.closest(".sg-line");
        if (line && !e.target.closest(".sg-hl") && getSelection().isCollapsed) {
          const i = +line.dataset.i;
          if (syncing) stamp(i);
          else if (book.times[i] != null) { seek(book.times[i], true); setCur(i); if (loopIdx != null) loopIdx = i; }
        }
        // Tap a highlight: jump to its note
        const hl = e.target.closest(".sg-hl");
        if (hl) { const nt = host.querySelector(`.sg-note[data-n="${hl.dataset.n}"]`); if (nt) { if (!showNotes) { showNotes = true; prefs(); renderBook(); } const n2 = host.querySelector(`.sg-note[data-n="${hl.dataset.n}"]`); n2.classList.add("flash"); setTimeout(() => n2.classList.remove("flash"), 900); n2.querySelector(".sg-ntext").focus(); } }
        return;
      }
      const row = b.closest(".sg-row"), noteEl = b.closest(".sg-note");
      switch (act) {
        case "open": song = SONGS.find((s) => s.id === b.dataset.id) || null; book = song ? load(song.id) : blank(); editing = false; renderAll(); scrollTo({ top: host.getBoundingClientRect().top + scrollY - 70 }); opts.onNav && opts.onNav(song && song.id); break;
        case "back": song = null; renderAll(); opts.onNav && opts.onNav(null); break;
        case "exercises": opts.onExercises && opts.onExercises(song.practice); break;
        case "edit": editing = !editing; syncing = false; renderBook(); if (editing) { const ta = $(".sg-ta"); if (ta) ta.focus(); } break;
        case "cancel-edit": editing = false; renderBook(); break;
        case "save-lyrics": {
          let v = ($(".sg-ta") || {}).value || "";
          if (/^\s*\[\d+:\d+/m.test(v)) { const p = parseLRC(v); remap(book.lyrics, p.lyrics); book.lyrics = p.lyrics; Object.assign(book.times, p.times); }
          else { v = v.replace(/\r/g, "").replace(/\n{3,}/g, "\n\n").trim(); remap(book.lyrics, v); book.lyrics = v; }
          editing = false; save(true); renderBook(); toast(tx("lyricsSaved")); break;
        }
        case "sync": if (!book.lyrics.trim()) break; editing = false; toggleSync(); break;
        case "mark": stamp(syncPtr); break;
        case "unmark": unstamp(); break;
        case "notes": showNotes = !showNotes; prefs(); renderBook(); break;
        case "export": exportBook(); break;
        case "import": $(".sg-file").click(); break;
        case "seek": { const i = +row.dataset.i; if (syncing) stamp(i); else if (book.times[i] != null) { seek(book.times[i], true); setCur(i); } break; }
        case "addline": addNote(+row.dataset.i, 0, (lines()[+row.dataset.i] || "").length, "note"); break;
        case "mk": if (selInfo) { const s = selInfo; getSelection().removeAllRanges(); $(".sg-tool-pop").hidden = true; addNote(s.line, s.start, s.end, b.dataset.k); } break;
        case "kind": {
          const n = book.notes.find((x) => x.id === noteEl.dataset.n); if (!n) break;
          n.kind = KINDS[(KINDS.indexOf(n.kind) + 1) % KINDS.length]; save();
          noteEl.className = `sg-note k-${n.kind}`; b.textContent = tx("kinds")[n.kind];
          const hl = host.querySelector(`.sg-hl[data-n="${n.id}"]`); if (hl) hl.className = `sg-hl k-${n.kind}`;
          break;
        }
        case "del": book.notes = book.notes.filter((x) => x.id !== noteEl.dataset.n); save(); renderBook(); break;
        case "pp": togglePlay(); break;
        case "b5": seek(now() - 5); break;
        case "f5": seek(now() + 5); break;
        case "pline": stepLine(-1); break;
        case "nline": stepLine(1); break;
        case "lp": linePause = !linePause; prefs(); b.setAttribute("aria-pressed", linePause); armStop(); if (linePause && !timed().length) toast(tx("needTimes")); break;
        case "loop": loopIdx = loopIdx == null ? (lineAt(now()) >= 0 ? lineAt(now()) : null) : null; b.setAttribute("aria-pressed", loopIdx != null); if (loopIdx == null && !timed().length) toast(tx("needTimes")); break;
        case "follow": follow = !follow; prefs(); b.setAttribute("aria-pressed", follow); break;
      }
    });
    document.addEventListener("input", (e) => {
      if (!host || !host.contains(e.target)) return;
      if (e.target.classList.contains("sg-ntext")) {
        const n = book.notes.find((x) => x.id === e.target.closest(".sg-note").dataset.n);
        if (n) { n.text = e.target.innerText.replace(/\n+$/, ""); save(); }
      } else if (e.target.classList.contains("sg-seek")) {
        e.target._drag = true;
        const d = ready ? player.getDuration() : 0; if (d) { const t0 = $(".sg-t0"); if (t0) t0.textContent = fmt((e.target.value / 1000) * d); }
      }
    });
    document.addEventListener("change", (e) => {
      if (!host || !host.contains(e.target)) return;
      if (e.target.classList.contains("sg-seek")) { const d = ready ? player.getDuration() : 0; e.target._drag = false; if (d) seek((e.target.value / 1000) * d); }
      else if (e.target.classList.contains("sg-speed") && ready) player.setPlaybackRate(+e.target.value);
      else if (e.target.classList.contains("sg-file") && e.target.files[0]) { importFile(e.target.files[0]); e.target.value = ""; }
    });
    // Paste in a note: plain text only
    document.addEventListener("paste", (e) => {
      if (!host || !e.target.closest || !e.target.closest(".sg-ntext")) return;
      e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData || window.clipboardData).getData("text"));
    });
    // Selecting words in the lyrics shows the note types
    let selT = 0;
    document.addEventListener("selectionchange", () => { if (!song || !host || !host.isConnected) return; clearTimeout(selT); selT = setTimeout(showPop, 220); });
    document.addEventListener("keydown", (e) => {
      if (!song || !host || !host.isConnected) return;
      const a = e.target;
      if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) { if (e.key === "Escape") a.blur(); return; }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      if (k === " ") { if (a && a.tagName === "BUTTON" && k === " ") return; e.preventDefault(); togglePlay(); }
      else if (k === "ArrowLeft") { e.preventDefault(); seek(now() - 5); }
      else if (k === "ArrowRight") { e.preventDefault(); seek(now() + 5); }
      else if (k === "ArrowUp") { e.preventDefault(); stepLine(-1); }
      else if (k === "ArrowDown") { e.preventDefault(); stepLine(1); }
      else if (k === "Enter" && syncing) { e.preventDefault(); stamp(syncPtr); }
      else if (k === "Backspace" && syncing) { e.preventDefault(); unstamp(); }
      else if (k === "Escape" && syncing) { toggleSync(); }
      else if (k === "p" || k === "P") { const b = $('[data-sg="lp"]'); if (b) b.click(); }
      else if (k === "r" || k === "R") { const b = $('[data-sg="loop"]'); if (b) b.click(); }
      else return;
    });
  }

  window.YEB_SONGS_UI = {
    has: () => SONGS.length > 0,
    tab: () => tx("tab"),
    exists: (id) => SONGS.some((s) => s.id === id),
    // Search entries for the home search
    index: () => SONGS.map((s) => ({ id: s.id, title: s.title, artist: s.artist, level: s.level, focus: L(s.focus), about: L(s.about) })),
    mount(el, o) {
      wire();
      host = el; opts = o || {}; uid = opts.uid || "guest";
      song = SONGS.find((s) => s.id === opts.songId) || null;
      book = song ? load(song.id) : blank(); editing = false;
      renderAll();
    },
    unmount() { destroyPlayer(); host = null; song = null; document.documentElement.classList.remove("sg-open"); }
  };
})();
