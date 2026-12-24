(() => {
  document.documentElement.classList.add("js");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  /* Mobile menu */
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    navLinks?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Nav theme follows the chapter under the bar */
  const setNavTheme = () => {
    const probeY = (nav?.offsetHeight || 52) + 10;
    const probeX = Math.round(window.innerWidth / 2);
    const hit = document.elementFromPoint(probeX, probeY);
    const chapter = hit?.closest?.("[data-nav]");
    const theme = chapter?.dataset.nav || "dark";
    nav?.classList.toggle("is-light", theme === "light");
  };
  setNavTheme();
  window.addEventListener("scroll", setNavTheme, { passive: true });
  window.addEventListener("scrollend", setNavTheme);
  window.addEventListener("hashchange", () => requestAnimationFrame(setNavTheme));
  window.addEventListener("resize", setNavTheme);
  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      window.setTimeout(setNavTheme, 80);
      window.setTimeout(setNavTheme, 420);
    });
  });

  /* Reveal */
  const reveals = [...document.querySelectorAll(".reveal")];
  if (reduce) {
    reveals.forEach((el) => el.classList.add("is-in"));
  } else if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* Hero particle-ribbon network */
  const canvas = document.getElementById("heroCanvas");
  if (canvas && !reduce) {
    const ctx = canvas.getContext("2d", { alpha: true });
    const pointer = { x: 0.5, y: 0.4, active: false };
    let width = 0;
    let height = 0;
    let dpr = 1;
    let ribbons = [];
    let raf = 0;
    let running = true;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 720 ? 4 : 6;
      ribbons = Array.from({ length: count }, (_, i) => ({
        amp: 28 + i * 10,
        freq: 0.0016 + i * 0.00035,
        speed: 0.00035 + i * 0.00008,
        y: 0.22 + i * 0.11,
        hue: i % 2 === 0 ? "100,210,255" : "126,224,195",
        nodes: width < 720 ? 28 : 46
      }));
    };

    const onPointer = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
      pointer.active = true;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerleave", () => { pointer.active = false; });

    const draw = (time) => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);
      const scrollShift = window.scrollY * 0.00035;
      ribbons.forEach((ribbon, ri) => {
        const pts = [];
        for (let i = 0; i < ribbon.nodes; i++) {
          const t = i / (ribbon.nodes - 1);
          const x = t * width;
          const wave = Math.sin(t * Math.PI * 2 * (1.4 + ri * 0.15) + time * ribbon.speed + scrollShift) * ribbon.amp;
          const wave2 = Math.cos(t * Math.PI * 3 + time * ribbon.speed * 1.4) * (ribbon.amp * 0.35);
          let y = ribbon.y * height + wave + wave2;
          if (pointer.active) {
            const dx = t - pointer.x;
            const dy = (y / height) - pointer.y;
            const dist = Math.hypot(dx, dy);
            const force = Math.max(0, 0.22 - dist) * 90;
            y += (pointer.y * height - y) * force * 0.012;
          }
          pts.push({ x, y });
        }
        ctx.beginPath();
        pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.strokeStyle = `rgba(${ribbon.hue},0.22)`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        pts.forEach((p, i) => {
          if (i % 2) return;
          ctx.beginPath();
          ctx.fillStyle = `rgba(${ribbon.hue},0.85)`;
          ctx.arc(p.x, p.y, 1.35, 0, Math.PI * 2);
          ctx.fill();
          const next = pts[i + 3];
          if (next) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${ribbon.hue},0.08)`;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(next.x, next.y);
            ctx.stroke();
          }
        });
      });
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);
    document.addEventListener("visibilitychange", () => {
      running = document.visibilityState === "visible";
      if (running) raf = requestAnimationFrame(draw);
      else cancelAnimationFrame(raf);
    });
  }

  /* Scroll-linked KPI counters */
  const kpiSection = document.getElementById("metrics");
  const kpiCards = [...document.querySelectorAll("[data-kpi]")];
  const kpiBar = document.getElementById("kpiBar");
  const setKpi = (progress) => {
    const p = Math.max(0, Math.min(1, progress));
    if (kpiBar) kpiBar.style.width = `${p * 100}%`;
    kpiCards.forEach((card, index) => {
      const start = index * 0.18;
      const local = Math.max(0, Math.min(1, (p - start) / 0.28));
      const target = Number(card.dataset.target || 0);
      const value = Math.round(target * local);
      const val = card.querySelector(".kpi-val");
      if (val) val.textContent = String(value);
      card.classList.toggle("is-on", local > 0.12);
    });
  };
  const updateKpis = () => {
    if (!kpiSection) return;
    if (reduce || window.innerWidth <= 760) {
      setKpi(1);
      return;
    }
    const rect = kpiSection.getBoundingClientRect();
    const total = kpiSection.offsetHeight - window.innerHeight;
    const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
    setKpi(total <= 0 ? 1 : scrolled / total);
  };
  updateKpis();
  window.addEventListener("scroll", updateKpis, { passive: true });
  window.addEventListener("resize", updateKpis);

  /* Bento spotlight */
  document.querySelectorAll(".tile").forEach((tile) => {
    tile.addEventListener("pointermove", (event) => {
      const rect = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      tile.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });

  /* MEAT segmented control */
  const tabs = [...document.querySelectorAll("#meatTabs [role='tab']")];
  const indicator = document.getElementById("segInd");
  const panels = [...document.querySelectorAll("#meat .panel")];
  const moveIndicator = (tab) => {
    if (!indicator || !tab) return;
    indicator.style.width = `${tab.offsetWidth}px`;
    indicator.style.transform = `translateX(${tab.offsetLeft - indicator.offsetLeft}px)`;
  };
  const activate = (tab) => {
    tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
    panels.forEach((panel) => {
      const on = panel.id === tab.getAttribute("aria-controls");
      panel.classList.toggle("is-active", on);
      panel.hidden = !on;
    });
    moveIndicator(tab);
  };
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (event) => {
      const i = tabs.indexOf(tab);
      if (event.key === "ArrowRight") {
        event.preventDefault();
        const next = tabs[(i + 1) % tabs.length];
        next.focus();
        activate(next);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        const prev = tabs[(i - 1 + tabs.length) % tabs.length];
        prev.focus();
        activate(prev);
      }
    });
  });
  if (tabs[0]) {
    requestAnimationFrame(() => moveIndicator(tabs[0]));
    window.addEventListener("resize", () => {
      const current = tabs.find((tab) => tab.getAttribute("aria-selected") === "true") || tabs[0];
      moveIndicator(current);
    });
  }

  /* Sample request mailto */
  const form = document.getElementById("sampleForm");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = (name) => form.elements[name]?.value || "not specified";
    const body = [
      "Engagement: " + value("kind"),
      "Specialty: " + value("spec"),
      "Platform: " + value("plat"),
      "",
      "Practice:",
      "Chart volume:",
      "QA threshold:"
    ].join("\n");
    window.location.href = "mailto:abisandey@gmail.com?subject="
      + encodeURIComponent("10-chart audit sample request")
      + "&body=" + encodeURIComponent(body);
  });
})();
