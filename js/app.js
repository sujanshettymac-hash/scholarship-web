/**
 * ScholarSetu — Main Application Controller
 * Connects student criteria inputs to EligibilityMatcher and renders live
 * matched schemes, KPIs, detail modals, document checklists, and comparisons.
 */

(function () {
  "use strict";

  const STORAGE_SAVED_KEY = "scholarsetu_saved_ids_v1";
  const STORAGE_DOCS_KEY = "scholarsetu_checked_docs_v1";

  const DEFAULT_PROFILE = {
    level: "ug",
    stream: "engineering",
    income: 220000,
    marks: 78,
    category: "obc",
    gender: "female",
    state: "Maharashtra",
    institutionType: "govt",
    isPwd: false,
    isSingleGirl: false,
    isFirstGen: false,
    isHosteller: false,
    isWorkerParent: false
  };

  const PRESETS = {
    btech_girl: {
      level: "ug",
      stream: "engineering",
      income: 220000,
      marks: 78,
      category: "obc",
      gender: "female",
      state: "Maharashtra",
      institutionType: "govt",
      isPwd: false,
      isSingleGirl: false,
      isFirstGen: false,
      isHosteller: true,
      isWorkerParent: false
    },
    sc_maharashtra: {
      level: "ug",
      stream: "arts",
      income: 180000,
      marks: 68,
      category: "sc",
      gender: "male",
      state: "Maharashtra",
      institutionType: "govt",
      isPwd: false,
      isSingleGirl: false,
      isFirstGen: true,
      isHosteller: true,
      isWorkerParent: false
    },
    science_topper: {
      level: "ug",
      stream: "science",
      income: 400000,
      marks: 94,
      category: "general",
      gender: "female",
      state: "West Bengal",
      institutionType: "premier",
      isPwd: false,
      isSingleGirl: true,
      isFirstGen: false,
      isHosteller: false,
      isWorkerParent: false
    },
    pwd_diploma: {
      level: "diploma",
      stream: "engineering",
      income: 180000,
      marks: 62,
      category: "general",
      gender: "male",
      state: "Tamil Nadu",
      institutionType: "govt",
      isPwd: true,
      isSingleGirl: false,
      isFirstGen: false,
      isHosteller: false,
      isWorkerParent: false
    },
    worker_school: {
      level: "class9_10",
      stream: "any",
      income: 140000,
      marks: 65,
      category: "obc",
      gender: "female",
      state: "Karnataka",
      institutionType: "govt",
      isPwd: false,
      isSingleGirl: false,
      isFirstGen: false,
      isHosteller: false,
      isWorkerParent: true
    }
  };

  const state = {
    profile: { ...DEFAULT_PROFILE },
    statusTab: "eligible_and_near",
    categoryFilter: "all",
    sortBy: "best",
    searchQuery: "",
    activePreset: "btech_girl",
    savedIds: loadJSON(STORAGE_SAVED_KEY, []),
    checkedDocs: loadJSON(STORAGE_DOCS_KEY, {}),
    compareIds: [],
    currentDetailId: null
  };

  const els = {};

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function cacheElements() {
    const ids = [
      "kpiEligible", "kpiNear", "kpiBenefit", "kpiTotal",
      "presetButtons", "profileForm", "btnResetProfile",
      "inputLevel", "inputStream", "inputIncomeRange", "inputIncome", "incomeDisplay",
      "inputMarksRange", "inputMarks", "marksDisplay",
      "inputCategory", "inputState", "inputInstitution",
      "chkPwd", "chkSingleGirl", "chkFirstGen", "chkHosteller", "chkWorkerParent",
      "searchInput", "filterCategory", "sortSelect",
      "tabCountMatched", "tabCountEligible", "tabCountAll",
      "activeProfileSummary", "resultsContainer", "emptyState", "btnShowAllFromEmpty",
      "compareTray", "compareCount", "compareChips", "btnClearCompare", "btnOpenCompare",
      "detailModal", "modalBadges", "modalTitle", "modalProvider", "modalBody", "modalSaveBtn", "modalPortalLink",
      "compareModal", "compareModalBody",
      "savedModal", "savedModalBody", "btnSavedDrawer", "savedCountBadge", "btnPrintReport",
      "printSummary"
    ];
    ids.forEach((id) => {
      els[id] = document.getElementById(id);
    });
  }

  function syncFormFromProfile() {
    const p = state.profile;
    els.inputLevel.value = p.level;
    els.inputStream.value = p.stream;
    els.inputIncome.value = p.income;
    els.inputIncomeRange.value = Math.min(p.income, 1200000);
    els.incomeDisplay.textContent = window.EligibilityMatcher.formatINR(p.income);
    els.inputMarks.value = p.marks;
    els.inputMarksRange.value = Math.max(35, Math.min(100, p.marks));
    els.marksDisplay.textContent = `${p.marks}%`;
    els.inputCategory.value = p.category;
    els.inputState.value = p.state;
    els.inputInstitution.value = p.institutionType;
    els.chkPwd.checked = p.isPwd;
    els.chkSingleGirl.checked = p.isSingleGirl;
    els.chkFirstGen.checked = p.isFirstGen;
    els.chkHosteller.checked = p.isHosteller;
    els.chkWorkerParent.checked = p.isWorkerParent;

    const genderRadio = els.profileForm.querySelector(`input[name="gender"][value="${p.gender}"]`);
    if (genderRadio) genderRadio.checked = true;

    document.querySelectorAll(".preset-chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.preset === state.activePreset);
    });
  }

  function readProfileFromForm() {
    const genderInput = els.profileForm.querySelector('input[name="gender"]:checked');
    state.profile = {
      level: els.inputLevel.value,
      stream: els.inputStream.value,
      income: Math.max(0, Number(els.inputIncome.value) || 0),
      marks: Math.max(0, Math.min(100, Number(els.inputMarks.value) || 0)),
      category: els.inputCategory.value,
      gender: genderInput ? genderInput.value : "female",
      state: els.inputState.value,
      institutionType: els.inputInstitution.value,
      isPwd: els.chkPwd.checked,
      isSingleGirl: els.chkSingleGirl.checked,
      isFirstGen: els.chkFirstGen.checked,
      isHosteller: els.chkHosteller.checked,
      isWorkerParent: els.chkWorkerParent.checked
    };
    state.activePreset = null;
  }

  function getEvaluatedResults() {
    return window.EligibilityMatcher.evaluateAll(window.SCHEMES_DATA, state.profile);
  }

  function filterAndSort(results) {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = results.filter((item) => {
      if (state.statusTab === "eligible" && item.status !== "eligible") return false;
      if (state.statusTab === "eligible_and_near" && item.status === "ineligible") return false;
      if (state.categoryFilter !== "all" && item.scheme.category !== state.categoryFilter) return false;

      if (query) {
        const haystack = [
          item.scheme.name,
          item.scheme.provider,
          item.scheme.category,
          item.scheme.description,
          item.scheme.portalName
        ].join(" ").toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const statusRank = { eligible: 0, near: 1, ineligible: 2 };

    filtered.sort((a, b) => {
      if (state.sortBy === "benefit") {
        if (b.scheme.benefitAmount !== a.scheme.benefitAmount) {
          return b.scheme.benefitAmount - a.scheme.benefitAmount;
        }
        return statusRank[a.status] - statusRank[b.status];
      }
      if (state.sortBy === "deadline") {
        return a.daysUntilDeadline - b.daysUntilDeadline;
      }
      // Default: best match
      if (statusRank[a.status] !== statusRank[b.status]) {
        return statusRank[a.status] - statusRank[b.status];
      }
      if (b.score !== a.score) return b.score - a.score;
      return b.scheme.benefitAmount - a.scheme.benefitAmount;
    });

    return filtered;
  }

  function renderKPIs(allResults) {
    const eligible = allResults.filter((r) => r.status === "eligible");
    const near = allResults.filter((r) => r.status === "near");
    const combinedBenefit = eligible.reduce((sum, r) => sum + r.scheme.benefitAmount, 0);

    els.kpiEligible.textContent = eligible.length;
    els.kpiNear.textContent = near.length;
    els.kpiBenefit.textContent = window.EligibilityMatcher.formatINR(combinedBenefit);
    els.kpiTotal.textContent = allResults.length;

    els.tabCountMatched.textContent = eligible.length + near.length;
    els.tabCountEligible.textContent = eligible.length;
    els.tabCountAll.textContent = allResults.length;
  }

  function renderActiveProfileSummary() {
    const M = window.EligibilityMatcher;
    const p = state.profile;
    const pills = [
      M.LEVEL_LABELS[p.level],
      M.STREAM_LABELS[p.stream],
      `Income ${M.formatINR(p.income)}`,
      `${p.marks}% Marks`,
      M.CATEGORY_LABELS[p.category],
      p.gender.charAt(0).toUpperCase() + p.gender.slice(1),
      p.state
    ];

    const specials = [];
    if (p.isPwd) specials.push("PwD ≥40%");
    if (p.isSingleGirl) specials.push("Single Girl Child");
    if (p.isFirstGen) specials.push("First-Gen Student");
    if (p.isHosteller) specials.push("Hosteller");
    if (p.isWorkerParent) specials.push("Worker / Farmer Ward");

    els.activeProfileSummary.innerHTML =
      pills.map((txt) => `<span class="profile-pill">${escapeHTML(txt)}</span>`).join("") +
      specials.map((txt) => `<span class="profile-pill special">${escapeHTML(txt)}</span>`).join("");

    els.printSummary.innerHTML = `
      <strong>ScholarSetu Eligibility Report</strong><br/>
      <small>Profile: ${escapeHTML(pills.join(" | "))}${specials.length ? " | Special: " + escapeHTML(specials.join(", ")) : ""}</small>
    `;
  }

  function getStatusLabel(status) {
    if (status === "eligible") return "Eligible";
    if (status === "near") return "Near Match";
    return "Not Eligible";
  }

  function renderCards(items) {
    if (items.length === 0) {
      els.resultsContainer.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      return;
    }
    els.emptyState.classList.add("hidden");

    els.resultsContainer.innerHTML = items.map((item) => {
      const s = item.scheme;
      const isSaved = state.savedIds.includes(s.id);
      const isCompared = state.compareIds.includes(s.id);
      const urgentDeadline = item.daysUntilDeadline <= 30 && item.daysUntilDeadline >= 0;

      // Prioritize showing failed/near checks first, then key passed checks (max 3 preview lines)
      const orderedChecks = [
        ...item.checks.filter((c) => !c.passed),
        ...item.checks.filter((c) => c.passed)
      ].slice(0, 3);

      const checksHtml = orderedChecks.map((ck) => {
        const icon = ck.passed ? "✓" : ck.near ? "!" : "✕";
        const cls = ck.passed ? "crit-pass" : ck.near ? "crit-near" : "crit-fail";
        return `
          <div class="criterion-row">
            <span class="crit-icon ${cls}" aria-hidden="true">${icon}</span>
            <span><strong>${escapeHTML(ck.label)}:</strong> ${escapeHTML(ck.detail)}</span>
          </div>
        `;
      }).join("");

      return `
        <article class="scheme-card status-${item.status}" data-scheme-id="${escapeHTML(s.id)}">
          <div class="card-top">
            <div class="badge-group">
              <span class="status-badge ${item.status}">${getStatusLabel(item.status)}</span>
              <span class="type-badge">${escapeHTML(s.category)}</span>
            </div>
            <span class="score-pill">${item.score}% match</span>
          </div>

          <div>
            <h3 class="card-title">${escapeHTML(s.name)}</h3>
            <p class="card-provider">${escapeHTML(s.provider)}</p>
          </div>

          <p class="card-desc">${escapeHTML(s.description)}</p>

          <div class="benefit-strip">
            <div>
              <span class="benefit-label">Estimated Benefit</span>
              <span class="benefit-value">${escapeHTML(s.benefitDisplay)}</span>
            </div>
            <div class="deadline-value ${urgentDeadline ? "deadline-soon" : ""}">
              <span class="benefit-label">Deadline</span>
              ${escapeHTML(s.deadlineDisplay)}
            </div>
          </div>

          <div class="criteria-preview">
            ${checksHtml}
          </div>

          <div class="card-footer">
            <div class="card-actions-left">
              <label class="compare-toggle">
                <input type="checkbox" class="compare-checkbox" data-id="${escapeHTML(s.id)}" ${isCompared ? "checked" : ""} />
                <span>Compare</span>
              </label>
              <button type="button" class="icon-btn save-btn ${isSaved ? "saved" : ""}" data-id="${escapeHTML(s.id)}" aria-label="${isSaved ? "Remove from saved" : "Save scheme"}" title="${isSaved ? "Saved" : "Save scheme"}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
              </button>
            </div>
            <button type="button" class="btn btn-primary btn-sm view-detail-btn" data-id="${escapeHTML(s.id)}">
              View Details &amp; Apply
            </button>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderCompareTray() {
    const count = state.compareIds.length;
    els.compareCount.textContent = count;
    els.btnOpenCompare.disabled = count < 2;

    if (count === 0) {
      els.compareTray.classList.add("hidden");
      els.compareChips.innerHTML = "";
      return;
    }

    els.compareTray.classList.remove("hidden");
    els.compareChips.innerHTML = state.compareIds.map((id) => {
      const s = window.SCHEMES_DATA.find((x) => x.id === id);
      if (!s) return "";
      return `
        <span class="compare-chip">
          <span>${escapeHTML(s.name.length > 32 ? s.name.slice(0, 32) + "…" : s.name)}</span>
          <button type="button" class="remove-compare-btn" data-id="${escapeHTML(id)}" aria-label="Remove ${escapeHTML(s.name)}">&times;</button>
        </span>
      `;
    }).join("");
  }

  function updateSavedBadge() {
    els.savedCountBadge.textContent = state.savedIds.length;
  }

  function refresh() {
    const allResults = getEvaluatedResults();
    renderKPIs(allResults);
    renderActiveProfileSummary();
    const visible = filterAndSort(allResults);
    renderCards(visible);
    renderCompareTray();
    updateSavedBadge();
  }

  function toggleSave(id) {
    const idx = state.savedIds.indexOf(id);
    if (idx >= 0) state.savedIds.splice(idx, 1);
    else state.savedIds.push(id);
    saveJSON(STORAGE_SAVED_KEY, state.savedIds);
    refresh();
    if (state.currentDetailId === id) {
      updateDetailSaveButton(id);
    }
  }

  function toggleCompare(id) {
    const idx = state.compareIds.indexOf(id);
    if (idx >= 0) {
      state.compareIds.splice(idx, 1);
    } else {
      if (state.compareIds.length >= 3) {
        state.compareIds.shift();
      }
      state.compareIds.push(id);
    }
    refresh();
  }

  function updateDetailSaveButton(id) {
    const isSaved = state.savedIds.includes(id);
    els.modalSaveBtn.textContent = isSaved ? "Saved ✓" : "Save Scheme";
  }

  function openDetailModal(id) {
    const scheme = window.SCHEMES_DATA.find((s) => s.id === id);
    if (!scheme) return;
    state.currentDetailId = id;

    const evaluation = window.EligibilityMatcher.evaluateScheme(scheme, state.profile);
    const checkedList = state.checkedDocs[id] || [];

    els.modalBadges.innerHTML = `
      <span class="status-badge ${evaluation.status}">${getStatusLabel(evaluation.status)} (${evaluation.score}% match)</span>
      <span class="type-badge">${escapeHTML(scheme.type)}</span>
      <span class="type-badge">${escapeHTML(scheme.category)}</span>
    `;
    els.modalTitle.textContent = scheme.name;
    els.modalProvider.textContent = `${scheme.provider} • Portal: ${scheme.portalName}`;
    els.modalPortalLink.href = scheme.portalUrl;
    updateDetailSaveButton(id);

    const checksHtml = evaluation.checks.map((ck) => {
      const cls = ck.passed ? "pass" : ck.near ? "near" : "fail";
      const icon = ck.passed ? "✓" : ck.near ? "!" : "✕";
      return `
        <div class="check-pill-card ${cls}">
          <strong>${icon}</strong>
          <div>
            <strong>${escapeHTML(ck.label)}</strong><br/>
            <span>${escapeHTML(ck.detail)}</span>
          </div>
        </div>
      `;
    }).join("");

    const docsHtml = scheme.documents.map((doc, idx) => {
      const checked = checkedList.includes(idx);
      return `
        <label class="doc-item">
          <input type="checkbox" class="doc-check-input" data-scheme-id="${escapeHTML(id)}" data-doc-idx="${idx}" ${checked ? "checked" : ""} />
          <span>${escapeHTML(doc)}</span>
        </label>
      `;
    }).join("");

    const stepsHtml = scheme.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("");

    els.modalBody.innerHTML = `
      <p>${escapeHTML(scheme.description)}</p>

      <div class="detail-highlight-grid">
        <div class="detail-box">
          <span>Benefit Amount</span>
          <strong>${escapeHTML(scheme.benefitDisplay)}</strong>
        </div>
        <div class="detail-box">
          <span>Application Deadline</span>
          <strong>${escapeHTML(scheme.deadlineDisplay)}</strong>
        </div>
        <div class="detail-box">
          <span>Income Ceiling</span>
          <strong>${escapeHTML(window.EligibilityMatcher.formatINR(scheme.criteria.maxIncome))}</strong>
        </div>
      </div>

      <div>
        <div class="modal-section-title">Financial Benefit Details</div>
        <p style="font-size:0.9rem;color:var(--text-muted);">${escapeHTML(scheme.benefitDetails)}</p>
      </div>

      <div>
        <div class="modal-section-title">Your Eligibility Breakdown (${evaluation.passedCount}/${evaluation.totalChecks} checks passed)</div>
        <div class="checks-grid">${checksHtml}</div>
      </div>

      <div>
        <div class="modal-section-title">Document Readiness Checklist</div>
        <div class="doc-checklist">${docsHtml}</div>
      </div>

      <div>
        <div class="modal-section-title">How to Apply</div>
        <ol class="steps-list">${stepsHtml}</ol>
      </div>
    `;

    els.detailModal.classList.remove("hidden");
  }

  function openCompareModal() {
    const selected = state.compareIds
      .map((id) => window.SCHEMES_DATA.find((s) => s.id === id))
      .filter(Boolean)
      .map((s) => window.EligibilityMatcher.evaluateScheme(s, state.profile));

    if (selected.length < 2) return;

    const M = window.EligibilityMatcher;

    els.compareModalBody.innerHTML = `
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Criterion</th>
              ${selected.map((item) => `<th>${escapeHTML(item.scheme.name)}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Your Status</th>
              ${selected.map((item) => `<td><span class="status-badge ${item.status}">${getStatusLabel(item.status)} (${item.score}%)</span></td>`).join("")}
            </tr>
            <tr>
              <th>Provider / Type</th>
              ${selected.map((item) => `<td>${escapeHTML(item.scheme.provider)}<br/><small>${escapeHTML(item.scheme.type)}</small></td>`).join("")}
            </tr>
            <tr>
              <th>Annual Benefit</th>
              ${selected.map((item) => `<td><strong>${escapeHTML(item.scheme.benefitDisplay)}</strong><br/><small>${escapeHTML(item.scheme.benefitDetails)}</small></td>`).join("")}
            </tr>
            <tr>
              <th>Income Cap</th>
              ${selected.map((item) => `<td>${escapeHTML(M.formatINR(item.scheme.criteria.maxIncome))}</td>`).join("")}
            </tr>
            <tr>
              <th>Min. Marks</th>
              ${selected.map((item) => `<td>${item.scheme.criteria.minMarks}%</td>`).join("")}
            </tr>
            <tr>
              <th>State Scope</th>
              ${selected.map((item) => `<td>${item.scheme.criteria.states.includes("all") ? "All India" : escapeHTML(item.scheme.criteria.states.join(", "))}</td>`).join("")}
            </tr>
            <tr>
              <th>Deadline</th>
              ${selected.map((item) => `<td>${escapeHTML(item.scheme.deadlineDisplay)}</td>`).join("")}
            </tr>
            <tr>
              <th>Official Portal</th>
              ${selected.map((item) => `<td><a href="${escapeHTML(item.scheme.portalUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.scheme.portalName)}</a></td>`).join("")}
            </tr>
          </tbody>
        </table>
      </div>
    `;

    els.compareModal.classList.remove("hidden");
  }

  function openSavedModal() {
    const savedItems = state.savedIds
      .map((id) => window.SCHEMES_DATA.find((s) => s.id === id))
      .filter(Boolean)
      .map((s) => window.EligibilityMatcher.evaluateScheme(s, state.profile));

    if (savedItems.length === 0) {
      els.savedModalBody.innerHTML = `
        <p style="color:var(--text-muted);font-size:0.92rem;">You haven't bookmarked any schemes yet. Click the bookmark icon on any scheme card to save it for quick access.</p>
      `;
    } else {
      els.savedModalBody.innerHTML = `
        <div class="saved-list">
          ${savedItems.map((item) => `
            <div class="saved-row">
              <div>
                <span class="status-badge ${item.status}" style="margin-bottom:4px;">${getStatusLabel(item.status)}</span>
                <div style="font-weight:700;font-size:0.95rem;">${escapeHTML(item.scheme.name)}</div>
                <div style="font-size:0.8rem;color:var(--text-light);">${escapeHTML(item.scheme.benefitDisplay)} • Deadline: ${escapeHTML(item.scheme.deadlineDisplay)}</div>
              </div>
              <div style="display:flex;gap:8px;flex-shrink:0;">
                <button type="button" class="btn btn-outline btn-sm saved-open-detail" data-id="${escapeHTML(item.scheme.id)}">Details</button>
                <button type="button" class="btn btn-ghost btn-sm saved-remove-btn" data-id="${escapeHTML(item.scheme.id)}">Remove</button>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    }

    els.savedModal.classList.remove("hidden");
  }

  function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.add("hidden");
  }

  function bindEvents() {
    // Form changes
    els.profileForm.addEventListener("input", (e) => {
      if (e.target === els.inputIncomeRange) {
        els.inputIncome.value = els.inputIncomeRange.value;
      } else if (e.target === els.inputIncome) {
        els.inputIncomeRange.value = Math.min(Number(els.inputIncome.value) || 0, 1200000);
      } else if (e.target === els.inputMarksRange) {
        els.inputMarks.value = els.inputMarksRange.value;
      } else if (e.target === els.inputMarks) {
        els.inputMarksRange.value = Math.max(35, Math.min(100, Number(els.inputMarks.value) || 0));
      }
      readProfileFromForm();
      syncFormFromProfile();
      refresh();
    });

    els.profileForm.addEventListener("change", () => {
      readProfileFromForm();
      syncFormFromProfile();
      refresh();
    });

    // Quick income bracket buttons
    document.querySelectorAll(".bracket-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = Number(btn.dataset.income);
        state.profile.income = val;
        state.activePreset = null;
        syncFormFromProfile();
        refresh();
      });
    });

    // Preset chips
    els.presetButtons.addEventListener("click", (e) => {
      const btn = e.target.closest(".preset-chip");
      if (!btn) return;
      const presetKey = btn.dataset.preset;
      if (!PRESETS[presetKey]) return;
      state.profile = { ...PRESETS[presetKey] };
      state.activePreset = presetKey;
      syncFormFromProfile();
      refresh();
    });

    // Reset profile
    els.btnResetProfile.addEventListener("click", () => {
      state.profile = { ...DEFAULT_PROFILE };
      state.activePreset = "btech_girl";
      state.searchQuery = "";
      state.categoryFilter = "all";
      state.statusTab = "eligible_and_near";
      els.searchInput.value = "";
      els.filterCategory.value = "all";
      document.querySelectorAll(".tab-btn").forEach((b) => {
        const active = b.dataset.status === state.statusTab;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      syncFormFromProfile();
      refresh();
    });

    // Search, category & sort
    els.searchInput.addEventListener("input", () => {
      state.searchQuery = els.searchInput.value;
      refresh();
    });

    els.filterCategory.addEventListener("change", () => {
      state.categoryFilter = els.filterCategory.value;
      refresh();
    });

    els.sortSelect.addEventListener("change", () => {
      state.sortBy = els.sortSelect.value;
      refresh();
    });

    // Status tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.statusTab = btn.dataset.status;
        document.querySelectorAll(".tab-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        refresh();
      });
    });

    els.btnShowAllFromEmpty.addEventListener("click", () => {
      state.statusTab = "all";
      state.searchQuery = "";
      state.categoryFilter = "all";
      els.searchInput.value = "";
      els.filterCategory.value = "all";
      document.querySelectorAll(".tab-btn").forEach((b) => {
        const active = b.dataset.status === "all";
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      refresh();
    });

    // Results card actions (event delegation)
    els.resultsContainer.addEventListener("click", (e) => {
      const detailBtn = e.target.closest(".view-detail-btn");
      if (detailBtn) {
        openDetailModal(detailBtn.dataset.id);
        return;
      }

      const saveBtn = e.target.closest(".save-btn");
      if (saveBtn) {
        toggleSave(saveBtn.dataset.id);
        return;
      }
    });

    els.resultsContainer.addEventListener("change", (e) => {
      const cmp = e.target.closest(".compare-checkbox");
      if (cmp) {
        toggleCompare(cmp.dataset.id);
      }
    });

    // Compare tray
    els.compareChips.addEventListener("click", (e) => {
      const rm = e.target.closest(".remove-compare-btn");
      if (rm) toggleCompare(rm.dataset.id);
    });

    els.btnClearCompare.addEventListener("click", () => {
      state.compareIds = [];
      refresh();
    });

    els.btnOpenCompare.addEventListener("click", openCompareModal);

    // Detail modal actions
    els.modalSaveBtn.addEventListener("click", () => {
      if (state.currentDetailId) toggleSave(state.currentDetailId);
    });

    els.modalBody.addEventListener("change", (e) => {
      const cb = e.target.closest(".doc-check-input");
      if (!cb) return;
      const schemeId = cb.dataset.schemeId;
      const docIdx = Number(cb.dataset.docIdx);
      const list = new Set(state.checkedDocs[schemeId] || []);
      if (cb.checked) list.add(docIdx);
      else list.delete(docIdx);
      state.checkedDocs[schemeId] = Array.from(list);
      saveJSON(STORAGE_DOCS_KEY, state.checkedDocs);
    });

    // Saved modal
    els.btnSavedDrawer.addEventListener("click", openSavedModal);
    els.savedModalBody.addEventListener("click", (e) => {
      const detailBtn = e.target.closest(".saved-open-detail");
      if (detailBtn) {
        closeModal("savedModal");
        openDetailModal(detailBtn.dataset.id);
        return;
      }
      const removeBtn = e.target.closest(".saved-remove-btn");
      if (removeBtn) {
        toggleSave(removeBtn.dataset.id);
        openSavedModal();
      }
    });

    // Print report
    els.btnPrintReport.addEventListener("click", () => window.print());

    // Close modals via close button or backdrop click or Escape
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.add("hidden");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ["detailModal", "compareModal", "savedModal"].forEach(closeModal);
      }
    });
  }

  function init() {
    cacheElements();
    syncFormFromProfile();
    bindEvents();
    refresh();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
