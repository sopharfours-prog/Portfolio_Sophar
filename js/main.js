const Main = {
    io: null,
    page() {
        return document.body.dataset.page || "";
    },
    setActiveNavigation(target, current) {
        document.querySelectorAll(".links a, #overlay a").forEach(link => {
            const linkHash = new URL(link.href, location.href).hash.slice(1);
            if (target && linkHash === target) link.setAttribute("aria-current", current);
            else link.removeAttribute("aria-current");
        });
    },
    updateActiveNavigationFromLocation() {
        const hash = location.hash.slice(1);
        const target = hash || (this.page() === "about" ? "about" : this.page() === "home" ? "home" : "");
        const current = hash ? "location" : "page";
        this.setActiveNavigation(target, current);
    },
    updateActiveNavigation() {
        const navTargets = new Set(
            Array.from(document.querySelectorAll(".links a, #overlay a"))
                .map(link => new URL(link.href, location.href).hash.slice(1))
                .filter(Boolean)
        );
        const sections = Array.from(document.querySelectorAll("main section[id]"))
            .filter(section => navTargets.has(section.id));
        if (!sections.length) {
            this.updateActiveNavigationFromLocation();
            return;
        }

        const navBottom = document.getElementById("nav")?.getBoundingClientRect().bottom || 0;
        const marker = navBottom + 8;
        let active = sections[0];
        for (const section of sections) {
            if (section.getBoundingClientRect().top > marker) break;
            active = section;
        }
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
            active = sections[sections.length - 1];
        }
        this.setActiveNavigation(active.id, "location");
    },
    initTheme() {
        let theme = "light";
        try {
            theme = localStorage.getItem("sophar-theme") === "dark" ? "dark" : "light";
        } catch (error) {
            console.warn("Could not read the saved theme preference:", error);
        }
        document.documentElement.dataset.theme = theme;
    },
    nav() {
        const laoFlag = '<svg class="flag-icon flag-lao" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#ce1126"></rect><path fill="#002868" d="M0 5h30v10H0z"></path><circle cx="15" cy="10" r="4" fill="#fff"></circle></svg>';
        const ukFlag = '<svg class="flag-icon flag-uk" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#012169"></rect><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="5"></path><path d="M0 0l30 20M30 0L0 20" stroke="#c8102e" stroke-width="2"></path><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="7"></path><path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="4"></path></svg>';
        const langMenu = '<button type="button" class="lang-option" data-set-lang="lao" aria-label="Lao (LA)">' + laoFlag + '<span class="lang-name">Lao</span><span class="lang-code">LA</span><span class="lang-check" aria-hidden="true">✓</span></button>' +
            '<button type="button" class="lang-option" data-set-lang="en" aria-label="English (EN)">' + ukFlag + '<span class="lang-name">English</span><span class="lang-code">EN</span><span class="lang-check" aria-hidden="true">✓</span></button>';
        return '<header class="nav" id="nav"><div class="nav-in">' +
            '<a class="logo" href="index.html#home" aria-label="Sophar"><img src="assets/logo/sophar-signature.png" width="1180" height="400" alt="Sophar"></a>' +
            '<nav class="links" aria-label="Main"><a href="index.html#home" data-i18n="home"></a><a href="index.html#about" data-i18n="about"></a><a href="index.html#portfolio" data-i18n="work"></a><a href="index.html#services" data-i18n="services"></a><a href="index.html#skills" data-i18n="skills"></a><a href="index.html#education" data-i18n="education"></a><a href="index.html#experience" data-i18n="experience"></a><a href="index.html#contact" data-i18n="contact"></a>' +
            '</nav><div class="nav-tools"><button type="button" class="theme-toggle" id="themeToggle" aria-label="Dark Mode" aria-pressed="false" title="Dark Mode"><svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.7 8.7 0 0 1 8.6 3.8 9 9 0 1 0 20.2 15.4Z"/></svg><svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg></button>' +
            '<div class="lang"><button type="button" class="language-trigger" id="langBtn" aria-label="Select language" aria-haspopup="true" aria-expanded="false" aria-controls="langMenu"><span class="lang-symbol" data-lang-flag>' + laoFlag + ukFlag + '</span><span data-lang-label>LA</span><span class="lang-chevron" aria-hidden="true">⌄</span></button><div class="lang-menu" id="langMenu" role="group" aria-label="Language options">' + langMenu + '</div></div>' +
            '<button type="button" class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button></div></div></header>' +
            '<div class="overlay" id="overlay" aria-hidden="true"><a href="index.html#home" data-i18n="home"></a><a href="index.html#about" data-i18n="about"></a><a href="index.html#portfolio" data-i18n="work"></a><a href="index.html#services" data-i18n="services"></a><a href="index.html#skills" data-i18n="skills"></a><a href="index.html#education" data-i18n="education"></a><a href="index.html#experience" data-i18n="experience"></a><a href="index.html#contact" data-i18n="contact"></a></div>';
    },
    icon(n) {
        const i = {
            plane: '<path d="M21 3L3 10.5l6 2.5 2.5 6L21 3z"/>',
            phone: '<path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.35 2.3.55 3.6.55a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.55 3.6a1 1 0 0 1-.25 1z"/>',
            pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>',
            facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z"/>',
            instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2"/>',
            whatsapp: '<path d="M3 21l1.6-4.8A9 9 0 1 1 8 19.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>',
            line: '<rect x="2" y="3" width="20" height="16" rx="6"/><text x="12" y="14" text-anchor="middle" font-size="6.5" font-weight="700" fill="#fff" font-family="Arial">LINE</text>',
            linkedin: '<text x="12" y="18" text-anchor="middle" font-size="17" font-weight="700" font-family="Arial">in</text>',
            github: '<path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.600 1 2.700 0 3.900-2.400 4.700-4.600 5 .4.3.7.9.7 1.900v2.800c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/>'
        };
        return '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">' + i[n] + '</svg>';
    },
    contact() {
        const c = SITE_CONFIG;
        const phoneDigits = c.whatsapp.replace(/\D/g, "");
        const wa = /^[1-9]\d{7,14}$/.test(phoneDigits) ? "https://wa.me/" + phoneDigits : null;
        if (!wa) console.warn("WhatsApp number is invalid; rendering it as plain text.");
        const phone = c.whatsapp.replace(/^\+856(\d{2})(\d{4})(\d{4})$/, "+856 $1 $2 $3");
        const emailHref = SafeHTML.mailto(c.email);
        if (!emailHref) console.warn("Contact email is invalid; rendering it as plain text.");
        const soc = [["facebook", c.facebookUrl, "Facebook"], ["instagram", c.instagramUrl, "Instagram"], ["whatsapp", wa, "WhatsApp"], ["line", c.lineUrl, "LINE"], ["linkedin", c.linkedinUrl, "LinkedIn"], ["github", c.githubUrl, "GitHub"]]
            .filter(s => s[1])
            .map(([icon, url, label]) => ({ icon, url: SafeHTML.external(url), label }))
            .filter(s => {
                if (!s.url) console.warn("Skipping social link with an invalid HTTPS URL:", s.label);
                return Boolean(s.url);
            })
            .map(s => '<a href="' + SafeHTML.escape(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + SafeHTML.escape(s.label) + '">' + this.icon(s.icon) + '</a>').join("");
        const f = (n, ph, type) => '<input type="' + (type || "text") + '" name="' + n + '" data-i18n-ph="' + ph + '" aria-label="' + n + '"' + (n === "name" ? " required" : "") + '>';
        const email = emailHref
            ? '<a href="' + SafeHTML.escape(emailHref) + '">' + this.icon("plane") + '<span><span data-i18n="emailL"></span> ' + SafeHTML.escape(c.email) + '</span></a>'
            : '<div>' + this.icon("plane") + '<span><span data-i18n="emailL"></span> ' + SafeHTML.escape(c.email) + '</span></div>';
        const phoneContact = wa
            ? '<a href="' + SafeHTML.escape(wa) + '" target="_blank" rel="noopener noreferrer">' + this.icon("phone") + '<span><span data-i18n="phoneL"></span> ' + SafeHTML.escape(phone) + '</span></a>'
            : '<div>' + this.icon("phone") + '<span><span data-i18n="phoneL"></span> ' + SafeHTML.escape(phone) + '</span></div>';
        return '<section class="blk contact" id="contact"><div class="wrap contact-grid"><div class="c-info reveal">' +
            '<h2 class="t-sec left"><span data-i18n="contactT1"></span> <span class="acc" data-i18n="contactT2"></span></h2>' +
            '<h3 data-i18n="collabH"></h3><p data-i18n="collabP"></p><h3 data-i18n="whyH"></h3><p data-i18n="whyP"></p>' +
            '<ul class="c-list"><li>' + email + '</li>' +
            '<li>' + phoneContact + '</li>' +
            '<li><div>' + this.icon("pin") + '<span><span data-i18n="addrL"></span> ' + SafeHTML.escape(c.address[Lang.current] || c.address.en) + '</span></div></li></ul>' +
            '<div class="social">' + soc + '</div></div>' +
            '<form class="c-form reveal" id="cform">' + f("name", "phName") + f("phone", "phPhone", "tel") + f("email", "phEmail", "email") + f("subject", "phSubject") +
            '<textarea name="message" rows="9" data-i18n-ph="phMsg" aria-label="message"></textarea><button class="btn pill sq" type="submit" data-i18n="send"></button></form></div></section>';
    },
    footer() {
        return '<footer class="foot"><div class="wrap foot-in"><div><p>Design · Video · Web Development</p></div>' +
            '<p>© 2026 ' + SafeHTML.escape(SITE_CONFIG.name) + '.<br><span data-i18n="footRights"></span></p></div></footer>';
    },
    observe() {
        if (!("IntersectionObserver" in window)) {
            document.querySelectorAll(".reveal").forEach(e => e.classList.add("in"));
            return;
        }
        if (!this.io) {
            this.io = new IntersectionObserver(es => es.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add("in");
                    this.io.unobserve(e.target);
                }
            }), { threshold: 0.12 });
        }
        document.querySelectorAll(".reveal:not(.in)").forEach(e => this.io.observe(e));
    },
    bind() {
        const btn = document.getElementById("langBtn");
        const menu = document.getElementById("langMenu");
        const themeButton = document.getElementById("themeToggle");
        const burger = document.getElementById("burger");
        const ov = document.getElementById("overlay");
        const setTheme = (theme, persist) => {
            const dark = theme === "dark";
            document.documentElement.dataset.theme = dark ? "dark" : "light";
            themeButton.setAttribute("aria-pressed", String(dark));
            themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Dark Mode");
            themeButton.title = dark ? "Switch to light mode" : "Dark Mode";
            const themeColor = document.querySelector('meta[name="theme-color"]');
            if (themeColor) themeColor.content = dark ? "#0e1726" : "#FFF9F2";
            if (persist) {
                try {
                    localStorage.setItem("sophar-theme", dark ? "dark" : "light");
                } catch (error) {
                    console.warn("Could not save the theme preference:", error);
                }
            }
        };
        setTheme(document.documentElement.dataset.theme, false);
        themeButton.addEventListener("click", () => {
            setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
        });
        btn.addEventListener("click", e => {
            e.stopPropagation();
            const open = menu.classList.toggle("open");
            btn.setAttribute("aria-expanded", open);
        });
        document.addEventListener("click", () => {
            menu.classList.remove("open");
            btn.setAttribute("aria-expanded", "false");
        });
        document.addEventListener("click", e => {
            const b = e.target.closest("[data-set-lang]");
            if (b) Lang.set(b.dataset.setLang);
        });
        const closeMobileMenu = () => {
            document.body.classList.remove("menu-open");
            burger.setAttribute("aria-expanded", "false");
            ov.setAttribute("aria-hidden", "true");
        };
        burger.addEventListener("click", () => {
            const open = document.body.classList.toggle("menu-open");
            burger.setAttribute("aria-expanded", open);
            ov.setAttribute("aria-hidden", !open);
        });
        ov.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMobileMenu));
        document.addEventListener("langchange", () => {
            const el = document.querySelector(".c-list li:last-child > div > span");
            if (el) {
                if (el.firstElementChild) el.firstElementChild.textContent = Lang.t("addrL");
                if (el.lastChild) el.lastChild.textContent = " " + (SITE_CONFIG.address[Lang.current] || SITE_CONFIG.address.en);
            }
            Lang.apply();
        });
        document.addEventListener("keydown", e => {
            if (e.key === "Escape") {
                const mobileMenuWasOpen = document.body.classList.contains("menu-open");
                closeMobileMenu();
                menu.classList.remove("open");
                btn.setAttribute("aria-expanded", "false");
                if (mobileMenuWasOpen) burger.focus();
            }
        });
        const form = document.getElementById("cform");
        if (form) {
            form.addEventListener("submit", e => {
                e.preventDefault();
                const d = new FormData(form);
                const body = (d.get("message") || "") + "\n\n" + (d.get("name") || "") + "\n" + (d.get("phone") || "") + "\n" + (d.get("email") || "");
                const mailto = SafeHTML.mailto(SITE_CONFIG.email);
                if (!mailto) {
                    console.error("Contact form submission cannot continue: email configuration is invalid.");
                    return;
                }
                location.href = mailto + "?subject=" + encodeURIComponent(d.get("subject") || "Portfolio") + "&body=" + encodeURIComponent(body);
            });
        }
        const nav = document.getElementById("nav");
        const onScroll = () => nav.classList.toggle("solid", window.scrollY > 10);
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        document.addEventListener("click", e => {
            const a = e.target.closest("a[href]");
            if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
            const url = new URL(a.href, location.href);
            if (url.protocol !== location.protocol || url.host !== location.host) return;
            if (url.pathname === location.pathname && url.search === location.search) {
                if (url.hash && url.hash !== location.hash) return;
                if (!url.hash) {
                    e.preventDefault();
                    if (location.hash) history.pushState(null, "", url.pathname + url.search);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }
                return;
            }
            e.preventDefault();
            document.body.classList.add("leaving");
            setTimeout(() => { location.href = url.href; }, 280);
        });
        window.addEventListener("pageshow", e => {
            if (e.persisted) document.body.classList.remove("leaving");
        });
        window.addEventListener("hashchange", () => this.updateActiveNavigationFromLocation());
        window.addEventListener("popstate", () => this.updateActiveNavigationFromLocation());
        let navigationUpdatePending = false;
        window.addEventListener("scroll", () => {
            if (navigationUpdatePending) return;
            navigationUpdatePending = true;
            requestAnimationFrame(() => {
                navigationUpdatePending = false;
                this.updateActiveNavigation();
            });
        }, { passive: true });
    },
    parallax() {
        const el = document.querySelector("[data-parallax]");
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        window.addEventListener("scroll", () => {
            el.style.translate = "0 " + Math.min(window.scrollY * 0.06, 60) + "px";
        }, { passive: true });
    },
    registerServiceWorker() {
        if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
        navigator.serviceWorker.register("./service-worker.js").catch(error => {
            console.error("Service worker registration failed:", error);
        });
    },
    init() {
        this.initTheme();
        document.body.insertAdjacentHTML("afterbegin", this.nav());
        this.updateActiveNavigationFromLocation();
        Lang.init();
        document.querySelectorAll("[data-slot=contact]").forEach(s => { s.outerHTML = this.contact(); });
        document.body.insertAdjacentHTML("beforeend", this.footer());
        Lang.apply();
        if (typeof About !== "undefined") About.init();
        Portfolio.init();
        this.bind();
        this.observe();
        this.parallax();
        this.registerServiceWorker();
        document.body.classList.add("ready");
        if (location.hash.length > 1) {
            setTimeout(() => {
                const t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
                if (t) t.scrollIntoView();
            }, 400);
        }
    }
};
document.addEventListener("DOMContentLoaded", () => Main.init());
