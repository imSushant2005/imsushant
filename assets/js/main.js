(function () {
    "use strict";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Initialize Feather Icons
    function initIcons() {
        if (window.feather) {
            window.feather.replace({ "aria-hidden": "true" });
        }
    }

    // Dynamic Current Year
    function initYear() {
        document.querySelectorAll("[data-current-year]").forEach((node) => {
            node.textContent = new Date().getFullYear();
        });
    }

    // Navigation scroll effect & mobile state
    function initNav() {
        const nav = document.querySelector(".site-nav");
        const toggler = document.querySelector(".navbar-toggler");
        const collapse = document.querySelector(".navbar-collapse");

        if (nav) {
            const setScrolled = () => {
                nav.classList.toggle("scrolled", window.scrollY > 12);
            };
            setScrolled();
            window.addEventListener("scroll", setScrolled, { passive: true });
        }

        if (toggler && collapse) {
            collapse.addEventListener("shown.bs.collapse", () => {
                document.body.classList.add("nav-open");
                toggler.setAttribute("aria-expanded", "true");
            });

            collapse.addEventListener("hidden.bs.collapse", () => {
                document.body.classList.remove("nav-open");
                toggler.setAttribute("aria-expanded", "false");
            });
        }

        // Highlight Active Page Link
        const currentPage = window.location.pathname.split("/").pop() || "index.html";
        document.querySelectorAll(".nav-link").forEach((link) => {
            const href = link.getAttribute("href") || "";
            const hrefPage = href.split("#")[0];
            if (hrefPage === currentPage || (currentPage === "" && hrefPage === "index.html")) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");
            }
        });
    }

    // Smooth Anchor Scroll
    function initSmoothAnchors() {
        document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach((anchor) => {
            anchor.addEventListener("click", (event) => {
                const target = document.querySelector(anchor.getAttribute("href"));
                if (!target) return;

                event.preventDefault();
                target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
                target.setAttribute("tabindex", "-1");
                target.focus({ preventScroll: true });
            });
        });
    }

    // IntersectionObserver Reveal Animations
    function initReveals() {
        const revealItems = document.querySelectorAll("[data-reveal]");
        if (!revealItems.length) return;

        if (reduceMotion || !("IntersectionObserver" in window)) {
            revealItems.forEach((item) => item.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -30px" });

        revealItems.forEach((item) => observer.observe(item));
    }

    // Metric Counter Animation
    function initCounters() {
        const counters = document.querySelectorAll("[data-count-to]");
        if (!counters.length) return;

        const runCounter = (node) => {
            const target = Number(node.dataset.countTo || 0);
            const suffix = node.dataset.countSuffix || "";
            const duration = reduceMotion ? 1 : Number(node.dataset.countDuration || 1000);
            const startTime = performance.now();

            const tick = (time) => {
                const progress = Math.min((time - startTime) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                node.textContent = `${Math.round(target * eased)}${suffix}`;
                if (progress < 1) requestAnimationFrame(tick);
            };

            requestAnimationFrame(tick);
        };

        if (reduceMotion || !("IntersectionObserver" in window)) {
            counters.forEach(runCounter);
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    runCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        counters.forEach((counter) => observer.observe(counter));
    }

    // Tabbable UI Components (Case Studies, PM Artifacts)
    function initTabs() {
        document.querySelectorAll("[data-tab-group]").forEach((group) => {
            const buttons = group.querySelectorAll("[data-tab-target]");
            const panes = group.querySelectorAll(".tab-pane");

            buttons.forEach((btn) => {
                btn.addEventListener("click", () => {
                    const targetId = btn.dataset.tabTarget;

                    buttons.forEach((b) => {
                        b.classList.remove("active");
                        b.setAttribute("aria-selected", "false");
                    });

                    panes.forEach((p) => {
                        p.classList.remove("active");
                        p.setAttribute("aria-hidden", "true");
                    });

                    btn.classList.add("active");
                    btn.setAttribute("aria-selected", "true");

                    const targetPane = group.querySelector(`#${targetId}`);
                    if (targetPane) {
                        targetPane.classList.add("active");
                        targetPane.setAttribute("aria-hidden", "false");
                    }
                });
            });
        });
    }

    // RICE Score Interactive Calculator
    function initRiceCalculator() {
        const reach = document.getElementById("rice-reach");
        const impact = document.getElementById("rice-impact");
        const confidence = document.getElementById("rice-confidence");
        const effort = document.getElementById("rice-effort");
        const output = document.getElementById("rice-score-display");

        if (!reach || !impact || !confidence || !effort || !output) return;

        function calculate() {
            const r = parseFloat(reach.value) || 0;
            const i = parseFloat(impact.value) || 0;
            const c = (parseFloat(confidence.value) || 0) / 100;
            const e = parseFloat(effort.value) || 1;

            if (e <= 0) {
                output.textContent = "Effort > 0";
                return;
            }

            const score = (r * i * c) / e;
            output.textContent = score.toFixed(1);
        }

        [reach, impact, confidence, effort].forEach((input) => {
            input.addEventListener("input", calculate);
        });
    }

    // Initialize all modules on DOM ready
    document.addEventListener("DOMContentLoaded", () => {
        initIcons();
        initYear();
        initNav();
        initSmoothAnchors();
        initReveals();
        initCounters();
        initTabs();
        initRiceCalculator();
    });

})();
