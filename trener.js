/* Trener nauki — wspólny silnik dla INF.03 i INF.04. Treści i CONFIG pochodzą z pliku *-dane.js. */
/* =========================================================================
   STAN (localStorage) I NARZĘDZIA
========================================================================= */
const KEY = CONFIG.key;
const INTERVALS = [0, 1, 3, 7, 14];           // dni do kolejnej powtórki dla pudełek 0-4
const fresh = () => ({ examDate: "", planStart: "", done: {}, cards: {}, quiz: {}, drill: {}, wrong: {}, days: {}, lesson: MODULES[0].lessons[0].id, lang: CONFIG.langs ? CONFIG.langs[0].id : "" });
let S = fresh();
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

const $ = (sel, root) => (root || document).querySelector(sel);
const view = $("#view");
const byLang = x => typeof x === "string" ? x : (x[S.lang] || Object.values(x)[0]);   // kod zależny od wybranego języka
const forLang = x => !x.lang || x.lang === S.lang;

/* Nagłówek strony budowany z konfiguracji (CONFIG pochodzi z pliku z treściami) */
document.title = CONFIG.badge + " — Trener nauki";
$("#top").innerHTML = `
  <div class="topbar-inner">
    <div class="brand"><span class="brand-badge">${CONFIG.badge}</span> Trener nauki</div>
    <div class="top-actions">
      ${CONFIG.langs ? `<label class="small muted" for="langSel">Mój język:</label><select id="langSel" class="lang-select">${CONFIG.langs.map(l => `<option value="${l.id}">${l.name}</option>`).join("")}</select>` : ""}
      ${CONFIG.links.map(l => `<a class="btn btn-secondary btn-sm" href="${l.href}">${l.text}</a>`).join("")}
      <button class="btn btn-secondary btn-sm" id="themeBtn" type="button" aria-label="Zmień motyw">🌙</button>
    </div>
  </div>
  <nav class="tabs" id="tabs">
    <button class="tab" data-tab="plan" type="button">📅 Plan</button>
    <button class="tab" data-tab="lekcje" type="button">📖 Lekcje</button>
    <button class="tab" data-tab="fiszki" type="button">🃏 Fiszki</button>
    <button class="tab" data-tab="quiz" type="button">❓ Quiz</button>
    <button class="tab" data-tab="kod" type="button">✍️ Uzupełnij kod</button>
    <button class="tab" data-tab="egzamin" type="button">🛠️ Egzamin praktyczny</button>
  </nav>`;
function setLang(id) { S.lang = id; flash.queue = null; drill = null; save(); if ($("#langSel")) $("#langSel").value = id; render(); }
if (CONFIG.langs) {
  if (!CONFIG.langs.some(l => l.id === S.lang)) S.lang = CONFIG.langs[0].id;
  $("#langSel").value = S.lang;
  $("#langSel").onchange = e => setLang(e.target.value);
}
const langChips = () => CONFIG.langs ? `<div class="chips" style="margin-bottom:.6rem">${CONFIG.langs.map(l => `<button class="chip ${l.id === S.lang ? "active" : ""}" data-lang="${l.id}" type="button">${l.name}</button>`).join("")}</div>` : "";
const bindLangChips = () => view.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => { const y = window.scrollY; setLang(b.dataset.lang); window.scrollTo(0, y); });
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmt = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => iso(new Date());
const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
const nice = s => parse(s).toLocaleDateString("pl-PL", { day: "numeric", month: "short" });

const MOD = id => MODULES.find(m => m.id === id);
const ALL_LESSONS = MODULES.flatMap(m => m.lessons.map(l => ({ ...l, mod: m })));
const cardId = (m, i) => m.id + ":" + i;
const cardState = id => S.cards[id] || { box: 0, due: "" };
const isDue = id => { const c = cardState(id); return c.box === 0 || c.due <= today(); };
const modCards = m => m.cards.map((c, i) => ({ id: cardId(m, i), q: c[0], a: c[1], lang: c[2], mod: m })).filter(forLang);
const modDrills = id => (DRILLS[id] || []).filter(forLang);
const learned = m => modCards(m).filter(c => cardState(c.id).box >= 2).length;
const dueCount = m => modCards(m).filter(c => isDue(c.id)).length;
const quizBest = id => (S.quiz[id] && S.quiz[id].best) || 0;
const drillBest = id => (S.drill[id] && S.drill[id].best) || 0;
const touch = () => { S.days[today()] = 1; };          // zapisuje, że dziś była nauka
function streak() {
  let d = today(), n = 0;
  if (!S.days[d]) d = addDays(d, -1);                  // seria trwa, jeśli wczoraj była nauka
  while (S.days[d]) { n++; d = addDays(d, -1); }
  return n;
}

/* =========================================================================
   PLAN: zadania etapów i ich stan
========================================================================= */
function stageTasks(st) {
  const t = [];
  if (st.mod) {
    const m = MOD(st.mod);
    m.lessons.forEach(l => t.push({ kind: "lesson", ref: l.id, text: "Lekcja: " + l.t, done: !!S.done["L:" + l.id] }));
    t.push({ kind: "cards", ref: m.id, text: "Fiszki " + m.name + " — opanuj co najmniej 80% (" + learned(m) + "/" + modCards(m).length + ")", done: learned(m) >= Math.ceil(modCards(m).length * 0.8) });
    t.push({ kind: "quiz", ref: m.id, text: "Quiz " + m.name + " — wynik minimum 75% (najlepszy: " + quizBest(m.id) + "%)", done: quizBest(m.id) >= 75 });
  }
  if (st.mod) t.push({ kind: "drill", ref: st.mod, text: "Uzupełnij kod " + MOD(st.mod).name + " — wynik minimum 75% (najlepszy: " + drillBest(st.mod) + "%)", done: drillBest(st.mod) >= 75 });
  st.manual.forEach(([id, text]) => t.push({ kind: "manual", ref: id, text, done: !!S.done[id] }));
  return t;
}
function stageDates() {
  // Rozkłada etapy proporcjonalnie do wag między dniem startu planu a egzaminem.
  if (!S.examDate || !S.planStart) return null;
  const total = diffDays(S.planStart, S.examDate);
  if (total < STAGES.length) return null;
  const sumW = STAGES.reduce((a, s) => a + s.w, 0);
  let acc = 0;
  return STAGES.map(s => {
    const from = Math.round(acc / sumW * total);
    acc += s.w;
    const to = Math.round(acc / sumW * total) - 1;
    return { from: addDays(S.planStart, from), to: addDays(S.planStart, to) };
  });
}
function currentStageIndex(dates) {
  if (dates) {
    const t = today();
    const i = dates.findIndex(d => t >= d.from && t <= d.to);
    if (i >= 0) return i;
    if (t > dates[dates.length - 1].to) return STAGES.length - 1;
  }
  const i = STAGES.findIndex(s => stageTasks(s).some(t => !t.done));
  return i < 0 ? STAGES.length - 1 : i;
}
function openTask(t) {
  if (t.kind === "lesson") { S.lesson = t.ref; save(); go("lekcje"); }
  else if (t.kind === "cards") { flash.filter = t.ref; flash.queue = null; go("fiszki"); }
  else if (t.kind === "quiz") { startQuiz(t.ref); go("quiz"); }
  else if (t.kind === "drill") { startDrill(t.ref); go("kod"); }
  else { S.done[t.ref] = !S.done[t.ref]; if (S.done[t.ref]) touch(); save(); render(); }
}

function renderPlan() {
  const dates = stageDates();
  const cur = currentStageIndex(dates);
  const all = STAGES.flatMap(stageTasks);
  const doneN = all.filter(t => t.done).length;
  const pct = Math.round(doneN / all.length * 100);
  const left = S.examDate ? diffDays(today(), S.examDate) : null;
  const dueAll = MODULES.reduce((a, m) => a + modCards(m).filter(c => cardState(c.id).box > 0 && isDue(c.id)).length, 0);

  let count = "Ustaw datę egzaminu", sub = CONFIG.planHint;
  if (left !== null) {
    if (left > 0) { count = left + (left === 1 ? " dzień" : " dni") + " do egzaminu"; sub = "Egzamin: " + parse(S.examDate).toLocaleDateString("pl-PL", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }
    else if (left === 0) { count = "Egzamin jest dzisiaj"; sub = "Powodzenia! Czytaj arkusz uważnie i pilnuj nazw plików."; }
    else { count = "Egzamin już był"; sub = "Ustaw nową datę, jeśli podchodzisz ponownie."; }
  }
  const tight = left !== null && left > 0 && left < 28;

  const todo = [];
  if (dueAll) todo.push({ text: "Powtórz fiszki zaplanowane na dziś (" + dueAll + ")", act: () => { flash.filter = "all"; flash.queue = null; go("fiszki"); }, label: "Powtarzaj" });
  stageTasks(STAGES[cur]).filter(t => !t.done).slice(0, dueAll ? 2 : 3).forEach(t => todo.push({ text: t.text, act: () => openTask(t), label: t.kind === "manual" ? "Odhacz" : "Otwórz" }));

  view.innerHTML = `
    <div class="hero">
      <section class="card">
        <div style="float:right;text-align:right"><span class="pill ${streak() ? "warn" : ""}">🔥 Seria: ${streak()} ${streak() === 1 ? "dzień" : "dni"}</span><div class="small muted">dni nauki łącznie: ${Object.keys(S.days).length}</div></div>
        <div class="countdown">${esc(count)}</div>
        <p class="muted">${esc(sub)}</p>
        <div class="date-row">
          <label for="examDate" class="small"><strong>Data egzaminu:</strong></label>
          <input type="date" id="examDate" value="${esc(S.examDate)}" min="${today()}">
          ${S.examDate ? '<button class="btn btn-secondary btn-sm" id="replan" type="button">Przelicz plan od dziś</button>' : ""}
        </div>
        ${tight ? '<p class="small" style="margin-top:.7rem"><span class="pill warn">Mało czasu</span> ${esc(CONFIG.tightHint)}</p>' : ""}
        <div style="margin-top:1.1rem">
          <div class="small" style="display:flex;justify-content:space-between"><strong>Postęp całego planu</strong><span>${doneN} / ${all.length} zadań · ${pct}%</span></div>
          <div class="bar ok" style="margin-top:.3rem"><span style="width:${pct}%"></span></div>
        </div>
      </section>
      <section class="card">
        <h2>Na dziś</h2>
        ${todo.length ? '<ul class="today-list">' + todo.map((t, i) => `<li><span>${fmt(t.text)}</span><button class="btn btn-primary btn-sm" data-todo="${i}" type="button">${t.label}</button></li>`).join("") + "</ul>" : '<p class="muted">Wszystko zrobione. Zrób dodatkowy arkusz praktyczny albo test w symulatorze.</p>'}
      </section>
    </div>

    <section class="card">
      <h2>Jak się uczyć</h2>
      <div class="rules">
        ${CONFIG.rules.map(r => `<div class="rule"><b>${esc(r[0])}</b><span class="small muted">${esc(r[1])}</span></div>`).join("")}
      </div>
    </section>

    ${STAGES.map((st, i) => {
      const tasks = stageTasks(st), d = tasks.filter(t => t.done).length, p = Math.round(d / tasks.length * 100);
      const when = dates ? nice(dates[i].from) + " – " + nice(dates[i].to) : (st.w > 1 ? "ok. 1,5 tygodnia" : "ok. 1 tydzień");
      return `<section class="card stage ${i === cur ? "current" : ""}">
        <div class="stage-head">
          <div>
            <div class="stage-num">Etap ${i + 1} · ${when}</div>
            <h2 style="margin:0">${esc(st.title)}</h2>
            <p class="muted small">Cel: ${esc(st.goal)}</p>
          </div>
          <div>${p === 100 ? '<span class="pill ok">✓ Ukończony</span>' : i === cur ? '<span class="pill now">Teraz</span>' : ""} <span class="pill">${d}/${tasks.length}</span></div>
        </div>
        <div class="bar ${p === 100 ? "ok" : ""}" style="margin-top:.7rem"><span style="width:${p}%"></span></div>
        <ul class="tasks">${tasks.map((t, j) => `<li><button class="task ${t.done ? "done" : ""}" data-stage="${i}" data-task="${j}" type="button">
          <span class="box">${t.done ? "✓" : ""}</span><span class="txt">${esc(t.text)}</span>${t.kind !== "manual" ? '<span class="go">otwórz →</span>' : ""}</button></li>`).join("")}</ul>
      </section>`;
    }).join("")}

    <details class="backup"><summary>Kopia postępu — przenoszenie na inny komputer lub telefon</summary>
      <p class="small muted" style="margin:.5rem 0">Postęp jest zapisany tylko w tej przeglądarce. Skopiuj poniższy kod i wklej go w tym samym miejscu na drugim urządzeniu (np. wysyłając go sobie w wiadomości).</p>
      <textarea id="backupText" class="backup-text" spellcheck="false" aria-label="Kod kopii postępu"></textarea>
      <div class="btn-row" style="margin-top:.5rem">
        <button class="btn btn-secondary btn-sm" id="backupCopy" type="button">Kopiuj kod</button>
        <button class="btn btn-secondary btn-sm" id="backupLoad" type="button">Wczytaj wklejony kod</button>
        <span class="small" id="backupMsg"></span>
      </div>
    </details>
    <p class="small muted" style="text-align:center">Postęp zapisuje się w tej przeglądarce. <button class="small" id="resetAll" type="button" style="color:var(--danger);text-decoration:underline">Wyzeruj postęp</button></p>`;

  $("#examDate").onchange = e => { S.examDate = e.target.value; S.planStart = S.examDate ? today() : ""; save(); render(); };
  if ($("#replan")) $("#replan").onclick = () => { S.planStart = today(); save(); render(); };
  view.querySelectorAll("[data-todo]").forEach(b => b.onclick = () => todo[+b.dataset.todo].act());
  view.querySelectorAll("[data-task]").forEach(b => b.onclick = () => openTask(stageTasks(STAGES[+b.dataset.stage])[+b.dataset.task]));
  const bt = $("#backupText"), bm = $("#backupMsg");
  bt.value = JSON.stringify(S);
  $("#backupCopy").onclick = () => {
    bt.select();
    const ok = t => { bm.textContent = t; };
    try { navigator.clipboard.writeText(bt.value).then(() => ok("Skopiowano ✓"), () => ok("Kod jest zaznaczony — skopiuj go ręcznie (Ctrl+C)")); } catch (e) { ok("Kod jest zaznaczony — skopiuj go ręcznie (Ctrl+C)"); }
  };
  $("#backupLoad").onclick = () => {
    let data = null;
    try { data = JSON.parse(bt.value); } catch (e) {}
    const isMap = x => x && typeof x === "object" && !Array.isArray(x);
    if (!isMap(data) || !isMap(data.done) || !isMap(data.cards) || !isMap(data.quiz)) { bm.textContent = "To nie jest poprawny kod kopii — wklej go w całości."; return; }
    S = Object.assign(fresh(), data);
    if (!ALL_LESSONS.some(l => l.id === S.lesson)) S.lesson = ALL_LESSONS[0].id;
    save();
    if (CONFIG.langs) { if (!CONFIG.langs.some(l => l.id === S.lang)) S.lang = CONFIG.langs[0].id; $("#langSel").value = S.lang; }
    render();
    $("#backupMsg").textContent = "Wczytano postęp ✓";
    document.querySelector(".backup").open = true;
  };
  let armed = false;
  $("#resetAll").onclick = e => {
    if (!armed) { armed = true; e.target.textContent = "Kliknij ponownie, aby potwierdzić wyzerowanie"; return; }
    S = fresh(); save(); render();
  };
}

/* =========================================================================
   LEKCJE + edytor na żywo
========================================================================= */
function renderLessons() {
  const idx = Math.max(0, ALL_LESSONS.findIndex(l => l.id === S.lesson));
  const L = ALL_LESSONS[idx], next = ALL_LESSONS[idx + 1], prev = ALL_LESSONS[idx - 1], done = !!S.done["L:" + L.id];
  const multi = typeof L.code !== "string";
  const expected = typeof LESSON_OUTPUT !== "undefined" ? LESSON_OUTPUT[L.id] : "";
  const lang = multi ? CONFIG.langs.find(l => l.id === S.lang).name : (L.mod.codeLang || "kod");

  view.innerHTML = `
    <div class="lesson-layout">
      <aside class="card lesson-nav">
        ${MODULES.map(m => `<h3><span>${m.icon} ${m.name}</span><span class="muted">${m.lessons.filter(l => S.done["L:" + l.id]).length}/${m.lessons.length}</span></h3>
          ${m.lessons.map(l => `<button class="lesson-link ${l.id === L.id ? "active" : ""}" data-lesson="${l.id}" type="button"><span class="mark">${S.done["L:" + l.id] ? "✓" : ""}</span>${esc(l.t)}</button>`).join("")}`).join("")}
      </aside>
      <article>
        <section class="card">
          <div class="stage-num">${L.mod.icon} ${L.mod.name} · lekcja ${L.mod.lessons.findIndex(l => l.id === L.id) + 1} z ${L.mod.lessons.length}</div>
          <h1>${esc(L.t)}</h1>
          <ul class="points">${L.pts.map(p => `<li>${fmt(p)}</li>`).join("")}</ul>
        </section>
        <section class="card">
          <h2>Przykład (${lang})</h2>
          ${L.play ? `<p class="small muted">Zmieniaj kod po lewej — wynik po prawej odświeża się na bieżąco. Poeksperymentuj: zmień kolor, dodaj element, zepsuj coś i napraw.</p>
            <div class="editor"><textarea id="code" spellcheck="false" aria-label="Edytor kodu"></textarea><iframe id="preview" sandbox="allow-scripts" title="Podgląd"></iframe></div>
            <div class="btn-row" style="margin-top:.6rem"><button class="btn btn-secondary btn-sm" id="resetCode" type="button">↺ Przywróć przykład</button></div>`
          : `${multi ? langChips() : ""}<pre><code id="codeStatic"></code></pre>
            ${expected ? `<p class="small" style="margin-top:.8rem"><strong>Tak powinna wyglądać konsola po uruchomieniu</strong>${L.stdin ? " (dane wpisane z klawiatury: <code>" + esc(L.stdin.trim().split("\n").join("</code>, <code>")) + "</code>)" : ""}${L.random ? " — liczby są losowe, u Ciebie będą inne" : ""}:</p><pre class="console"><code>${esc(expected)}</code></pre>` : ""}
            <p class="small muted">${fmt(L.note || L.mod.codeNote || "")}</p>`}
        </section>
        <section class="card" style="border-left:4px solid var(--warning)">
          <h2>✏️ Zrób sam</h2>
          <p>${fmt(LESSON_TASKS[L.id] || "")}</p>
          <p class="small muted" style="margin-top:.4rem">Lekcję uznaj za przerobioną dopiero wtedy, gdy to zadanie zrobisz bez zaglądania do przykładu.</p>
        </section>
        <div class="btn-row">
          ${prev ? '<button class="btn btn-secondary" id="prevLesson" type="button">←</button>' : ""}
          <button class="btn ${done ? "btn-secondary" : "btn-success"}" id="markDone" type="button">${done ? "✓ Przerobiona (cofnij)" : "✓ Oznacz jako przerobioną"}</button>
          ${next ? `<button class="btn btn-primary" id="nextLesson" type="button">Następna: ${esc(next.t)} →</button>` : ""}
          <button class="btn btn-secondary" id="toQuiz" type="button">Quiz ${L.mod.name}</button>
          <button class="btn btn-secondary" id="toDrill" type="button">Uzupełnij kod</button>
        </div>
      </article>
    </div>`;

  view.querySelectorAll("[data-lesson]").forEach(b => b.onclick = () => { S.lesson = b.dataset.lesson; save(); render(); window.scrollTo(0, 0); });
  if (L.play) {
    const ta = $("#code"), fr = $("#preview");
    const run = () => { fr.srcdoc = ta.value; };
    ta.value = L.code; run();
    let timer; ta.oninput = () => { clearTimeout(timer); timer = setTimeout(run, 350); };
    ta.onkeydown = e => { if (e.key === "Tab") { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText("  ", s, ta.selectionEnd, "end"); } };
    $("#resetCode").onclick = () => { ta.value = L.code; run(); };
  } else { $("#codeStatic").textContent = byLang(L.code); bindLangChips(); }
  $("#markDone").onclick = () => { S.done["L:" + L.id] = !done; if (!done) touch(); save(); render(); };
  if (prev) $("#prevLesson").onclick = () => { S.lesson = prev.id; save(); render(); window.scrollTo(0, 0); };
  if (next) $("#nextLesson").onclick = () => { S.done["L:" + L.id] = true; touch(); S.lesson = next.id; save(); render(); window.scrollTo(0, 0); };
  $("#toQuiz").onclick = () => { startQuiz(L.mod.id); go("quiz"); };
  $("#toDrill").onclick = () => { startDrill(L.mod.id); go("kod"); };
}

/* =========================================================================
   FISZKI (system pudełek Leitnera)
========================================================================= */
const flash = { filter: "all", queue: null, shown: false };
function flashPool() { return (flash.filter === "all" ? MODULES : [MOD(flash.filter)]).flatMap(modCards); }
function renderFlash() {
  const pool = flashPool();
  if (!flash.queue) { flash.queue = shuffle(pool.filter(c => isDue(c.id))); flash.shown = false; }
  const c = flash.queue[0];
  const boxes = [0, 1, 2, 3, 4].map(b => pool.filter(x => cardState(x.id).box === b).length);
  const labels = ["Nowe", "Dziś/jutro", "Co 3 dni", "Co tydzień", "Opanowane"];

  view.innerHTML = `
    <div class="chips">
      <button class="chip ${flash.filter === "all" ? "active" : ""}" data-f="all" type="button">Wszystkie</button>
      ${MODULES.map(m => `<button class="chip ${flash.filter === m.id ? "active" : ""}" data-f="${m.id}" type="button">${m.icon} ${m.name} · ${dueCount(m)}</button>`).join("")}
    </div>
    <div class="flash">
      ${c ? `
        <p class="small muted" style="text-align:center;margin-bottom:.5rem">Do powtórki w tej sesji: <strong>${flash.queue.length}</strong> · ${c.mod.icon} ${c.mod.name}</p>
        <button class="card flash-card" id="flip" type="button">
          <div class="flash-q">${fmt(c.q)}</div>
          ${flash.shown ? `<div class="flash-a">${fmt(c.a)}</div>` : '<p class="muted small" style="margin-top:1.2rem">Odpowiedz w myślach lub na głos, potem kliknij, aby sprawdzić</p>'}
        </button>
        ${flash.shown ? `<div class="flash-actions">
          <button class="btn btn-danger" id="no" type="button">✗ Jeszcze nie umiem</button>
          <button class="btn btn-success" id="yes" type="button">✓ Umiem</button></div>` : ""}`
      : `<div class="card" style="text-align:center;padding:2.5rem 1.5rem">
          <h2>🎉 Na dziś wszystko powtórzone</h2>
          <p class="muted">Fiszki wrócą same, gdy przyjdzie czas na powtórkę (po 1, 3, 7 i 14 dniach).</p>
          <div class="btn-row" style="justify-content:center;margin-top:1rem"><button class="btn btn-secondary" id="again" type="button">Powtórz mimo to wszystkie z tego działu</button></div>
        </div>`}
      <div class="boxes">${boxes.map((n, i) => `<div><b>${n}</b>${labels[i]}</div>`).join("")}</div>
      <p class="small muted" style="text-align:center;margin-top:.6rem">„Umiem” przesuwa fiszkę do kolejnego pudełka (rzadsze powtórki). „Jeszcze nie” cofa ją na początek.<br>Klawisze: spacja — odwróć, 1 — jeszcze nie, 2 — umiem.</p>
    </div>`;

  view.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { flash.filter = b.dataset.f; flash.queue = null; render(); });
  if (c) {
    $("#flip").onclick = () => { flash.shown = !flash.shown; render(); };
    if (flash.shown) {
      $("#yes").onclick = () => { const box = Math.min(4, cardState(c.id).box + 1); S.cards[c.id] = { box, due: addDays(today(), INTERVALS[box]) }; flash.queue.shift(); flash.shown = false; touch(); save(); render(); };
      $("#no").onclick = () => { S.cards[c.id] = { box: 1, due: today() }; flash.queue.push(flash.queue.shift()); flash.shown = false; save(); render(); };
    }
  } else $("#again").onclick = () => { flash.queue = shuffle(pool); flash.shown = false; render(); };
}

/* =========================================================================
   QUIZ
========================================================================= */
let quiz = null;
function startQuiz(modId) {
  const tag = m => m.quiz.map((q, k) => ({ ...q, mod: m, key: m.id + ":" + k }));
  const src = modId === "mix" ? shuffle(MODULES.flatMap(tag)).slice(0, 15)
    : modId === "bledy" ? shuffle(MODULES.flatMap(tag).filter(q => S.wrong[q.key]))
    : shuffle(tag(MOD(modId)));
  quiz = { modId, i: 0, score: 0, picked: null, wrong: [], qs: src.map(q => ({ ...q, opts: shuffle(q.o.map((text, k) => ({ text, ok: k === 0 }))) })) };
}
function renderQuiz() {
  if (!quiz) {
    view.innerHTML = `<div class="quiz">
      <section class="card"><h1>Quiz</h1><p class="muted">Krótkie pytania w stylu testu pisemnego, z wyjaśnieniem po każdej odpowiedzi. Aby zaliczyć dział w planie, zdobądź co najmniej 75%.</p></section>
      <div class="mod-grid">
        ${MODULES.map(m => `<button class="mod-btn" data-q="${m.id}" type="button"><div class="ico">${m.icon}</div><h3>${m.name}</h3>
          <p class="small muted">${m.quiz.length} pytań · najlepszy wynik: ${quizBest(m.id)}%</p>
          <div class="bar ${quizBest(m.id) >= 75 ? "ok" : ""}" style="margin-top:.4rem"><span style="width:${quizBest(m.id)}%"></span></div></button>`).join("")}
        ${Object.keys(S.wrong).length ? `<button class="mod-btn" data-q="bledy" type="button" style="border-color:var(--danger)"><div class="ico">🩹</div><h3>Powtórz błędy</h3><p class="small muted">${Object.keys(S.wrong).length} pytań, na które ostatnio padła zła odpowiedź. Znikają stąd po poprawnej.</p></button>` : ""}
        <button class="mod-btn" data-q="mix" type="button"><div class="ico">🎲</div><h3>Mieszanka</h3><p class="small muted">15 losowych pytań ze wszystkich działów · najlepszy wynik: ${quizBest("mix")}%</p></button>
      </div>
      ${CONFIG.quizFooter ? `<section class="card" style="margin-top:1.1rem"><h2>${esc(CONFIG.quizFooter.h)}</h2><p class="muted">${esc(CONFIG.quizFooter.p)}</p>
        <div class="btn-row" style="margin-top:.6rem"><a class="btn btn-primary" href="${CONFIG.quizFooter.href}">${esc(CONFIG.quizFooter.btn)}</a></div></section>` : ""}
    </div>`;
    view.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { startQuiz(b.dataset.q); render(); });
    return;
  }
  if (quiz.i >= quiz.qs.length) {
    const pct = Math.round(quiz.score / quiz.qs.length * 100);
    const prev = S.quiz[quiz.modId] || { best: 0, tries: 0 };
    if (!quiz.saved) { if (quiz.modId !== "bledy") S.quiz[quiz.modId] = { best: Math.max(prev.best, pct), tries: prev.tries + 1 }; quiz.saved = true; touch(); save(); }
    const retryable = quiz.modId !== "bledy" || Object.keys(S.wrong).length > 0;
    view.innerHTML = `<div class="quiz"><section class="card" style="text-align:center">
        <div class="pill ${pct >= 75 ? "ok" : "warn"}">${quiz.modId === "bledy" ? "Powtórka błędów" : pct >= 75 ? "Zaliczone" : "Jeszcze nie — potrzeba 75%"}</div>
        <div class="countdown" style="margin:.5rem 0">${quiz.score} / ${quiz.qs.length} (${pct}%)</div>
        <div class="btn-row" style="justify-content:center">${retryable ? '<button class="btn btn-primary" id="retry" type="button">Spróbuj ponownie</button>' : ""}<button class="btn btn-secondary" id="back" type="button">Wybierz dział</button></div>
      </section>
      ${quiz.wrong.length ? `<section class="card"><h2>Do powtórzenia</h2>${quiz.wrong.map(q => `<div style="padding:.6rem 0;border-top:1px solid var(--border-color)"><strong>${esc(q.q)}</strong>${q.code ? `<pre><code>${esc(q.code)}</code></pre>` : ""}<p class="small">Poprawnie: <code>${esc(q.o[0])}</code></p><p class="small muted">${esc(q.e)}</p></div>`).join("")}</section>` : ""}</div>`;
    if (retryable) $("#retry").onclick = () => { startQuiz(quiz.modId); render(); };
    $("#back").onclick = () => { quiz = null; render(); };
    return;
  }
  const q = quiz.qs[quiz.i], answered = quiz.picked !== null;
  view.innerHTML = `<div class="quiz"><section class="card">
      <div class="small" style="display:flex;justify-content:space-between"><span class="pill">${q.mod.icon} ${q.mod.name}</span><span class="muted">Pytanie ${quiz.i + 1} / ${quiz.qs.length} · punkty: ${quiz.score}</span></div>
      <div class="bar" style="margin:.6rem 0 1rem"><span style="width:${quiz.i / quiz.qs.length * 100}%"></span></div>
      <h2>${esc(q.q)}</h2>
      ${q.code ? `<pre><code>${esc(q.code)}</code></pre>` : ""}
      ${q.opts.map((o, k) => `<button class="opt ${answered ? (o.ok ? "good" : k === quiz.picked ? "bad" : "") : ""}" data-o="${k}" type="button" ${answered ? "disabled" : ""}><strong>${"ABCD"[k]}.</strong><span>${esc(o.text)}</span></button>`).join("")}
      ${answered ? `<div class="explain"><strong>${q.opts[quiz.picked].ok ? "Dobrze!" : "Niestety nie."}</strong> ${esc(q.e)}</div>
        <div class="btn-row" style="margin-top:1rem;justify-content:flex-end"><button class="btn btn-primary" id="nextQ" type="button">${quiz.i + 1 < quiz.qs.length ? "Następne pytanie →" : "Zobacz wynik →"}</button></div>` : ""}
    </section>
    <div class="btn-row"><button class="btn btn-secondary btn-sm" id="quitQ" type="button">← Przerwij quiz</button><span class="small muted">Klawisze: A–D odpowiedź, Enter dalej</span></div></div>`;
  view.querySelectorAll("[data-o]").forEach(b => b.onclick = () => { quiz.picked = +b.dataset.o; if (q.opts[quiz.picked].ok) { quiz.score++; delete S.wrong[q.key]; } else { quiz.wrong.push(q); S.wrong[q.key] = 1; } save(); render(); });
  if (answered) { $("#nextQ").onclick = () => { quiz.i++; quiz.picked = null; render(); window.scrollTo(0, 0); }; $("#nextQ").focus(); }
  $("#quitQ").onclick = () => { quiz = null; render(); };
}


/* =========================================================================
   UZUPEŁNIJ KOD — wpisywanie brakującego fragmentu
========================================================================= */
let drill = null;
function startDrill(modId) { drill = { modId, i: 0, score: 0, given: null, ok: false, items: shuffle(modDrills(modId)) }; }
function sameCode(a, b, strict) {
  // Porównanie bez spacji, końcowego średnika i rodzaju cudzysłowu; wielkość liter ważna tylko w JS i PHP.
  const n = x => { x = x.replace(/\s+/g, "").replace(/'/g, '"').replace(/;$/, ""); return strict ? x : x.toLowerCase(); };
  return n(a) === n(b);
}
function renderDrill() {
  if (!drill) {
    view.innerHTML = `<div class="quiz">
      <section class="card"><h1>Uzupełnij kod</h1><p class="muted">Na egzaminie praktycznym nikt nie podpowie czterech odpowiedzi — kod trzeba napisać z pamięci. Tutaj wpisujesz brakujący fragment z klawiatury. Zaliczenie działu: 75%.</p></section>
      ${CONFIG.langs ? '<p class="small muted">Zadania z konsoli są w wybranym języku:</p>' + langChips() : ""}
      <div class="mod-grid">${MODULES.map(m => `<button class="mod-btn" data-d="${m.id}" type="button"><div class="ico">${m.icon}</div><h3>${m.name}</h3>
        <p class="small muted">${modDrills(m.id).length} zadań · najlepszy wynik: ${drillBest(m.id)}%</p>
        <div class="bar ${drillBest(m.id) >= 75 ? "ok" : ""}" style="margin-top:.4rem"><span style="width:${drillBest(m.id)}%"></span></div></button>`).join("")}</div></div>`;
    view.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { startDrill(b.dataset.d); render(); });
    bindLangChips();
    return;
  }
  const m = MOD(drill.modId), n = drill.items.length;
  if (drill.i >= n) {
    const pct = Math.round(drill.score / n * 100), prev = S.drill[m.id] || { best: 0 };
    if (!drill.saved) { S.drill[m.id] = { best: Math.max(prev.best, pct) }; drill.saved = true; touch(); save(); }
    view.innerHTML = `<div class="quiz"><section class="card" style="text-align:center">
      <div class="pill ${pct >= 75 ? "ok" : "warn"}">${pct >= 75 ? "Zaliczone" : "Jeszcze nie — potrzeba 75%"}</div>
      <div class="countdown" style="margin:.5rem 0">${drill.score} / ${n} (${pct}%)</div>
      <div class="btn-row" style="justify-content:center"><button class="btn btn-primary" id="dRetry" type="button">Spróbuj ponownie</button><button class="btn btn-secondary" id="dBack" type="button">Wybierz dział</button></div></section></div>`;
    $("#dRetry").onclick = () => { startDrill(m.id); render(); };
    $("#dBack").onclick = () => { drill = null; render(); };
    return;
  }
  const it = drill.items[drill.i], checked = drill.given !== null;
  view.innerHTML = `<div class="quiz"><section class="card">
      <div class="small" style="display:flex;justify-content:space-between"><span class="pill">${m.icon} ${m.name}</span><span class="muted">Zadanie ${drill.i + 1} / ${n} · punkty: ${drill.score}</span></div>
      <div class="bar" style="margin:.6rem 0 1rem"><span style="width:${drill.i / n * 100}%"></span></div>
      <h2>${esc(it.q)}</h2>
      ${it.code !== "___" ? `<pre><code>${esc(it.code).replace(/___/g, '<span class="gap">?</span>')}</code></pre>` : ""}
      <form id="dForm" class="drill-form">
        <input id="dInput" class="drill-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Wpisz brakujący fragment" aria-label="Brakujący fragment kodu" ${checked ? "disabled" : ""}>
        <button class="btn btn-primary" type="submit">${checked ? (drill.i + 1 < n ? "Dalej →" : "Zobacz wynik →") : "Sprawdź"}</button>
      </form>
      ${checked ? `<div class="explain" style="border-color:var(--${drill.ok ? "success" : "danger"});background:var(--${drill.ok ? "success" : "danger"}-soft)"><strong>${drill.ok ? "Dobrze!" : "Nie tym razem."}</strong> Wzorcowa odpowiedź: <code>${esc(it.a[0])}</code>${it.a.length > 1 ? ' <span class="small muted">(uznawane także: ' + it.a.slice(1).map(esc).join(", ") + ")</span>" : ""}</div>` : ""}
    </section>
    <button class="btn btn-secondary btn-sm" id="dQuit" type="button">← Przerwij</button></div>`;
  const inp = $("#dInput");
  if (checked) inp.value = drill.given; else inp.focus();
  $("#dForm").onsubmit = e => {
    e.preventDefault();
    if (checked) { drill.i++; drill.given = null; render(); return; }
    if (!inp.value.trim()) return;
    drill.given = inp.value;
    drill.ok = it.a.some(a => sameCode(inp.value, a, CONFIG.drillStrict === true || CONFIG.drillStrict.includes(m.id)));
    if (drill.ok) drill.score++;
    render(); $("#dForm button").focus();
  };
  $("#dQuit").onclick = () => { drill = null; render(); };
}

/* Skróty klawiszowe: fiszki (spacja, 1, 2) i quiz (A-D, Enter) */
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  const onButton = e.target.tagName === "BUTTON" || e.target.tagName === "A";
  const click = sel => { const el = $(sel); if (el && !el.disabled) { e.preventDefault(); el.click(); } };
  if (tab === "fiszki") {
    if (e.key === " " && !onButton) click("#flip");
    else if (e.key === "1") click("#no");
    else if (e.key === "2") click("#yes");
  } else if (tab === "quiz" && quiz) {
    const k = "abcd".indexOf(e.key.toLowerCase());
    if (k >= 0) click('[data-o="' + k + '"]');
    else if (e.key === "Enter" && !onButton) click("#nextQ");
  }
});

/* =========================================================================
   EGZAMIN PRAKTYCZNY
========================================================================= */
const TOTAL = CONFIG.timerMin * 60;
const timer = { left: TOTAL, id: null };
function timerText() { const m = Math.floor(timer.left / 60), s = timer.left % 60; return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0"); }
function tick() { if (timer.left > 0) timer.left--; else { clearInterval(timer.id); timer.id = null; } const el = $("#timerText"); if (el) el.textContent = timerText(); if (!timer.id && tab === "egzamin") render(); }
function renderExam() {
  const T = CONFIG.training, codes = [];
  const reveal = it => { codes.push(it.code); const k = codes.length - 1; return `<details><summary>${esc(it.label)}</summary><pre><code data-code="${k}"></code></pre>${it.copy ? `<button class="btn btn-secondary btn-sm" data-copy="${k}" type="button">Kopiuj</button>` : ""}</details>`; };
  view.innerHTML = `
    <div class="facts">${CONFIG.facts.map(f => `<section class="card"><div class="stage-num">${esc(f[0])}</div><div class="fact-big">${esc(f[1])}</div><p class="muted">${fmt(f[2])}</p></section>`).join("")}</div>
    <p class="small muted" style="margin:-.3rem 0 1rem">${esc(CONFIG.factsNote)}</p>

    <section class="card">
      <div class="stage-head">
        <div><h2>Stoper próbnego egzaminu</h2><p class="muted small">Rób arkusze dokładnie w ${CONFIG.timerMin} minut — presja czasu to połowa trudności.</p></div>
        <div class="timer" id="timerText">${timerText()}</div>
      </div>
      <div class="btn-row" style="margin-top:.6rem">
        <button class="btn btn-primary" id="tStart" type="button">${timer.id ? "⏸ Pauza" : timer.left < TOTAL && timer.left > 0 ? "▶ Wznów" : "▶ Start " + CONFIG.timerMin + " minut"}</button>
        <button class="btn btn-secondary" id="tReset" type="button">↺ Od nowa</button>
        ${timer.left === 0 ? '<span class="pill warn">Czas minął — zapisz pliki i sprawdź się z kluczem</span>' : ""}
      </div>
    </section>

    <section class="card">
      <div class="stage-head"><div><h2>Procedura krok po kroku</h2><p class="muted small">Stała kolejność pracy z orientacyjnym podziałem czasu. Odhaczaj w trakcie próbnego arkusza.</p></div>
        <button class="btn btn-secondary btn-sm" id="clearSteps" type="button">Wyczyść odhaczenia</button></div>
      <div style="margin-top:.6rem">${PRACTICAL_STEPS.map(([id, when, title, desc]) => `<button class="step ${S.done[id] ? "done" : ""}" data-step="${id}" type="button">
        <span class="box">${S.done[id] ? "✓" : ""}</span><span class="when">${when}</span><span class="desc"><strong>${esc(title)}</strong><br><span class="small muted">${esc(desc)}</span></span></button>`).join("")}</div>
    </section>

    <section class="card"><h2>Na czym najczęściej traci się punkty</h2><ul class="mistakes">${PRACTICAL_MISTAKES.map(m => `<li>${fmt(m)}</li>`).join("")}</ul></section>

    <section class="card">
      <h2>${esc(T.title)}</h2>
      <p class="muted">${fmt(T.intro)}</p>
      ${T.sections.some(sec => sec.items.some(it => it.code && typeof it.code !== "string")) ? '<div style="margin-top:.8rem">' + langChips() + "</div>" : ""}
      ${T.sections.map(sec => `<h3 style="margin-top:1rem">${esc(sec.h)}</h3>
        ${sec.p ? `<p>${fmt(sec.p)}</p>` : ""}
        ${sec.points ? `<ul class="points">${sec.points.map(p => `<li>${fmt(p)}</li>`).join("")}</ul>` : ""}
        ${sec.items.map(it => (it.p ? `<p style="margin-top:.6rem">${fmt(it.p)}</p>` : "") + (it.code ? reveal(it) : "")).join("")}`).join("")}
    </section>

    <section class="card"><h2>${esc(CONFIG.outro.h)}</h2>${CONFIG.outro.html}</section>`;

  view.querySelectorAll("[data-code]").forEach(el => el.textContent = byLang(codes[+el.dataset.code]));
  bindLangChips();
  view.querySelectorAll("[data-copy]").forEach(b => b.onclick = () => {
    const done = ok => { b.textContent = ok ? "Skopiowano ✓" : "Zaznacz tekst i skopiuj ręcznie"; };
    try { navigator.clipboard.writeText(byLang(codes[+b.dataset.copy])).then(() => done(true), () => done(false)); } catch (e) { done(false); }
  });
  view.querySelectorAll("[data-step]").forEach(b => b.onclick = () => { S.done[b.dataset.step] = !S.done[b.dataset.step]; save(); const y = window.scrollY; render(); window.scrollTo(0, y); });
  $("#clearSteps").onclick = () => { PRACTICAL_STEPS.forEach(s => delete S.done[s[0]]); save(); render(); };
  $("#tStart").onclick = () => { if (timer.id) { clearInterval(timer.id); timer.id = null; } else { if (timer.left === 0) timer.left = TOTAL; timer.id = setInterval(tick, 1000); } render(); };
  $("#tReset").onclick = () => { clearInterval(timer.id); timer.id = null; timer.left = TOTAL; render(); };
}

/* =========================================================================
   NAWIGACJA I MOTYW
========================================================================= */
const VIEWS = { plan: renderPlan, lekcje: renderLessons, fiszki: renderFlash, quiz: renderQuiz, kod: renderDrill, egzamin: renderExam };
let tab = "plan";
function render() {
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.tab === tab));
  VIEWS[tab]();
}
function go(name) {
  tab = VIEWS[name] ? name : "plan";
  if (location.hash.slice(1) !== tab) { try { history.replaceState(null, "", "#" + tab); } catch (e) { location.hash = tab; } }
  render(); window.scrollTo(0, 0);
}
$("#tabs").onclick = e => { const b = e.target.closest(".tab"); if (!b) return; if (b.dataset.tab === "quiz") quiz = null; if (b.dataset.tab === "kod") drill = null; b.blur(); if (b.dataset.tab === "fiszki") flash.queue = null; go(b.dataset.tab); };
window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (VIEWS[h] && h !== tab) go(h); });

function applyTheme(t) { document.documentElement.dataset.theme = t; $("#themeBtn").textContent = t === "dark" ? "☀️" : "🌙"; }
let theme = "light";
try { theme = localStorage.getItem("inf03_theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); } catch (e) {}
applyTheme(theme);
$("#themeBtn").onclick = () => { theme = theme === "dark" ? "light" : "dark"; applyTheme(theme); try { localStorage.setItem("inf03_theme", theme); } catch (e) {} };

go(location.hash.slice(1) || "plan");
