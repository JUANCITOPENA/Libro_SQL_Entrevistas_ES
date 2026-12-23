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

  const totalContentPages = 100;
  let counter = 0;

  const pages = rawPages.map((p) => {
    if (p.isCover || p.isBackCover || p.isPreliminary) return p;
    counter += 1;
    const html = p.html
      .replace(/\{\{NUM\}\}/g, String(counter))
      .replace(/\{\{TOTAL\}\}/g, String(totalContentPages));
    return { ...p, id: counter, label: `Página ${counter}/${totalContentPages}`, html };
  });

  // Estado inicial: LIBRO CERRADO en portada (100% altura vertical)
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

  function stepSize() {
    return isSingleMode ? 1 : 2;
  }

  function mountPage(pageEl, pageObj) {
    if (!pageObj) {
      pageEl.innerHTML = "";
      return;
    }
    if (pageObj.isCover || pageObj.isBackCover || pageObj.isPreliminary) {
      pageEl.innerHTML = pageObj.html;
      return;
    }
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
      const pageNum = parseInt(pageTrigger.getAttribute("data-goto-page"), 10);
      const idx = pages.findIndex((p) => p.id === pageNum);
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

  window.addEventListener("resize", () => render());
  render();
})();
