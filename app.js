(() => {
  "use strict";

  const STORAGE_KEY = "sawab_investigation_notepad_v2";
  const PLAYER_COUNT = 6;
  const SOLUTION_BOX_COUNT = 3;

  const SECTIONS = [
    {
      id: "sources",
      title: "مصادر المعلومات",
      items: [
        { id: "src_1", label: "مخابرات جارتنا" },
        { id: "src_2", label: "القهوة" },
        { id: "src_3", label: "قروب واتساب العيلة" },
        { id: "src_4", label: "قناة جزيرة ليبيا العربية" },
        { id: "src_5", label: "منصات التواصل الاجتماعي" },
        { id: "src_6", label: "الراديو" },
        { id: "src_7", label: "طابور المصرف" },
        { id: "src_8", label: "المربوعة" },
        { id: "src_9", label: "جريدة صواب" },
      ],
    },
    {
      id: "misinfo",
      title: "أنواع المعلومات الخاطئة",
      items: [
        { id: "mis_1", label: "عنوان متحيز", icon: "pistol" },
        { id: "mis_2", label: "صورة معدلة", icon: "dagger" },
        { id: "mis_3", label: "فيديو مفبرك", icon: "rifle" },
        { id: "mis_4", label: "خبر مضلل", icon: "missile" },
        { id: "mis_5", label: "خبر ضار", icon: "grenade" },
        { id: "mis_6", label: "خبر خاطئ", icon: "baton" },
      ],
    },
    {
      id: "characters",
      title: "الشخصيات",
      items: [
        { id: "chr_1", label: "فطومة فهمي" },
        { id: "chr_2", label: "الحاجة سعدية" },
        { id: "chr_3", label: "حاتم القصقاص" },
        { id: "chr_4", label: "مسيلمة الكذاب" },
        { id: "chr_5", label: "عصفورة شارعنا" },
        { id: "chr_6", label: "الحاج حمد" },
      ],
    },
  ];

  const ICONS = {
    pistol: `
      <svg class="item-icon" viewBox="0 0 36 22" fill="currentColor" aria-hidden="true">
        <path d="M10 4h19v4.5h-4l-1.2 2.5H17l-2.6 7.5H9.5l2.2-8H6V7h4V4z"/>
        <rect x="2" y="5" width="5" height="2" rx="1"/>
        <path d="M16 11h4.5c-.4 2-1.8 3.2-3.8 3.2H15l1-3.2z" opacity="0.55"/>
      </svg>`,
    dagger: `
      <svg class="item-icon" viewBox="0 0 36 22" fill="currentColor" aria-hidden="true">
        <path d="M32 3L15 13l-2.5-2.5L10 13l1.5 1.5L5 19l2 2 6.5-6.5L15 16l2.5-2.5L15 11 32 3z"/>
        <path d="M18 14l2 2M21 12l2 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`,
    rifle: `
      <svg class="item-icon" viewBox="0 0 40 20" fill="currentColor" aria-hidden="true">
        <path d="M2 12l7-3h20l2-2h7v2h-6l-2 2h-7l1.5 4h-3l-1.5-4h-4l-2 5H9l1.2-4.5L3 15 2 12z"/>
        <rect x="17" y="4" width="8" height="2.2" rx="1"/>
      </svg>`,
    missile: `
      <svg class="item-icon" viewBox="0 0 36 22" fill="currentColor" aria-hidden="true">
        <path d="M29 3c-5.5.4-10.5 2.7-14 6.2L10.5 14l-5.5.5 3.2 3.2.5-5.5L13.5 17c3.5-3.5 5.8-8.5 6.2-14z"/>
        <path d="M12 10l-4-1.5L10.5 6 14 7.5 12 10zM16.5 14.5L18 18l-2.5 2.5-1.5-4 2.5-2z"/>
        <circle cx="22.5" cy="9.5" r="1.4" fill="#f1eff4"/>
      </svg>`,
    grenade: `
      <svg class="item-icon" viewBox="0 0 28 24" fill="currentColor" aria-hidden="true">
        <rect x="11" y="2" width="6" height="3" rx="1"/>
        <path d="M17 3h3.5c1.2 0 2 1 2 2.2v4.3h-2V5.3H17V3z"/>
        <ellipse cx="14" cy="14" rx="6.5" ry="7.2"/>
        <path d="M8.5 11.5h11M8.2 14.5h11.6M9 17.5h10M12 7.5v13M16 7.5v13" stroke="#f1eff4" stroke-width="1"/>
      </svg>`,
    baton: `
      <svg class="item-icon" viewBox="0 0 34 22" fill="currentColor" aria-hidden="true">
        <path d="M24.5 2.5c2.2 0 4 1.8 4 4 0 1.1-.4 2.1-1.2 2.8L13.5 19.5c-.8.7-2 .7-2.7 0l-1.3-1.3c-.7-.8-.7-1.9 0-2.7L21.7 3.7c.7-.8 1.7-1.2 2.8-1.2z"/>
        <path d="M7.5 16.5l3 3-2.8 1.5-1.7-1.7 1.5-2.8z"/>
      </svg>`,
  };

  const MARK_META = {
    "": { symbol: "", label: "فارغ" },
    check: { symbol: "✓", label: "صح" },
    cross: { symbol: "✕", label: "خطأ" },
    maybe: { symbol: "؟", label: "اشتباه" },
  };

  const CYCLE_ORDER = ["", "check", "cross", "maybe"];
  const VALID_MODES = new Set(["cycle", "check", "cross", "maybe"]);

  function createDefaultPlayers() {
    return Array.from({ length: PLAYER_COUNT }, (_, i) => ({
      id: `p_${i + 1}`,
      name: "",
    }));
  }

  function createDefaultState() {
    return {
      players: createDefaultPlayers(),
      marks: {}, // { `${itemId}__${playerId}`: "check" | "cross" | "maybe" }
      rowStatus: {}, // { [itemId]: "eliminated" | "confirmed" }
      solutions: Array(SOLUTION_BOX_COUNT).fill(""),
      mode: "cycle",
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();

      const loadedPlayers = Array.isArray(parsed.players)
        ? parsed.players.slice(0, PLAYER_COUNT)
        : [];
      while (loadedPlayers.length < PLAYER_COUNT) {
        loadedPlayers.push({
          id: `p_${loadedPlayers.length + 1}`,
          name: "",
        });
      }

      const loadedSolutions = Array.isArray(parsed.solutions)
        ? parsed.solutions.slice(0, SOLUTION_BOX_COUNT).map((v) => String(v || ""))
        : [];
      while (loadedSolutions.length < SOLUTION_BOX_COUNT) {
        loadedSolutions.push("");
      }

      return {
        ...base,
        players: loadedPlayers,
        marks: parsed.marks && typeof parsed.marks === "object" ? parsed.marks : {},
        rowStatus:
          parsed.rowStatus && typeof parsed.rowStatus === "object"
            ? parsed.rowStatus
            : {},
        solutions: loadedSolutions,
        mode: VALID_MODES.has(parsed.mode) ? parsed.mode : "cycle",
      };
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();
  const undoStack = [];
  let toastTimer = null;

  const tableHead = document.getElementById("table-head");
  const tableBody = document.getElementById("table-body");
  const solutionGrid = document.getElementById("solution-grid");
  const solutionPanel = document.querySelector(".solution-panel");
  const completionBadge = document.getElementById("completion-badge");
  const undoBtn = document.getElementById("undo-btn");
  const resetBtn = document.getElementById("reset-btn");
  const printBtn = document.getElementById("print-btn");
  const copySolutionBtn = document.getElementById("copy-solution-btn");
  const modeButtons = document.querySelectorAll(".tool-btn[data-mode]");
  const toastEl = document.getElementById("toast");

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function pushUndoSnapshot() {
    undoStack.push(
      JSON.stringify({
        players: state.players,
        marks: state.marks,
        rowStatus: state.rowStatus,
        solutions: state.solutions,
      })
    );
    if (undoStack.length > 40) {
      undoStack.shift();
    }
    undoBtn.disabled = undoStack.length === 0;
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2200);
  }

  function cellKey(itemId, playerId) {
    return `${itemId}__${playerId}`;
  }

  function renderModeBar() {
    modeButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === state.mode);
    });
  }

  function renderTableHead() {
    const tr = document.createElement("tr");

    const labelTh = document.createElement("th");
    labelTh.className = "label-col";
    labelTh.innerHTML = `
      <div class="player-name-label">
        <span>اسم اللاعب</span>
      </div>
    `;
    tr.appendChild(labelTh);

    state.players.forEach((player, index) => {
      const th = document.createElement("th");
      th.className = "player-th";

      const wrap = document.createElement("div");
      wrap.className = "player-header-wrap";

      const input = document.createElement("input");
      input.type = "text";
      input.className = "player-input";
      input.value = player.name;
      input.placeholder = `لاعب ${index + 1}`;
      input.setAttribute("aria-label", `اسم اللاعب ${index + 1}`);
      input.dataset.playerId = player.id;

      input.addEventListener("input", (e) => {
        const targetPlayer = state.players.find((p) => p.id === player.id);
        if (targetPlayer) {
          targetPlayer.name = e.target.value;
          saveState();
        }
      });

      wrap.appendChild(input);
      th.appendChild(wrap);
      tr.appendChild(th);
    });

    tableHead.innerHTML = "";
    tableHead.appendChild(tr);
  }

  function renderTableBody() {
    tableBody.innerHTML = "";

    SECTIONS.forEach((section) => {
      const sectionTr = document.createElement("tr");
      sectionTr.className = "section-row";

      const titleTd = document.createElement("td");
      titleTd.className = "section-title-cell label-col";
      const titleInner = document.createElement("div");
      titleInner.className = "section-title-inner";
      titleInner.textContent = section.title;
      titleTd.appendChild(titleInner);
      sectionTr.appendChild(titleTd);

      state.players.forEach(() => {
        const spacerTd = document.createElement("td");
        spacerTd.className = "section-spacer-cell";
        sectionTr.appendChild(spacerTd);
      });

      tableBody.appendChild(sectionTr);

      section.items.forEach((item) => {
        const tr = document.createElement("tr");
        tr.className = "item-row";
        const rStatus = state.rowStatus[item.id] || "";
        if (rStatus === "eliminated") tr.classList.add("row-eliminated");
        if (rStatus === "confirmed") tr.classList.add("row-confirmed");

        const labelTd = document.createElement("td");
        labelTd.className = "label-col";

        const labelBtn = document.createElement("button");
        labelBtn.type = "button";
        labelBtn.className = "item-label-btn";
        labelBtn.title = "اضغط لتمييز هذا الخيار (✓) أو شطبه (✕)";

        const rowBadgeChar =
          rStatus === "confirmed" ? "✓" : rStatus === "eliminated" ? "✕" : "";

        labelBtn.innerHTML = `
          <span class="item-main">
            <span class="item-row-badge" aria-hidden="true">${rowBadgeChar}</span>
            <span class="item-text">${item.label}</span>
          </span>
          ${item.icon ? ICONS[item.icon] : ""}
        `;

        labelBtn.addEventListener("click", () => handleRowStatusClick(item.id));
        labelTd.appendChild(labelBtn);
        tr.appendChild(labelTd);

        state.players.forEach((player, pIdx) => {
          const td = document.createElement("td");
          td.className = "mark-cell";

          const key = cellKey(item.id, player.id);
          const mark = state.marks[key] || "";
          const meta = MARK_META[mark] || MARK_META[""];

          const cellBtn = document.createElement("button");
          cellBtn.type = "button";
          cellBtn.className = "cell-btn";
          cellBtn.dataset.state = mark;
          cellBtn.textContent = meta.symbol;
          cellBtn.setAttribute(
            "aria-label",
            `${item.label} — ${player.name || `لاعب ${pIdx + 1}`}: ${meta.label}`
          );

          cellBtn.addEventListener("click", () => handleCellClick(item.id, player.id));
          td.appendChild(cellBtn);
          tr.appendChild(td);
        });

        tableBody.appendChild(tr);
      });
    });
  }

  function handleCellClick(itemId, playerId) {
    pushUndoSnapshot();
    const key = cellKey(itemId, playerId);
    const current = state.marks[key] || "";
    let next = "";

    if (state.mode === "cycle") {
      const idx = CYCLE_ORDER.indexOf(current);
      next = CYCLE_ORDER[(idx + 1) % CYCLE_ORDER.length];
    } else {
      next = current === state.mode ? "" : state.mode;
    }

    if (next) {
      state.marks[key] = next;
    } else {
      delete state.marks[key];
    }

    saveState();
    renderTableBody();
  }

  function handleRowStatusClick(itemId) {
    pushUndoSnapshot();
    const current = state.rowStatus[itemId] || "";
    let next = "";

    if (state.mode === "check") {
      next = current === "confirmed" ? "" : "confirmed";
    } else if (state.mode === "cross") {
      next = current === "eliminated" ? "" : "eliminated";
    } else {
      if (current === "") next = "eliminated";
      else if (current === "eliminated") next = "confirmed";
      else next = "";
    }

    if (next) {
      state.rowStatus[itemId] = next;
    } else {
      delete state.rowStatus[itemId];
    }

    saveState();
    renderTableBody();
  }

  function renderSolutionSlots() {
    solutionGrid.innerHTML = "";

    for (let i = 0; i < SOLUTION_BOX_COUNT; i++) {
      const slot = document.createElement("div");
      slot.className = "solution-slot";

      const input = document.createElement("input");
      input.type = "text";
      input.id = `slot-input-${i + 1}`;
      input.className = "slot-input";
      input.autocomplete = "off";
      input.setAttribute("aria-label", `مربع النتيجة ${i + 1}`);
      input.value = state.solutions[i] || "";
      if (input.value.trim()) {
        input.classList.add("filled");
      }

      input.addEventListener("input", (e) => {
        const val = e.target.value;
        state.solutions[i] = val;
        input.classList.toggle("filled", Boolean(val.trim()));
        saveState();
        updateCompletionStatus();
      });

      slot.appendChild(input);
      solutionGrid.appendChild(slot);
    }

    updateCompletionStatus();
  }

  function updateCompletionStatus() {
    const filledCount = state.solutions.filter(
      (val) => (val || "").trim().length > 0
    ).length;

    const isDone = filledCount === SOLUTION_BOX_COUNT;
    solutionPanel.classList.toggle("completed", isDone);
    completionBadge.classList.toggle("done", isDone);
    completionBadge.querySelector(".badge-text").textContent = isDone
      ? "تم إكمال التحقيق (3 / 3) ✓"
      : `في انتظار إكمال الخانات (${filledCount} / 3)`;

    copySolutionBtn.disabled = filledCount === 0;
  }

  function undo() {
    if (undoStack.length === 0) return;
    const prev = JSON.parse(undoStack.pop());
    state.players = prev.players;
    state.marks = prev.marks;
    state.rowStatus = prev.rowStatus;
    state.solutions = prev.solutions;
    undoBtn.disabled = undoStack.length === 0;
    saveState();
    renderTableHead();
    renderTableBody();
    renderSolutionSlots();
    showToast("تم التراجع عن آخر خطوة");
  }

  function resetBoard() {
    pushUndoSnapshot();
    state.marks = {};
    state.rowStatus = {};
    state.solutions = Array(SOLUTION_BOX_COUNT).fill("");
    saveState();
    renderTableBody();
    renderSolutionSlots();
    showToast("تم مسح العلامات والنتيجة — جولة جديدة!");
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      saveState();
      renderModeBar();
    });
  });

  undoBtn.addEventListener("click", undo);
  resetBtn.addEventListener("click", resetBoard);
  printBtn.addEventListener("click", () => window.print());

  copySolutionBtn.addEventListener("click", async () => {
    const lines = [
      "لوحة التحقيق — صواب (Sawab)",
      ...state.solutions.map((val, idx) => `• ${idx + 1}: ${val || "—"}`),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(lines);
      showToast("تم نسخ النتيجة النهائية");
    } catch {
      showToast("تعذر النسخ التلقائي");
    }
  });

  document.addEventListener("gesturestart", (e) => {
    e.preventDefault();
  });

  renderModeBar();
  renderTableHead();
  renderTableBody();
  renderSolutionSlots();
})();
