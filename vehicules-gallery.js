/**
 * Galerie véhicules — filtres, recherche, tri, fiche détaillée
 */
(function () {
    const PAGE_SIZE = 9;
    const U = window.VehicleUtils;

    function badgeLabels() {
        const t = window.I18n?.t || ((k) => k);
        return { neuf: t('badge.neuf'), occasion: t('badge.occasion'), location: t('badge.location') };
    }

    class VehicleGallery {
        constructor() {
            this.grid = document.getElementById('vehicles-grid');
            this.loadBtn = document.getElementById('vehicles-load-more');
            this.counter = document.getElementById('vehicles-counter');
            this.searchInput = document.getElementById('vehicle-search');
            this.sortSelect = document.getElementById('vehicle-sort');
            this.brandFilter = document.getElementById('vehicle-brand-filter');
            this.catalog = U ? U.enrichCatalog(window.VEHICLE_CATALOG || []) : (window.VEHICLE_CATALOG || []);
            this.filtered = [...this.catalog];
            this.rendered = 0;
            this.activeFilter = 'all';
            this.activeBrand = 'all';
            this.sortBy = 'default';
            this.lang = localStorage.getItem('ar-lang') || 'fr';

            if (!this.grid || this.catalog.length === 0) return;
            window.VehicleGalleryInstance = this;
            this.buildBrandFilter();
            this.bindFilters();
            this.bindSearch();
            this.bindSort();
            this.bindLoadMore();
            this.applyAll();
            document.addEventListener('lang-changed', () => {
                this.lang = window.I18n?.getLang() || 'fr';
                this.grid.innerHTML = '';
                this.rendered = 0;
                this.applyAll();
            });
        }

        buildBrandFilter() {
            if (!this.brandFilter) return;
            const brands = [...new Set(this.catalog.map((v) => v.brand))].sort();
            brands.forEach((brand) => {
                const opt = document.createElement('option');
                opt.value = U.brandSlug(brand);
                opt.textContent = brand;
                this.brandFilter.appendChild(opt);
            });
        }

        bindFilters() {
            document.querySelectorAll('.filter-btn[data-filter]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    document.querySelectorAll('.filter-btn[data-filter]').forEach((b) => b.classList.remove('active'));
                    btn.classList.add('active');
                    this.activeFilter = btn.dataset.filter || 'all';
                    this.applyAll();
                });
            });
        }

        bindSearch() {
            if (!this.searchInput) return;
            let timer;
            this.searchInput.addEventListener('input', () => {
                clearTimeout(timer);
                timer = setTimeout(() => this.applyAll(), 250);
            });
        }

        bindSort() {
            if (!this.sortSelect) return;
            this.sortSelect.addEventListener('change', () => {
                this.sortBy = this.sortSelect.value;
                this.applyAll();
            });
        }

        bindLoadMore() {
            if (!this.loadBtn) return;
            this.loadBtn.addEventListener('click', () => this.renderNext(PAGE_SIZE));
        }

        applyAll() {
            const q = (this.searchInput?.value || '').trim().toLowerCase();
            this.activeBrand = this.brandFilter?.value || this.activeBrand || 'all';

            this.filtered = this.catalog.filter((v) => {
                if (this.activeFilter !== 'all' && v.category !== this.activeFilter) return false;
                if (this.activeBrand !== 'all' && v.brandSlug !== this.activeBrand) return false;
                if (q && !`${v.title} ${v.specs} ${v.brand}`.toLowerCase().includes(q)) return false;
                return true;
            });

            this.sortFiltered();
            this.grid.innerHTML = '';
            this.rendered = 0;
            this.renderNext(PAGE_SIZE);
        }

        sortFiltered() {
            if (this.sortBy === 'title') {
                this.filtered.sort((a, b) => a.title.localeCompare(b.title, 'fr'));
            } else if (this.sortBy === 'photos') {
                this.filtered.sort((a, b) => (b.photos?.length || 0) - (a.photos?.length || 0));
            } else if (this.sortBy === 'featured') {
                this.filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
            }
        }

        renderNext(count) {
            const slice = this.filtered.slice(this.rendered, this.rendered + count);
            const frag = document.createDocumentFragment();
            slice.forEach((vehicle) => frag.appendChild(this.createCard(vehicle)));
            this.grid.appendChild(frag);
            this.rendered += slice.length;
            this.updateUI();
        }

        createCard(vehicle) {
            const card = document.createElement('article');
            card.className = 'vehicle-card';
            card.dataset.category = vehicle.category;
            card.dataset.id = vehicle.id;

            const BADGE_LABELS = badgeLabels();
            const t = window.I18n?.t || ((k) => k);
            const badgeClass = vehicle.category !== 'neuf' ? ` ${vehicle.category}` : '';
            const photoCount = vehicle.photos?.length || 1;
            const photosBadge = photoCount > 1
                ? `<span class="vehicle-photos-count"><i class="fas fa-images"></i> ${photoCount}</span>`
                : '';
            const waUrl = U.whatsappUrl(vehicle, this.lang);

            card.innerHTML = `
                <div class="vehicle-image has-image vehicle-card__open" role="button" tabindex="0" aria-label="Voir ${vehicle.title}">
                    <img src="${vehicle.cover}" alt="${vehicle.title} - AUTOREPUBLIC" loading="lazy" decoding="async" width="400" height="267">
                    <div class="vehicle-badge${badgeClass}">${BADGE_LABELS[vehicle.category] || 'DISPONIBLE'}</div>
                    ${photosBadge}
                </div>
                <div class="vehicle-info">
                    <p class="vehicle-brand-tag">${vehicle.brand}</p>
                    <h3>${vehicle.title}</h3>
                    <p class="vehicle-specs">${vehicle.specs}</p>
                    <div class="vehicle-card-actions">
                        <button type="button" class="btn btn-primary btn-sm vehicle-card__open">${t('vehicle.viewSheet')}</button>
                        <a href="${waUrl}" class="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer">
                            <i class="fab fa-whatsapp"></i>
                        </a>
                    </div>
                </div>`;

            card.querySelectorAll('.vehicle-card__open').forEach((node) => {
                const open = () => window.openVehicleDetail?.(vehicle.id);
                node.addEventListener('click', open);
                node.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
            });

            return card;
        }

        updateUI() {
            const total = this.filtered.length;
            const shown = Math.min(this.rendered, total);
            if (this.counter) {
                const t = window.I18n?.t || ((k) => k);
                const tpl = t('counter');
                const s = total > 1 ? 's' : '';
                this.counter.textContent = tpl
                    .replace('{shown}', shown).replace('{total}', total)
                    .replace(/\{s\}/g, s);
            }
            if (this.loadBtn) {
                const remaining = total - this.rendered;
                this.loadBtn.style.display = remaining > 0 ? 'inline-flex' : 'none';
                const span = this.loadBtn.querySelector('span');
                if (span) {
                    span.textContent = remaining > PAGE_SIZE
                        ? `Voir ${PAGE_SIZE} véhicules de plus`
                        : `Voir ${remaining} véhicule${remaining > 1 ? 's' : ''} de plus`;
                }
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => new VehicleGallery());
    } else {
        new VehicleGallery();
    }
})();
