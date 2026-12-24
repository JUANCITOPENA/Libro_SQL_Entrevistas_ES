(() => {
  const vol01 = window.SQL_VOL01 || [];
  const rawPages = [
    ...(vol01.length ? [vol01[0]] : []),
    ...(window.SQL_PRELIM_DEDICATION ? [window.SQL_PRELIM_DEDICATION] : []),
    ...(window.SQL_PRELIM_INDEX ? [window.SQL_PRELIM_INDEX] : []),
    ...vol01.slice(1),
    ...(window.SQL_VOL02 || []),
    ...(window.SQL_VOL03 || []),
    ...(window.SQL_VOL04 || []),
    ...(window.SQL_VOL05 || []),
    ...(window.SQL_VOL06 || []),
    ...(window.SQL_VOL07 || []),
    ...(window.SQL_VOL08 || []),
    ...(window.SQL_VOL09 || []),
    ...(window.SQL_VOL10 || [])
  ];

  // Estado inicial: LIBRO CERRADO en portada (100% altura vertical)
  let pages = [];
  let isClosed = true;
  let isBackClosed = false;
  let currentIndex = 0;
  let isSingleMode = window.innerWidth <= 960;
  let isAnimating = false;

  const bookContainer = document.getElementById("bookContainer");
  const leftPageEl = document.getElementById("leftPage");
  const rightPageEl = document.getElementById("rightPage");
  const flipOverlay = document.getElementById("flipOverlay");
  const flipFront = document.getElementById("flipFront");
  const flipBack = document.getElementById("flipBack");
  const printBookEl = document.getElementById("printBook");

  // Resaltador oficial de sintaxis de SQL Server Management Studio (SSMS)
  function highlightTSQL(code) {
    const escaped = code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    const tokens = [];
    const save = (cls, text) => {
      const key = `__TOK${tokens.length}__`;
      tokens.push(`<span class="${cls}">${text}</span>`);
      return key;
    };

    let out = escaped
      .replace(/--[^\n]*/g, (m) => save("cmt", m))
      .replace(/'(?:''|[^'])*'/g, (m) => save("str", m));

    const funcs = /\b(COUNT|COUNT_BIG|SUM|AVG|MIN|MAX|ROW_NUMBER|RANK|DENSE_RANK|NTILE|LEAD|LAG|FIRST_VALUE|LAST_VALUE|COALESCE|ISNULL|UPPER|LOWER|LEN|CONCAT|GETDATE|SYSDATETIME|SUSER_SNAME|SCOPE_IDENTITY|SERVERPROPERTY|CAST|CONVERT|IDENTITY|DB_ID|OBJECT_ID|STRING_AGG|GROUPING)\b/gi;
    out = out.replace(funcs, '<span class="fn">$1</span>');

    const ops = /\b(AND|OR|NOT|IN|BETWEEN|LIKE|IS|NULL|EXISTS|ALL|ANY|SOME)\b/gi;
    out = out.replace(ops, '<span class="op">$1</span>');

    const keywords = /\b(SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|MERGE|USING|ON|WHEN|MATCHED|THEN|ELSE|CASE|CREATE|ALTER|DROP|TRUNCATE|TABLE|VIEW|INDEX|NONCLUSTERED|CLUSTERED|INCLUDE|UNIQUE|PRIMARY|KEY|FOREIGN|REFERENCES|CHECK|DEFAULT|CONSTRAINT|JOIN|INNER|LEFT|RIGHT|FULL|CROSS|OUTER|APPLY|UNION|INTERSECT|EXCEPT|MINUS|GROUP|BY|HAVING|ROLLUP|CUBE|GROUPING|SETS|ORDER|ASC|DESC|DISTINCT|TOP|TIES|OFFSET|FETCH|NEXT|ONLY|WITH|SCHEMABINDING|RECURSIVE|AS|OVER|PARTITION|ROWS|RANGE|UNBOUNDED|PRECEDING|CURRENT|BEGIN|END|TRY|CATCH|THROW|TRANSACTION|COMMIT|ROLLBACK|SAVE|PROCEDURE|FUNCTION|RETURNS|RETURN|TRIGGER|AFTER|INSTEAD|OF|OUTPUT|INSERTED|DELETED|EXEC|USE|LOGIN|USER|PASSWORD|ROLE|ADD|MEMBER|GRANT|REVOKE|DENY|BACKUP|DATABASE|TO|DISK|COMPRESSION|CHECKSUM|STATS|DBCC|CHECKDB|REBUILD|REORGANIZE|ONLINE|NOCOUNT|GO|NVARCHAR|VARCHAR|DECIMAL|INT|BIGINT|DATE|DATETIME2|CASCADE|NO|ACTION|IF|PIVOT|UNPIVOT)\b/gi;
    out = out.replace(keywords, '<span class="kw">$1</span>');

    out = out.replace(/(@@[A-Z_]+)/gi, '<span class="fn">$1</span>');
    out = out.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="num">$1</span>');

    tokens.forEach((html, i) => {
      out = out.replace(`__TOK${i}__`, html);
    });

    return out;
  }

  function applySyntaxHighlighting(container) {
    container.querySelectorAll("pre.sql").forEach((pre) => {
      if (pre.dataset.highlighted) return;
      pre.innerHTML = highlightTSQL(pre.textContent);
      pre.dataset.highlighted = "1";
    });
  }

  // ===== MOTOR DE COMPOSICIÓN EDITORIAL CONTINUA POR MEDICIÓN REAL =====
  function buildSmartPages() {
    isSingleMode = window.innerWidth <= 960;
    const bookEl = document.getElementById("book");
    const bookRect = bookEl.getBoundingClientRect();
    const pageWidth = isSingleMode
      ? Math.min(740, window.innerWidth * 0.96)
      : Math.max(320, (Math.min(1440, window.innerWidth * 0.96) / 2));
    // Medición real del alto útil descontando padding superior/inferior (38px) y pie editorial fijo (28px)
    const availableHeight = Math.max(400, (bookRect.height || window.innerHeight * 0.96) - 70);

    const measurer = document.createElement("div");
    measurer.className = "page is-content-page page-measurer";
    measurer.style.width = `${pageWidth}px`;
    measurer.style.height = "auto";
    measurer.style.position = "fixed";
    measurer.style.left = "-99999px";
    measurer.style.top = "0";
    measurer.style.visibility = "hidden";
    measurer.style.pointerEvents = "none";
    document.body.appendChild(measurer);

    const prelimPages = [];
    const backCoverPages = [];
    const contentStream = [];
    let originalChapterNum = 0;

    // Descompone un bloque .sec en unidades atómicas (manteniendo h3 unido a su primer hijo)
    function extractAtomicUnits(blockEl, chapterId, volMeta) {
      if (!blockEl.classList.contains("sec")) {
        return [{ isChapterStart: false, chapterId, volMeta, html: blockEl.outerHTML }];
      }
      const inner = Array.from(blockEl.children);
      if (inner.length <= 2) {
        return [{ isChapterStart: false, chapterId, volMeta, html: blockEl.outerHTML }];
      }
      const units = [];
      let i = 0;
      while (i < inner.length) {
        const el = inner[i];
        const tag = el.tagName.toLowerCase();
        if ((tag === "h3" || tag === "h4") && i + 1 < inner.length) {
          units.push({
            isChapterStart: false,
            chapterId,
            volMeta,
            html: `<div class="sec sec-flow">${el.outerHTML}\n${inner[i + 1].outerHTML}</div>`
          });
          i += 2;
        } else {
          units.push({
            isChapterStart: false,
            chapterId,
            volMeta,
            html: `<div class="sec sec-flow">${el.outerHTML}</div>`,
            tableEl: tag === "table" ? el : null
          });
          i += 1;
        }
      }
      return units;
    }

    rawPages.forEach((p) => {
      if (p.isCover || p.isPreliminary) {
        prelimPages.push(p);
        return;
      }
      if (p.isBackCover) {
        backCoverPages.push(p);
        return;
      }
      if (p.isFullPlate) {
        contentStream.push({
          isFullPlate: true,
          html: p.html,
          volMeta: p.volMeta || "LÁMINA INFOGRÁFICA",
          chapterId: originalChapterNum,
          isChapterStart: false
        });
        return;
      }

      originalChapterNum += 1;
      const baseHtml = p.html
        .replace(/\{\{NUM\}\}/g, String(originalChapterNum))
        .replace(/\{\{TOTAL\}\}/g, "100");

      const temp = document.createElement("div");
      temp.innerHTML = baseHtml;
      const children = Array.from(temp.children);

      const headerEl = children.find((el) => el.classList.contains("page-header"));
      const titleEl = children.find((el) => el.classList.contains("chapter-title"));
      const volMeta = headerEl
        ? (headerEl.querySelector("span")?.textContent || "SQL SERVER 360°").trim()
        : "SQL SERVER 360°";

      const bodyBlocks = children.filter(
        (el) => !el.classList.contains("page-header") && !el.classList.contains("chapter-title")
      );

      // Descomponer todos los bloques del tema en unidades atómicas
      const chapterUnits = [];
      bodyBlocks.forEach((blk) => {
        chapterUnits.push(...extractAtomicUnits(blk, originalChapterNum, volMeta));
      });

      // Unidad inicial del tema: Título + primera unidad atómica (nunca título huérfano, pero compacto)
      if (chapterUnits.length > 0) {
        const firstUnit = chapterUnits.shift();
        contentStream.push({
          isChapterStart: true,
          chapterId: originalChapterNum,
          volMeta,
          html: `${titleEl ? titleEl.outerHTML : ""}\n${firstUnit.html}`
        });
        chapterUnits.forEach((u) => contentStream.push(u));
      } else if (titleEl) {
        contentStream.push({
          isChapterStart: true,
          chapterId: originalChapterNum,
          volMeta,
          html: titleEl.outerHTML
        });
      }
    });

    // Composición continua real: llena cada página hasta su límite útil
    const composedContentPages = [];
    let currentBlocks = [];
    let currentChapters = [];
    let currentVolMeta = "SQL SERVER 360°";

    const measureHeight = (volMeta, blocks) => {
      measurer.innerHTML = `
        <div class="page-inner">
          <div class="page-header">
            <span>${volMeta}</span>
            <span class="page-num-pill">Página 000 / 000</span>
          </div>
          ${blocks.join("\n")}
        </div>`;
      applySyntaxHighlighting(measurer);
      return measurer.scrollHeight;
    };

    const flushPage = () => {
      if (currentBlocks.length === 0) return;
      composedContentPages.push({
        volMeta: currentVolMeta,
        chapterIds: [...currentChapters],
        rawBlocks: [...currentBlocks]
      });
      currentBlocks = [];
      currentChapters = [];
    };

    for (let i = 0; i < contentStream.length; i++) {
      const unit = contentStream[i];

      // Lámina infográfica a página completa (exclusiva e independiente)
      if (unit.isFullPlate) {
        flushPage();
        composedContentPages.push({
          isFullPlate: true,
          volMeta: unit.volMeta,
          chapterIds: [],
          rawBlocks: [unit.html]
        });
        continue;
      }

      const needsDivider = unit.isChapterStart && currentBlocks.length > 0;
      const unitHtml = needsDivider
        ? `<div class="chapter-flow-divider" aria-hidden="true"><span>${unit.volMeta}</span></div>\n${unit.html}`
        : unit.html;

      const candidateVol = currentBlocks.length === 0 ? unit.volMeta : currentVolMeta;
      const h = measureHeight(candidateVol, [...currentBlocks, unitHtml]);

      if (h <= availableHeight || currentBlocks.length === 0) {
        if (currentBlocks.length === 0) currentVolMeta = unit.volMeta;
        currentBlocks.push(unitHtml);
        if (unit.isChapterStart) currentChapters.push(unit.chapterId);
        continue;
      }

      // Si es una tabla que no cabe entera, intentar fragmentarla por filas repitiendo <thead>
      if (unit.tableEl) {
        const thead = unit.tableEl.querySelector("thead");
        const tbody = unit.tableEl.querySelector("tbody");
        const rows = tbody ? Array.from(tbody.querySelectorAll("tr")) : [];
        if (thead && rows.length >= 4) {
          const tableClass = unit.tableEl.className;
          let fitCount = 0;
          for (let r = 2; r < rows.length; r++) {
            const partialTable = `<div class="sec sec-flow"><table class="${tableClass}">${thead.outerHTML}<tbody>${rows.slice(0, r).map((tr) => tr.outerHTML).join("")}</tbody></table></div>`;
            if (measureHeight(candidateVol, [...currentBlocks, partialTable]) <= availableHeight) {
              fitCount = r;
            } else {
              break;
            }
          }
          if (fitCount >= 2 && fitCount < rows.length) {
            const firstPart = `<div class="sec sec-flow"><table class="${tableClass}">${thead.outerHTML}<tbody>${rows.slice(0, fitCount).map((tr) => tr.outerHTML).join("")}</tbody></table></div>`;
            const restPart = `<div class="sec sec-flow"><table class="${tableClass}">${thead.outerHTML}<tbody>${rows.slice(fitCount).map((tr) => tr.outerHTML).join("")}</tbody></table></div>`;
            currentBlocks.push(firstPart);
            flushPage();
            currentVolMeta = unit.volMeta;
            currentBlocks.push(restPart);
            continue;
          }
        }
      }

      // No cabe en la página actual -> cerrar página y arrancar nueva con esta unidad
      flushPage();
      currentVolMeta = unit.volMeta;
      currentBlocks.push(unit.html);
      if (unit.isChapterStart) currentChapters.push(unit.chapterId);
    }
    flushPage();

    document.body.removeChild(measurer);

    const totalDigitalPages = composedContentPages.length;
    const finalizedContentPages = composedContentPages.map((p, idx) => {
      const pageNum = idx + 1;
      if (p.isFullPlate) {
        return {
          isFullPlate: true,
          chapterIds: [],
          pageNumber: pageNum,
          label: `Lámina ${pageNum}/${totalDigitalPages}`,
          html: p.rawBlocks[0]
        };
      }
      const html = `
        <div class="page-header">
          <span>${p.volMeta}</span>
          <span class="page-num-pill">Página ${pageNum} / ${totalDigitalPages}</span>
        </div>
        ${p.rawBlocks.join("\n")}
      `;
      return {
        chapterIds: p.chapterIds,
        pageNumber: pageNum,
        label: `Página ${pageNum}/${totalDigitalPages}`,
        html
      };
    });

    pages = [...prelimPages, ...finalizedContentPages, ...backCoverPages];

    if (currentIndex >= pages.length) {
      currentIndex = Math.max(0, pages.length - 1);
    }
  }

  // ===== CONSTRUCCIÓN COMPLETA PARA EXPORTACIÓN PDF / IMPRESIÓN 6×9 PULGADAS =====
  function buildPrintBook() {
    if (!printBookEl || printBookEl.dataset.built === "1") return;
    let chapterNum = 0;
    const totalChapters = rawPages.filter((p) => !p.isCover && !p.isBackCover && !p.isPreliminary && !p.isFullPlate).length;

    const fragments = rawPages.map((p) => {
      if (p.isCover) {
        return `<section class="print-sheet print-fullbleed print-cover">${p.html}</section>`;
      }
      if (p.isPreliminary) {
        return `<section class="print-sheet print-fullbleed print-prelim">${p.html}</section>`;
      }
      if (p.isBackCover) {
        return `<section class="print-sheet print-fullbleed print-backcover">${p.html}</section>`;
      }
      if (p.isFullPlate) {
        return `<section class="print-sheet print-fullbleed print-plate">${p.html}</section>`;
      }
      chapterNum += 1;
      const html = p.html
        .replace(/\{\{NUM\}\}/g, String(chapterNum))
        .replace(/\{\{TOTAL\}\}/g, String(totalChapters));
      return `<article class="print-chapter">${html}</article>`;
    });

    printBookEl.innerHTML = fragments.join("\n");
    applySyntaxHighlighting(printBookEl);
    printBookEl.dataset.built = "1";
  }

  function stepSize() {
    return isSingleMode ? 1 : 2;
  }

  function mountPage(pageEl, pageObj) {
    if (!pageObj) {
      pageEl.innerHTML = "";
      pageEl.classList.remove("is-content-page", "is-prelim-page", "is-plate-page");
      return;
    }
    if (pageObj.isCover || pageObj.isBackCover || pageObj.isPreliminary || pageObj.isFullPlate) {
      pageEl.classList.remove("is-content-page");
      pageEl.classList.toggle("is-prelim-page", Boolean(pageObj.isPreliminary));
      pageEl.classList.toggle("is-plate-page", Boolean(pageObj.isFullPlate));
      pageEl.innerHTML = pageObj.html;
      return;
    }
    pageEl.classList.remove("is-prelim-page", "is-plate-page");
    pageEl.classList.add("is-content-page");
    pageEl.innerHTML = `
      <div class="page-inner">
        ${pageObj.html}
        <nav class="page-mini-nav" aria-label="Navegación rápida editorial">
          <a href="#portada" data-goto="cover">Portada</a>
          <span>·</span>
          <a href="#indice" data-goto="index">Índice General</a>
          <span>·</span>
          <a href="#final" data-goto="back">Final</a>
        </nav>
      </div>`;
    applySyntaxHighlighting(pageEl);
    pageEl.scrollTop = 0;
  }

  function render() {
    isSingleMode = window.innerWidth <= 960;
    const closedView = isClosed || isBackClosed;
    bookContainer.classList.toggle("state-closed", closedView);
    bookContainer.classList.toggle("mode-single", isSingleMode);

    if (isClosed) {
      mountPage(rightPageEl, pages[0]);
      leftPageEl.innerHTML = "";
      return;
    }

    if (isBackClosed) {
      mountPage(rightPageEl, pages[pages.length - 1]);
      leftPageEl.innerHTML = "";
      return;
    }

    if (isSingleMode) {
      mountPage(rightPageEl, pages[currentIndex]);
    } else {
      mountPage(leftPageEl, pages[currentIndex]);
      mountPage(rightPageEl, pages[currentIndex + 1]);
    }
  }

  function animateTurn(direction, onMidpoint) {
    if (isAnimating) return;
    isAnimating = true;

    if (direction === "next") {
      flipFront.innerHTML = rightPageEl.innerHTML;
      flipBack.innerHTML = "";
      flipOverlay.className = "flip-overlay flip-next";
    } else {
      flipFront.innerHTML = isSingleMode ? rightPageEl.innerHTML : leftPageEl.innerHTML;
      flipBack.innerHTML = "";
      flipOverlay.className = "flip-overlay flip-prev";
    }

    setTimeout(() => {
      onMidpoint();
      render();
    }, 260);

    setTimeout(() => {
      flipOverlay.className = "flip-overlay";
      flipFront.innerHTML = "";
      flipBack.innerHTML = "";
      isAnimating = false;
    }, 580);
  }

  function goNext() {
    if (isAnimating || isBackClosed) return;
    if (isClosed) {
      animateTurn("next", () => {
        isClosed = false;
        isBackClosed = false;
        currentIndex = 1;
      });
      return;
    }
    const lastIdx = pages.length - 1;
    const nextIdx = currentIndex + stepSize();
    if (nextIdx >= lastIdx && pages[lastIdx]?.isBackCover) {
      animateTurn("next", () => {
        isBackClosed = true;
        currentIndex = lastIdx;
      });
      return;
    }
    if (nextIdx < pages.length) {
      animateTurn("next", () => {
        currentIndex = nextIdx;
      });
    }
  }

  function goPrev() {
    if (isAnimating || isClosed) return;
    if (isBackClosed) {
      const lastContentIdx = pages.length - 2;
      const target = isSingleMode ? lastContentIdx : (lastContentIdx % 2 === 1 ? lastContentIdx : lastContentIdx - 1);
      animateTurn("prev", () => {
        isBackClosed = false;
        currentIndex = Math.max(1, target);
      });
      return;
    }
    const prevIdx = currentIndex - stepSize();
    if (prevIdx < 1) {
      animateTurn("prev", () => {
        isClosed = true;
        currentIndex = 0;
      });
      return;
    }
    animateTurn("prev", () => {
      currentIndex = prevIdx;
    });
  }

  function hasTextSelection() {
    const sel = window.getSelection();
    return sel && sel.toString().trim().length > 0;
  }

  function goToTarget(targetIdx) {
    if (isAnimating) return;
    const lastIdx = pages.length - 1;
    if (targetIdx <= 0) {
      animateTurn("prev", () => {
        isClosed = true;
        isBackClosed = false;
        currentIndex = 0;
      });
      return;
    }
    if (targetIdx >= lastIdx) {
      animateTurn("next", () => {
        isClosed = false;
        isBackClosed = true;
        currentIndex = lastIdx;
      });
      return;
    }
    const alignedIdx = isSingleMode ? targetIdx : (targetIdx % 2 === 1 ? targetIdx : targetIdx - 1);
    const direction = alignedIdx >= currentIndex ? "next" : "prev";
    animateTurn(direction, () => {
      isClosed = false;
      isBackClosed = false;
      currentIndex = Math.max(1, alignedIdx);
    });
  }

  function handleEditorialJump(e) {
    const pageTrigger = e.target.closest("[data-goto-page]");
    if (pageTrigger) {
      e.preventDefault();
      e.stopPropagation();
      const chapterNum = parseInt(pageTrigger.getAttribute("data-goto-page"), 10);
      const idx = pages.findIndex((p) => Array.isArray(p.chapterIds) && p.chapterIds.includes(chapterNum));
      if (idx !== -1) goToTarget(idx);
      return true;
    }
    const navTrigger = e.target.closest("[data-goto]");
    if (navTrigger) {
      e.preventDefault();
      e.stopPropagation();
      const dest = navTrigger.getAttribute("data-goto");
      if (dest === "cover") goToTarget(0);
      else if (dest === "back") goToTarget(pages.length - 1);
      else if (dest === "index") {
        const idx = pages.findIndex((p) => p.label === "Índice General");
        if (idx !== -1) goToTarget(idx);
      }
      return true;
    }
    return false;
  }

  rightPageEl.addEventListener("click", (e) => {
    if (handleEditorialJump(e)) return;
    if (e.target.closest("a")) return;
    if (hasTextSelection()) return;
    if (isClosed) {
      goNext();
      return;
    }
    if (isBackClosed) {
      goPrev();
      return;
    }
    if (isSingleMode) {
      const rect = rightPageEl.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      if (clickX < rect.width * 0.32) goPrev();
      else goNext();
    } else {
      goNext();
    }
  });

  leftPageEl.addEventListener("click", (e) => {
    if (handleEditorialJump(e)) return;
    if (e.target.closest("a")) return;
    if (hasTextSelection()) return;
    goPrev();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      goPrev();
    }
  });

  let touchStartX = 0;
  bookContainer.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  bookContainer.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 50) {
      if (dx < 0) goNext();
      else goPrev();
    }
  }, { passive: true });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildSmartPages();
      render();
    }, 180);
  });

  window.addEventListener("beforeprint", buildPrintBook);

  // Modo directo de impresión PDF (?print=1)
  if (new URLSearchParams(window.location.search).get("print") === "1") {
    buildPrintBook();
  }

  // API de auditoría automática
  window.__AUDIT_BOOK__ = () => ({
    totalRawPages: rawPages.length,
    totalSmartPages: pages.length,
    continuationPages: pages.filter((p) => p.isContinuation).length
  });

  // ===== CONTROLES DE ZOOM / AJUSTAR A PÁGINA / AJUSTAR AL ANCHO (SOLO VISOR DIGITAL) =====
  let zoomScale = 1;
  let fitMode = "page"; // "page" | "width"
  const bookEl = document.getElementById("book");
  const stageEl = document.getElementById("stage");
  const zoomLabel = document.getElementById("zoomLabel");
  const zoomInBtn = document.getElementById("zoomInBtn");
  const zoomOutBtn = document.getElementById("zoomOutBtn");
  const fitPageBtn = document.getElementById("fitPageBtn");
  const fitWidthBtn = document.getElementById("fitWidthBtn");

  function applyViewerTransform() {
    if (!bookEl || !stageEl) return;
    bookEl.style.transform = zoomScale === 1 ? "" : `scale(${zoomScale.toFixed(2)})`;
    bookEl.style.transformOrigin = "center center";
    stageEl.classList.toggle("zoomed-view", zoomScale > 1.01 || fitMode === "width");
    if (zoomLabel) zoomLabel.textContent = `${Math.round(zoomScale * 100)}%`;
    if (fitPageBtn) fitPageBtn.classList.toggle("active", fitMode === "page" && zoomScale === 1);
    if (fitWidthBtn) fitWidthBtn.classList.toggle("active", fitMode === "width");
  }

  if (zoomInBtn) {
    zoomInBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      zoomScale = Math.min(1.6, +(zoomScale + 0.1).toFixed(2));
      fitMode = "custom";
      applyViewerTransform();
    });
  }
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      zoomScale = Math.max(0.7, +(zoomScale - 0.1).toFixed(2));
      fitMode = "custom";
      applyViewerTransform();
    });
  }
  if (fitPageBtn) {
    fitPageBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      fitMode = "page";
      zoomScale = 1;
      applyViewerTransform();
    });
  }
  if (fitWidthBtn) {
    fitWidthBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      fitMode = "width";
      zoomScale = isSingleMode ? 1.08 : 1.16;
      applyViewerTransform();
    });
  }

  buildSmartPages();
  render();
  applyViewerTransform();

  // Recalcular paginación exacta una vez cargadas las fuentes web e imágenes (diagramas 2D/3D)
  const recalcAfterAssets = () => {
    const prevChapter = pages[currentIndex]?.chapterIds?.[0];
    buildSmartPages();
    if (prevChapter) {
      const idx = pages.findIndex((p) => Array.isArray(p.chapterIds) && p.chapterIds.includes(prevChapter));
      if (idx !== -1) currentIndex = idx;
    }
    render();
    applyViewerTransform();
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(recalcAfterAssets);
  }
  window.addEventListener("load", recalcAfterAssets);
})();
