const Portfolio = {
    filter: "all",
    pick(obj) {
        return obj[Lang.current] || obj.en;
    },
    card(p) {
        const id = Number(p.id);
        const category = ["design", "video", "web"].includes(p.category) ? p.category : null;
        const image = SafeHTML.asset(p.image);
        if (!Number.isSafeInteger(id) || id < 1 || !category || !image) {
            console.warn("Skipping project with invalid card data:", p.id);
            return "";
        }
        const title = SafeHTML.escape(this.pick(p.title));
        return '<a class="item reveal" href="project.html?id=' + id + '" data-cat="' + category + '">' +
            '<figure><img src="' + SafeHTML.escape(image) + '" width="1600" height="1000" loading="lazy" alt="' + title + '">' +
            '<span class="hint">' + SafeHTML.escape(Lang.t("view")) + '</span></figure>' +
            '<div class="meta"><h3>' + title + '</h3><p>' + SafeHTML.escape(Lang.t(category)) + ' · ' + SafeHTML.escape(p.year) + '</p></div></a>';
    },
    renderGrid() {
        const grid = document.getElementById("grid");
        if (!grid) return;
        const limit = parseInt(grid.dataset.limit || "0", 10);
        let list = PROJECTS.filter(p => this.filter === "all" || p.category === this.filter);
        if (limit) list = list.slice(0, limit);
        grid.classList.add("swap");
        setTimeout(() => {
            grid.innerHTML = list.map(p => this.card(p)).join("");
            grid.classList.remove("swap");
            Main.observe();
        }, grid.dataset.ready ? 260 : 0);
        grid.dataset.ready = "1";
    },
    renderFilters() {
        const box = document.getElementById("filters");
        if (!box) return;
        box.innerHTML = ["all", "design", "video", "web"].map(c =>
            '<button type="button" data-filter="' + c + '" aria-pressed="' + (c === this.filter) + '">' + SafeHTML.escape(Lang.t(c)) + '</button>').join("");
        box.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
            this.filter = b.dataset.filter;
            this.renderFilters();
            this.renderGrid();
        }));
    },
    renderDetail() {
        const box = document.getElementById("detail");
        if (!box) return;
        const id = new URLSearchParams(location.search).get("id");
        const p = PROJECTS.find(x => String(x.id) === String(parseInt(id, 10)));
        if (!p) {
            box.innerHTML = '<div class="wrap"><h1 class="h-section">' + SafeHTML.escape(Lang.t("notFound")) + '</h1><a class="link" href="work.html">' + SafeHTML.escape(Lang.t("back")) + '</a></div>';
            return;
        }
        document.title = this.pick(p.title) + " — Sophar";
        const title = SafeHTML.escape(this.pick(p.title));
        const images = (p.images || [p.image]).map(src => {
            const image = SafeHTML.asset(src);
            if (!image) {
                console.warn("Skipping project image with invalid URL:", p.id);
                return "";
            }
            return '<img class="reveal" src="' + SafeHTML.escape(image) + '" width="1600" height="1000" loading="lazy" alt="' + title + '">';
        }).join("");
        const tech = p.tech ? '<div><span>' + SafeHTML.escape(Lang.t("technology")) + '</span><p>' + p.tech.map(value => SafeHTML.escape(value)).join(" · ") + '</p></div>' : "";
        const visitUrl = p.url ? SafeHTML.external(p.url) : null;
        if (p.url && !visitUrl) console.warn("Skipped project link with an invalid HTTPS URL:", p.id);
        const visit = visitUrl ? '<a class="btn dark" href="' + SafeHTML.escape(visitUrl) + '" target="_blank" rel="noopener noreferrer">' + SafeHTML.escape(Lang.t("visit")) + '</a>' : "";
        box.innerHTML = '<div class="wrap"><a class="link" href="work.html">' + SafeHTML.escape(Lang.t("back")) + '</a>' +
            '<h1 class="h-section">' + title + '</h1>' +
            '<p class="lead">' + SafeHTML.escape(this.pick(p.description)) + '</p>' +
            '<div class="info"><div><span>' + SafeHTML.escape(Lang.t("category")) + '</span><p>' + SafeHTML.escape(Lang.t(p.category)) + '</p></div>' +
            '<div><span>' + SafeHTML.escape(Lang.t("year")) + '</span><p>' + SafeHTML.escape(p.year) + '</p></div>' + tech + '</div>' + visit + '</div>' +
            '<div class="wrap gallery">' + images + '</div>';
        Main.observe();
    },
    init() {
        if (typeof PROJECTS === "undefined") return;
        this.renderFilters();
        this.renderGrid();
        this.renderDetail();
        document.addEventListener("langchange", () => {
            this.renderFilters();
            this.renderGrid();
            this.renderDetail();
        });
    }
};
