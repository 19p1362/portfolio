(() => {
  document.documentElement.classList.add("js");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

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
    document.querySelectorAll(".nav-cta").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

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
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  const counters = [...document.querySelectorAll("[data-count]")];
  const finishCount = (card) => {
    const target = Number(card.dataset.count || 0);
    const suffix = card.dataset.suffix || "";
    const val = card.querySelector(".kpi-val");
    if (val) val.textContent = String(target);
    const strong = card.querySelector("b");
    if (strong && suffix) strong.lastChild.textContent = suffix;
  };
  const animateCount = (card) => {
    const target = Number(card.dataset.count || 0);
    const val = card.querySelector(".kpi-val");
    if (!val) return;
    if (reduce) {
      val.textContent = String(target);
      return;
    }
    const start = performance.now();
    const duration = 1100;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      val.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (reduce) {
    counters.forEach((card) => {
      const val = card.querySelector(".kpi-val");
      if (val) val.textContent = String(card.dataset.count || 0);
    });
  } else if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((card) => cio.observe(card));
  } else {
    counters.forEach(animateCount);
  }

  const tabs = [...document.querySelectorAll("#meatTabs [role='tab']")];
  const indicator = document.getElementById("segInd");
  const panels = [...document.querySelectorAll("#meat .meat-panel")];
  const moveIndicator = (tab) => {
    if (!indicator || !tab) return;
    indicator.style.width = `${tab.offsetWidth}px`;
    indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  };
  const activate = (tab) => {
    tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
    panels.forEach((panel) => {
      const on = panel.id === tab.getAttribute("aria-controls");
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

  const form = document.getElementById("sampleForm");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = (name) => form.elements[name]?.value || "";
    const body = [
      "Name: " + (value("name") || "not specified"),
      "Email: " + (value("email") || "not specified"),
      "Phone: " + (value("phone") || "not specified"),
      "Project type: " + (value("kind") || "not specified"),
      "",
      value("message") || "I would like to discuss HCC coding support."
    ].join("\n");
    window.location.href = "mailto:abisandey@gmail.com?subject="
      + encodeURIComponent("Portfolio enquiry — " + (value("kind") || "HCC coding"))
      + "&body=" + encodeURIComponent(body);
  });
})();
