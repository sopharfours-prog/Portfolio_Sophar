const SafeHTML = Object.freeze({
    escape(value) {
        const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
        return String(value ?? "").replace(/[&<>"']/g, character => entities[character]);
    },
    asset(value) {
        if (typeof value !== "string" || !value) return null;
        try {
            const url = new URL(value, document.baseURI);
            if (url.origin !== location.origin || !["http:", "https:"].includes(url.protocol)) return null;
            return url.pathname + url.search + url.hash;
        } catch (error) {
            return null;
        }
    },
    external(value) {
        if (typeof value !== "string" || !value) return null;
        try {
            const url = new URL(value);
            if (url.protocol !== "https:" || url.username || url.password) return null;
            return url.href;
        } catch (error) {
            return null;
        }
    },
    mailto(value) {
        if (typeof value !== "string" || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value)) return null;
        return "mailto:" + encodeURIComponent(value).replace(/%40/gi, "@");
    }
});
