/**
 * Sections dynamiques page d'accueil : arrivages récents
 */
(function () {
    const U = window.VehicleUtils;

    function renderRecentArrivals() {
        const grid = document.getElementById('recent-arrivals-grid');
        if (!grid || !window.VEHICLE_CATALOG) return;

        const catalog = U ? U.enrichCatalog(window.VEHICLE_CATALOG) : window.VEHICLE_CATALOG;
        const items = [...catalog]
            .filter((v) => v.featured)
            .concat(catalog.filter((v) => !v.featured))
            .slice(0, 6);

        const lang = window.I18n?.getLang?.() || localStorage.getItem('ar-lang') || 'fr';
        const t = window.I18n?.t || ((k) => k);

        grid.innerHTML = items.map((v) => `
            <article class="recent-arrival-card">
                <a href="vehicules.html?v=${v.id}" class="recent-arrival-card__img">
                    <img src="${v.cover}" alt="${v.title}" loading="lazy" decoding="async">
                    <span class="recent-arrival-card__badge">${(U?.BADGE_LABELS || {})[v.category] || v.category}</span>
                </a>
                <div class="recent-arrival-card__body">
                    <span class="recent-arrival-card__brand">${v.brand || ''}</span>
                    <h3><a href="vehicules.html?v=${v.id}">${v.title}</a></h3>
                    <p>${v.specs}</p>
                    <div class="recent-arrival-card__actions">
                        <a href="vehicules.html?v=${v.id}" class="btn btn-outline btn-sm">${t('vehicle.viewSheet')}</a>
                        <a href="${U ? U.whatsappUrl(v, lang) : '#'}" class="btn btn-outline btn-sm btn-whatsapp-icon" target="_blank" rel="noopener noreferrer" aria-label="${t('vehicle.whatsapp')}">
                            <i class="fab fa-whatsapp"></i>
                        </a>
                    </div>
                </div>
            </article>`).join('');
    }

    function init() {
        renderRecentArrivals();
        document.addEventListener('lang-changed', renderRecentArrivals);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
