/* =====================================================================
 * i18n.js — English / 繁體中文 / Deutsch language switching
 *
 * How it works
 * ------------
 * - English in index.html is the single source of truth. Nothing in the
 *   HTML needs translation keys.
 * - locales/zh.js and locales/de.js each register a dictionary that maps
 *   the *English text* of an element (whitespace-collapsed) to its
 *   translation. A translation may contain inline HTML (<strong>, <em>, <a>).
 * - If an English sentence in index.html is edited and the dictionary is not,
 *   that element simply stays in English — nothing breaks.
 * - Elements marked translate="no" or data-i18n-skip (and everything inside
 *   them) are left alone. Paper titles, author lists and venues use this.
 * - Text created by script.js should call I18N.t('English') and listen for
 *   the "i18nchange" event on document to re-render.
 *
 * Each language has its own page: / (en), /zh/ and /de/.
 * tools/build-i18n.js runs this file in jsdom to generate the zh and de pages,
 * which carry <html data-static-lang="xx">. In the browser their markup is
 * already translated, so this file only serves t() and the language links.
 * The inline script in <head> handles ?lang=xx and the saved choice.
 * ===================================================================== */
(function () {
    'use strict';

    const SUPPORTED = ['en', 'zh', 'de'];
    const HTML_LANG = { en: 'en', zh: 'zh-Hant', de: 'de' };
    const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'SVG', 'svg', 'IFRAME', 'VIDEO', 'CODE', 'PRE']);
    const EMBED_SELECTOR = 'svg, img, video, iframe, button, input, select, textarea';
    const ATTRS = ['alt', 'title', 'aria-label', 'placeholder'];

    const LOCALES = (window.I18N_LOCALES = window.I18N_LOCALES || {});
    const scriptSrc = (document.currentScript && document.currentScript.src) || location.href;
    const localeUrl = lang => new URL('locales/' + lang + '.js', scriptSrc).href;

    const STATIC_LANG = document.documentElement.dataset.staticLang; // set on generated pages
    let current = 'en';
    const elState = new WeakMap();   // element   -> { text, html, applied }
    const nodeState = new WeakMap(); // text node -> { orig, applied }
    const attrState = new WeakMap(); // element   -> { [attr]: { orig, applied } }
    let titleOrig = null;

    const norm = s => String(s).replace(/\s+/g, ' ').trim();

    function lookup(english) {
        if (current === 'en') return null;
        const d = LOCALES[current];
        if (!d) return null;
        const v = d[norm(english)];
        return typeof v === 'string' ? v : null;
    }

    /** Translate a UI string from script code. Returns English when no translation exists. */
    function t(english) {
        const v = lookup(english);
        return v === null ? english : v;
    }

    function hasDirectText(el) {
        for (const n of el.childNodes) {
            if (n.nodeType === 3 && /\S/.test(n.data)) return true;
        }
        return false;
    }

    function skip(el) {
        return SKIP_TAGS.has(el.tagName) ||
            el.hasAttribute('data-i18n-skip') ||
            el.getAttribute('translate') === 'no';
    }

    function translateAttrs(el) {
        if (el.hasAttribute('data-i18n-skip-attrs')) return;
        let state = attrState.get(el);
        for (const name of ATTRS) {
            if (!el.hasAttribute(name)) continue;
            const cur = el.getAttribute(name);
            if (!/[A-Za-z]/.test(cur) && !(state && state[name])) continue;
            if (!state) { state = {}; attrState.set(el, state); }
            let s = state[name];
            if (!s || cur !== s.applied) s = state[name] = { orig: cur, applied: cur };
            const next = lookup(s.orig) ?? s.orig;
            if (next !== cur) el.setAttribute(name, next);
            s.applied = next;
        }
    }

    // Element whose text sits next to an icon/image: translate its own text nodes only.
    function translateTextNodes(el) {
        for (const n of el.childNodes) {
            if (n.nodeType !== 3 || !/\S/.test(n.data)) continue;
            let s = nodeState.get(n);
            if (!s || n.data !== s.applied) { s = { orig: n.data, applied: n.data }; nodeState.set(n, s); }
            const tr = lookup(s.orig);
            let next = s.orig;
            if (tr !== null) {
                const lead = s.orig.match(/^\s*/)[0];
                const trail = s.orig.match(/\s*$/)[0];
                next = lead + tr + trail;
            }
            if (n.data !== next) n.data = next;
            s.applied = next;
        }
    }

    // Element made of text (+ inline markup such as <strong>, <em>, <a>): translate as a whole.
    function translateBlock(el) {
        let s = elState.get(el);
        if (!s || el.innerHTML !== s.applied) {
            s = { text: norm(el.textContent), html: el.innerHTML, applied: el.innerHTML };
            elState.set(el, s);
        }
        const tr = lookup(s.text);
        if (tr === null) {
            if (el.innerHTML !== s.html) el.innerHTML = s.html;
        } else if (/[<&]/.test(tr)) {
            el.innerHTML = tr;
        } else {
            el.textContent = tr;
        }
        s.applied = el.innerHTML;
    }

    function walk(el) {
        if (skip(el)) return;
        translateAttrs(el);
        if (hasDirectText(el)) {
            if (el.querySelector(EMBED_SELECTOR)) {
                translateTextNodes(el);
            } else {
                translateBlock(el);
                return;
            }
        }
        for (const child of el.children) walk(child);
    }

    function updateSwitcher() {
        document.querySelectorAll('.lang-switch [data-lang]').forEach(btn => {
            const on = btn.dataset.lang === current;
            btn.classList.toggle('active', on);
            if (on) btn.setAttribute('aria-current', 'true');
            else btn.removeAttribute('aria-current');
        });
    }

    const loading = {};
    function loadLocale(lang) {
        if (lang === 'en' || LOCALES[lang]) return Promise.resolve();
        if (!loading[lang]) {
            loading[lang] = new Promise(resolve => {
                const s = document.createElement('script');
                s.src = localeUrl(lang);
                s.onload = resolve;
                s.onerror = () => { console.warn('[i18n] could not load', s.src); resolve(); };
                document.head.appendChild(s);
            });
        }
        return loading[lang];
    }

    function apply() {
        if (STATIC_LANG) return; // already translated at build time
        document.documentElement.lang = HTML_LANG[current];
        if (titleOrig === null) titleOrig = document.title;
        document.title = lookup(titleOrig) ?? titleOrig;
        walk(document.body);
        updateSwitcher();
    }

    async function setLanguage(lang) {
        if (!SUPPORTED.includes(lang)) lang = 'en';
        await loadLocale(lang);
        current = lang;
        apply();
        document.dispatchEvent(new CustomEvent('i18nchange', { detail: { lang } }));
    }

    window.I18N = {
        t,
        setLanguage,
        get lang() { return current; },
        /** Re-translate a subtree after inserting English content into it. */
        refresh(root) { if (current !== 'en') walk(root || document.body); }
    };

    /** The section being read, so switching language returns to the same place. */
    function currentHash() {
        let id = '';
        document.querySelectorAll('section[id]').forEach(s => {
            if (s.getBoundingClientRect().top <= innerHeight * 0.4) id = s.id;
        });
        return id && scrollY > 200 ? '#' + id : '';
    }

    document.addEventListener('click', e => {
        const link = e.target.closest && e.target.closest('.lang-switch a[data-lang]');
        if (!link) return;
        try { localStorage.setItem('lang', link.dataset.lang); } catch (err) { /* storage blocked */ }
        link.hash = currentHash();
    });

    setLanguage(STATIC_LANG || 'en');
})();
