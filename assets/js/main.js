(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. En-tête fixe & menu mobile
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (navToggle && mobileNav) {
    const setMenuOpen = (open) => {
      navToggle.setAttribute("aria-expanded", String(open));
      mobileNav.hidden = !open;
      document.body.classList.toggle("no-scroll", open);
    };

    navToggle.addEventListener("click", () => {
      setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileNav.hidden) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Extraits vidéo en boucle au survol (chargement différé au 1er survol)
     ------------------------------------------------------------------------ */
  const saveData = navigator.connection && navigator.connection.saveData;
  if (!prefersReducedMotion && !saveData) {
    document.querySelectorAll(".film-card__link").forEach((cardLink) => {
      const media = cardLink.querySelector(".film-card__media");
      const video = cardLink.querySelector(".film-card__preview[data-preview-src]");
      if (!media || !video) return;

      const startPreview = () => {
        if (!video.src) {
          video.src = video.dataset.previewSrc;
        }
        const playPromise = video.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => media.classList.add("is-playing"))
            .catch(() => {});
        }
      };

      const stopPreview = () => {
        media.classList.remove("is-playing");
        video.pause();
        try {
          video.currentTime = 0;
        } catch (_) {}
      };

      cardLink.addEventListener("mouseenter", startPreview);
      cardLink.addEventListener("focusin", startPreview);
      cardLink.addEventListener("mouseleave", stopPreview);
      cardLink.addEventListener("focusout", stopPreview);
    });
  }

  /* ------------------------------------------------------------------------
     3. Chargement au clic des lecteurs Vimeo / YouTube
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".cinema-player__facade[data-embed-src]").forEach((facade) => {
    const activate = () => {
      const src = facade.dataset.embedSrc;
      const title = facade.dataset.embedTitle || "Lecteur vidéo";
      const iframe = document.createElement("iframe");
      iframe.src = src;
      iframe.title = title;
      iframe.allow = "autoplay; fullscreen; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.loading = "eager";
      facade.replaceWith(iframe);
    };

    facade.addEventListener("click", activate);
  });

  /* ------------------------------------------------------------------------
     3b. Sélecteur d'épisodes (Séries multi-épisodes)
     ------------------------------------------------------------------------ */
  const episodeTriggers = Array.from(document.querySelectorAll("[data-episode-trigger]"));
  const theaterStage = document.getElementById("film-theater-stage");
  if (episodeTriggers.length && theaterStage) {
    const videoLinkEl = document.getElementById("film-video-link");
    const videoLabelEl = document.getElementById("film-video-label");

    episodeTriggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.epType;
        const embed = btn.dataset.epEmbed;
        const watch = btn.dataset.epWatch;
        const label = btn.dataset.epLabel;
        const title = btn.dataset.epTitle || "Épisode";
        const player = theaterStage.querySelector(".cinema-player");
        if (!player || !embed) return;

        player.innerHTML = "";
        if (type === "mp4") {
          const video = document.createElement("video");
          video.className = "cinema-player__video";
          video.controls = true;
          video.autoplay = true;
          video.playsInline = true;
          const source = document.createElement("source");
          source.src = embed;
          source.type = "video/mp4";
          video.appendChild(source);
          player.appendChild(video);
        } else {
          const iframe = document.createElement("iframe");
          iframe.src = embed;
          iframe.title = title;
          iframe.allow = "autoplay; fullscreen; picture-in-picture";
          iframe.allowFullscreen = true;
          player.appendChild(iframe);
        }

        episodeTriggers.forEach((other) => {
          const active = other === btn;
          other.setAttribute("aria-pressed", String(active));
          const card = other.closest(".episode-card");
          if (card) card.classList.toggle("is-active", active);
        });

        if (videoLinkEl && watch) {
          videoLinkEl.href = watch;
          if (videoLabelEl && label) videoLabelEl.textContent = label;
        }

        theaterStage.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Modale de la bande démo
     ------------------------------------------------------------------------ */
  const reelModal = document.getElementById("reel-modal");
  const reelStage = document.getElementById("reel-modal-stage");
  let lastReelTrigger = null;

  if (reelModal && reelStage) {
    const openReel = (trigger) => {
      lastReelTrigger = trigger;
      const type = reelModal.dataset.reelType;
      const src = reelModal.dataset.reelSrc;
      const poster = reelModal.dataset.reelPoster;

      reelStage.innerHTML = "";
      if (type === "mp4") {
        const video = document.createElement("video");
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        if (poster) video.poster = poster;
        const source = document.createElement("source");
        source.src = src;
        source.type = "video/mp4";
        video.appendChild(source);
        reelStage.appendChild(video);
      } else {
        const iframe = document.createElement("iframe");
        iframe.src = src;
        iframe.title = "Bande démo";
        iframe.allow = "autoplay; fullscreen; picture-in-picture";
        iframe.allowFullscreen = true;
        reelStage.appendChild(iframe);
      }

      reelModal.hidden = false;
      document.body.classList.add("no-scroll");
      const closeBtn = reelModal.querySelector("[data-reel-close].lightbox__close");
      if (closeBtn) closeBtn.focus();
    };

    const closeReel = () => {
      reelModal.hidden = true;
      reelStage.innerHTML = "";
      document.body.classList.remove("no-scroll");
      if (lastReelTrigger) lastReelTrigger.focus();
    };

    document.querySelectorAll("[data-reel-open]").forEach((btn) => {
      btn.addEventListener("click", () => openReel(btn));
    });

    reelModal.querySelectorAll("[data-reel-close]").forEach((el) => {
      el.addEventListener("click", closeReel);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !reelModal.hidden) {
        closeReel();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Filtres par catégorie / genre
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-filter-root]").forEach((root) => {
    const pills = Array.from(root.querySelectorAll("[data-filter]"));
    const items = Array.from(root.querySelectorAll("[data-filter-item]"));
    if (!pills.length || !items.length) return;

    const applyFilter = (slug) => {
      pills.forEach((pill) => {
        const active = pill.dataset.filter === slug;
        pill.classList.toggle("is-active", active);
        pill.setAttribute("aria-pressed", String(active));
      });

      items.forEach((item) => {
        const cats = (item.dataset.category || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        const match = slug === "all" || cats.includes(slug);
        item.classList.toggle("is-hidden", !match);
      });
    };

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const slug = pill.dataset.filter;
        applyFilter(slug);
        if (history.replaceState) {
          const hash = slug === "all" ? "" : `#${slug}`;
          history.replaceState(null, "", `${window.location.pathname}${window.location.search}${hash}`);
        }
      });
    });

    const initialHash = window.location.hash.replace(/^#/, "");
    if (initialHash && pills.some((p) => p.dataset.filter === initialHash)) {
      applyFilter(initialHash);
    }
  });

  /* ------------------------------------------------------------------------
     6. Visionneuse chambre noire (Clavier + Gestes tactiles + Métadonnées EXIF)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    const lbImg = document.getElementById("lightbox-img");
    const lbTitle = document.getElementById("lightbox-title");
    const lbDesc = document.getElementById("lightbox-desc");
    const lbExif = document.getElementById("lightbox-exif");
    const lbCounter = document.getElementById("lightbox-counter");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    const lbCloseBtn = lightbox.querySelector(".lightbox__close");

    let activeGroup = [];
    let currentIndex = 0;
    let lastTrigger = null;
    let touchStartX = 0;

    const pad2 = (n) => String(n).padStart(2, "0");

    const renderFrame = (index) => {
      if (!activeGroup.length) return;
      currentIndex = (index + activeGroup.length) % activeGroup.length;
      const trigger = activeGroup[currentIndex];
      const fullSrc = trigger.dataset.full;
      const title = trigger.dataset.title || "";
      const caption = trigger.dataset.caption || "";
      const exif = trigger.dataset.exif || "";

      lbImg.src = fullSrc;
      lbImg.alt = caption || title;
      lbTitle.textContent = title;
      lbDesc.textContent = caption;
      lbExif.textContent = exif;
      lbCounter.textContent = `${pad2(currentIndex + 1)} / ${pad2(activeGroup.length)}`;

      const showNav = activeGroup.length > 1;
      lbPrev.hidden = !showNav;
      lbNext.hidden = !showNav;

      if (showNav) {
        const nextIdx = (currentIndex + 1) % activeGroup.length;
        const preload = new Image();
        preload.src = activeGroup[nextIdx].dataset.full;
      }
    };

    const openLightbox = (groupTriggers, idx, triggerEl) => {
      activeGroup = groupTriggers;
      lastTrigger = triggerEl;
      renderFrame(idx);
      lightbox.hidden = false;
      document.body.classList.add("no-scroll");
      if (lbCloseBtn) lbCloseBtn.focus();
    };

    const closeLightbox = () => {
      lightbox.hidden = true;
      lbImg.src = "";
      document.body.classList.remove("no-scroll");
      if (lastTrigger) lastTrigger.focus();
    };

    document.querySelectorAll("[data-lightbox-group]").forEach((groupEl) => {
      const triggers = Array.from(groupEl.querySelectorAll("[data-lightbox-trigger]"));
      triggers.forEach((btn, idx) => {
        btn.addEventListener("click", () => openLightbox(triggers, idx, btn));
      });
    });

    lbPrev.addEventListener("click", () => renderFrame(currentIndex - 1));
    lbNext.addEventListener("click", () => renderFrame(currentIndex + 1));

    lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") renderFrame(currentIndex - 1);
      else if (e.key === "ArrowRight") renderFrame(currentIndex + 1);
    });

    lightbox.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );

    lightbox.addEventListener(
      "touchend",
      (e) => {
        const delta = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(delta) > 48) {
          renderFrame(delta > 0 ? currentIndex - 1 : currentIndex + 1);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     7. Formulaire de contact (AJAX Formspree/Web3Forms ou mailto)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");

  if (contactForm && contactStatus) {
    const showStatus = (message, type) => {
      contactStatus.textContent = message;
      contactStatus.classList.remove("is-success", "is-error");
      contactStatus.classList.add(type === "error" ? "is-error" : "is-success");
      contactStatus.hidden = false;
    };

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      if (!contactForm.checkValidity()) {
        showStatus("Veuillez renseigner votre nom, une adresse courriel valide ainsi que votre message.", "error");
        const firstInvalid = contactForm.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const data = new FormData(contactForm);
      const action = contactForm.getAttribute("action");

      if (!action) {
        const to = contactForm.dataset.mailto || "digitalstudiocb@gmail.com";
        const name = data.get("name") || "";
        const email = data.get("email") || "";
        const inquiryType = data.get("inquiry_type") || "Demande portfolio";
        const message = data.get("message") || "";
        const subject = encodeURIComponent(`[${inquiryType}] ${name}`);
        const body = encodeURIComponent(`De : ${name} <${email}>\nObjet : ${inquiryType}\n\n${message}`);
        window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
        showStatus("Ouverture d'un brouillon prérempli dans votre messagerie. Vous pouvez aussi écrire directement à " + to + ".", "success");
        return;
      }

      try {
        const res = await fetch(action, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        if (res.ok) {
          contactForm.reset();
          showStatus("Merci, votre message a bien été envoyé. Une réponse vous sera transmise rapidement.", "success");
        } else {
          showStatus("Impossible d'envoyer le message pour le moment. Merci d'écrire directement par courriel.", "error");
        }
      } catch (_) {
        showStatus("Erreur réseau lors de l'envoi. Merci d'écrire directement par courriel.", "error");
      }
    });
  }
})();
