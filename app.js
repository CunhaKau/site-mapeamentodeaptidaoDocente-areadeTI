document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "docente_mapeamento_ti_v2";

  const savedData = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  const state = {
    activeAreaId: ITINERARIO_DOCENTE[0].id,
    viewMode: "area",
    searchQuery: "",
    levelFilter: "all",
    selectedIds: new Set(savedData.selectedIds || []),
    teacher: {
      name: savedData.teacher?.name || "",
      unit: savedData.teacher?.unit || "",
      areaMain: savedData.teacher?.areaMain || "",
      shift: savedData.teacher?.shift || "Manhã, Tarde e Noite",
      notes: savedData.teacher?.notes || ""
    }
  };

  // DOM Elements
  const tabsContainer = document.getElementById("tabs-container");
  const areaBanner = document.getElementById("area-banner");
  const tracksContainer = document.getElementById("tracks-container");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const levelFilter = document.getElementById("level-filter");
  const btnViewArea = document.getElementById("btn-view-area");
  const btnViewAll = document.getElementById("btn-view-all");

  // Teacher Inputs
  const inputName = document.getElementById("teacher-name");
  const inputUnit = document.getElementById("teacher-unit");
  const inputAreaMain = document.getElementById("teacher-area-main");
  const inputShift = document.getElementById("teacher-shift");
  const inputNotes = document.getElementById("teacher-notes");

  // Bottom Stats & Actions
  const statTabsCount = document.getElementById("stat-tabs-count");
  const statCoursesCount = document.getElementById("stat-courses-count");
  const statHoursCount = document.getElementById("stat-hours-count");
  const btnClearAll = document.getElementById("btn-clear-all");
  const btnOpenModal = document.getElementById("btn-open-modal");
  const btnHeaderPdf = document.getElementById("btn-header-pdf");

  // Modal Elements
  const pdfModalBackdrop = document.getElementById("pdf-modal-backdrop");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const btnPrintPdf = document.getElementById("btn-print-pdf");

  // Restaurar campos do docente
  inputName.value = state.teacher.name;
  inputUnit.value = state.teacher.unit;
  inputAreaMain.value = state.teacher.areaMain;
  inputShift.value = state.teacher.shift;
  inputNotes.value = state.teacher.notes;

  const categoryLabels = {
    livre: { label: "Curso Livre", className: "badge-livre" },
    formacao: { label: "Formação", className: "badge-formacao" },
    tecnico: { label: "Curso Técnico", className: "badge-tecnico" },
    certificacao: { label: "Certificação", className: "badge-certificacao" }
  };

  function persist() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        selectedIds: [...state.selectedIds],
        teacher: state.teacher
      })
    );
  }

  function getAreaSelectionStats(area) {
    let total = 0;
    let selected = 0;
    area.grupos.forEach(g => {
      g.cursos.forEach(c => {
        total += 1;
        if (state.selectedIds.has(c.id)) selected += 1;
      });
    });
    return { total, selected };
  }

  function renderTabs() {
    tabsContainer.innerHTML = ITINERARIO_DOCENTE.map(area => {
      const isActive = state.viewMode === "area" && area.id === state.activeAreaId;
      const { total, selected } = getAreaSelectionStats(area);
      const hasSel = selected > 0;

      return `
        <button
          class="tab-btn ${isActive ? "active" : ""} ${hasSel ? "has-selected" : ""}"
          role="tab"
          aria-selected="${isActive}"
          data-area-id="${area.id}"
        >
          <span>${area.aba}</span>
          <span class="tab-badge">${hasSel ? `${selected}/${total} ✓` : total}</span>
        </button>
      `;
    }).join("");

    tabsContainer.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeAreaId = btn.dataset.areaId;
        state.viewMode = "area";
        updateViewButtons();
        renderAll();
      });
    });
  }

  function updateViewButtons() {
    btnViewArea.classList.toggle("active", state.viewMode === "area");
    btnViewAll.classList.toggle("active", state.viewMode === "all");
  }

  function filterCourse(curso) {
    if (state.levelFilter !== "all" && curso.categoria !== state.levelFilter) {
      return false;
    }
    if (!state.searchQuery.trim()) return true;
    const q = state.searchQuery.toLowerCase();
    const text = `${curso.nome} ${curso.alternativa || ""} ${curso.horas}h`.toLowerCase();
    return text.includes(q);
  }

  function renderBanner(areasToShow) {
    if (state.viewMode === "all") {
      areaBanner.innerHTML = `
        <div>
          <span class="area-tag">Todas as Abas • Visão Completa</span>
          <h2>Catálogo Geral de Competências Docentes em TI</h2>
          <p class="area-profile">Marque os cursos que você domina em qualquer uma das 7 abas para consolidar seu resumo.</p>
        </div>
      `;
      return;
    }

    const area = areasToShow[0];
    const { total, selected } = getAreaSelectionStats(area);

    areaBanner.innerHTML = `
      <div>
        <span class="area-tag">Aba: ${area.aba} • ${selected} de ${total} selecionados</span>
        <h2>${area.titulo}</h2>
        <p class="area-profile">${area.descricao}</p>
      </div>
      <div class="banner-actions">
        <button class="btn-select-area" id="btn-toggle-area-all">
          ${selected === total ? "Desmarcar toda esta aba" : "Marcar todos desta aba"}
        </button>
      </div>
    `;

    const toggleAreaBtn = document.getElementById("btn-toggle-area-all");
    if (toggleAreaBtn) {
      toggleAreaBtn.addEventListener("click", () => {
        const allIds = area.grupos.flatMap(g => g.cursos.map(c => c.id));
        const allSelected = allIds.every(id => state.selectedIds.has(id));
        allIds.forEach(id => {
          if (allSelected) state.selectedIds.delete(id);
          else state.selectedIds.add(id);
        });
        persist();
        renderAll();
      });
    }
  }

  function renderTracks() {
    const areasToShow =
      state.viewMode === "all"
        ? ITINERARIO_DOCENTE
        : ITINERARIO_DOCENTE.filter(a => a.id === state.activeAreaId);

    renderBanner(areasToShow);

    let html = "";
    let visibleCount = 0;

    areasToShow.forEach(area => {
      let areaBlocksHtml = "";

      area.grupos.forEach((grupo, gIdx) => {
        const visibleCourses = grupo.cursos.filter(filterCourse);
        if (visibleCourses.length === 0) return;
        visibleCount += visibleCourses.length;

        const allGroupSelected = visibleCourses.every(c => state.selectedIds.has(c.id));

        const cardsHtml = visibleCourses
          .map(curso => {
            const isSel = state.selectedIds.has(curso.id);
            const cat = categoryLabels[curso.categoria] || categoryLabels.livre;
            return `
              <div
                class="course-card ${isSel ? "selected" : ""}"
                data-course-id="${curso.id}"
                role="checkbox"
                aria-checked="${isSel}"
                tabindex="0"
              >
                <div>
                  <div class="course-card-top">
                    <span class="badge ${cat.className}">${cat.label}</span>
                    <span class="checkbox-visual" aria-hidden="true">✓</span>
                  </div>
                  <h4 class="course-title">${curso.nome}</h4>
                  ${curso.alternativa ? `<p class="course-alt">${curso.alternativa}</p>` : ""}
                </div>
                <div class="course-card-footer">
                  <span>Carga horária: <strong>${curso.horas}h</strong></span>
                  <span class="course-status-text">${isSel ? "✓ Apto(a)" : "Selecionar"}</span>
                </div>
              </div>
            `;
          })
          .join("");

        areaBlocksHtml += `
          <section class="track-card">
            <div class="track-header">
              <div>
                <h3>${grupo.nome}</h3>
                <p class="track-desc">Aba: ${area.aba}</p>
              </div>
              <button class="btn-select-track" data-area="${area.id}" data-group-idx="${gIdx}">
                ${allGroupSelected ? "Desmarcar grupo" : "Selecionar grupo"}
              </button>
            </div>
            <div class="courses-grid">
              ${cardsHtml}
            </div>
          </section>
        `;
      });

      if (areaBlocksHtml) {
        if (state.viewMode === "all") {
          html += `
            <div class="area-group-header">
              <h2>Aba: ${area.aba} — ${area.titulo}</h2>
            </div>
          `;
        }
        html += areaBlocksHtml;
      }
    });

    if (visibleCount === 0) {
      tracksContainer.innerHTML = `
        <div class="track-card" style="padding: 2.5rem; text-align: center;">
          <h3>Nenhum curso encontrado com os filtros atuais</h3>
          <p style="color: var(--text-muted); margin-top: 0.4rem;">Tente limpar a busca ou alternar para "Todas as Abas".</p>
        </div>
      `;
      return;
    }

    tracksContainer.innerHTML = html;

    // Eventos nos cards
    tracksContainer.querySelectorAll(".course-card").forEach(card => {
      const toggle = () => {
        const id = card.dataset.courseId;
        if (state.selectedIds.has(id)) state.selectedIds.delete(id);
        else state.selectedIds.add(id);
        persist();
        renderAll();
      };
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", e => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          toggle();
        }
      });
    });

    // Eventos nos botões de grupo
    tracksContainer.querySelectorAll(".btn-select-track").forEach(btn => {
      btn.addEventListener("click", () => {
        const areaObj = ITINERARIO_DOCENTE.find(a => a.id === btn.dataset.area);
        const groupObj = areaObj.grupos[Number(btn.dataset.groupIdx)];
        const visibleIds = groupObj.cursos.filter(filterCourse).map(c => c.id);
        const allSel = visibleIds.every(id => state.selectedIds.has(id));
        visibleIds.forEach(id => {
          if (allSel) state.selectedIds.delete(id);
          else state.selectedIds.add(id);
        });
        persist();
        renderAll();
      });
    });
  }

  function updateBottomStats() {
    let tabsWithSelection = 0;
    let totalSelectedCourses = 0;
    let totalHours = 0;

    ITINERARIO_DOCENTE.forEach(area => {
      let areaHas = false;
      area.grupos.forEach(g => {
        g.cursos.forEach(c => {
          if (state.selectedIds.has(c.id)) {
            areaHas = true;
            totalSelectedCourses += 1;
            totalHours += c.horas || 0;
          }
        });
      });
      if (areaHas) tabsWithSelection += 1;
    });

    statTabsCount.textContent = tabsWithSelection;
    statCoursesCount.textContent = totalSelectedCourses;
    statHoursCount.textContent = `${totalHours}h`;
  }

  function buildPdfPreview() {
    const teacherName = inputName.value.trim();
    if (!teacherName) {
      inputName.focus();
      alert("Por favor, preencha o nome do(a) docente antes de gerar o PDF.");
      return false;
    }

    if (state.selectedIds.size === 0) {
      alert("Selecione ao menos um curso que você está apto(a) a ministrar antes de gerar o PDF.");
      return false;
    }

    // Atualizar cabeçalho do documento PDF
    const now = new Date();
    document.getElementById("pdf-date").textContent = now.toLocaleDateString("pt-BR");
    document.getElementById("pdf-out-name").textContent = teacherName;
    document.getElementById("pdf-out-unit").textContent = inputUnit.value.trim() || "Não informada";
    document.getElementById("pdf-out-area").textContent =
      inputAreaMain.value.trim() || "Tecnologia da Informação";
    document.getElementById("pdf-out-shift").textContent = inputShift.value;

    // Agrupar seleções por Aba (Aplicativos, Infraestrutura, Desenvolvimento...)
    const groupedByAba = [];
    let totalCourses = 0;
    let totalHours = 0;

    ITINERARIO_DOCENTE.forEach(area => {
      const selectedInArea = [];
      area.grupos.forEach(grupo => {
        grupo.cursos.forEach(curso => {
          if (state.selectedIds.has(curso.id)) {
            selectedInArea.push({
              ...curso,
              grupoNome: grupo.nome
            });
            totalCourses += 1;
            totalHours += curso.horas || 0;
          }
        });
      });

      if (selectedInArea.length > 0) {
        groupedByAba.push({
          aba: area.aba,
          titulo: area.titulo,
          cursos: selectedInArea
        });
      }
    });

    document.getElementById("pdf-kpi-tabs").textContent = groupedByAba.length;
    document.getElementById("pdf-kpi-courses").textContent = totalCourses;
    document.getElementById("pdf-kpi-hours").textContent = `${totalHours}h`;

    const groupedContainer = document.getElementById("pdf-grouped-content");
    groupedContainer.innerHTML = groupedByAba
      .map(
        sec => `
        <div class="pdf-aba-section">
          <div class="pdf-aba-title">
            <div>Aba: ${sec.aba} — ${sec.titulo}</div>
            <span>${sec.cursos.length} curso(s)</span>
          </div>
          <table class="pdf-course-table">
            <thead>
              <tr>
                <th style="width: 48%;">Curso / Título Apto</th>
                <th style="width: 30%;">Trilha / Eixo</th>
                <th style="width: 12%;">Tipo</th>
                <th style="width: 10%; text-align: right;">CH</th>
              </tr>
            </thead>
            <tbody>
              ${sec.cursos
                .map(c => {
                  const cat = categoryLabels[c.categoria]?.label || "Livre";
                  return `
                    <tr>
                      <td>
                        <strong>${c.nome}</strong>
                        ${c.alternativa ? `<div style="font-size: 0.72rem; color: #475569;">${c.alternativa}</div>` : ""}
                      </td>
                      <td style="color: #475569; font-size: 0.76rem;">${c.grupoNome}</td>
                      <td style="font-size: 0.75rem;">${cat}</td>
                      <td style="text-align: right; font-weight: 700;">${c.horas}h</td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      `
      )
      .join("");

    syncNotesForPrint();
    return true;
  }

  function syncNotesForPrint() {
    const notesText = inputNotes.value.trim();
    const printBox = document.getElementById("pdf-notes-print");
    if (notesText) {
      printBox.innerHTML = `<strong>Observações do(a) Docente:</strong> ${notesText}`;
      printBox.classList.add("has-content");
    } else {
      printBox.innerHTML = "";
      printBox.classList.remove("has-content");
    }
  }

  function openPdfModal() {
    if (!buildPdfPreview()) return;
    pdfModalBackdrop.hidden = false;
  }

  function closePdfModal() {
    pdfModalBackdrop.hidden = true;
  }

  function renderAll() {
    renderTabs();
    renderTracks();
    updateBottomStats();
  }

  // Listeners dos campos do docente
  [
    [inputName, "name"],
    [inputUnit, "unit"],
    [inputAreaMain, "areaMain"],
    [inputShift, "shift"]
  ].forEach(([el, key]) => {
    el.addEventListener("input", () => {
      state.teacher[key] = el.value;
      persist();
    });
  });

  inputNotes.addEventListener("input", () => {
    state.teacher.notes = inputNotes.value;
    persist();
    syncNotesForPrint();
  });

  // Busca e Filtros
  searchInput.addEventListener("input", e => {
    state.searchQuery = e.target.value;
    clearSearchBtn.hidden = state.searchQuery.length === 0;
    renderTracks();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    renderTracks();
  });

  levelFilter.addEventListener("change", e => {
    state.levelFilter = e.target.value;
    renderTracks();
  });

  btnViewArea.addEventListener("click", () => {
    state.viewMode = "area";
    updateViewButtons();
    renderAll();
  });

  btnViewAll.addEventListener("click", () => {
    state.viewMode = "all";
    updateViewButtons();
    renderAll();
  });

  btnClearAll.addEventListener("click", () => {
    if (state.selectedIds.size === 0) return;
    if (confirm("Deseja desmarcar todos os cursos selecionados?")) {
      state.selectedIds.clear();
      persist();
      renderAll();
    }
  });

  btnOpenModal.addEventListener("click", openPdfModal);
  btnHeaderPdf.addEventListener("click", openPdfModal);
  btnCloseModal.addEventListener("click", closePdfModal);

  btnPrintPdf.addEventListener("click", () => {
    syncNotesForPrint();
    const safeName = (inputName.value.trim() || "Docente")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "_");
    const originalTitle = document.title;
    document.title = `Mapeamento_Aptidao_TI_${safeName}`;
    window.print();
    document.title = originalTitle;
  });

  renderAll();
});
