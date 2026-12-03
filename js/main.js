/* ==========================================================================
   MAIN SCRIPT — PORTOFOLIO KEWARGANEGARAAN
   Mengelola render data dinamis, navigasi, filter karya, accordion pertemuan,
   modal pratinjau karya, dan animasi reveal halus saat menggulir halaman.
   ========================================================================== */

(function () {
  "use strict";

  const escapeHTML = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const hasValidExternalLink = (url) => {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    return trimmed !== "" && trimmed !== "#";
  };

  /* ------------------------------------------------------------------------
     1. NAVBAR: SCROLL STATE, MOBILE MENU, & ACTIVE SECTION HIGHLIGHT
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const nav = document.getElementById("site-nav");
    const toggleBtn = document.getElementById("nav-toggle");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    const updateHeaderScroll = () => {
      if (!header) return;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      header.classList.toggle("is-scrolled", scrollTop > 12);
      header.style.setProperty("--scroll-progress", progress.toFixed(4));
    };

    updateHeaderScroll();
    window.addEventListener("scroll", updateHeaderScroll, { passive: true });

    const closeMenu = () => {
      if (!nav || !toggleBtn) return;
      nav.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    };

    if (toggleBtn && nav) {
      toggleBtn.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
      });
    }

    // Active link highlighting based on visible section
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length > 0) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const matches = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("is-active", matches);
            });
          });
        },
        {
          rootMargin: "-30% 0px -55% 0px",
          threshold: 0.01
        }
      );

      sections.forEach((section) => sectionObserver.observe(section));
    }
  }

  /* ------------------------------------------------------------------------
     2. PERTEMUAN (MODUL MINGGUAN) — RENDER & ACCORDION
     ------------------------------------------------------------------------ */
  function initPertemuan() {
    const container = document.getElementById("pertemuan-list");
    const toggleAllBtn = document.getElementById("toggle-all-pertemuan");
    const pertemuanData =
      typeof PERTEMUAN_DATA !== "undefined"
        ? PERTEMUAN_DATA
        : window.PERTEMUAN_DATA;

    if (!container || !Array.isArray(pertemuanData)) return;

    const itemsHTML = pertemuanData.map((item, index) => {
      const isOpen = index === 0; // Pertemuan pertama terbuka agar kerangka isi langsung terlihat
      const hasSummary = Boolean(item.ringkasan && item.ringkasan.trim());
      const hasReflection = Boolean(item.refleksi && item.refleksi.trim());
      const summaryHTML = hasSummary
        ? `<p>${escapeHTML(item.ringkasan)}</p>`
        : `<p class="placeholder-note">Ringkasan materi pertemuan ini akan segera ditambahkan.</p>`;
      const reflectionHTML = hasReflection
        ? `<p>${escapeHTML(item.refleksi)}</p>`
        : `<p class="placeholder-note">Refleksi dan pemahaman pribadi akan dituliskan di sini.</p>`;
      const pointsHTML =
        Array.isArray(item.poinPenting) && item.poinPenting.length > 0
          ? `<ul class="pertemuan-points">${item.poinPenting
              .map((point) => `<li>${escapeHTML(point)}</li>`)
              .join("")}</ul>`
          : "";

      const dateHTML =
        item.tanggal && item.tanggal.trim()
          ? `<span class="pertemuan-date">${escapeHTML(item.tanggal)}</span>`
          : "";

      return `
        <article class="pertemuan-item ${isOpen ? "is-open" : ""}" data-index="${index}">
          <h3 class="pertemuan-heading">
            <button
              type="button"
              class="pertemuan-trigger"
              aria-expanded="${isOpen}"
              aria-controls="pertemuan-panel-${index}"
            >
              <span class="pertemuan-num">${escapeHTML(item.nomor)}</span>
              <span class="pertemuan-meta">
                ${dateHTML}
                <span class="pertemuan-title">${escapeHTML(item.judul)}</span>
              </span>
              <span class="pertemuan-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1V13M1 7H13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                </svg>
              </span>
            </button>
          </h3>
          <div class="pertemuan-panel" id="pertemuan-panel-${index}">
            <div class="pertemuan-panel-inner">
              <div class="pertemuan-body">
                <div class="pertemuan-summary">
                  <p class="pertemuan-col-label">Ringkasan Materi</p>
                  ${summaryHTML}
                  ${pointsHTML}
                </div>
                <div class="pertemuan-reflection">
                  <p class="pertemuan-col-label">Refleksi &amp; Pemahaman Pribadi</p>
                  ${reflectionHTML}
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    container.innerHTML = itemsHTML;

    const allItems = Array.from(container.querySelectorAll(".pertemuan-item"));

    const syncToggleAllLabel = () => {
      if (!toggleAllBtn) return;
      const allOpen = allItems.every((el) => el.classList.contains("is-open"));
      toggleAllBtn.textContent = allOpen
        ? "Tutup semua catatan"
        : "Buka semua catatan";
      toggleAllBtn.setAttribute("aria-expanded", String(allOpen));
    };

    container.addEventListener("click", (event) => {
      const trigger = event.target.closest(".pertemuan-trigger");
      if (!trigger) return;

      const item = trigger.closest(".pertemuan-item");
      const nextState = !item.classList.contains("is-open");
      item.classList.toggle("is-open", nextState);
      trigger.setAttribute("aria-expanded", String(nextState));
      syncToggleAllLabel();
    });

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const shouldOpen = !allItems.every((el) =>
          el.classList.contains("is-open")
        );
        allItems.forEach((item) => {
          item.classList.toggle("is-open", shouldOpen);
          const btn = item.querySelector(".pertemuan-trigger");
          if (btn) btn.setAttribute("aria-expanded", String(shouldOpen));
        });
        syncToggleAllLabel();
      });
    }

    syncToggleAllLabel();
  }

  /* ------------------------------------------------------------------------
     3. SHOWCASE KARYA — FILTER, RENDER, & PREVIEW MODAL
     ------------------------------------------------------------------------ */
  function initShowcaseKarya() {
    const filterContainer = document.getElementById("karya-filters");
    const gridContainer = document.getElementById("karya-grid");
    const modal = document.getElementById("karya-modal");
    const modalClose = document.getElementById("modal-close");
    const karyaData =
      typeof KARYA_DATA !== "undefined" ? KARYA_DATA : window.KARYA_DATA;

    if (!filterContainer || !gridContainer || !Array.isArray(karyaData)) {
      return;
    }

    const categories = [
      "Semua",
      ...Array.from(new Set(karyaData.map((item) => item.kategori)))
    ];
    let activeCategory = "Semua";

    const renderFilters = () => {
      filterContainer.innerHTML = categories
        .map(
          (category) => `
          <button
            type="button"
            class="filter-btn ${category === activeCategory ? "is-active" : ""}"
            role="tab"
            aria-selected="${category === activeCategory}"
            data-category="${escapeHTML(category)}"
          >
            ${escapeHTML(category)}
          </button>
        `
        )
        .join("");
    };

    const renderGrid = () => {
      const filtered =
        activeCategory === "Semua"
          ? karyaData
          : karyaData.filter((item) => item.kategori === activeCategory);

      gridContainer.innerHTML = filtered
        .map((item) => {
          const originalIndex = karyaData.indexOf(item);
          const isExternal = hasValidExternalLink(item.tautan);
          const tipe = item.tipe || "default";
          const imgPosClass =
            item.thumbnailPosition === "top" ? " is-pos-top" : "";
          const isDocContain = item.thumbnailFit === "contain";
          const thumbDocClass = isDocContain ? " karya-thumb-doc" : "";
          const imgFitClass = isDocContain ? " is-fit-contain" : "";
          const fallbackAttr = item.thumbnailFallback
            ? ` data-fallback="${escapeHTML(item.thumbnailFallback)}"`
            : "";
          const offlineAttr = item.thumbnailOffline
            ? ` data-offline="${escapeHTML(item.thumbnailOffline)}"`
            : "";

          const thumbImgHTML = `
            <img
              src="${escapeHTML(item.thumbnail)}"
              alt="Thumbnail ${escapeHTML(item.judul)}"
              class="karya-thumb-img${imgPosClass}${imgFitClass}"
              loading="lazy"
              ${fallbackAttr}
              ${offlineAttr}
            />
          `;

          let thumbWrapperHTML = `<div class="karya-thumb${thumbDocClass}">${thumbImgHTML}</div>`;

          if (tipe === "youtube" && isExternal) {
            thumbWrapperHTML = `
              <a
                href="${escapeHTML(item.tautan)}"
                class="karya-thumb karya-thumb-interactive"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tonton ${escapeHTML(item.judul)} di YouTube"
              >
                ${thumbImgHTML}
                <span class="play-badge" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.14v13.72L19 12 8 5.14z"/>
                  </svg>
                </span>
              </a>
            `;
          } else if (tipe === "pdf" || tipe === "image") {
            thumbWrapperHTML = `
              <button
                type="button"
                class="karya-thumb karya-thumb-interactive${thumbDocClass} js-open-karya"
                data-karya-index="${originalIndex}"
                aria-label="Buka pratinjau ${escapeHTML(item.judul)}"
              >
                ${thumbImgHTML}
              </button>
            `;
          }

          let actionHTML = "";
          if (tipe === "pdf" && isExternal) {
            actionHTML = `
              <div class="karya-actions">
                <button
                  type="button"
                  class="karya-link karya-link-primary js-open-karya"
                  data-karya-index="${originalIndex}"
                >
                  <span>Pratinjau PDF</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
                <a
                  href="${escapeHTML(item.tautan)}"
                  class="karya-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Buka Tab Baru</span>
                  <span aria-hidden="true">&nearr;</span>
                </a>
              </div>
            `;
          } else if (tipe === "image" && isExternal) {
            actionHTML = `
              <div class="karya-actions">
                <button
                  type="button"
                  class="karya-link karya-link-primary js-open-karya"
                  data-karya-index="${originalIndex}"
                >
                  <span>Lihat Infografis</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
                <a
                  href="${escapeHTML(item.tautan)}"
                  class="karya-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Ukuran Penuh</span>
                  <span aria-hidden="true">&nearr;</span>
                </a>
              </div>
            `;
          } else if (tipe === "youtube" && isExternal) {
            actionHTML = `
              <div class="karya-actions">
                <a
                  href="${escapeHTML(item.tautan)}"
                  class="karya-link karya-link-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Tonton di YouTube</span>
                  <span aria-hidden="true">&nearr;</span>
                </a>
              </div>
            `;
          } else if (isExternal) {
            actionHTML = `
              <div class="karya-actions">
                <a
                  href="${escapeHTML(item.tautan)}"
                  class="karya-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Lihat Hasil Karya</span>
                  <span aria-hidden="true">&nearr;</span>
                </a>
              </div>
            `;
          } else {
            actionHTML = `
              <div class="karya-actions">
                <button
                  type="button"
                  class="karya-link js-open-karya"
                  data-karya-index="${originalIndex}"
                >
                  <span>Lihat Detail Karya</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            `;
          }

          const hasDesc = Boolean(item.deskripsi && item.deskripsi.trim());
          const descHTML = hasDesc
            ? `<p class="karya-desc">${escapeHTML(item.deskripsi)}</p>`
            : `<p class="karya-desc placeholder-note">Deskripsi singkat karya akan segera ditambahkan.</p>`;

          return `
            <article class="karya-card">
              ${thumbWrapperHTML}
              <div class="karya-content">
                <div class="karya-meta">
                  <span class="karya-period">${escapeHTML(item.periode)}</span>
                </div>
                <h3 class="karya-title">${escapeHTML(item.judul)}</h3>
                ${descHTML}
                ${actionHTML}
              </div>
            </article>
          `;
        })
        .join("");

      // Fallback otomatis jika thumbnail YouTube HD (maxresdefault) tidak tersedia
      gridContainer.querySelectorAll("img[data-fallback]").forEach((img) => {
        const tryNextFallback = () => {
          const nextFallback = img.dataset.fallback;
          const offlineFallback = img.dataset.offline;
          if (nextFallback && img.src !== nextFallback) {
            img.src = nextFallback;
            img.dataset.fallback = "";
          } else if (offlineFallback && img.src !== offlineFallback) {
            img.src = offlineFallback;
            img.dataset.offline = "";
          }
        };

        img.addEventListener("error", tryNextFallback);
        img.addEventListener("load", () => {
          if (img.naturalWidth <= 120 && img.dataset.fallback) {
            tryNextFallback();
          }
        });
      });
    };

    const openModal = (item) => {
      if (!modal || !item) return;

      const dialog = document.getElementById("modal-dialog");
      const viewer = document.getElementById("modal-viewer");
      const period = document.getElementById("modal-period");
      const title = document.getElementById("modal-title");
      const desc = document.getElementById("modal-desc");
      const note = document.getElementById("modal-note");
      const actions = document.getElementById("modal-actions");
      const tipe = item.tipe || "default";
      const hasLink = hasValidExternalLink(item.tautan);

      period.textContent = item.periode || "";
      title.textContent = item.judul;
      desc.textContent =
        item.detailLengkap ||
        item.deskripsi ||
        "Detail lengkap dan deskripsi karya akan segera ditambahkan.";

      dialog.classList.toggle(
        "modal-dialog-wide",
        tipe === "pdf" || tipe === "image"
      );

      if (tipe === "pdf" && hasLink) {
        viewer.innerHTML = `
          <div class="modal-pdf-wrap">
            <iframe
              class="modal-pdf-frame"
              src="${escapeHTML(item.tautan)}#view=FitH"
              title="Pratinjau PDF ${escapeHTML(item.judul)}"
            ></iframe>
          </div>
        `;
        note.hidden = true;
        actions.innerHTML = `
          <a
            href="${escapeHTML(item.tautan)}"
            class="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Buka PDF di Tab Baru &nearr;
          </a>
          <a
            href="${escapeHTML(item.tautan)}"
            class="btn btn-outline"
            download
          >
            Unduh PDF &darr;
          </a>
        `;
      } else if (tipe === "image" && hasLink) {
        viewer.innerHTML = `
          <div class="modal-image-scroll">
            <img
              src="${escapeHTML(item.tautan)}"
              alt="${escapeHTML(item.judul)}"
              class="modal-full-image"
            />
          </div>
        `;
        note.hidden = true;
        actions.innerHTML = `
          <a
            href="${escapeHTML(item.tautan)}"
            class="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Buka Ukuran Penuh &nearr;
          </a>
          <a
            href="${escapeHTML(item.tautan)}"
            class="btn btn-outline"
            download
          >
            Unduh Infografis &darr;
          </a>
        `;
      } else {
        viewer.innerHTML = `
          <div class="modal-media">
            <img src="${escapeHTML(item.thumbnail)}" alt="Thumbnail ${escapeHTML(item.judul)}" />
          </div>
        `;
        if (hasLink) {
          note.hidden = true;
          actions.innerHTML = `
            <a
              href="${escapeHTML(item.tautan)}"
              class="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Buka Tautan Karya &nearr;
            </a>
          `;
        } else {
          note.hidden = false;
          note.textContent =
            "Tautan karya belum ditautkan. Anda dapat menambahkan link Google Drive, YouTube, Canva, atau dokumen PDF pada properti tautan di file js/data.js.";
          actions.innerHTML = `
            <button type="button" class="btn btn-outline js-close-modal">
              Tutup Pratinjau
            </button>
          `;
        }
      }

      modal.hidden = false;
      document.body.classList.add("modal-open");
      modalClose?.focus();
    };

    const closeModal = () => {
      if (!modal) return;
      const viewer = document.getElementById("modal-viewer");
      if (viewer) viewer.innerHTML = "";
      modal.hidden = true;
      document.body.classList.remove("modal-open");
    };

    filterContainer.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-btn");
      if (!btn) return;
      activeCategory = btn.dataset.category;
      renderFilters();
      renderGrid();
    });

    gridContainer.addEventListener("click", (event) => {
      const trigger = event.target.closest(".js-open-karya");
      if (!trigger) return;
      const idx = Number(trigger.dataset.karyaIndex);
      openModal(karyaData[idx]);
    });

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (
          event.target === modal ||
          event.target.closest("#modal-close") ||
          event.target.closest(".js-close-modal")
        ) {
          closeModal();
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modal.hidden) {
          closeModal();
        }
      });
    }

    renderFilters();
    renderGrid();
  }

  /* ------------------------------------------------------------------------
     4. SUBTLE SCROLL REVEAL
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const elements = Array.from(document.querySelectorAll(".reveal"));
    if (elements.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    elements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     INIT
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initPertemuan();
    initShowcaseKarya();
    initScrollReveal();
  });
})();
