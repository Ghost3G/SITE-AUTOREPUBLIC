/**
 * Internationalisation FR / EN — AutoRepublic
 */
(function () {
    const STRINGS = window.I18N_STRINGS || { fr: {}, en: {} };

    function getLang() {
        return localStorage.getItem('ar-lang') || 'fr';
    }

    function setLang(lang) {
        localStorage.setItem('ar-lang', lang);
        document.documentElement.lang = lang === 'en' ? 'en' : 'fr';
        apply();
        document.dispatchEvent(new CustomEvent('lang-changed', { detail: { lang } }));
    }

    function t(key) {
        const lang = getLang();
        return STRINGS[lang]?.[key] ?? STRINGS.fr?.[key] ?? key;
    }

    function setText(el, value) {
        if (el && value != null) el.textContent = value;
    }

    function setHtml(el, value) {
        if (el && value != null) el.innerHTML = value;
    }

    function applyDataAttributes() {
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.dataset.i18n;
            const val = t(key);
            if (el.tagName === 'INPUT' && (el.type === 'email' || el.type === 'search')) {
                el.placeholder = val;
            } else {
                el.textContent = val;
            }
        });
        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            el.innerHTML = t(el.dataset.i18nHtml);
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            el.placeholder = t(el.dataset.i18nPlaceholder);
        });
        document.querySelectorAll('[data-i18n-title]').forEach((el) => {
            el.title = t(el.dataset.i18nTitle);
        });
        document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            el.setAttribute('aria-label', t(el.dataset.i18nAria));
        });
    }

    function applyPage() {
        const file = (location.pathname.split('/').pop() || 'index.html');
        const pageFn = window.I18N_PAGES?.[file];
        if (typeof pageFn === 'function') {
            pageFn(t, setText, setHtml);
        }
        if (typeof window.I18N_PAGES?.applyCommon === 'function') {
            window.I18N_PAGES.applyCommon(t, setText, setHtml);
        }
    }

    function applyFooterExtras() {
        const menuDesc = document.querySelector('.nav-menu-header p');
        if (menuDesc) setText(menuDesc, t('nav.menu.desc'));
    }

    function apply() {
        applyDataAttributes();
        applyPage();
        applyFooterExtras();
        updateLangSwitchState();
        document.querySelectorAll('.lang-switch').forEach((wrap) => {
            wrap.setAttribute('aria-label', t('lang.label'));
        });
    }

    function buildLangSwitch(id) {
        const wrap = document.createElement('div');
        wrap.id = id;
        wrap.className = 'lang-switch notranslate';
        wrap.setAttribute('translate', 'no');
        wrap.setAttribute('role', 'group');
        wrap.setAttribute('aria-label', t('lang.label'));

        ['fr', 'en'].forEach((code) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'lang-switch__btn';
            btn.dataset.lang = code;
            btn.textContent = code.toUpperCase();
            btn.setAttribute('aria-pressed', getLang() === code ? 'true' : 'false');
            if (getLang() === code) btn.classList.add('is-active');
            btn.addEventListener('click', () => setLang(code));
            wrap.appendChild(btn);
        });
        return wrap;
    }

    function updateLangSwitchState() {
        document.querySelectorAll('.lang-switch').forEach((wrap) => {
            wrap.querySelectorAll('.lang-switch__btn').forEach((btn) => {
                const active = btn.dataset.lang === getLang();
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
        });
    }

    function injectToggle() {
        const desktopSlot = document.getElementById('nav-lang-slot');
        const mobileSlot = document.getElementById('nav-lang-slot-mobile');
        if (desktopSlot && !desktopSlot.querySelector('.lang-switch')) {
            desktopSlot.appendChild(buildLangSwitch('lang-toggle'));
        }
        if (mobileSlot && !mobileSlot.querySelector('.lang-switch')) {
            mobileSlot.appendChild(buildLangSwitch('lang-toggle-mobile'));
        }
    }

    function preventBrowserTranslate() {
        document.documentElement.classList.add('notranslate');
        document.documentElement.setAttribute('translate', 'no');
        if (!document.querySelector('meta[name="google"][content="notranslate"]')) {
            const meta = document.createElement('meta');
            meta.name = 'google';
            meta.content = 'notranslate';
            document.head.appendChild(meta);
        }
    }

    function init() {
        preventBrowserTranslate();
        document.documentElement.lang = getLang() === 'en' ? 'en' : 'fr';
        injectToggle();
        apply();
    }

    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(init, 80);
    });

    document.addEventListener('components-ready', () => {
        injectToggle();
        apply();
    });

    window.I18n = { t, getLang, setLang, apply };
})();
