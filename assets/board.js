/*
  Pizarra del profesor (solo cuentas con «teacher: true» en assets/accounts.js).
  Un mismo tablero se ve en dos lugares:
    · la pestaña «Board» (#pizarra), a página completa;
    · una ventana flotante que se abre con el botón redondo de abajo a la derecha, encima de cualquier
      ejercicio. Se puede mover (arrastrando la barra), agrandar/achicar (esquinas o el botón ⤢) y esconder.
  Cada página es un lienzo infinito: se desplaza con la rueda/trackpad, con espacio + arrastrar o con un
  dedo sobre el fondo, y se acerca con Ctrl/⌘ + rueda, pellizcando o con − / + abajo.
  Elementos: texto (sigue en una sola línea hasta Enter o hasta que se le da un ancho), post-its, formas
  (cuadro, óvalo, rombo; con texto adentro), flechas que se pegan a las formas y las siguen, lápiz e imágenes.
  Selección: mover, agrupar, traer al frente / enviar al fondo, copiar, duplicar, borrar.
  Texto: color, tamaño, negrita, subrayado y tachado por palabra (seleccionando) o para toda la caja.
  «PDF»: esta página o todas en un solo archivo. Se guarda en este navegador («yeb-board»).
*/
(function () {
  "use strict";
  const ACCOUNTS = window.YEB_ACCOUNTS || [];
  let me = null;
  try {
    const s = JSON.parse(localStorage.getItem("yeb-student") || "null");
    me = !window.YEB_VIEWAS && s && ACCOUNTS.find((a) => a.user === s.id);
  } catch (e) {}
  const API = { enabled: !!(me && me.teacher), mountPage() {}, pageMode() {}, openPage: null };
  window.YEB_BOARD = API;
  if (!API.enabled) return;

  // ——— Texts ———
  const TXT = {
    en: {
      board: "Board", open: "Open the board", select: "Select and move (V)", laser: "Red pointer to point at things, on the board or anywhere on the page (K)", pen: "Pen (P)", text: "Text (T)", note: "Post-it (N)",
      rect: "Shape (R)", line: "Arrow or line (A) — start or end it on a shape to connect them", image: "Add an image", undo: "Undo (⌘Z)", redo: "Redo (⇧⌘Z)", del: "Delete (Del)", dup: "Duplicate (⌘D)",
      copy: "Copy (⌘C)", paste: "Paste (⌘V)", copied: "Copied", front: "Bring to front ( ] )", back: "Send to back ( [ )", group: "Group (⌘G)", ungroup: "Ungroup (⇧⌘G)",
      bold: "Bold (⌘B)", underline: "Underline (⌘U)", strike: "Strikethrough", fmtTip: "Select some words to change only them",
      box: "Box", ellipse: "Oval", diamond: "Diamond",
      fsOn: "Full screen (Esc to exit)", fsOff: "Exit full screen", pdf: "PDF", pdfLong: "Download as PDF", pdfOne: "This page", pdfAll: (n) => `All ${n} pages in one PDF`,
      page: (a, b) => `Page ${a} of ${b}`, prev: "Previous page", next: "Next page",
      addPage: "New page", delMenu: "Delete pages", delPage: "Delete this page", delAll: (n) => `Delete all ${n} pages`, delPageQ: "Delete this page and everything on it?",
      newQ: (n) => `Delete all ${n} pages and start an empty board? Download the PDF first if the student needs them.`, emptyPage: "Empty this page", emptyQ: "Erase everything on this page?", titlePh: "Title (used for the PDF name)",
      outline: "No fill", tint: "Light fill", solid: "Solid", arrow: "Arrow", thin: "Thin", thick: "Thick",
      zoomIn: "Zoom in (⌘+)", zoomOut: "Zoom out (⌘−)", zoomFit: "Show everything (⇧1)",
      hide: "Hide", bigger: "Make it bigger", smaller: "Make it smaller", asPage: "Open as a full page", typeHere: "Type…",
      full: "The board is full: download the PDF and start a new board.", making: "Making the PDF…",
      defTitle: "Class notes"
    },
    es: {
      board: "Pizarra", open: "Abrir la pizarra", select: "Seleccionar y mover (V)", laser: "Puntero rojo para señalar, en la pizarra o en cualquier parte de la página (K)", pen: "Lápiz (P)", text: "Texto (T)", note: "Post-it (N)",
      rect: "Forma (R)", line: "Flecha o línea (A) — empiézala o termínala sobre una forma para unirlas", image: "Agregar una imagen", undo: "Deshacer (⌘Z)", redo: "Rehacer (⇧⌘Z)", del: "Borrar (Supr)", dup: "Duplicar (⌘D)",
      copy: "Copiar (⌘C)", paste: "Pegar (⌘V)", copied: "Copiado", front: "Traer al frente ( ] )", back: "Enviar al fondo ( [ )", group: "Agrupar (⌘G)", ungroup: "Desagrupar (⇧⌘G)",
      bold: "Negrita (⌘B)", underline: "Subrayado (⌘U)", strike: "Tachado", fmtTip: "Selecciona unas palabras para cambiar solo esas",
      box: "Cuadro", ellipse: "Óvalo", diamond: "Rombo",
      fsOn: "Pantalla completa (Esc para salir)", fsOff: "Salir de pantalla completa", pdf: "PDF", pdfLong: "Descargar en PDF", pdfOne: "Esta página", pdfAll: (n) => `Las ${n} páginas en un PDF`,
      page: (a, b) => `Página ${a} de ${b}`, prev: "Página anterior", next: "Página siguiente",
      addPage: "Página nueva", delMenu: "Borrar páginas", delPage: "Borrar esta página", delAll: (n) => `Borrar las ${n} páginas`, delPageQ: "¿Borrar esta página y todo lo que tiene?",
      newQ: (n) => `¿Borrar las ${n} páginas y empezar una pizarra vacía? Descarga antes el PDF si el estudiante las necesita.`, emptyPage: "Vaciar esta página", emptyQ: "¿Borrar todo lo que hay en esta página?", titlePh: "Título (nombre del PDF)",
      outline: "Sin relleno", tint: "Relleno suave", solid: "Sólido", arrow: "Flecha", thin: "Fino", thick: "Grueso",
      zoomIn: "Acercar (⌘+)", zoomOut: "Alejar (⌘−)", zoomFit: "Ver todo (⇧1)",
      hide: "Esconder", bigger: "Agrandar", smaller: "Achicar", asPage: "Abrir a página completa", typeHere: "Escribe…",
      full: "La pizarra está llena: descarga el PDF y empieza una pizarra nueva.", making: "Creando el PDF…",
      defTitle: "Notas de clase"
    }
  };
  const L = () => (document.documentElement.lang === "es" ? "es" : "en");
  const tx = (k) => TXT[L()][k];

  // ——— Constants ———
  const W = 1400, H = 990;   // the starting area of a page (A4 landscape); the canvas goes on in every direction
  const COLORS = ["#1f2937", "#e03131", "#1c7ed6", "#2f9e44", "#f08c00", "#fcc419"];
  const NOTES = ["#ffe066", "#fff3a3", "#ffd6e0", "#d3f9d8", "#d0ebff"];
  const SIZES = { s: 22, m: 32, l: 48 }, NOTE_SIZES = { s: 18, m: 24, l: 34 };
  const NOTE_INK = "#1f2937";
  const TEXTISH = new Set(["text", "note", "rect"]);
  const LINKABLE = new Set(["rect", "note", "text", "img"]);
  const sizeOf = (it, k) => (it.t === "text" ? SIZES : NOTE_SIZES)[k] || (it.t === "text" ? SIZES : NOTE_SIZES).m;
  const WIDTHS = { thin: 4, thick: 9 };
  const ZMIN = 0.1, ZMAX = 4;
  const BODY = '"Plus Jakarta Sans", system-ui, sans-serif', HEAD = '"Poppins", system-ui, sans-serif';
  const KEY = "yeb-board", WIN_KEY = "yeb-board-win";
  const SVGNS = "http://www.w3.org/2000/svg";
  const uid = () => Math.random().toString(36).slice(2, 10);
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ico = (d, extra = "") => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>${extra}</svg>`;
  const clampZ = (z) => Math.min(ZMAX, Math.max(ZMIN, z));

  // ——— Document ———
  const newDoc = () => ({ title: "", page: 0, pages: [{ items: [] }], assets: {} });
  let doc;
  try { doc = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
  if (!doc || !Array.isArray(doc.pages) || !doc.pages.length) doc = newDoc();
  doc.assets = doc.assets || {};
  doc.page = Math.min(Math.max(0, doc.page | 0), doc.pages.length - 1);
  // Text boxes left empty (e.g. the tab closed while one was just created) are dropped
  doc.pages.forEach((p) => { p.items = (p.items || []).filter((i) => i.t !== "text" || (i.text || "").trim()); });
  const items = () => doc.pages[doc.page].items;
  const find = (id) => items().find((i) => i.id === id);

  let saveTimer = null, warnedFull = false;
  function save(now) {
    clearTimeout(saveTimer);
    const run = () => {
      // Only the images that are still on some page
      const used = {};
      doc.pages.forEach((p) => p.items.forEach((i) => { if (i.t === "img" && doc.assets[i.src]) used[i.src] = doc.assets[i.src]; }));
      try { localStorage.setItem(KEY, JSON.stringify({ ...doc, assets: used })); warnedFull = false; }
      catch (e) { if (!warnedFull) { warnedFull = true; flash(tx("full")); } }
    };
    if (now) run(); else saveTimer = setTimeout(run, 400);
  }

  // ——— Undo / redo (per page). Measured sizes are not part of the history ———
  let undo = [], redo = [];
  const snap = () => JSON.stringify(items(), (k, v) => (k === "mw" || k === "mh" ? undefined : v));
  function checkpoint(before) {
    undo.push(before || snap());
    if (undo.length > 80) undo.shift();
    redo = [];
  }
  function restore(from, to) {
    if (!from.length) return;
    endEdit(true);
    to.push(snap());
    doc.pages[doc.page].items = JSON.parse(from.pop());
    selSet = new Set([...selSet].filter((id) => find(id)));
    save(); draw();
  }

  // ——— Tool state ———
  let tool = "select", color = COLORS[0], fill = "none", size = "m", noteBg = NOTES[0], arrow = true, width = "thin", shape = "rect";
  let pageHost = null;
  let selSet = new Set(), editing = null, editBefore = null, focused = false, clip = null;

  // ——— DOM ———
  const root = document.createElement("div");
  root.className = "bd";
  root.innerHTML = `
    <div class="bd-bar" role="toolbar"></div>
    <div class="bd-stage"><div class="bd-world"><div class="bd-items"></div><div class="bd-ov"></div></div><div class="bd-selbar" hidden></div></div>
    <div class="bd-foot">
      <input class="bd-title" type="text" maxlength="80" spellcheck="false">
      <div class="bd-pages"></div>
      <div class="bd-zoom"></div>
    </div>
    <div class="bd-menu" hidden></div>
    <input class="bd-file" type="file" accept="image/*" multiple hidden>`;
  const bar = root.querySelector(".bd-bar"), stage = root.querySelector(".bd-stage"), world = root.querySelector(".bd-world");
  const layer = root.querySelector(".bd-items"), ov = root.querySelector(".bd-ov"), titleIn = root.querySelector(".bd-title");
  const pagesBox = root.querySelector(".bd-pages"), zoomBox = root.querySelector(".bd-zoom"), fileIn = root.querySelector(".bd-file");
  const selbar = root.querySelector(".bd-selbar"), menu = root.querySelector(".bd-menu");
  const els = new Map();
  let scale = 1;

  // Floating window + round button
  const win = document.createElement("div");
  win.className = "bw";
  win.hidden = true;
  win.setAttribute("role", "dialog");
  win.innerHTML = `
    <div class="bw-head"><span class="bw-grip" aria-hidden="true">${ico("M9 5h.01M9 12h.01M9 19h.01M15 5h.01M15 12h.01M15 19h.01")}</span><strong class="bw-name"></strong>
      <button type="button" class="bw-btn" data-w="page">${ico("M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7")}</button>
      <button type="button" class="bw-btn" data-w="size"></button>
      <button type="button" class="bw-btn" data-w="hide">${ico("M5 12h14")}</button>
    </div>
    <div class="bw-body"></div>
    <span class="bw-rz nw" data-rz="nw"></span><span class="bw-rz se" data-rz="se"></span>`;
  const fab = document.createElement("button");
  fab.type = "button";
  fab.className = "bw-fab";
  fab.innerHTML = ico("M3 5h18v11H3zM8 21l4-5 4 5M12 2v3");
  document.body.append(win, fab);
  const winBody = win.querySelector(".bw-body");

  // Mode tab «Board», after «My progress»
  const tab = document.createElement("button");
  tab.type = "button"; tab.className = "mode-btn"; tab.setAttribute("role", "tab"); tab.dataset.mode = "pizarra"; tab.setAttribute("aria-selected", "false");
  tab.innerHTML = `<svg class="mode-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v11H3zM8 21l4-5 4 5M12 2v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span></span>`;
  const modes = document.getElementById("modes");
  if (modes) modes.appendChild(tab);

  // ——— Selection helpers ———
  const selItems = () => items().filter((i) => selSet.has(i.id));
  // An item in a group brings the whole group along
  const withGroups = (ids) => {
    const out = new Set(ids), gs = new Set();
    items().forEach((i) => { if (out.has(i.id) && i.g) gs.add(i.g); });
    if (gs.size) items().forEach((i) => { if (i.g && gs.has(i.g)) out.add(i.id); });
    return out;
  };
  const selectOnly = (id) => { selSet = id ? withGroups([id]) : new Set(); };
  function current() { return selSet.size === 1 ? find([...selSet][0]) || null : null; }
  const translate = (it, o, dx, dy) => {
    if (it.t === "line") { it.x1 = Math.round(o.x1 + dx); it.y1 = Math.round(o.y1 + dy); it.x2 = Math.round(o.x2 + dx); it.y2 = Math.round(o.y2 + dy); }
    else if (it.t === "pen") it.pts = o.pts.map((q) => [Math.round((q[0] + dx) * 10) / 10, Math.round((q[1] + dy) * 10) / 10]);
    else { it.x = Math.round(o.x + dx); it.y = Math.round(o.y + dy); }
  };
  const textEl = (it, el) => (!el ? null : it.t === "note" ? el.firstChild : it.t === "rect" ? el.querySelector(".bd-shape-t") : el);
  // Which options to show: the selected item's, or the active tool's
  function kind() {
    const it = current();
    return it ? it.t : selSet.size > 1 ? "multi" : tool;
  }
  const oneGroup = () => { const l = selItems(); return l.length > 1 && l[0].g && l.every((i) => i.g === l[0].g); };

  // Full screen: the board covers the whole monitor (Esc exits)
  const canFull = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  const isFull = () => (document.fullscreenElement || document.webkitFullscreenElement) === root;
  function toggleFull() {
    if (isFull()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else { const req = root.requestFullscreen || root.webkitRequestFullscreen; if (req) Promise.resolve(req.call(root)).catch(() => {}); }
  }
  ["fullscreenchange", "webkitfullscreenchange"].forEach((ev) => document.addEventListener(ev, () => { renderBar(); requestAnimationFrame(applyCam); }));

  // ——— Toolbar ———
  const TOOLS = [
    ["select", "M4 3l7 17 2.5-7.5L21 10z"],
    ["pen", "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"],
    ["text", "M5 6V4h14v2M12 4v16M9 20h6"],
    ["note", "M4 4h16v10l-6 6H4zM14 20v-6h6"],
    ["rect", "M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"],
    ["line", "M5 19 19 5M10 5h9v9"]
  ];
  const SHAPES = [["rect", "M6 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z", "box"], ["ellipse", "M12 5c4.4 0 8 3.1 8 7s-3.6 7-8 7-8-3.1-8-7 3.6-7 8-7z", "ellipse"], ["diamond", "M12 3l9 9-9 9-9-9z", "diamond"]];
  const btn = (act, title, inner, on, extra = "") => `<button type="button" class="bd-b${on ? " on" : ""}" data-act="${act}" title="${esc(title)}" aria-label="${esc(title)}"${extra}>${inner}</button>`;
  function renderBar() {
    const it = current(), k = kind();
    const chip = (act, val, label, on) => `<button type="button" class="bd-chip${on ? " on" : ""}" data-act="${act}" data-v="${val}">${esc(label)}</button>`;
    const sep = `<span class="bd-sep"></span>`;
    let opts = "";
    const cur = (prop, fallback) => (it && it[prop] !== undefined ? it[prop] : fallback);
    const editIt = editing && find(editing);
    if (k !== "img") {
      const c = editIt && editIt.t === "rect" ? editIt.tc || "" : cur("color", k === "note" ? NOTE_INK : color);
      opts += sep + COLORS.map((x) => `<button type="button" class="bd-c${x === c ? " on" : ""}" data-act="color" data-v="${x}" style="--c:${x}" aria-label="${x}"></button>`).join("");
    }
    if (k === "note") opts += sep + NOTES.map((x) => `<button type="button" class="bd-c sq${x === cur("bg", noteBg) ? " on" : ""}" data-act="bg" data-v="${x}" style="--c:${x}" aria-label="${x}"></button>`).join("");
    if (k === "rect" && !editIt) {
      const sh = cur("shape", shape), f = cur("fill", fill);
      opts += sep + SHAPES.map(([id, d, label]) => btn("shape", tx(label), ico(d), sh === id, ` data-v="${id}"`)).join("");
      opts += sep + chip("fill", "none", tx("outline"), f === "none") + chip("fill", "tint", tx("tint"), f === "tint") + chip("fill", "solid", tx("solid"), f === "solid");
    }
    if (k === "text" || k === "note" || (k === "rect" && editIt)) {
      const s = cur("size", k === "text" ? size : "m");
      opts += sep + chip("size", "s", "S", s === "s") + chip("size", "m", "M", s === "m") + chip("size", "l", "L", s === "l");
      opts += sep + `<span class="bd-fmt" title="${esc(tx("fmtTip"))}">` +
        btn("fmt", tx("bold"), "<b>B</b>", false, ' data-v="b"') +
        btn("fmt", tx("underline"), "<u>U</u>", false, ' data-v="u"') +
        btn("fmt", tx("strike"), "<s>S</s>", false, ' data-v="s"') + "</span>";
    }
    if (k === "pen" || k === "line") { const w = cur("w", width); opts += sep + chip("width", "thin", tx("thin"), w === "thin") + chip("width", "thick", tx("thick"), w === "thick"); }
    if (k === "line") opts += chip("arrow", "1", tx("arrow"), cur("arrow", arrow));
    bar.innerHTML = `
      <div class="bd-tools">${TOOLS.map(([id, d]) => btn("tool", tx(id), ico(d), tool === id, ` data-v="${id}"`)).join("")}${btn("image", tx("image"), ico("M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4", '<circle cx="9" cy="9" r="1.5" fill="currentColor"/>'))}<button type="button" class="bd-b bd-laser-b${laser ? " on" : ""}" data-act="laser" title="${esc(tx("laser"))}" aria-label="${esc(tx("laser"))}" aria-pressed="${laser}"><span class="bd-dot"></span></button></div>
      <div class="bd-opts">${opts}</div>
      <div class="bd-acts">
        ${btn("undo", tx("undo"), ico("M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3"), false, undo.length ? "" : " disabled")}
        ${btn("redo", tx("redo"), ico("M15 14l5-5-5-5M20 9H9a5 5 0 0 0 0 10h3"), false, redo.length ? "" : " disabled")}
        ${clip && clip.items.length ? btn("paste", tx("paste"), ico("M9 4h6v3H9zM8 5H5v16h14V5h-3")) : ""}
        ${canFull ? btn("full", isFull() ? tx("fsOff") : tx("fsOn"), isFull() ? ico("M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5") : ico("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"), isFull()) : ""}
        <button type="button" class="bd-pdf" data-act="pdf" title="${esc(tx("pdfLong"))}" aria-haspopup="true">${ico("M12 4v11M7 10l5 5 5-5M5 20h14")}<span>${tx("pdf")}</span></button>
      </div>`;
    stage.dataset.tool = tool;
  }
  function renderFoot() {
    titleIn.placeholder = tx("titlePh");
    if (document.activeElement !== titleIn) titleIn.value = doc.title || "";
    const n = doc.pages.length, p = doc.page;
    pagesBox.innerHTML = `
      <button type="button" class="bd-b sm" data-act="prev" title="${esc(tx("prev"))}" aria-label="${esc(tx("prev"))}"${p ? "" : " disabled"}>${ico("M15 6l-6 6 6 6")}</button>
      <span class="bd-pg" title="${esc(tx("page")(p + 1, n))}">${p + 1} / ${n}</span>
      <button type="button" class="bd-b sm" data-act="next" title="${esc(tx("next"))}" aria-label="${esc(tx("next"))}"${p < n - 1 ? "" : " disabled"}>${ico("M9 6l6 6-6 6")}</button>
      <button type="button" class="bd-b sm" data-act="addpage" title="${esc(tx("addPage"))}" aria-label="${esc(tx("addPage"))}">${ico("M12 5v14M5 12h14")}</button>
      <button type="button" class="bd-b sm" data-act="delmenu" title="${esc(tx("delMenu"))}" aria-label="${esc(tx("delMenu"))}" aria-haspopup="true">${ico("M4 7h16M6 7l1 13h10l1-13M9 7V4h6v3")}</button>`;
    renderZoom();
  }
  function renderZoom() {
    zoomBox.innerHTML = `
      ${btn("zout", tx("zoomOut"), ico("M5 12h14"))}
      <button type="button" class="bd-zl" data-act="zfit" title="${esc(tx("zoomFit"))}">${Math.round(scale * 100)}%</button>
      ${btn("zin", tx("zoomIn"), ico("M12 5v14M5 12h14"))}`;
    zoomBox.querySelectorAll(".bd-b").forEach((b) => b.classList.add("sm"));
  }
  function renderSelbar() {
    const show = selSet.size && !editing && !drag && !laser;
    if (!show) { selbar.hidden = true; return; }
    const l = selItems(), grp = oneGroup();
    selbar.innerHTML =
      btn("front", tx("front"), ico("M8 8h12v12H8z", '<path d="M4 16V4h12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>')) +
      btn("back", tx("back"), ico("M4 16V4h12", '<path d="M8 8h12v12H8z" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/>')) +
      (grp ? btn("ungroup", tx("ungroup"), ico("M3 3h7v7H3zM14 14h7v7h-7z")) : l.length > 1 ? btn("group", tx("group"), ico("M3 3h7v7H3zM14 14h7v7h-7z", '<path d="M2 2h20v20H2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 3"/>')) : "") +
      `<span class="bd-sep"></span>` +
      btn("copy", tx("copy"), ico("M9 9h11v11H9zM5 15H4V4h11v1")) +
      btn("dup", tx("dup"), ico("M8 8h12v12H8zM4 16V4h12M14 11v6M11 14h6")) +
      btn("del", tx("del"), ico("M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"));
    selbar.hidden = false;
    // Above the selection (or below it if there is no room), inside the board
    const b = unionBox(l), c = cam(), s = stageSize();
    const sx = (x) => (x - c.cx) * c.z + s.w / 2, sy = (y) => (y - c.cy) * c.z + s.h / 2;
    const bw = selbar.offsetWidth, bh = selbar.offsetHeight;
    let left = (sx(b.x) + sx(b.x + b.w)) / 2 - bw / 2, top = sy(b.y) - bh - 14;
    if (top < 6) top = sy(b.y + b.h) + 14;
    if (top > s.h - bh - 6) top = Math.max(6, s.h - bh - 6);
    left = Math.min(Math.max(6, left), Math.max(6, s.w - bw - 6));
    selbar.style.left = Math.round(left) + "px"; selbar.style.top = Math.round(top) + "px";
  }
  function renderLabels() {
    tab.querySelector("span").textContent = tx("board");
    fab.title = tx("open"); fab.setAttribute("aria-label", tx("open"));
    win.querySelector(".bw-name").textContent = tx("board");
    win.setAttribute("aria-label", tx("board"));
    const set = (sel, label) => { const el = win.querySelector(sel); el.title = label; el.setAttribute("aria-label", label); };
    set('[data-w="page"]', tx("asPage")); set('[data-w="hide"]', tx("hide"));
    set('[data-w="size"]', geo.big ? tx("smaller") : tx("bigger"));
    win.querySelector('[data-w="size"]').innerHTML = geo.big ? ico("M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7") : ico("M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7");
    win.querySelector('[data-w="page"]').innerHTML = ico("M4 4h16v16H4zM4 9h16");
    renderBar(); renderFoot();
    layer.querySelectorAll(".bd-text,.bd-note-t,.bd-shape-t").forEach((el) => { el.dataset.ph = tx("typeHere"); });
  }

  // ——— Rich text: line breaks, bold/underline/strikethrough and spans with a color and/or a size ———
  const fontFor = (it) => it.size === "l" ? `700 ${sizeOf(it, "l")}px ${HEAD}` : `500 ${sizeOf(it, it.size || "m")}px ${BODY}`;
  const plainHTML = (text) => esc(text || "").replace(/\n/g, "<br>");
  const TAGS = { B: "b", STRONG: "b", U: "u", S: "strike", STRIKE: "strike", DEL: "strike" };
  function clean(html, strip = {}) {
    const box = document.createElement("div");
    box.innerHTML = html || "";
    const walk = (node) => [...node.childNodes].map((n) => {
      if (n.nodeType === 3) return esc(n.nodeValue);
      if (n.nodeName === "BR") return "<br>";
      if (n.nodeType !== 1) return "";
      let inner = walk(n);
      if (n.nodeName === "DIV" || n.nodeName === "P") return `<div>${inner || "<br>"}</div>`;
      const st = n.style || {}, deco = (st.textDecorationLine || st.textDecoration || "");
      const wraps = new Set();
      if (TAGS[n.nodeName]) wraps.add(TAGS[n.nodeName]);
      if (/bold|[6-9]00/.test(st.fontWeight || "")) wraps.add("b");
      if (/underline/.test(deco)) wraps.add("u");
      if (/line-through/.test(deco)) wraps.add("strike");
      wraps.forEach((t) => { inner = `<${t}>${inner}</${t}>`; });
      const c = strip.color ? "" : st.color || n.getAttribute("color") || "";
      const f = strip.size ? "" : st.fontSize || "";
      const css = (/^(#[0-9a-f]{3,8}|rgba?\([\d,.\s]+\))$/i.test(c) ? `color:${c};` : "") + (/^\d+(\.\d+)?px$/.test(f) ? `font-size:${f};` : "");
      return css ? `<span style="${css}">${inner}</span>` : inner;
    }).join("");
    return walk(box);
  }
  // Bold/underline/strike for the whole box: if all the text already has it, it goes; otherwise all of it gets it
  function toggleAll(html, tag) {
    const box = document.createElement("div");
    box.innerHTML = html || "";
    const texts = [], walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) if (walker.currentNode.nodeValue.trim()) texts.push(walker.currentNode);
    const has = (n) => { for (let p = n.parentNode; p && p !== box; p = p.parentNode) if (TAGS[p.nodeName] === tag) return true; return false; };
    const all = texts.length && texts.every(has);
    box.querySelectorAll(Object.keys(TAGS).filter((k) => TAGS[k] === tag).join(",")).forEach((el) => el.replaceWith(...el.childNodes));
    if (!all) texts.forEach((n) => { const w = document.createElement(tag); n.replaceWith(w); w.appendChild(n); });
    return clean(box.innerHTML);
  }
  const lum = (hex) => { const n = parseInt(hex.slice(1, 7), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
  const shapeInk = (it) => it.tc || (it.fill === "solid" && lum(it.color) < 0.6 ? "#ffffff" : NOTE_INK);

  // ——— Drawing ———
  const fillFor = (it) => it.fill === "solid" ? it.color : it.fill === "tint" ? it.color + "2e" : "transparent";
  function arrowHead(it) {
    const a = Math.atan2(it.y2 - it.y1, it.x2 - it.x1), lw = WIDTHS[it.w] || 4, len = 16 + lw * 2.2;
    return [[it.x2, it.y2], [it.x2 - len * Math.cos(a - 0.45), it.y2 - len * Math.sin(a - 0.45)], [it.x2 - len * Math.cos(a + 0.45), it.y2 - len * Math.sin(a + 0.45)]];
  }
  const penD = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("");
  function shapeSVG(it) {
    const w = Math.max(1, it.w), h = Math.max(1, it.h), sw = 4, x = sw / 2, y = sw / 2, iw = Math.max(0, w - sw), ih = Math.max(0, h - sw);
    const paint = `fill="${fillFor(it)}" stroke="${it.color}" stroke-width="${sw}" stroke-linejoin="round"`;
    const body = it.shape === "ellipse" ? `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${iw / 2}" ry="${ih / 2}" ${paint}/>`
      : it.shape === "diamond" ? `<polygon points="${w / 2},${y} ${w - x},${h / 2} ${w / 2},${h - y} ${x},${h / 2}" ${paint}/>`
      : `<rect x="${x}" y="${y}" width="${iw}" height="${ih}" rx="${Math.min(16, iw / 2, ih / 2)}" ${paint}/>`;
    return `<svg class="bd-shape" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${body}</svg>`;
  }
  function create(it) {
    let el;
    if (it.t === "line" || it.t === "pen") {
      el = document.createElementNS(SVGNS, "svg");
      el.setAttribute("class", "bd-it bd-svg");
    } else if (it.t === "img") {
      el = document.createElement("img");
      el.className = "bd-it bd-img"; el.draggable = false; el.alt = "";
      el.src = doc.assets[it.src] || "";
    } else {
      el = document.createElement("div");
      el.className = `bd-it bd-${it.t}`;
      if (it.t === "note") { const t = document.createElement("div"); t.className = "bd-note-t"; t.dataset.ph = tx("typeHere"); el.appendChild(t); }
      if (it.t === "rect") { el.innerHTML = `<span class="bd-shape-box"></span><div class="bd-shape-w"><div class="bd-shape-t"></div></div>`; el.querySelector(".bd-shape-t").dataset.ph = tx("typeHere"); }
      if (it.t === "text") el.dataset.ph = tx("typeHere");
    }
    el.dataset.id = it.id;
    return el;
  }
  const richOf = (it) => (it.html !== undefined ? it.html : plainHTML(it.text));
  function update(el, it) {
    const box = (h = true) => { el.style.left = it.x + "px"; el.style.top = it.y + "px"; el.style.width = it.w + "px"; if (h) el.style.height = it.h + "px"; };
    if (it.t === "text") {
      el.style.left = it.x + "px"; el.style.top = it.y + "px";
      el.classList.toggle("auto", !!it.auto);
      el.style.width = it.auto ? "" : it.w + "px";
      el.style.font = fontFor(it); el.style.lineHeight = "1.3"; el.style.color = it.color;
      if (editing !== it.id) el.innerHTML = richOf(it);
    } else if (it.t === "note") {
      el.style.left = it.x + "px"; el.style.top = it.y + "px"; el.style.width = it.w + "px"; el.style.minHeight = it.h + "px";
      el.style.background = it.bg;
      const t = el.firstChild;
      t.style.font = fontFor(it); t.style.lineHeight = "1.3"; t.style.color = it.color || NOTE_INK; t.style.minHeight = it.h + "px";
      if (editing !== it.id) t.innerHTML = richOf(it);
    } else if (it.t === "rect") {
      box();
      const key = [it.w, it.h, it.color, it.fill, it.shape].join("|");
      if (el.dataset.k !== key) { el.firstChild.innerHTML = shapeSVG(it); el.dataset.k = key; }
      const t = el.querySelector(".bd-shape-t");
      t.style.font = fontFor(it); t.style.lineHeight = "1.25"; t.style.color = shapeInk(it);
      if (editing !== it.id) t.innerHTML = it.text || it.html ? richOf(it) : "";
    } else if (it.t === "img") {
      box();
    } else if (it.t === "line" || it.t === "pen") {
      // Each line has its own small SVG around it (the canvas has no edges)
      const b = bbox(it), P = 40, lw = WIDTHS[it.w] || 4;
      const vx = b.x - P, vy = b.y - P, vw = b.w + P * 2, vh = b.h + P * 2;
      el.setAttribute("viewBox", `${vx} ${vy} ${vw} ${vh}`); el.setAttribute("width", vw); el.setAttribute("height", vh);
      el.style.left = vx + "px"; el.style.top = vy + "px";
      if (it.t === "line") {
        const d = `M${it.x1} ${it.y1}L${it.x2} ${it.y2}`;
        el.innerHTML = `<path class="hit" d="${d}"/><path d="${d}" stroke="${it.color}" stroke-width="${lw}" stroke-linecap="round" fill="none"/>` +
          (it.arrow ? `<polygon points="${arrowHead(it).map((p) => p.join(",")).join(" ")}" fill="${it.color}" stroke="${it.color}" stroke-width="${lw / 2}" stroke-linejoin="round"/>` : "");
      } else {
        const d = penD(it.pts);
        el.innerHTML = `<path class="hit" d="${d}"/><path d="${d}" stroke="${it.color}" stroke-width="${lw}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
      }
    }
  }
  // Texts and post-its remember their measured size (for the PDF and for arrows on other pages)
  function measure(it) {
    const el = els.get(it.id);
    if (!el || !el.offsetWidth) return;
    if (it.t === "text") { it.mw = el.offsetWidth; it.mh = el.offsetHeight; }
    else if (it.t === "note") it.mh = el.offsetHeight;
  }
  function draw() {
    const seen = new Set();
    items().forEach((it) => {
      let el = els.get(it.id);
      if (!el) { el = create(it); els.set(it.id, el); }
      if (it.t !== "line") update(el, it);
      seen.add(it.id);
      layer.appendChild(el);   // keeps the stacking order
    });
    els.forEach((el, id) => { if (!seen.has(id)) { el.remove(); els.delete(id); } });
    items().forEach((it) => { if (it.t === "text" || it.t === "note") measure(it); });
    relinkAll(true);
    drawSel(); renderBar(); renderFoot();
  }
  function bbox(it) {
    if (it.t === "line") return { x: Math.min(it.x1, it.x2), y: Math.min(it.y1, it.y2), w: Math.abs(it.x2 - it.x1), h: Math.abs(it.y2 - it.y1) };
    if (it.t === "pen") {
      let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
      it.pts.forEach((p) => { x1 = Math.min(x1, p[0]); y1 = Math.min(y1, p[1]); x2 = Math.max(x2, p[0]); y2 = Math.max(y2, p[1]); });
      return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
    }
    const el = els.get(it.id), live = el && el.offsetWidth && root.isConnected;
    if (it.t === "text") return { x: it.x, y: it.y, w: live ? el.offsetWidth : it.mw || it.w || 200, h: live ? el.offsetHeight : it.mh || sizeOf(it, it.size || "m") * 1.3 + 8 };
    if (it.t === "note") return { x: it.x, y: it.y, w: it.w, h: live ? el.offsetHeight : Math.max(it.h, it.mh || 0) };
    return { x: it.x, y: it.y, w: it.w, h: it.h };
  }
  function unionBox(list) {
    if (!list.length) return null;
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    list.forEach((it) => { const b = bbox(it); x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y); x2 = Math.max(x2, b.x + b.w); y2 = Math.max(y2, b.y + b.h); });
    return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
  }
  function drawSel() {
    ov.innerHTML = "";
    els.forEach((el, id) => el.classList.toggle("sel", selSet.has(id)));
    const pad = 6 / scale, hs = 16 / scale, bw = 1.5 / scale;
    const outline = (b, cls = "") => `<span class="bd-box${cls}" style="left:${b.x - pad}px;top:${b.y - pad}px;width:${b.w + pad * 2}px;height:${b.h + pad * 2}px;border-width:${bw}px"></span>`;
    let html = "";
    const marquee = drag && drag.type === "marquee" && drag.rect;
    if (marquee) html += `<span class="bd-mq" style="left:${marquee.x}px;top:${marquee.y}px;width:${marquee.w}px;height:${marquee.h}px;border-width:${bw}px"></span>`;
    // The shape an arrow is about to stick to
    const snapTo = drag && drag.hover && find(drag.hover);
    if (snapTo) { const b = bbox(snapTo); html += `<span class="bd-snap" style="left:${b.x - pad}px;top:${b.y - pad}px;width:${b.w + pad * 2}px;height:${b.h + pad * 2}px;border-width:${3 / scale}px"></span>`; }
    const it = current();
    if (!it) {
      const l = selItems();
      html += l.map((x) => (x.t === "line" ? "" : outline(bbox(x), " soft"))).join("");
      if (l.length > 1) html += outline(unionBox(l), oneGroup() ? " grp" : "");
      ov.innerHTML = html;
      renderSelbar();
      return;
    }
    const b = bbox(it);
    const handle = (name, x, y, cls = "") => `<span class="bd-h${cls}" data-h="${name}" style="left:${x - hs / 2}px;top:${y - hs / 2}px;width:${hs}px;height:${hs}px;border-width:${2 / scale}px"></span>`;
    if (it.t !== "line") html += outline(b);
    if (it.t === "line") html += handle("p1", it.x1, it.y1, it.a ? " on" : "") + handle("p2", it.x2, it.y2, it.b ? " on" : "");
    else if (it.t === "text") html += handle("e", b.x + b.w + pad, b.y + b.h / 2);
    else if (it.t !== "pen") html += handle("se", b.x + b.w + pad, b.y + b.h + pad);
    ov.innerHTML = html;
    renderSelbar();
  }

  // ——— Arrows that stick to shapes ———
  const center = (it) => { const b = bbox(it); return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; };
  function edgePoint(it, toward) {
    const b = bbox(it), GAP = 6, cx = b.x + b.w / 2, cy = b.y + b.h / 2, dx = toward.x - cx, dy = toward.y - cy;
    if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) return { x: cx, y: cy };
    const hw = b.w / 2 + GAP, hh = b.h / 2 + GAP;
    let k;
    if (it.t === "rect" && it.shape === "ellipse") k = 1 / Math.sqrt((dx * dx) / (hw * hw) + (dy * dy) / (hh * hh));
    else if (it.t === "rect" && it.shape === "diamond") k = 1 / (Math.abs(dx) / hw + Math.abs(dy) / hh);
    else k = Math.min(hw / Math.max(Math.abs(dx), 1e-6), hh / Math.max(Math.abs(dy), 1e-6));
    return { x: Math.round(cx + dx * k), y: Math.round(cy + dy * k) };
  }
  function relink(it) {
    const A = it.a && find(it.a), B = it.b && find(it.b);
    if (it.a && !A) delete it.a;
    if (it.b && !B) delete it.b;
    if (!A && !B) return;
    const ta = A ? center(A) : { x: it.x1, y: it.y1 }, tb = B ? center(B) : { x: it.x2, y: it.y2 };
    if (A) { const p = edgePoint(A, tb); it.x1 = p.x; it.y1 = p.y; }
    if (B) { const p = edgePoint(B, ta); it.x2 = p.x; it.y2 = p.y; }
  }
  function relinkAll(all) {
    items().forEach((it) => {
      if (it.t !== "line") return;
      if (it.a || it.b) relink(it);
      const el = els.get(it.id);
      if (el && (all || it.a || it.b)) update(el, it);
    });
  }
  // The topmost shape, post-it, text or image under a point
  function shapeAt(p, exclude) {
    const list = items();
    for (let i = list.length - 1; i >= 0; i--) {
      const it = list[i];
      if (!LINKABLE.has(it.t) || it.id === exclude) continue;
      const b = bbox(it), m = 8 / scale;
      if (p.x >= b.x - m && p.x <= b.x + b.w + m && p.y >= b.y - m && p.y <= b.y + b.h + m) return it;
    }
    return null;
  }

  // ——— Camera: an endless canvas you move and zoom ———
  const stageSize = () => ({ w: stage.clientWidth || 1, h: stage.clientHeight || 1 });
  function contentBox() { return unionBox(items()); }
  function fitCam(b) {
    b = b || contentBox() || { x: 0, y: 0, w: W, h: H };
    const s = stageSize(), m = 40;
    const z = clampZ(Math.min((s.w - m) / Math.max(b.w, 200), (s.h - m) / Math.max(b.h, 150), 1.5));
    return { cx: b.x + b.w / 2, cy: b.y + b.h / 2, z };
  }
  function cam() {
    const p = doc.pages[doc.page];
    if (!p.cam || !isFinite(p.cam.z)) p.cam = fitCam(items().length ? null : { x: 0, y: 0, w: W, h: H });
    return p.cam;
  }
  let camRaf = 0;
  function applyCam() {
    if (!stage.clientWidth) return;
    const c = cam(), s = stageSize();
    c.z = clampZ(c.z);
    const ox = s.w / 2 - c.cx * c.z, oy = s.h / 2 - c.cy * c.z;
    world.style.transform = `translate(${ox}px, ${oy}px) scale(${c.z})`;
    // Dot grid that moves with the canvas
    let g = 24 * c.z;
    while (g < 14) g *= 2;
    stage.style.backgroundSize = `${g}px ${g}px`;
    stage.style.backgroundPosition = `${ox}px ${oy}px`;
    const changed = scale !== c.z;
    scale = c.z;
    drawSel();
    if (changed) renderZoom();
    save();
  }
  function animateCam(to, ms = 220) {
    const from = { ...cam() }, t0 = performance.now();
    cancelAnimationFrame(camRaf);
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3), c = cam();
      c.cx = from.cx + (to.cx - from.cx) * e; c.cy = from.cy + (to.cy - from.cy) * e;
      c.z = Math.exp(Math.log(from.z) + (Math.log(to.z) - Math.log(from.z)) * e);
      applyCam();
      if (k < 1) camRaf = requestAnimationFrame(step);
    };
    camRaf = requestAnimationFrame(step);
  }
  // Zoom keeping one screen point still (the mouse, the fingers, or the middle)
  function zoomAt(z, sx, sy, animated) {
    const c = cam(), s = stageSize();
    z = clampZ(z);
    if (sx === undefined) { sx = s.w / 2; sy = s.h / 2; }
    const wx = (sx - s.w / 2) / c.z + c.cx, wy = (sy - s.h / 2) / c.z + c.cy;
    const to = { z, cx: wx - (sx - s.w / 2) / z, cy: wy - (sy - s.h / 2) / z };
    if (animated) animateCam(to); else { Object.assign(c, to); applyCam(); }
  }
  const zoomStep = (dir) => zoomAt(cam().z * (dir > 0 ? 1.25 : 0.8), undefined, undefined, true);
  const zoomFit = () => animateCam(fitCam());
  new ResizeObserver(() => applyCam()).observe(stage);
  // The browser may try to scroll the board to show the caret; the camera does that instead
  stage.addEventListener("scroll", () => { if (stage.scrollTop || stage.scrollLeft) { stage.scrollTop = 0; stage.scrollLeft = 0; } });

  // ——— Editing texts, post-its and shapes ———
  function startEdit(id, before) {
    const it = find(id), el = els.get(id);
    if (!it || !el || !TEXTISH.has(it.t)) return;
    endEdit();
    editing = id; selSet = new Set([id]); editBefore = before || snap();
    const target = textEl(it, el);
    target.innerHTML = it.text || it.html ? richOf(it) : "";
    target.contentEditable = "true";
    target.focus({ preventScroll: true });
    const r = document.createRange(); r.selectNodeContents(target); r.collapse(false);
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    drawSel(); renderBar();
    readable(it);
  }
  // Writing in a small window: the board comes closer so the letters can be read, and follows the caret
  function readable(it) {
    const c = cam(), px = sizeOf(it, it.size || "m") * c.z;
    if (px >= 14) { follow(); return; }
    const b = bbox(it), z = clampZ(17 / sizeOf(it, it.size || "m")), s = stageSize();
    // A text starts near the left edge (it grows to the right); boxes are centered
    animateCam({ z, cx: it.t === "text" ? b.x - 40 + s.w / 2 / z : b.x + b.w / 2, cy: b.y + b.h / 2 });
  }
  function follow() {
    if (!editing) return;
    const t = editTarget();
    if (!t) return;
    const s = getSelection();
    let r = null;
    if (s.rangeCount && t.contains(s.anchorNode)) { const rs = s.getRangeAt(0).getClientRects(); r = rs[rs.length - 1]; }
    if (!r || (!r.width && !r.height)) { const e = t.getBoundingClientRect(); r = { left: e.right - 2, right: e.right, top: e.bottom - 30, bottom: e.bottom }; }
    const st = stage.getBoundingClientRect(), m = 48, c = cam();
    let dx = 0, dy = 0;
    if (r.right > st.right - m) dx = r.right - (st.right - m); else if (r.left < st.left + m) dx = r.left - (st.left + m);
    if (r.bottom > st.bottom - m) dy = r.bottom - (st.bottom - m); else if (r.top < st.top + m) dy = r.top - (st.top + m);
    if (dx || dy) { c.cx += dx / c.z; c.cy += dy / c.z; applyCam(); }
  }
  function endEdit(silent) {
    if (!editing) return;
    const id = editing, it = find(id), el = els.get(id);
    editing = null;
    if (it && el) {
      const target = textEl(it, el);
      target.contentEditable = "false";
      it.text = target.innerText.replace(/\n+$/, "");
      it.html = it.text.trim() ? clean(target.innerHTML) : "";
      // An empty text box disappears; an empty post-it or shape stays
      if (it.t === "text" && !it.text.trim()) { doc.pages[doc.page].items = items().filter((x) => x.id !== id); selSet.delete(id); }
      else measure(it);
    }
    if (editBefore !== null && editBefore !== snap()) checkpoint(editBefore);
    editBefore = null;
    save();
    if (!silent) draw();
  }
  layer.addEventListener("paste", (e) => {
    if (!editing) return;
    const file = imageFrom(e.clipboardData);
    e.preventDefault();
    if (file) { addImages([file]); return; }
    document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
  });
  layer.addEventListener("input", () => {
    if (!editing) return;
    // Saved while typing too, so closing the tab never loses what was written
    const it = find(editing), t = editTarget();
    if (it && t) { it.text = t.innerText.replace(/\n+$/, ""); it.html = it.text.trim() ? clean(t.innerHTML) : ""; save(); }
    relinkAll(); drawSel(); follow();
  });
  layer.addEventListener("keyup", (e) => { if (editing && e.key.startsWith("Arrow")) follow(); });

  // Words selected while typing get their own color, size, bold, underline or strikethrough
  let lastRange = null;
  const editTarget = () => { const it = editing && find(editing); return it ? textEl(it, els.get(it.id)) : null; };
  document.addEventListener("selectionchange", () => {
    const t = editTarget(), s = getSelection();
    if (t && s.rangeCount && t.contains(s.anchorNode)) lastRange = s.getRangeAt(0).cloneRange();
  });
  const wordsChosen = () => { const t = editTarget(); return !!(t && lastRange && !lastRange.collapsed && t.contains(lastRange.commonAncestorContainer)); };
  function applyInline(prop, value) {
    const t = editTarget(), it = editing && find(editing);
    if (!wordsChosen()) return false;
    t.focus({ preventScroll: true });
    const s = getSelection(); s.removeAllRanges(); s.addRange(lastRange);
    document.execCommand("styleWithCSS", false, false);
    if (prop === "fmt") {
      document.execCommand({ b: "bold", u: "underline", s: "strikeThrough" }[value], false, null);
      if (s.rangeCount) lastRange = s.getRangeAt(0).cloneRange();
      drawSel(); relinkAll();
      return true;
    }
    document.execCommand(prop === "color" ? "foreColor" : "fontSize", false, prop === "color" ? value : "7");
    const made = [];
    t.querySelectorAll(prop === "color" ? "font[color]" : 'font[size="7"]').forEach((f) => {
      const sp = document.createElement("span");
      if (prop === "color") sp.style.color = f.getAttribute("color"); else sp.style.fontSize = sizeOf(it, value) + "px";
      sp.append(...f.childNodes);
      f.replaceWith(sp);
      // The new choice wins over older ones inside the selection
      sp.querySelectorAll("span,font").forEach((d) => { if (prop === "color") { d.style.color = ""; d.removeAttribute("color"); } else d.style.fontSize = ""; });
      made.push(sp);
    });
    if (made.length) {
      const r = document.createRange(); r.setStartBefore(made[0]); r.setEndAfter(made[made.length - 1]);
      s.removeAllRanges(); s.addRange(r); lastRange = r.cloneRange();
    }
    drawSel(); relinkAll();
    return true;
  }
  // Toolbar buttons don't take the caret away from the text being typed
  bar.addEventListener("mousedown", (e) => { if (editing && e.target.closest("button")) e.preventDefault(); });
  selbar.addEventListener("pointerdown", (e) => { e.stopPropagation(); e.preventDefault(); });

  // ——— Pointer work on the canvas ———
  const pt = (e) => { const r = stage.getBoundingClientRect(), c = cam(), s = stageSize(); return { x: (e.clientX - r.left - s.w / 2) / c.z + c.cx, y: (e.clientY - r.top - s.h / 2) / c.z + c.cy }; };
  let drag = null, spaceDown = false, pinch = null;
  const touches = new Map();
  function cancelDrag() {
    if (!drag) return;
    if (drag.before !== undefined && drag.type !== "move" && drag.type !== "handle") doc.pages[doc.page].items = JSON.parse(drag.before);
    else if (drag.before !== undefined && drag.moved !== false) doc.pages[doc.page].items = JSON.parse(drag.before);
    drag = null; stage.classList.remove("panning"); draw();
  }
  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".bd-selbar")) return;
    // Two fingers: move and zoom the canvas, whatever tool is on
    if (e.pointerType === "touch") {
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (touches.size === 2) {
        cancelDrag();
        const [a, b] = [...touches.values()], r = stage.getBoundingClientRect();
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, mx: (a.x + b.x) / 2 - r.left, my: (a.y + b.y) / 2 - r.top, c: { ...cam() } };
        return;
      }
      if (touches.size > 2) return;
    }
    if (e.button === 2 || laser) return;   // with the red pointer on, clicking only points
    const p = pt(e);
    const target = e.target.closest(".bd-it"), handle = e.target.closest(".bd-h");
    const hitId = target && target.dataset.id;
    // Clicks inside the box being typed in keep the caret
    if (editing && hitId === editing && !spaceDown && e.button === 0) return;
    if (editing) endEdit();
    e.preventDefault();
    // Whatever had the keyboard (an exercise box, the title) lets go, so shortcuts reach the board
    const ae = document.activeElement;
    if (ae && ae !== document.body && ae.blur) ae.blur();
    closeMenu();
    try { stage.setPointerCapture(e.pointerId); } catch (x) {}
    // Hand: space + drag, the middle button, or one finger on the empty canvas
    const emptyTouch = e.pointerType === "touch" && tool === "select" && !hitId && !handle;
    if (spaceDown || e.button === 1 || emptyTouch) {
      drag = { type: "pan", sx: e.clientX, sy: e.clientY, c: { ...cam() } };
      stage.classList.add("panning"); renderSelbar();
      return;
    }
    const before = snap();
    if (tool === "select") {
      const add = e.shiftKey || e.metaKey || e.ctrlKey;
      if (handle && current()) {
        const it = current();
        drag = { type: "handle", h: handle.dataset.h, start: p, orig: clone(it), ob: bbox(it), before };
        return;
      }
      if (hitId) {
        const wasOnly = selSet.size === 1 && selSet.has(hitId);
        const ids = withGroups([hitId]);
        if (add) {
          // Shift/⌘-click adds or removes one item (or its group), like on a desktop
          if (selSet.has(hitId)) { ids.forEach((id) => selSet.delete(id)); drawSel(); renderBar(); return; }
          ids.forEach((id) => selSet.add(id));
        } else if (!selSet.has(hitId)) selSet = ids;
        drawSel(); renderBar();
        drag = { type: "move", start: p, orig: selItems().map(clone), before, wasOnly, sx: e.clientX, sy: e.clientY, moved: false };
        return;
      }
      // Empty canvas: drag a rectangle to select several items
      drag = { type: "marquee", start: p, base: add ? new Set(selSet) : new Set(), rect: null };
      if (!add) selectOnly(null);
      drawSel(); renderBar();
      return;
    }
    if (tool === "pen") {
      const it = { id: uid(), t: "pen", pts: [[p.x, p.y]], color, w: width };
      items().push(it); selectOnly(null);
      drag = { type: "pen", it, before };
      draw();
      return;
    }
    if (tool === "text") {
      const it = { id: uid(), t: "text", x: Math.round(p.x), y: Math.round(p.y - SIZES[size] * 0.65), auto: true, text: "", color, size };
      items().push(it); setTool("select"); draw(); startEdit(it.id, before);
      return;
    }
    if (tool === "note") {
      const it = { id: uid(), t: "note", x: Math.round(p.x - 120), y: Math.round(p.y - 30), w: 240, h: 220, text: "", bg: noteBg };
      items().push(it); setTool("select"); draw(); startEdit(it.id, before);
      return;
    }
    if (tool === "rect") {
      const it = { id: uid(), t: "rect", shape, x: p.x, y: p.y, w: 0, h: 0, color, fill };
      items().push(it); selectOnly(it.id);
      drag = { type: "rect", it, start: p, before };
      draw();
      return;
    }
    if (tool === "line") {
      const from = shapeAt(p);
      const it = { id: uid(), t: "line", x1: Math.round(p.x), y1: Math.round(p.y), x2: Math.round(p.x), y2: Math.round(p.y), color, w: width, arrow };
      if (from) it.a = from.id;
      items().push(it); selectOnly(it.id);
      drag = { type: "line", it, before, start: p };
      draw();
    }
  });
  stage.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch" && touches.has(e.pointerId)) {
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && touches.size >= 2) {
        const [a, b] = [...touches.values()], r = stage.getBoundingClientRect(), s = stageSize(), c = cam(), o = pinch.c;
        const z = clampZ(o.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d);
        const mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
        // The canvas point that was under the fingers stays under them
        const wx = (pinch.mx - s.w / 2) / o.z + o.cx, wy = (pinch.my - s.h / 2) / o.z + o.cy;
        c.z = z; c.cx = wx - (mx - s.w / 2) / z; c.cy = wy - (my - s.h / 2) / z;
        applyCam();
        return;
      }
    }
    if (!drag) return;
    const p = pt(e), d = drag;
    if (d.type === "pan") {
      const c = cam();
      c.cx = d.c.cx - (e.clientX - d.sx) / c.z; c.cy = d.c.cy - (e.clientY - d.sy) / c.z;
      applyCam();
      return;
    }
    if (d.type === "pen") {
      const last = d.it.pts[d.it.pts.length - 1];
      if (Math.hypot(p.x - last[0], p.y - last[1]) * scale < 1.5) return;
      d.it.pts.push([Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10]);
      update(els.get(d.it.id), d.it);
      return;
    }
    if (d.type === "rect") {
      const it = d.it;
      it.x = Math.round(Math.min(p.x, d.start.x)); it.y = Math.round(Math.min(p.y, d.start.y));
      it.w = Math.round(Math.abs(p.x - d.start.x)); it.h = Math.round(Math.abs(p.y - d.start.y));
      if (e.shiftKey) { it.w = it.h = Math.max(it.w, it.h); }
      update(els.get(it.id), it); drawSel();
      return;
    }
    if (d.type === "line" || (d.type === "handle" && (d.h === "p1" || d.h === "p2"))) {
      const it = d.type === "line" ? d.it : current();
      if (!it) return;
      const end = d.type === "line" || d.h === "p2" ? "b" : "a", other = end === "b" ? "a" : "b";
      const ox = end === "b" ? it.x1 : it.x2, oy = end === "b" ? it.y1 : it.y2;
      let x = p.x, y = p.y;
      if (e.shiftKey) { const a = Math.round(Math.atan2(y - oy, x - ox) / (Math.PI / 4)) * (Math.PI / 4), r = Math.hypot(x - ox, y - oy); x = ox + r * Math.cos(a); y = oy + r * Math.sin(a); }
      // Over a shape, the end sticks to it
      const over = shapeAt(p, it[other]);
      d.hover = over ? over.id : null;
      if (over) it[end] = over.id; else delete it[end];
      if (end === "b") { it.x2 = Math.round(x); it.y2 = Math.round(y); } else { it.x1 = Math.round(x); it.y1 = Math.round(y); }
      relink(it);
      update(els.get(it.id), it); drawSel();
      return;
    }
    const dx = p.x - d.start.x, dy = p.y - d.start.y;
    if (d.type === "marquee") {
      const r = { x: Math.min(p.x, d.start.x), y: Math.min(p.y, d.start.y), w: Math.abs(dx), h: Math.abs(dy) };
      d.rect = r;
      // Everything the rectangle touches is selected (with its group)
      const hit = new Set(d.base);
      items().forEach((x) => { const b = bbox(x); if (b.x <= r.x + r.w && b.x + b.w >= r.x && b.y <= r.y + r.h && b.y + b.h >= r.y) hit.add(x.id); });
      selSet = withGroups(hit);
      drawSel();
      return;
    }
    if (d.type === "move") {
      if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 4) return;
      if (!d.moved) { d.moved = true; selbar.hidden = true; }
      d.orig.forEach((o) => {
        const it = find(o.id);
        if (!it) return;
        translate(it, o, dx, dy);
        // A dragged arrow lets go of shapes that stay behind
        if (it.t === "line") { if (it.a && !selSet.has(it.a)) delete it.a; if (it.b && !selSet.has(it.b)) delete it.b; }
        if (it.t !== "line") update(els.get(it.id), it);
      });
      relinkAll(true); drawSel();
      return;
    }
    const it = current(), o = d.orig;
    if (!it) return;
    if (d.type === "handle") {
      if (d.h === "e") { it.auto = false; it.w = Math.max(80, Math.round(d.ob.w + dx)); }
      else if (d.h === "se") {
        it.w = Math.max(40, Math.round(o.w + dx));
        it.h = it.t === "img" ? Math.round(it.w * o.h / o.w) : Math.max(40, Math.round((it.t === "note" ? d.ob.h : o.h) + dy));
        if (e.shiftKey && it.t === "rect") it.h = Math.round(it.w * o.h / Math.max(1, o.w));
      }
    }
    update(els.get(it.id), it); relinkAll(); drawSel();
  });
  function finishDrag(e) {
    if (e && e.pointerType === "touch") {
      touches.delete(e.pointerId);
      if (pinch) { if (!touches.size) pinch = null; return; }
    }
    const d = drag;
    if (!d) return;
    drag = null;
    if (d.type === "pan") { stage.classList.remove("panning"); drawSel(); return; }
    if (d.type === "pen" && d.it.pts.length === 1) d.it.pts.push([d.it.pts[0][0] + 0.5, d.it.pts[0][1] + 0.5]);
    if (d.type === "rect" && (d.it.w < 12 || d.it.h < 12)) Object.assign(d.it, { w: 260, h: 160, x: Math.round(d.start.x - 130), y: Math.round(d.start.y - 80) });
    if (d.type === "line" && Math.hypot(d.it.x2 - d.it.x1, d.it.y2 - d.it.y1) < 10 && !d.it.b) {
      // A tap with the arrow tool: a ready-made arrow (out of the shape if it started on one)
      d.it.x2 = d.it.x1 + 220; d.it.y2 = d.it.y1;
      if (d.it.a) { const s = bbox(find(d.it.a)); d.it.x2 = Math.round(s.x + s.w + 180); d.it.y2 = Math.round(s.y + s.h / 2); }
      relink(d.it);
    }
    if (d.type === "rect" || d.type === "line") setTool("select"), selectOnly(d.it.id);
    if (d.type === "marquee") { drawSel(); renderBar(); return; }
    // A second tap on a text, post-it or shape that was already selected starts typing
    if (d.type === "move" && !d.moved) {
      const it = current();
      if (d.wasOnly && it && TEXTISH.has(it.t)) startEdit(it.id);
      else drawSel();
      return;
    }
    if (d.before !== snap()) { checkpoint(d.before); save(); }
    draw();
  }
  stage.addEventListener("pointerup", finishDrag);
  stage.addEventListener("pointercancel", finishDrag);
  stage.addEventListener("dblclick", (e) => {
    const target = e.target.closest(".bd-text,.bd-note,.bd-rect");
    if (target && tool === "select" && editing !== target.dataset.id) startEdit(target.dataset.id);
    // Double-click on the empty canvas: write right there
    else if (!target && tool === "select" && !e.target.closest(".bd-it,.bd-selbar")) {
      const p = pt(e), before = snap();
      const it = { id: uid(), t: "text", x: Math.round(p.x), y: Math.round(p.y - SIZES[size] * 0.65), auto: true, text: "", color, size };
      items().push(it); draw(); startEdit(it.id, before);
    }
  });
  stage.addEventListener("contextmenu", (e) => {
    // Right-click selects what is under the mouse and shows its actions
    const target = e.target.closest(".bd-it");
    if (!target) return;
    e.preventDefault();
    if (editing) endEdit();
    if (!selSet.has(target.dataset.id)) selectOnly(target.dataset.id);
    drawSel(); renderBar();
  });
  // Trackpad/wheel moves the canvas; with Ctrl/⌘ (or pinching the trackpad) it zooms
  stage.addEventListener("wheel", (e) => {
    e.preventDefault();
    const c = cam(), r = stage.getBoundingClientRect();
    const k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
    if (e.ctrlKey || e.metaKey) { zoomAt(c.z * Math.exp(-e.deltaY * k * 0.0045), e.clientX - r.left, e.clientY - r.top); return; }
    let dx = e.deltaX * k, dy = e.deltaY * k;
    if (e.shiftKey && !dx) { dx = dy; dy = 0; }
    c.cx += dx / c.z; c.cy += dy / c.z;
    applyCam();
  }, { passive: false });

  // ——— Red pointer (laser): a dot with a short fading trail that follows the mouse over the board
  // and, while it's on, over the whole page (clicks still go through to the page) ———
  let laser = false, trail = [], lzRaf = 0;
  const lz = document.createElement("canvas");
  lz.className = "bd-laser"; lz.hidden = true; lz.setAttribute("aria-hidden", "true");
  document.body.appendChild(lz);
  const lzCtx = lz.getContext("2d");
  function setLaser(on) {
    laser = on; lz.hidden = !on; trail = [];
    document.documentElement.classList.toggle("laser-on", on);
    renderBar(); renderSelbar();
    if (on && !lzRaf) lzRaf = requestAnimationFrame(drawLaser);
  }
  function drawLaser() {
    lzRaf = 0;
    const dpr = window.devicePixelRatio || 1, w = innerWidth, h = innerHeight;
    if (lz.width !== Math.round(w * dpr) || lz.height !== Math.round(h * dpr)) { lz.width = Math.round(w * dpr); lz.height = Math.round(h * dpr); }
    lzCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lzCtx.clearRect(0, 0, w, h);
    if (!laser) return;
    const now = performance.now(), LIFE = 380;
    trail = trail.filter((q) => now - q.t < LIFE);
    lzCtx.lineCap = "round"; lzCtx.lineJoin = "round";
    for (let i = 1; i < trail.length; i++) {
      const a = trail[i - 1], b = trail[i];
      if (a.gap || b.gap) continue;
      const life = 1 - (now - b.t) / LIFE;
      lzCtx.strokeStyle = `rgba(240, 40, 40, ${0.55 * life})`;
      lzCtx.lineWidth = 2 + 6 * life;
      lzCtx.beginPath(); lzCtx.moveTo(a.x, a.y); lzCtx.lineTo(b.x, b.y); lzCtx.stroke();
    }
    const last = lzLast;
    if (last) {
      const g = lzCtx.createRadialGradient(last.x, last.y, 0, last.x, last.y, 18);
      g.addColorStop(0, "rgba(255, 60, 60, .55)"); g.addColorStop(1, "rgba(255, 60, 60, 0)");
      lzCtx.fillStyle = g; lzCtx.beginPath(); lzCtx.arc(last.x, last.y, 18, 0, Math.PI * 2); lzCtx.fill();
      lzCtx.fillStyle = "#ff2b2b"; lzCtx.strokeStyle = "#fff"; lzCtx.lineWidth = 1.5;
      lzCtx.beginPath(); lzCtx.arc(last.x, last.y, 6.5, 0, Math.PI * 2); lzCtx.fill(); lzCtx.stroke();
    }
    lzRaf = requestAnimationFrame(drawLaser);
  }
  let lzLast = null;
  addEventListener("pointermove", (e) => {
    if (!laser) return;
    lzLast = { x: e.clientX, y: e.clientY };
    trail.push({ x: e.clientX, y: e.clientY, t: performance.now() });
  }, { passive: true, capture: true });
  document.addEventListener("pointerout", (e) => { if (laser && !e.relatedTarget) { lzLast = null; trail.push({ gap: true, t: performance.now() }); } });
  // In full screen only the board is shown, so the pointer layer moves inside it
  ["fullscreenchange", "webkitfullscreenchange"].forEach((ev) => document.addEventListener(ev, () => ((document.fullscreenElement || document.webkitFullscreenElement) === root ? root : document.body).appendChild(lz)));

  // ——— Actions ———
  function setTool(t) { tool = t; if (t !== "select") selectOnly(null); drawSel(); renderBar(); }
  // Applies an option (color, fill…) to every selected item that has it
  function changeSelected(prop, value) {
    const list = selItems().filter((it) => it[prop] !== undefined || (prop === "arrow" && it.t === "line") || (prop === "shape" && it.t === "rect") || ((it.t === "note" || it.t === "rect") && prop === "size") || (it.t === "note" && prop === "color"));
    if (!list.length) return false;
    checkpoint();
    list.forEach((it) => {
      it[prop] = value;
      // Changing the whole box also resets words that had their own color/size
      if ((prop === "color" || prop === "size") && it.html && it.t !== "rect") it.html = clean(it.html, { [prop]: true });
      if (prop === "size" && it.html && it.t === "rect") it.html = clean(it.html, { size: true });
    });
    save(); draw();
    return true;
  }
  // No words selected while typing: the option applies to the whole box, and typing goes on
  function wholeWhileEditing(prop, value) {
    const t = editTarget(), it = editing && find(editing);
    if (!t) return false;
    if (prop === "fmt") t.innerHTML = toggleAll(t.innerHTML, { b: "b", u: "u", s: "strike" }[value]);
    else {
      if (it.t === "rect" && prop === "color") it.tc = value; else it[prop] = value;
      t.innerHTML = clean(t.innerHTML, { [prop]: true });
    }
    update(els.get(it.id), it);
    t.focus({ preventScroll: true });
    const r = document.createRange(); r.selectNodeContents(t); r.collapse(false);
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    relinkAll(); drawSel(); renderBar();
    return true;
  }
  function formatSelected(v) {
    const list = selItems().filter((it) => TEXTISH.has(it.t) && (it.text || "").trim());
    if (!list.length) return;
    checkpoint();
    list.forEach((it) => { it.html = toggleAll(richOf(it), { b: "b", u: "u", s: "strike" }[v]); });
    save(); draw();
  }
  function removeSelected() {
    if (!selSet.size) return;
    checkpoint();
    doc.pages[doc.page].items = items().filter((i) => !selSet.has(i.id));
    selectOnly(null); save(); draw();
  }
  // Copies keep their groups and their arrows (when the shapes come along too)
  function cloneSet(list, dx, dy) {
    const ids = {}, gs = {};
    list.forEach((s) => { ids[s.id] = uid(); });
    return list.map((src) => {
      const it = clone(src);
      it.id = ids[src.id];
      if (it.g) it.g = gs[it.g] || (gs[it.g] = uid());
      if (it.t === "line") { if (it.a) { if (ids[it.a]) it.a = ids[it.a]; else delete it.a; } if (it.b) { if (ids[it.b]) it.b = ids[it.b]; else delete it.b; } }
      translate(it, src, dx, dy);
      return it;
    });
  }
  function duplicate(list, offset = 30) {
    if (!list.length) return;
    checkpoint();
    const copies = cloneSet(list, offset, offset);
    items().push(...copies);
    selSet = new Set(copies.map((c) => c.id)); save(); draw();
  }
  function copySelected(silent) {
    if (!selSet.size) return null;
    const list = selItems().map(clone);
    clip = { items: list, text: list.map((i) => i.text || "").filter(Boolean).join("\n") };
    if (!silent) {
      try { navigator.clipboard && navigator.clipboard.writeText(clip.text).catch(() => {}); } catch (x) {}
      flash(tx("copied"));
    }
    renderBar();
    return clip;
  }
  function pasteClip() {
    if (!clip || !clip.items.length) return;
    // Pasted next to the original if it is on screen, otherwise in the middle of the view
    const b = unionBox(clip.items), c = cam(), s = stageSize();
    const onScreen = Math.abs(b.x + b.w / 2 - c.cx) < s.w / 2 / c.z && Math.abs(b.y + b.h / 2 - c.cy) < s.h / 2 / c.z;
    const dx = onScreen && find(clip.items[0].id) ? 40 : Math.round(c.cx - (b.x + b.w / 2)), dy = onScreen && find(clip.items[0].id) ? 40 : Math.round(c.cy - (b.y + b.h / 2));
    checkpoint();
    const copies = cloneSet(clip.items, dx, dy);
    items().push(...copies);
    clip.items = copies.map(clone);   // pasting again goes a step further
    selSet = new Set(copies.map((x) => x.id)); setTool("select"); save(); draw();
  }
  function restack(front) {
    if (!selSet.size) return;
    checkpoint();
    const sel = items().filter((i) => selSet.has(i.id)), rest = items().filter((i) => !selSet.has(i.id));
    doc.pages[doc.page].items = front ? [...rest, ...sel] : [...sel, ...rest];
    save(); draw();
  }
  function group(on) {
    const l = selItems();
    if (on ? l.length < 2 : !l.some((i) => i.g)) return;
    checkpoint();
    const g = uid();
    l.forEach((i) => { if (on) i.g = g; else delete i.g; });
    save(); draw();
  }
  function goPage(n) {
    endEdit(true);
    doc.page = Math.min(Math.max(0, n), doc.pages.length - 1);
    selectOnly(null); undo = []; redo = []; save(); draw(); applyCam();
  }
  // PDF: one page or all of them
  function closeMenu() { menu.hidden = true; }
  let menuFor = null;
  function openMenu(b, html) {
    if (!menu.hidden && menuFor === b.dataset.act) { closeMenu(); return; }
    menuFor = b.dataset.act;
    menu.innerHTML = html;
    menu.hidden = false;
    const rr = root.getBoundingClientRect(), br = b.getBoundingClientRect();
    menu.style.left = "auto"; menu.style.right = Math.max(6, Math.round(rr.right - br.right)) + "px";
    // Under the button at the top, above the button at the bottom
    if (br.top - rr.top > rr.height / 2) { menu.style.top = "auto"; menu.style.bottom = Math.round(rr.bottom - br.top + 6) + "px"; }
    else { menu.style.bottom = "auto"; menu.style.top = Math.round(br.bottom - rr.top + 6) + "px"; }
  }
  function openPdfMenu(b) {
    if (doc.pages.length < 2) { exportPdf([doc.page]); return; }
    openMenu(b, `<button type="button" data-act="pdf1">${ico("M6 3h9l4 4v14H6z")}<span>${esc(tx("pdfOne"))} (${doc.page + 1})</span></button>
      <button type="button" data-act="pdfall">${ico("M8 3h9l4 4v12H8zM4 7v14h11")}<span>${esc(tx("pdfAll")(doc.pages.length))}</span></button>`);
  }
  function openDelMenu(b) {
    const n = doc.pages.length;
    openMenu(b, (n > 1 ? `<button type="button" data-act="delpage">${ico("M6 3h9l4 4v14H6zM9 13h6")}<span>${esc(tx("delPage"))} (${doc.page + 1})</span></button>`
      : `<button type="button" data-act="emptypage">${ico("M6 3h9l4 4v14H6zM9 13h6")}<span>${esc(tx("emptyPage"))}</span></button>`) +
      (n > 1 ? `<button type="button" data-act="delall" class="danger">${ico("M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3")}<span>${esc(tx("delAll")(n))}</span></button>` : ""));
  }
  document.addEventListener("pointerdown", (e) => { if (!menu.hidden && !menu.contains(e.target) && !e.target.closest('[data-act="pdf"],[data-act="delmenu"]')) closeMenu(); }, true);

  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b || b.disabled) return;
    const a = b.dataset.act, v = b.dataset.v;
    if (a === "laser") { endEdit(); setLaser(!laser); return; }
    if (a === "tool") { endEdit(); if (laser) setLaser(false); setTool(v); }
    else if (a === "color") { color = v; if (editing && applyInline("color", v)) return; wholeWhileEditing("color", v) || changeSelected("color", v) || renderBar(); }
    else if (a === "bg") { noteBg = v; changeSelected("bg", v) || renderBar(); }
    else if (a === "fill") { fill = v; changeSelected("fill", v) || renderBar(); }
    else if (a === "shape") { shape = v; changeSelected("shape", v) || renderBar(); }
    else if (a === "size") { if (!editing || find(editing).t === "text") size = v; if (editing && applyInline("size", v)) return; wholeWhileEditing("size", v) || changeSelected("size", v) || renderBar(); }
    else if (a === "fmt") { if (editing) { applyInline("fmt", v) || wholeWhileEditing("fmt", v); } else formatSelected(v); }
    else if (a === "width") { width = v; changeSelected("w", v) || renderBar(); }
    else if (a === "arrow") { const it = current(); arrow = !(it && it.t === "line" ? it.arrow : arrow); changeSelected("arrow", arrow) || renderBar(); }
    else if (a === "image") fileIn.click();
    else if (a === "undo") restore(undo, redo);
    else if (a === "redo") restore(redo, undo);
    else if (a === "del") removeSelected();
    else if (a === "dup") duplicate(selItems());
    else if (a === "copy") copySelected();
    else if (a === "paste") pasteClip();
    else if (a === "front") restack(true);
    else if (a === "back") restack(false);
    else if (a === "group") group(true);
    else if (a === "ungroup") group(false);
    else if (a === "pdf") openPdfMenu(b);
    else if (a === "pdf1") { closeMenu(); exportPdf([doc.page]); }
    else if (a === "pdfall") { closeMenu(); exportPdf(doc.pages.map((_, i) => i)); }
    else if (a === "full") toggleFull();
    else if (a === "zin") zoomStep(1);
    else if (a === "zout") zoomStep(-1);
    else if (a === "zfit") zoomFit();
    else if (a === "prev") goPage(doc.page - 1);
    else if (a === "next") goPage(doc.page + 1);
    else if (a === "addpage") { endEdit(true); doc.pages.splice(doc.page + 1, 0, { items: [] }); goPage(doc.page + 1); }
    else if (a === "delmenu") openDelMenu(b);
    else if (a === "delpage") {
      closeMenu();
      if (doc.pages.length < 2 || (items().length && !confirm(tx("delPageQ")))) return;
      doc.pages.splice(doc.page, 1); goPage(Math.min(doc.page, doc.pages.length - 1));
    }
    else if (a === "emptypage") {
      closeMenu();
      if (!items().length || !confirm(tx("emptyQ"))) return;
      endEdit(true); checkpoint(); doc.pages[doc.page].items = []; delete doc.pages[doc.page].cam; selectOnly(null); save(); draw(); applyCam();
    }
    else if (a === "delall") {
      closeMenu();
      if (!confirm(tx("newQ")(doc.pages.length))) return;
      endEdit(true); doc = newDoc(); selectOnly(null); undo = []; redo = []; save(true); draw(); applyCam();
    }
  });
  titleIn.addEventListener("input", () => { doc.title = titleIn.value; save(); });
  fileIn.addEventListener("change", () => { addImages([...fileIn.files]); fileIn.value = ""; });

  // ——— Images: paste, drop, or the button ———
  function imageFrom(dt) {
    if (!dt) return null;
    for (const item of dt.items || []) if (item.kind === "file" && item.type.startsWith("image/")) return item.getAsFile();
    return null;
  }
  function shrink(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        resolve({ src: c.toDataURL("image/jpeg", 0.88), w: c.width, h: c.height });
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(); };
      img.src = url;
    });
  }
  async function addImages(files, at) {
    files = files.filter((f) => f && f.type.startsWith("image/"));
    if (!files.length) return;
    endEdit(true);
    const before = snap(), c = cam(), s = stageSize();
    let off = 0;
    selectOnly(null);
    for (const f of files) {
      let r;
      try { r = await shrink(f); } catch (e) { continue; }
      const id = uid();
      doc.assets[id] = r.src;
      // Big enough to see, never bigger than the visible part of the canvas
      const k = Math.min(1, 760 / r.w, 560 / r.h, (s.w * 0.8) / c.z / r.w, (s.h * 0.8) / c.z / r.h), w = Math.round(r.w * k), h = Math.round(r.h * k);
      const cx = at ? at.x : c.cx, cy = at ? at.y : c.cy;
      const it = { id: uid(), t: "img", src: id, x: Math.round(cx - w / 2 + off), y: Math.round(cy - h / 2 + off), w, h };
      items().push(it); selSet.add(it.id); off += 30;
    }
    setTool("select");
    checkpoint(before); save(); draw();
  }
  stage.addEventListener("dragover", (e) => { if ([...(e.dataTransfer.types || [])].includes("Files")) { e.preventDefault(); stage.classList.add("drop"); } });
  stage.addEventListener("dragleave", () => stage.classList.remove("drop"));
  stage.addEventListener("drop", (e) => {
    e.preventDefault(); stage.classList.remove("drop");
    addImages([...e.dataTransfer.files], pt(e));
  });

  // ——— Keyboard, copy and paste (only while the teacher is working on the board) ———
  const visible = () => root.isConnected && root.offsetParent !== null;
  document.addEventListener("pointerdown", (e) => { focused = root.contains(e.target); }, true);
  const typingElsewhere = () => {
    const a = document.activeElement;
    return a && a !== document.body && !root.contains(a) || (a && root.contains(a) && (a === titleIn));
  };
  const active = () => visible() && focused && !typingElsewhere();
  document.addEventListener("keydown", (e) => {
    const mod = e.metaKey || e.ctrlKey, k = e.key.toLowerCase();
    if (editing) {
      if (e.key === "Escape") { e.preventDefault(); endEdit(); return; }
      // ⌘B / ⌘U while typing: words if chosen, otherwise the whole box
      if (mod && (k === "b" || k === "u") && !e.shiftKey && !e.altKey) { e.preventDefault(); applyInline("fmt", k) || wholeWhileEditing("fmt", k); }
      return;
    }
    if (!active()) return;
    if (e.key === " " && !mod) { e.preventDefault(); if (!spaceDown) { spaceDown = true; stage.classList.add("hand"); } return; }
    if (mod && k === "z") { e.preventDefault(); e.shiftKey ? restore(redo, undo) : restore(undo, redo); }
    else if (mod && k === "y") { e.preventDefault(); restore(redo, undo); }
    else if (mod && k === "d") { e.preventDefault(); duplicate(selItems()); }
    else if (mod && k === "g") { e.preventDefault(); group(!e.shiftKey); }
    else if (mod && (k === "b" || k === "u") && selSet.size) { e.preventDefault(); formatSelected(k); }
    else if (mod && (k === "=" || k === "+")) { e.preventDefault(); zoomStep(1); }
    else if (mod && k === "-") { e.preventDefault(); zoomStep(-1); }
    else if (mod && k === "0") { e.preventDefault(); zoomAt(1, undefined, undefined, true); }
    else if (mod && k === "a") { e.preventDefault(); setTool("select"); selSet = new Set(items().map((i) => i.id)); drawSel(); renderBar(); }
    else if (mod) return;
    else if ((e.key === "Delete" || e.key === "Backspace") && selSet.size) { e.preventDefault(); removeSelected(); }
    else if (e.key === "Escape") { if (laser) setLaser(false); closeMenu(); selectOnly(null); setTool("select"); }
    else if (e.key === "]" && selSet.size) { e.preventDefault(); restack(true); }
    else if (e.key === "[" && selSet.size) { e.preventDefault(); restack(false); }
    else if (e.key === "!" || (e.shiftKey && e.code === "Digit1")) { e.preventDefault(); zoomFit(); }
    else if (k === "k") { e.preventDefault(); setLaser(!laser); }
    else if (e.key === "Enter" && current()) { const it = current(); if (TEXTISH.has(it.t)) { e.preventDefault(); startEdit(it.id); } }
    else if (e.key.startsWith("Arrow") && selSet.size) {
      e.preventDefault();
      const step = e.shiftKey ? 10 : 2;
      const dx = e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0, dy = e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0;
      checkpoint();
      selItems().forEach((it) => { translate(it, clone(it), dx, dy); if (it.t === "line") { if (it.a && !selSet.has(it.a)) delete it.a; if (it.b && !selSet.has(it.b)) delete it.b; } });
      save(); draw();
    }
    else {
      const map = { v: "select", p: "pen", t: "text", n: "note", r: "rect", l: "line", a: "line" };
      if (map[k]) { e.preventDefault(); setTool(map[k]); }
    }
  });
  document.addEventListener("keyup", (e) => { if (e.key === " " && spaceDown) { spaceDown = false; stage.classList.remove("hand"); } });
  addEventListener("blur", () => { spaceDown = false; stage.classList.remove("hand"); });
  document.addEventListener("copy", (e) => {
    if (!active() || editing || !selSet.size) return;
    const c = copySelected(true);
    e.preventDefault();
    e.clipboardData.setData("text/plain", c.text);
    e.clipboardData.setData("application/x-yeb-board", JSON.stringify(c.items));
  });
  document.addEventListener("cut", (e) => {
    if (!active() || editing || !selSet.size) return;
    const c = copySelected(true);
    e.preventDefault();
    e.clipboardData.setData("text/plain", c.text);
    e.clipboardData.setData("application/x-yeb-board", JSON.stringify(c.items));
    removeSelected();
  });
  document.addEventListener("paste", (e) => {
    if (!active() || editing) return;
    const file = imageFrom(e.clipboardData);
    e.preventDefault();
    if (file) { addImages([file]); return; }
    const text = e.clipboardData.getData("text/plain");
    let mine = null;
    try { mine = JSON.parse(e.clipboardData.getData("application/x-yeb-board") || "null"); } catch (x) {}
    if (mine && (!clip || JSON.stringify(clip.items.map((i) => i.t)) !== JSON.stringify(mine.map((i) => i.t)))) clip = { items: mine, text };
    if (mine || (clip && text === clip.text)) { pasteClip(); return; }
    if (!text.trim()) return;
    const before = snap(), c = cam();
    const it = { id: uid(), t: "text", x: Math.round(c.cx - 300), y: Math.round(c.cy - 40), w: 600, text: text.trim(), color, size: "s" };
    items().push(it); selectOnly(it.id); checkpoint(before); save(); draw();
  });

  // ——— PDF (made in the browser: one image per page; each page as big as what is drawn on it) ———
  // Rich text → tokens {s, px, color, b, u, s} and line breaks, like the browser shows them
  function tokensOf(it, basePx, baseColor) {
    const out = [], box = document.createElement("div");
    box.innerHTML = richOf(it);
    const lastBr = () => !out.length || out[out.length - 1].br;
    const walk = (node, st) => node.childNodes.forEach((n) => {
      if (n.nodeType === 3) { if (n.nodeValue) out.push({ s: n.nodeValue, ...st }); return; }
      if (n.nodeName === "BR") { out.push({ br: true }); return; }
      if (n.nodeType !== 1) return;
      const block = n.nodeName === "DIV" || n.nodeName === "P", tag = TAGS[n.nodeName];
      if (block && !lastBr()) out.push({ br: true });
      walk(n, { px: n.style.fontSize ? parseFloat(n.style.fontSize) : st.px, color: n.style.color || st.color, b: st.b || tag === "b", u: st.u || tag === "u", k: st.k || tag === "strike" });
      if (block && !lastBr()) out.push({ br: true });
    });
    walk(box, { px: basePx, color: baseColor, b: false, u: false, k: false });
    while (out.length && out[out.length - 1].br) out.pop();
    return out;
  }
  function drawRich(ctx, it, x, y, maxW, opt = {}) {
    const basePx = sizeOf(it, it.size || "m"), weight = it.size === "l" ? 700 : 500, fam = it.size === "l" ? HEAD : BODY, lhK = opt.lh || 1.3;
    const font = (tk) => `${tk.b ? 800 : weight} ${tk.px}px ${fam}`;
    const lines = [{ runs: [], w: 0, px: 0 }];
    const nl = () => lines.push({ runs: [], w: 0, px: 0 });
    const add = (str, tk) => {
      ctx.font = font(tk);
      const Ln = lines[lines.length - 1], w = ctx.measureText(str).width, space = /^\s+$/.test(str);
      if (space && !Ln.runs.length && lines.length > 1 && maxW !== Infinity) return;
      if (!space && Ln.w + w > maxW && Ln.runs.length) { nl(); return add(str, tk); }
      if (!space && w > maxW) {   // a word longer than the box breaks by letters
        let part = "";
        for (const ch of str) { if (ctx.measureText(part + ch).width > maxW && part) { add(part, tk); nl(); part = ch; } else part += ch; }
        if (part) add(part, tk);
        return;
      }
      Ln.runs.push({ ...tk, s: str, x: Ln.w, w }); Ln.w += w; Ln.px = Math.max(Ln.px, tk.px);
    };
    tokensOf(it, basePx, opt.ink || (it.t === "note" ? it.color || NOTE_INK : it.color)).forEach((tk) => {
      if (tk.br) { nl(); return; }
      tk.s.split(/(\s+)/).forEach((p) => p && add(p, tk));
    });
    const total = lines.reduce((a, Ln) => a + (Ln.px || basePx) * lhK, 0);
    let top = opt.boxH ? y + (opt.boxH - total) / 2 : y;
    ctx.textBaseline = "alphabetic";
    lines.forEach((Ln) => {
      const px = Ln.px || basePx, lh = px * lhK, base = top + (lh - px) / 2 + px * 0.84;
      const off = opt.center ? (maxW - Ln.w) / 2 : 0;
      Ln.runs.forEach((r) => {
        ctx.font = font(r); ctx.fillStyle = r.color; ctx.fillText(r.s, x + off + r.x, base);
        if (r.u || r.k) {
          ctx.fillStyle = r.color;
          const th = Math.max(1.5, r.px / 14);
          if (r.u) ctx.fillRect(x + off + r.x, base + r.px * 0.12, r.w, th);
          if (r.k) ctx.fillRect(x + off + r.x, base - r.px * 0.3, r.w, th);
        }
      });
      top += lh;
    });
  }
  function roundRect(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  const loadImg = (src) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  // What a page covers: its starting area plus everything drawn on it, with a margin
  function pageBounds(list) {
    const was = doc.page, pi = doc.pages.findIndex((p) => p.items === list);
    if (pi >= 0) doc.page = pi;
    const b = unionBox(list);
    doc.page = was;
    let x1 = 0, y1 = 0, x2 = W, y2 = H;
    if (b) { x1 = Math.min(x1, b.x - 40); y1 = Math.min(y1, b.y - 40); x2 = Math.max(x2, b.x + b.w + 40); y2 = Math.max(y2, b.y + b.h + 40); }
    return { x: Math.floor(x1), y: Math.floor(y1), w: Math.ceil(x2 - x1), h: Math.ceil(y2 - y1) };
  }
  async function pageCanvas(list, bounds) {
    const k = Math.min(2, Math.sqrt(16e6 / (bounds.w * bounds.h)));
    const c = document.createElement("canvas");
    c.width = Math.round(bounds.w * k); c.height = Math.round(bounds.h * k);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
    ctx.scale(k, k); ctx.translate(-bounds.x, -bounds.y);
    for (const it of list) {
      ctx.save();
      if (it.t === "rect") {
        const sw = 4, x = it.x + sw / 2, y = it.y + sw / 2, w = Math.max(0, it.w - sw), h = Math.max(0, it.h - sw);
        ctx.beginPath();
        if (it.shape === "ellipse") ctx.ellipse(it.x + it.w / 2, it.y + it.h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
        else if (it.shape === "diamond") { ctx.moveTo(it.x + it.w / 2, y); ctx.lineTo(it.x + it.w - sw / 2, it.y + it.h / 2); ctx.lineTo(it.x + it.w / 2, it.y + it.h - sw / 2); ctx.lineTo(x, it.y + it.h / 2); ctx.closePath(); }
        else roundRect(ctx, x, y, w, h, 16);
        if (it.fill !== "none") { ctx.fillStyle = fillFor(it); ctx.fill(); }
        ctx.lineWidth = sw; ctx.lineJoin = "round"; ctx.strokeStyle = it.color; ctx.stroke();
        if ((it.text || "").trim()) drawRich(ctx, it, it.x + 14, it.y, it.w - 28, { center: true, boxH: it.h, ink: shapeInk(it), lh: 1.25 });
      } else if (it.t === "line" || it.t === "pen") {
        ctx.lineWidth = WIDTHS[it.w] || 4; ctx.strokeStyle = it.color; ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.beginPath();
        const pts = it.t === "line" ? [[it.x1, it.y1], [it.x2, it.y2]] : it.pts;
        pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.stroke();
        if (it.t === "line" && it.arrow) {
          const h = arrowHead(it);
          ctx.beginPath(); h.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
          ctx.fillStyle = it.color; ctx.lineWidth = (WIDTHS[it.w] || 4) / 2; ctx.fill(); ctx.stroke();
        }
      } else if (it.t === "img") {
        const img = await loadImg(doc.assets[it.src]);
        if (img) ctx.drawImage(img, it.x, it.y, it.w, it.h);
      } else if (it.t === "note") {
        const h = Math.max(it.h, it.mh || 0);
        ctx.shadowColor = "rgba(0,0,0,.16)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
        roundRect(ctx, it.x, it.y, it.w, h, 6); ctx.fillStyle = it.bg; ctx.fill();
        ctx.shadowColor = "transparent";
        ctx.clip();
        drawRich(ctx, it, it.x + 18, it.y + 16, it.w - 36);
      } else if (it.t === "text") {
        drawRich(ctx, it, it.x + 6, it.y + 4, it.auto ? Infinity : it.w - 12);
      }
      ctx.restore();
    }
    return c;
  }
  async function makePdf(pages) {
    const enc = new TextEncoder(), chunks = [], offs = [];
    let len = 0;
    const put = (x) => { const b = typeof x === "string" ? enc.encode(x) : x; chunks.push(b); len += b.length; };
    const obj = (id, ...parts) => { offs[id] = len; put(`${id} 0 obj\n`); parts.forEach(put); put("\nendobj\n"); };
    const n = pages.length;
    put("%PDF-1.4\n%âãÏÓ\n");
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    obj(2, `<< /Type /Pages /Count ${n} /Kids [${pages.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}] >>`);
    pages.forEach((pg, i) => {
      const id = 3 + i * 3, PW = pg.pw.toFixed(2), PH = pg.ph.toFixed(2), content = `q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
      obj(id, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 ${id + 2} 0 R >> >> /Contents ${id + 1} 0 R >>`);
      obj(id + 1, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
      obj(id + 2, `<< /Type /XObject /Subtype /Image /Width ${pg.w} /Height ${pg.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pg.bytes.length} >>\nstream\n`, pg.bytes, "\nendstream");
    });
    const total = 3 + n * 3, xref = len;
    put(`xref\n0 ${total}\n0000000000 65535 f \n`);
    for (let i = 1; i < total; i++) put(`${String(offs[i]).padStart(10, "0")} 00000 n \n`);
    put(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(chunks, { type: "application/pdf" });
  }
  let exporting = false;
  async function exportPdf(which) {
    if (exporting) return;
    exporting = true; endEdit(true);
    flash(tx("making"));
    try {
      if (document.fonts) await Promise.all([document.fonts.load(`500 24px ${BODY}`), document.fonts.load(`800 24px ${BODY}`), document.fonts.load(`700 48px ${HEAD}`)]).catch(() => {});
      const pages = [], PT = 841.89 / W;   // the starting area is an A4 landscape page
      for (const i of which) {
        const list = doc.pages[i].items, bounds = pageBounds(list);
        const c = await pageCanvas(list, bounds);
        const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.92));
        pages.push({ w: c.width, h: c.height, pw: bounds.w * PT, ph: bounds.h * PT, bytes: new Uint8Array(await blob.arrayBuffer()) });
      }
      const pdf = await makePdf(pages);
      const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const base = (doc.title || tx("defTitle")).replace(/[\\/:*?"<>|]+/g, "").trim() || tx("defTitle");
      const name = `${base}${which.length === 1 && doc.pages.length > 1 ? ` p${which[0] + 1}` : ""} ${day}.pdf`;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(pdf); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    } finally { exporting = false; draw(); }
  }

  // Small message at the bottom of the board
  let flashTimer;
  function flash(msg) {
    let el = root.querySelector(".bd-flash");
    if (!el) { el = document.createElement("div"); el.className = "bd-flash"; stage.appendChild(el); }
    el.textContent = msg; el.classList.add("show");
    clearTimeout(flashTimer); flashTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // ——— Floating window ———
  let geo = { big: false };
  try { geo = Object.assign(geo, JSON.parse(localStorage.getItem(WIN_KEY) || "{}")); } catch (e) {}
  const vw = () => document.documentElement.clientWidth, vh = () => window.innerHeight;
  function defaultGeo() {
    if (vw() < 640) { const h = Math.round(vh() * 0.62); return { x: 6, y: vh() - h - 80, w: vw() - 12, h }; }
    const w = Math.min(680, vw() - 32), h = Math.min(500, Math.round(vh() * 0.64));
    return { x: vw() - w - 20, y: vh() - h - 92, w, h };
  }
  function bigGeo() { return { x: Math.round(vw() * 0.03), y: Math.round(vh() * 0.04), w: Math.round(vw() * 0.94), h: Math.round(vh() * 0.9) }; }
  function applyGeo() {
    let g = geo.big ? bigGeo() : (geo.small && geo.small.w ? geo.small : defaultGeo());
    const w = Math.min(Math.max(300, g.w), vw() - 8), h = Math.min(Math.max(260, g.h), vh() - 16);
    const x = Math.min(Math.max(4, g.x), vw() - w - 4), y = Math.min(Math.max(8, g.y), vh() - h - 8);
    Object.assign(win.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
  }
  const saveGeo = () => { try { localStorage.setItem(WIN_KEY, JSON.stringify(geo)); } catch (e) {} };
  function openWin() {
    if (!API.enabled) return;
    win.hidden = false; winBody.appendChild(root); applyGeo(); fab.classList.add("open");
    fab.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => { draw(); applyCam(); }); focused = true;
  }
  function hideWin() {
    endEdit(true); closeMenu();
    win.hidden = true; fab.classList.remove("open"); fab.setAttribute("aria-expanded", "false");
    focused = false;
  }
  fab.addEventListener("click", () => (win.hidden ? openWin() : hideWin()));
  win.querySelector(".bw-head").addEventListener("click", (e) => {
    const b = e.target.closest("[data-w]");
    if (!b) return;
    if (b.dataset.w === "hide") hideWin();
    else if (b.dataset.w === "size") { geo.big = !geo.big; saveGeo(); applyGeo(); renderLabels(); }
    else if (b.dataset.w === "page" && API.openPage) { hideWin(); API.openPage(); }
  });
  // Move it by the title bar, resize it by the corners
  let wdrag = null;
  win.addEventListener("pointerdown", (e) => {
    const rz = e.target.closest("[data-rz]"), head = e.target.closest(".bw-head");
    if (!rz && (!head || e.target.closest("button"))) return;
    e.preventDefault();
    win.setPointerCapture(e.pointerId);
    const r = win.getBoundingClientRect();
    wdrag = { rz: rz && rz.dataset.rz, sx: e.clientX, sy: e.clientY, r };
  });
  win.addEventListener("pointermove", (e) => {
    if (!wdrag) return;
    const dx = e.clientX - wdrag.sx, dy = e.clientY - wdrag.sy, r = wdrag.r;
    let g;
    if (!wdrag.rz) g = { x: r.left + dx, y: r.top + dy, w: r.width, h: r.height };
    else if (wdrag.rz === "se") g = { x: r.left, y: r.top, w: r.width + dx, h: r.height + dy };
    else g = { x: r.left + dx, y: r.top + dy, w: r.width - dx, h: r.height - dy };
    if (wdrag.rz === "nw") { g.w = Math.max(300, g.w); g.h = Math.max(260, g.h); g.x = r.right - g.w; g.y = r.bottom - g.h; }
    geo.big = false; geo.small = g; applyGeo();
  });
  const endWdrag = () => { if (wdrag) { wdrag = null; const r = win.getBoundingClientRect(); geo.small = { x: r.left, y: r.top, w: r.width, h: r.height }; saveGeo(); renderLabels(); } };
  win.addEventListener("pointerup", endWdrag);
  win.addEventListener("pointercancel", endWdrag);
  addEventListener("resize", () => { if (!win.hidden) applyGeo(); });

  // ——— Hooks used by app.js ———
  API.pageMode = (on) => {
    fab.hidden = on;
    if (on) hideWin();
    else if (root.parentNode && root.parentNode !== winBody) root.remove();
  };
  // On its own page the board reaches the bottom of the window
  function fitHost() {
    if (!pageHost || !pageHost.isConnected) return;
    const top = pageHost.getBoundingClientRect().top + window.scrollY;
    pageHost.style.height = Math.max(380, window.innerHeight - top - 6) + "px";
  }
  addEventListener("resize", fitHost);
  API.mountPage = (host) => {
    if (!host) return;
    pageHost = host;
    host.appendChild(root);
    fitHost();
    requestAnimationFrame(() => { fitHost(); draw(); applyCam(); });
  };

  document.addEventListener("yeb:lang", renderLabels);
  renderLabels();
  draw();
})();
