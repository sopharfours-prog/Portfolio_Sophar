const About = {
    pick(o) {
        return typeof o === "string" ? o : (o[Lang.current] || o.en);
    },
    logo(i) {
        const logo = SafeHTML.asset(i.logo);
        if (i.logo && !logo) console.warn("Skipping profile logo with an invalid local URL:", i.initials);
        const content = logo
            ? '<img src="' + SafeHTML.escape(logo) + '" width="90" height="90" loading="lazy" alt="">'
            : '<span>' + SafeHTML.escape(i.initials) + '</span>';
        return '<div class="logo-c">' + content + '</div>';
    },
    languageFlag(code) {
        const flags = {
            lao: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#ce1126"/><path fill="#002868" d="M0 5h30v10H0z"/><circle cx="15" cy="10" r="3" fill="#fff"/></svg>',
            thai: '<svg viewBox="0 0 30 20" aria-hidden="true"><path fill="#a51931" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 3h30v14H0z"/><path fill="#2d2a4a" d="M0 6h30v8H0z"/></svg>',
            uk: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#012169"/><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="5"/><path d="M0 0l30 20M30 0L0 20" stroke="#c8102e" stroke-width="2"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="7"/><path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="4"/></svg>',
            china: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#de2910"/><path fill="#ffde00" d="m7 3 1 2.2 2.4.2-1.8 1.5.6 2.3L7 8l-2.2 1.2.6-2.3L3.6 5.4 6 5.2 7 3zm6 1.4.5 1.1 1.2.1-.9.7.3 1.2-1.1-.6-1.1.6.3-1.2-.9-.7 1.2-.1.5-1.1zm2.5 3 .5 1.1 1.2.1-.9.7.3 1.2-1.1-.6-1.1.6.3-1.2-.9-.7 1.2-.1.5-1.1zm-.2 4.1.5 1.1 1.2.1-.9.7.3 1.2-1.1-.6-1.1.6.3-1.2-.9-.7 1.2-.1.5-1.1zm-2.3 2.3.5 1.1 1.2.1-.9.7.3 1.2-1.1-.6-1.1.6.3-1.2-.9-.7 1.2-.1.5-1.1z"/></svg>'
        };
        return flags[code] || "";
    },
    item(i, cls) {
        return '<article class="card ' + SafeHTML.escape(cls) + '">' + this.logo(i) + '<div><h3>' + SafeHTML.escape(this.pick(i.title)) + '</h3>' +
            '<p class="meta2">' + SafeHTML.escape(this.pick(i.place)) + ' <i>|</i> ' + SafeHTML.escape(this.pick(i.years)) + '</p><p>' + SafeHTML.escape(this.pick(i.desc)) + '</p></div></article>';
    },
    homeHero() {
        const t = k => Lang.t(k);
        const photo = SafeHTML.asset(PROFILE.heroPhoto);
        if (!photo) console.warn("Profile photo must be a same-origin URL.");
        const photoHtml = photo
            ? '<img src="' + SafeHTML.escape(photo) + '" width="768" height="960" fetchpriority="high" alt="' + SafeHTML.escape(SITE_CONFIG.name) + '">'
            : "";
        return '<section class="hero" id="home" aria-labelledby="hero-title"><div class="wrap hero-grid">' +
            '<div class="hero-copy"><div class="hero-tags"><span>' + SafeHTML.escape(t("heroTagDesign")) + '</span><span>' + SafeHTML.escape(t("heroTagVideo")) + '</span></div>' +
            '<h1 class="hero-title" id="hero-title"><span>' + SafeHTML.escape(t("heroTitle1")) + '</span><strong>' + SafeHTML.escape(t("heroTitle2")) + '</strong></h1>' +
            '<p class="hero-lead">' + SafeHTML.escape(t("aboutP")) + '</p><a class="btn pill hero-action" href="index.html#portfolio"><span>' + SafeHTML.escape(t("heroCta")) + '</span><span class="hero-arrow" aria-hidden="true">→</span></a></div>' +
            '<figure class="hero-visual reveal"><div class="hero-glow" aria-hidden="true"></div>' + photoHtml + '</figure>' +
            '</div></section>';
    },
    aboutSection(cls) {
        const t = k => Lang.t(k);
        const titleTag = Main.page() === "home" ? "h2" : "h1";
        const roleTag = Main.page() === "home" ? "h3" : "h2";
        const photo = SafeHTML.asset(PROFILE.aboutPhoto);
        if (!photo) console.warn("Profile photo must be a same-origin URL.");
        const photoHtml = photo
            ? '<img src="' + SafeHTML.escape(photo) + '" width="768" height="960" alt="' + SafeHTML.escape(SITE_CONFIG.name) + '">'
            : "";
        return '<section class="about" id="about"><div class="wrap about-grid"><figure class="photo ' + SafeHTML.escape(cls) + '">' + photoHtml + '</figure>' +
            '<div class="about-txt ' + SafeHTML.escape(cls) + '"><' + titleTag + ' class="t-sec left">' + SafeHTML.escape(t("aboutT1")) + ' <span class="acc">' + SafeHTML.escape(t("aboutT2")) + '</span></' + titleTag + '><' + roleTag + ' class="role">' + SafeHTML.escape(t("aboutRole")) + '</' + roleTag + '><p>' + SafeHTML.escape(t("aboutP")) + '</p><a class="btn pill" href="index.html#contact">' + SafeHTML.escape(t("contactBtn")) + '</a></div></div></section>';
    },
    portfolioSection() {
        const t = k => Lang.t(k);
        return '<section class="blk" id="portfolio"><div class="wrap"><h2 class="t-sec acc">' + SafeHTML.escape(t("workH")) + '</h2>' +
            '<p class="lead c">' + SafeHTML.escape(t("workP")) + '</p><div class="grid" id="grid" data-limit="4"></div>' +
            '<a class="link" href="work.html">' + SafeHTML.escape(t("viewAll")) + '</a></div></section>';
    },
    servicesSection() {
        const t = k => Lang.t(k);
        const icons = {
            design: '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/><path d="m14 6 4 4"/></svg>',
            video: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4m-4 6h4m10-6h4m-4 6h4"/><path d="m11 9 4 3-4 3z"/></svg>',
            web: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m9 9-3 3 3 3m6-6 3 3-3 3m-2-7-2 8"/></svg>'
        };
        const cards = SERVICES.items.map(service => {
            const icon = icons[service.icon];
            if (!icon) {
                console.warn("Skipping service with an unsupported icon:", service.icon);
                return "";
            }
            const list = this.pick(service.list).map(item => "<li>" + SafeHTML.escape(item) + "</li>").join("");
            return '<article class="service-card reveal"><span class="service-icon" aria-hidden="true">' + icon + '</span><h3>' +
                SafeHTML.escape(this.pick(service.title)) + '</h3><p>' + SafeHTML.escape(this.pick(service.text)) + '</p><ul>' + list + '</ul></article>';
        }).join("");
        return '<section class="blk" id="services"><div class="wrap"><div class="services-heading">' +
            '<p class="eyebrow" data-i18n="services">' + SafeHTML.escape(t("services")) + '</p>' +
            '<h2 class="t-sec acc">' + SafeHTML.escape(this.pick(SERVICES.title)) + '</h2>' +
            '<p class="lead">' + SafeHTML.escape(this.pick(SERVICES.intro)) + '</p></div><div class="services-grid">' + cards +
            '</div><aside class="services-cta reveal"><div><h3>' + SafeHTML.escape(this.pick(SERVICES.cta.title)) + '</h3><p>' +
            SafeHTML.escape(this.pick(SERVICES.cta.text)) + '</p></div><a class="btn pill" href="index.html#contact">' +
            SafeHTML.escape(this.pick(SERVICES.cta.button)) + '</a></aside></div></section>';
    },
    bannerL() {
        return '<svg viewBox="0 0 520 320" role="img" aria-label="Web development illustration"><rect x="130" y="50" width="250" height="150" rx="6" fill="#2f80ff"/><rect x="146" y="68" width="90" height="6" fill="#fff"/><rect x="146" y="88" width="150" height="6" fill="#fff"/><rect x="146" y="106" width="110" height="6" fill="#ffd27a"/><rect x="146" y="124" width="170" height="6" fill="#fff"/><rect x="146" y="142" width="80" height="6" fill="#ff8aa0"/><rect x="146" y="160" width="140" height="6" fill="#fff"/><rect x="190" y="205" width="150" height="10" rx="3" fill="#cfd6df"/><rect x="170" y="215" width="190" height="8" fill="#b8c0cc"/><rect x="20" y="240" width="130" height="56" rx="10" fill="#ffd27a"/><text x="85" y="276" text-anchor="middle" font-size="26" font-weight="700" fill="#f08a00" font-family="Arial">HTML</text><rect x="400" y="30" width="80" height="60" rx="10" fill="#c9a6ea"/><text x="440" y="68" text-anchor="middle" font-size="24" font-weight="700" fill="#7a2fc4" font-family="Arial">&lt;/&gt;</text><rect x="420" y="110" width="80" height="70" rx="10" fill="#ff8f9f"/><text x="460" y="154" text-anchor="middle" font-size="28" font-weight="700" fill="#fff" font-family="Arial">JS</text><rect x="420" y="200" width="70" height="44" rx="8" fill="#b58be6"/><text x="455" y="230" text-anchor="middle" font-size="18" font-weight="700" fill="#fff" font-family="Arial">CSS</text><rect x="290" y="235" width="80" height="56" rx="8" fill="#8fc4ff"/><text x="330" y="270" text-anchor="middle" font-size="22" font-weight="700" fill="#1f5fb8" font-family="Arial">PHP</text><circle cx="400" cy="262" r="22" fill="#ffc83d"/><circle cx="446" cy="296" r="12" fill="#ff9ab0"/><path d="M60 70l24 14v28L60 126 36 112V84z" fill="none" stroke="#4aa14a" stroke-width="5"/><circle cx="130" cy="30" r="10" fill="#38bdf8"/></svg>';
    },
    bannerR() {
        const desk = (x, y, label, c) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 40l50-24 50 24-50 24z" fill="#9aa8e8"/><rect x="38" y="4" width="30" height="22" rx="3" fill="#6d7fd6"/><circle cx="14" cy="14" r="9" fill="' + c + '"/><text x="50" y="-12" text-anchor="middle" font-size="16" font-weight="700" fill="#2f7be5" font-family="Arial">' + label + '</text></g>';
        return '<svg viewBox="0 0 520 320" role="img" aria-label="Team development illustration"><path d="M190 190l130-80 80 50-130 80z" fill="#1b2a4e"/><path d="M200 120l70-40 60 34-70 42z" fill="#2f80ff"/>' +
            desk(40, 40, "Ruby", "#e5484d") + desk(360, 30, "JS", "#f59e0b") + desk(40, 200, "C#", "#2f80ff") + desk(360, 190, "PHP", "#f59e0b") + '</svg>';
    },
    render(instant) {
        const cls = "reveal" + (instant ? " in" : "");
        const t = k => Lang.t(k);
        const iconFiles = {
            photoshop: "photoshop.svg",
            illustrator: "illustrator.svg",
            canva: "canva.svg",
            html5: "html5.svg",
            css: "css.svg",
            javascript: "javascript.svg",
            nextdotjs: "nextdotjs.svg",
            sparkles: "sparkles.svg",
            typescript: "typescript.svg",
            php: "php.svg",
            git: "git.svg",
            github: "github.svg",
            openai: "openai.svg",
            claude: "claude.svg",
            gemini: "sparkles.svg"
        };
        const validLevel = value => Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= 100
            ? Number(value)
            : null;
        const ring = s => {
            const level = validLevel(s.level);
            if (level === null) {
                console.warn("Skipping professional skill with invalid level:", s.name);
                return "";
            }
            return '<div class="ring-i ' + cls + '" style="--v:' + level / 100 + '"><div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="trk" cx="50" cy="50" r="44"/><circle class="val" cx="50" cy="50" r="44" transform="rotate(-90 50 50)"/></svg><b>' + level + '%</b></div><p>' + SafeHTML.escape(this.pick(s.name)) + '</p></div>';
        };
        const tech = s => {
            const level = validLevel(s.level);
            const color = typeof s.color === "string" && /^#[\da-f]{3,8}$/i.test(s.color) ? s.color : null;
            const iconFile = iconFiles[s.icon];
            const iconUrl = iconFile && SafeHTML.asset("assets/icons/" + iconFile);
            if (level === null || !color || !iconUrl) {
                console.warn("Skipping technical skill with invalid display data:", s.name);
                return "";
            }
            const name = SafeHTML.escape(s.name);
            return '<li class="' + cls + '" style="--v:' + level / 100 + '"><span class="ic" style="background:' + color + '"><img src="' + SafeHTML.escape(iconUrl) + '" width="20" height="20" alt=""></span><span class="nm">' + name + '</span><div class="bar" role="progressbar" aria-label="' + name + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + level + '"><i></i></div><span class="pct" aria-hidden="true">' + level + '%</span></li>';
        };
        const languageSkill = language => {
            const level = validLevel(language.level);
            if (level === null) {
                console.warn("Skipping language skill with invalid level:", language.name);
                return "";
            }
            const name = SafeHTML.escape(language.name);
            return '<article class="language-card"><span class="language-flag">' + this.languageFlag(language.flag) + '</span><div class="language-info"><div class="language-head"><span class="language-name"><strong>' + name + '</strong><small>' + SafeHTML.escape(language.native) + '</small></span><strong class="language-pct">' + level + '%</strong></div><small class="language-level">' + SafeHTML.escape(this.pick(language.proficiency)) + '</small><div class="language-progress" role="progressbar" aria-label="' + name + ' proficiency" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + level + '"><i style="width:' + level + '%"></i></div></div></article>';
        };
        const home = Main.page() === "home";
        const intro = home
            ? this.homeHero() + this.aboutSection(cls)
            : this.aboutSection(cls);
        const portfolio = home ? this.portfolioSection() : "";
        const experience = home || Main.page() === "about"
            ? '<section class="blk" id="experience"><div class="wrap"><h2 class="t-sec acc">' + SafeHTML.escape(t("expH")) + '</h2><div class="stack">' + EXPERIENCE.map(i => this.item(i, cls)).join("") + '</div></div></section>'
            : "";
        const languages = '<div class="panel language-panel"><h3>' + SafeHTML.escape(t("languageH")) + '</h3><div class="language-grid">' +
            LANGUAGE_SKILLS.map(languageSkill).join("") +
            '</div></div>';
        const skills = '<section class="blk" id="skills"><div class="wrap"><h2 class="t-sec">' + SafeHTML.escape(t("skillsT1")) + ' <span class="acc">' + SafeHTML.escape(t("skillsT2")) + '</span></h2><div class="skills-grid">' +
            '<div class="panel"><h3>' + SafeHTML.escape(t("techH")) + '</h3><ul class="tech">' + TECH_SKILLS.map(tech).join("") + '</ul></div>' +
            '<div class="panel"><h3>' + SafeHTML.escape(t("designH")) + '</h3><ul class="tech">' + DESIGN_SKILLS.map(tech).join("") + '</ul></div>' +
            '<div class="panel"><h3>' + SafeHTML.escape(t("aiH")) + '</h3><ul class="tech">' + AI_SKILLS.map(tech).join("") + '</ul></div>' +
            languages +
            '<div class="panel pro-panel"><h3>' + SafeHTML.escape(t("proH")) + '</h3><div class="rings">' + PRO_SKILLS.map(ring).join("") + '</div></div>' +
            '</div></div><div class="wrap"><div class="banner ' + cls + '">' + this.bannerL() + this.bannerR() + '</div></div></section>';
        const educationPhoto = SafeHTML.asset(PROFILE.eduPhoto);
        if (!educationPhoto) console.warn("Education photo must be a same-origin URL.");
        const educationImage = educationPhoto
            ? '<img src="' + SafeHTML.escape(educationPhoto) + '" width="900" height="1200" loading="lazy" alt="' + SafeHTML.escape(SITE_CONFIG.name) + '">'
            : "";
        const education = '<section class="blk" id="education"><div class="wrap"><h2 class="t-sec acc">' + SafeHTML.escape(t("eduH")) + '</h2><div class="edu-grid"><figure class="edu-photo ' + cls + '">' + educationImage + '</figure><div class="stack">' + EDUCATION.map(i => this.item(i, cls)).join("") + '</div></div></div></section>';
        const services = home ? this.servicesSection() : "";
        const html = intro + portfolio + services + skills + education + experience;
        const box = document.getElementById("sections");
        if (box) box.innerHTML = html;
        Main.observe();
    },
    init() {
        if (typeof TECH_SKILLS === "undefined" || typeof DESIGN_SKILLS === "undefined" || typeof AI_SKILLS === "undefined" || typeof LANGUAGE_SKILLS === "undefined" || !document.getElementById("sections")) return;
        this.render(false);
        document.addEventListener("langchange", () => this.render(true));
    }
};
