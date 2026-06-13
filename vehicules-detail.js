/**
 * Fiche véhicule — modale avec galerie photo
 */
(function () {
    const U = window.VehicleUtils;
    if (!U) return;

    class VehicleDetailModal {
        constructor() {
            this.catalog = U.enrichCatalog(window.VEHICLE_CATALOG || []);
            this.current = null;
            this.photoIndex = 0;
            this.lang = localStorage.getItem('ar-lang') || 'fr';
            this.build();
            this.bindGlobal();
            this.checkDeepLink();
        }

        build() {
            const el = document.createElement('div');
            el.className = 'vehicle-modal';
            el.id = 'vehicle-modal';
            el.setAttribute('role', 'dialog');
            el.setAttribute('aria-modal', 'true');
            el.setAttribute('aria-hidden', 'true');
            el.innerHTML = `
                <div class="vehicle-modal__backdrop" data-close></div>
                <div class="vehicle-modal__panel">
                    <button class="vehicle-modal__close" type="button" aria-label="Fermer" data-close>
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="vehicle-modal__gallery">
                        <button class="vehicle-modal__nav prev" type="button" aria-label="Photo précédente"><i class="fas fa-chevron-left"></i></button>
                        <img class="vehicle-modal__img" src="" alt="" decoding="async">
                        <button class="vehicle-modal__nav next" type="button" aria-label="Photo suivante"><i class="fas fa-chevron-right"></i></button>
                        <div class="vehicle-modal__thumbs"></div>
                    </div>
                    <div class="vehicle-modal__body">
                        <span class="vehicle-modal__badge"></span>
                        <h2 class="vehicle-modal__title"></h2>
                        <p class="vehicle-modal__brand"></p>
                        <p class="vehicle-modal__specs"></p>
                        <div class="vehicle-modal__actions">
                            <a class="btn btn-primary vehicle-modal__wa" href="#" target="_blank" rel="noopener noreferrer">
                                <i class="fab fa-whatsapp"></i> <span data-i18n="vehicle.whatsapp">WhatsApp</span>
                            </a>
                            <a class="btn btn-outline vehicle-modal__reserve" href="#">
                                <i class="fas fa-calendar-check"></i> <span data-i18n="vehicle.reserve">Réserver</span>
                            </a>
                            <a class="btn btn-outline vehicle-modal__contact" href="contact.html">
                                <i class="fas fa-envelope"></i> <span data-i18n="vehicle.contact">Demander un essai</span>
                            </a>
                        </div>
                    </div>
                </div>`;
            document.body.appendChild(el);
            this.el = el;
            this.img = el.querySelector('.vehicle-modal__img');
            this.thumbs = el.querySelector('.vehicle-modal__thumbs');
            el.querySelectorAll('[data-close]').forEach((n) => n.addEventListener('click', () => this.close()));
            el.querySelector('.vehicle-modal__nav.prev').addEventListener('click', () => this.prevPhoto());
            el.querySelector('.vehicle-modal__nav.next').addEventListener('click', () => this.nextPhoto());
            document.addEventListener('keydown', (e) => {
                if (!this.el.classList.contains('is-open')) return;
                if (e.key === 'Escape') this.close();
                if (e.key === 'ArrowLeft') this.prevPhoto();
                if (e.key === 'ArrowRight') this.nextPhoto();
            });
        }

        bindGlobal() {
            window.openVehicleDetail = (id) => this.open(id);
        }

        checkDeepLink() {
            const param = U.parseDeepLink();
            if (!param) return;
            const byId = U.findById(this.catalog, param.startsWith('v-') ? param : `v-${param}`);
            const vehicle = byId || this.catalog.find((v) => v.title === param);
            if (vehicle) setTimeout(() => this.open(vehicle.id), 300);
        }

        open(id) {
            const vehicle = U.findById(this.catalog, id);
            if (!vehicle) return;
            this.current = vehicle;
            this.photoIndex = 0;
            this.render();
            this.el.classList.add('is-open');
            this.el.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            history.replaceState(null, '', `${location.pathname}?v=${vehicle.id}`);
        }

        close() {
            this.el.classList.remove('is-open');
            this.el.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            const params = new URLSearchParams(location.search);
            params.delete('v');
            params.delete('vehicle');
            const qs = params.toString();
            history.replaceState(null, '', location.pathname + (qs ? `?${qs}` : ''));
        }

        render() {
            const v = this.current;
            const labels = U.BADGE_LABELS;
            this.el.querySelector('.vehicle-modal__badge').textContent = labels[v.category] || 'DISPONIBLE';
            this.el.querySelector('.vehicle-modal__badge').className = `vehicle-modal__badge badge-${v.category || 'neuf'}`;
            this.el.querySelector('.vehicle-modal__title').textContent = v.title;
            this.el.querySelector('.vehicle-modal__brand').textContent = v.brand;
            this.el.querySelector('.vehicle-modal__specs').textContent = v.specs;
            this.el.querySelector('.vehicle-modal__wa').href = U.whatsappUrl(v, this.lang);
            this.el.querySelector('.vehicle-modal__reserve').href = U.reservationUrl(v);
            this.showPhoto(0);
            this.renderThumbs();
        }

        showPhoto(i) {
            const photos = this.current.photos || [this.current.cover];
            this.photoIndex = (i + photos.length) % photos.length;
            this.img.src = photos[this.photoIndex];
            this.img.alt = `${this.current.title} — photo ${this.photoIndex + 1}`;
            this.thumbs.querySelectorAll('.vehicle-modal__thumb').forEach((t, idx) => {
                t.classList.toggle('is-active', idx === this.photoIndex);
            });
        }

        renderThumbs() {
            const photos = this.current.photos || [this.current.cover];
            this.thumbs.innerHTML = photos.map((src, i) =>
                `<button type="button" class="vehicle-modal__thumb${i === 0 ? ' is-active' : ''}" data-idx="${i}">
                    <img src="${src}" alt="" loading="lazy" decoding="async">
                </button>`
            ).join('');
            this.thumbs.querySelectorAll('.vehicle-modal__thumb').forEach((btn) => {
                btn.addEventListener('click', () => this.showPhoto(parseInt(btn.dataset.idx, 10)));
            });
        }

        prevPhoto() { this.showPhoto(this.photoIndex - 1); }
        nextPhoto() { this.showPhoto(this.photoIndex + 1); }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => new VehicleDetailModal());
    } else {
        new VehicleDetailModal();
    }
})();
