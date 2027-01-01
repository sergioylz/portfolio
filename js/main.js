(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const slides = Array.from(document.querySelectorAll(".slide-slot"));
  const railItems = Array.from(document.querySelectorAll(".rail-item"));
  const opticalRail = document.querySelector(".optical-rail");
  const heroSection = document.getElementById("inicio");
  const heroInner = document.getElementById("heroInner");
  const railIndicator = document.getElementById("railIndicator");
  const railRuler = document.querySelector(".rail-ruler");
  const scrollProgress = document.getElementById("scrollProgress");
  const statusCurrent = document.getElementById("statusCurrent");
  const tableGlow = document.getElementById("tableGlow");

  if (!slides.length) return;

  let activeIndex = 0;
  let rafId = null;

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function updateRailIndicator(index) {
    if (!railIndicator || !railRuler || !railItems[index]) return;
    if (window.innerWidth <= 1024) return;

    const rulerRect = railRuler.getBoundingClientRect();
    const itemRect = railItems[index].getBoundingClientRect();
    const offset = itemRect.top - rulerRect.top + itemRect.height * 0.5 - 5;
    railIndicator.style.transform = `translateY(${Math.max(0, offset).toFixed(1)}px)`;
  }

  function setActiveSlide(index) {
    if (index === activeIndex && slides[index].classList.contains("is-active")) {
      updateRailIndicator(index);
      return;
    }

    activeIndex = index;

    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === index);
    });

    railItems.forEach((item, i) => {
      const isCurrent = i === index;
      item.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        item.setAttribute("aria-current", "true");
        if (window.innerWidth <= 1024) {
          item.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      } else {
        item.removeAttribute("aria-current");
      }
    });

    if (statusCurrent) {
      statusCurrent.textContent = `${pad2(index + 1)} / ${pad2(slides.length)}`;
    }

    updateRailIndicator(index);
  }

  function updateOnScroll() {
    rafId = null;

    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    const viewportH = window.innerHeight;
    const viewportCenter = viewportH * 0.48;
    const isDesktop = window.innerWidth > 1024;
    const isCompact = window.innerWidth <= 640;
    const allowMotion = !prefersReducedMotion.matches;

    // Hero scroll-out zoom & lift
    if (heroSection && heroInner) {
      const heroRect = heroSection.getBoundingClientRect();
      const heroProgress = Math.min(1, Math.max(0, -heroRect.top / Math.max(1, heroRect.height * 0.85)));
      if (allowMotion) {
        const heroScale = 1 - heroProgress * 0.09;
        const heroY = -heroProgress * 56;
        const heroOpacity = 1 - heroProgress * 0.9;
        heroInner.style.setProperty("--hero-scale", heroScale.toFixed(4));
        heroInner.style.setProperty("--hero-y", `${heroY.toFixed(2)}px`);
        heroInner.style.setProperty("--hero-opacity", heroOpacity.toFixed(4));
      } else {
        heroInner.style.setProperty("--hero-scale", "1");
        heroInner.style.setProperty("--hero-y", "0px");
        heroInner.style.setProperty("--hero-opacity", "1");
      }

      if (opticalRail) {
        opticalRail.classList.toggle("is-quiet", isDesktop && heroProgress < 0.45);
      }
    }

    let closestIndex = activeIndex;
    let closestDist = Infinity;

    slides.forEach((slide, i) => {
      const rect = slide.getBoundingClientRect();
      const center = rect.top + rect.height * 0.46;
      const dist = Math.abs(center - viewportCenter);

      if (dist < closestDist) {
        closestDist = dist;
        closestIndex = i;
      }

      if (allowMotion) {
        // Wider viewport window + central focus plateau so each slide stays full & crisp longer
        const p = Math.max(-1.15, Math.min(1.15, (center - viewportCenter) / (viewportH * 0.92)));
        const plateau = 0.22;
        const absP = Math.max(0, Math.min(1, (Math.abs(p) - plateau) / (1 - plateau)));
        // Smooth symmetric curve so the outgoing slide shrinks at the exact same pace the incoming one grows
        const easedAbs = absP * absP * (3 - 2 * absP);

        // Push slightly toward each slide's outer edge as it shrinks so facing inner corners graze without touching
        const side = i % 2 === 0 ? -1 : 1;
        const xAmp = isCompact ? 10 : isDesktop ? 32 : 18;
        const slideX = side * easedAbs * xAmp;

        // Symmetric zoom: holds generous focus longer, shrinks gently above & below
        const maxScale = isCompact ? 1.015 : 1.045;
        const minScale = isCompact ? 0.91 : 0.8;
        const scale = maxScale - easedAbs * (maxScale - minScale);

        // Subtle vertical glide
        const yEnter = isCompact ? 18 : 30;
        const yExit = isCompact ? -22 : -40;
        const slideY = p >= 0 ? easedAbs * yEnter : easedAbs * yExit;

        // Higher resting opacity so previews remain clearly visible for longer as you scroll
        const minOpacity = isCompact ? 0.68 : 0.56;
        const opacity = 1 - easedAbs * (1 - minOpacity);

        const zIndex = Math.round((1 - absP) * 10) + 1;

        slide.style.setProperty("--slide-x", `${slideX.toFixed(2)}px`);
        slide.style.setProperty("--slide-y", `${slideY.toFixed(2)}px`);
        slide.style.setProperty("--slide-scale", scale.toFixed(4));
        slide.style.setProperty("--slide-opacity", opacity.toFixed(4));
        slide.style.setProperty("--slide-z", String(zIndex));
      } else {
        slide.style.setProperty("--slide-x", "0px");
        slide.style.setProperty("--slide-y", "0px");
        slide.style.setProperty("--slide-scale", "1");
        slide.style.setProperty("--slide-opacity", "1");
        slide.style.setProperty("--slide-z", "1");
      }
    });

    setActiveSlide(closestIndex);
  }

  function requestScrollUpdate() {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(updateOnScroll);
  }

  // Smooth pointer illumination across the obsidian light-table
  if (tableGlow && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener(
      "pointermove",
      (event) => {
        if (prefersReducedMotion.matches) return;
        document.body.classList.add("has-pointer");
        tableGlow.style.setProperty("--gx", `${event.clientX}px`);
        tableGlow.style.setProperty("--gy", `${event.clientY}px`);
      },
      { passive: true }
    );
  }

  // Keyboard shortcuts 1-7 to jump directly to any slide on the light-table
  window.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    const num = Number(event.key);
    if (num >= 1 && num <= slides.length) {
      const target = slides[num - 1];
      target.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth", block: "center" });
      setActiveSlide(num - 1);
    }
  });

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });

  // Initial sync once fonts and layout settle
  updateOnScroll();
  window.addEventListener("load", () => updateRailIndicator(activeIndex), { once: true });

  // Theme toggle (darkroom obsidian <-> daylight studio)
  const THEME_KEY = "mesa-de-luz-theme";
  const themeToggle = document.getElementById("themeToggle");
  const themeToggleLabel = document.getElementById("themeToggleLabel");
  const themeColorMeta = document.getElementById("themeColorMeta");

  function applyTheme(theme) {
    const isLight = theme === "light";
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", isLight ? "#ebe7de" : "#0b0d10");
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute("aria-label", isLight ? "Cambiar a modo oscuro" : "Cambiar a modo claro");
    }
    if (themeToggleLabel) {
      themeToggleLabel.textContent = isLight ? "OSCURO" : "CLARO";
    }
  }

  const initialTheme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      applyTheme(nextTheme);
      try {
        localStorage.setItem(THEME_KEY, nextTheme);
      } catch {}
    });
  }

  // PWA Service Worker + native install experience
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  const installBtn = document.getElementById("installBtn");
  const installBanner = document.getElementById("installBanner");
  const installBannerDesc = document.getElementById("installBannerDesc");
  const installBannerCta = document.getElementById("installBannerCta");
  const installBannerClose = document.getElementById("installBannerClose");
  const DISMISS_KEY = "mesa-de-luz-install-dismissed";

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  let deferredPrompt = null;

  function hideInstallUI() {
    if (installBtn) installBtn.hidden = true;
    if (installBanner) installBanner.hidden = true;
  }

  async function triggerInstall() {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    deferredPrompt = null;
    if (outcome === "accepted") {
      hideInstallUI();
    } else if (installBanner) {
      installBanner.hidden = true;
    }
  }

  if (!isStandalone) {
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredPrompt = event;
      if (installBtn) installBtn.hidden = false;
      if (installBanner && !localStorage.getItem(DISMISS_KEY)) {
        installBanner.hidden = false;
      }
    });

    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      hideInstallUI();
    });

    if (installBtn) {
      installBtn.addEventListener("click", triggerInstall);
    }

    if (installBannerCta) {
      installBannerCta.addEventListener("click", triggerInstall);
    }

    if (installBannerClose) {
      installBannerClose.addEventListener("click", () => {
        if (installBanner) installBanner.hidden = true;
        try {
          localStorage.setItem(DISMISS_KEY, "1");
        } catch {}
      });
    }

    // iOS Safari has no beforeinstallprompt — show a one-time hint
    if (isIOS && installBanner && !localStorage.getItem(DISMISS_KEY)) {
      if (installBannerDesc) {
        installBannerDesc.textContent = "En Safari, pulsa Compartir y «Añadir a pantalla de inicio».";
      }
      if (installBannerCta) {
        installBannerCta.hidden = true;
      }
      installBanner.hidden = false;
    }
  }
})();
