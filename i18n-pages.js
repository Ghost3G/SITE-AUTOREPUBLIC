/**
 * Application des traductions par page
 */
window.I18N_PAGES = {
    applyCommon(t, setText, setHtml) {
        document.querySelectorAll('.hero-slider .slide-buttons .btn-primary > span:first-child').forEach((el) => setText(el, t('cta.takeWheel')));
        document.querySelectorAll('.hero-slider .slide-buttons .btn-secondary > span:first-child').forEach((el) => setText(el, t('cta.inquire')));
    },

    'index.html'(t, setText, setHtml) {
        const slideKeys = Array.from({ length: 22 }, (_, i) => `s${i + 1}`);
        document.querySelectorAll('.hero-slider .slide').forEach((slide, i) => {
            const k = slideKeys[i];
            if (!k) return;
            setText(slide.querySelector('.slide-badge span'), t(`home.${k}.badge`));
            setHtml(slide.querySelector('.slide-title'), t(`home.${k}.title`));
            setText(slide.querySelector('.slide-description'), t(`home.${k}.desc`));
            slide.querySelectorAll('.feature-tag').forEach((tag, j) => setText(tag, t(`home.${k}.t${j + 1}`)));
        });

        const editorial = document.querySelector('.editorial-intro');
        if (editorial) {
            setText(editorial.querySelector('.section-badge span'), t('home.editorial.badge'));
            setText(editorial.querySelector('h2'), t('home.editorial.title'));
            const desc = editorial.querySelector('.editorial-text > p');
            if (desc) setText(desc, t('home.editorial.desc'));
            const cta = editorial.querySelector('.btn');
            if (cta) setText(cta, t('home.editorial.cta'));
            const years = editorial.querySelector('.experience-badge .text');
            if (years) setHtml(years, t('home.editorial.years'));
        }

        const arrivals = document.querySelector('.recent-arrivals-section');
        if (arrivals) {
            setText(arrivals.querySelector('.section-badge span'), t('home.arrivals.badge'));
            setText(arrivals.querySelector('h2'), t('home.arrivals.title'));
            setText(arrivals.querySelector('.section-header p, p.section-subtitle'), t('home.arrivals.desc'));
            const btn = arrivals.querySelector('.section-cta .btn-primary');
            if (btn) setText(btn, t('cta.catalog'));
        }

        const featured = document.querySelector('.featured-vehicles-section');
        if (featured) {
            setText(featured.querySelector('.section-badge span'), t('home.featured.badge'));
            setText(featured.querySelector('h2'), t('home.featured.title'));
            const explore = featured.querySelector('.btn-outline');
            if (explore) setText(explore, t('cta.exploreShowroom'));
            featured.querySelectorAll('.consult-link').forEach((a) => setText(a, t('cta.viewSheet')));
        }

        const trust = document.querySelector('.trust-section');
        if (trust) {
            const labels = trust.querySelectorAll('.trust-badge span');
            const keys = ['home.trust.vehicles', 'home.trust.iso', 'home.trust.years', 'home.trust.support'];
            labels.forEach((el, i) => { if (keys[i]) setText(el, t(keys[i])); });
        }

        const services = document.querySelector('.services-dark-section');
        if (services) {
            setText(services.querySelector('.section-badge span'), t('home.services.badge'));
            setText(services.querySelector('h2'), t('home.services.title'));
            const cards = services.querySelectorAll('.service-portrait-card');
            if (cards[0]) { setText(cards[0].querySelector('h3'), t('home.services.s1.title')); setText(cards[0].querySelector('p'), t('home.services.s1.desc')); }
            if (cards[1]) { setText(cards[1].querySelector('h3'), t('home.services.s2.title')); setText(cards[1].querySelector('p'), t('home.services.s2.desc')); }
            if (cards[2]) { setText(cards[2].querySelector('h3'), t('home.services.s3.title')); setText(cards[2].querySelector('p'), t('home.services.s3.desc')); }
            const sbtn = services.querySelector('.services-cta-bottom .btn');
            if (sbtn) setText(sbtn, t('cta.exploreServices'));
        }

        const why = document.querySelector('.why-choose-us-section');
        if (why) {
            setText(why.querySelector('.section-badge span'), t('home.why.badge'));
            setText(why.querySelector('.why-header h2, h2'), t('home.why.title'));
            const items = why.querySelectorAll('.reason-item');
            if (items[0]) { setText(items[0].querySelector('h3'), t('home.why.r1.title')); setText(items[0].querySelector('p'), t('home.why.r1.desc')); }
            if (items[1]) { setText(items[1].querySelector('h3'), t('home.why.r2.title')); setText(items[1].querySelector('p'), t('home.why.r2.desc')); }
            if (items[2]) { setText(items[2].querySelector('h3'), t('home.why.r3.title')); setText(items[2].querySelector('p'), t('home.why.r3.desc')); }
        }

        const testi = document.querySelector('.testimonials-home');
        if (testi) {
            setText(testi.querySelector('.section-badge span'), t('home.testimonials.badge'));
            setText(testi.querySelector('h2'), t('home.testimonials.title'));
            setText(testi.querySelector('.section-header p'), t('home.testimonials.desc'));
        }

        const pcta = document.querySelector('.parallax-cta');
        if (pcta) {
            setText(pcta.querySelector('h2'), t('home.cta.title'));
            setHtml(pcta.querySelector('p'), t('home.cta.desc'));
            const btns = pcta.querySelectorAll('.cta-actions .btn');
            if (btns[0]) setText(btns[0], t('cta.privateMeeting'));
            if (btns[1]) setText(btns[1], t('cta.exploreCatalog'));
        }
    },

    'vehicules.html'(t, setText, setHtml) {
        const hero = document.querySelector('.page-hero');
        if (hero) {
            setText(hero.querySelector('.section-badge span'), t('veh.hero.badge'));
            setHtml(hero.querySelector('.page-title'), t('veh.hero.title'));
            setText(hero.querySelector('.page-subtitle'), t('veh.hero.desc'));
        }
        const catalog = document.querySelector('.vehicles');
        if (catalog) {
            setText(catalog.querySelector('.section-badge span'), t('veh.catalog.badge'));
            setText(catalog.querySelector('.section-header h2'), t('veh.catalog.title'));
            setText(catalog.querySelector('.section-header p'), t('veh.catalog.desc'));
        }
        const filters = document.querySelectorAll('.filter-btn[data-filter]');
        const fkeys = { all: 'filter.all', neuf: 'filter.new', occasion: 'filter.used', location: 'filter.rental' };
        filters.forEach((btn) => setText(btn, t(fkeys[btn.dataset.filter] || 'filter.all')));
        const search = document.getElementById('vehicle-search');
        if (search) search.placeholder = t('filter.search');
        const brandSel = document.getElementById('vehicle-brand-filter');
        if (brandSel?.options[0]) brandSel.options[0].textContent = t('filter.brands');
        const sortSel = document.getElementById('vehicle-sort');
        if (sortSel) {
            const sk = ['filter.sort.default', 'filter.sort.featured', 'filter.sort.title', 'filter.sort.photos'];
            [...sortSel.options].forEach((opt, i) => { if (sk[i]) opt.textContent = t(sk[i]); });
        }
        const loadBtn = document.querySelector('#vehicles-load-more span');
        if (loadBtn) loadBtn.textContent = t('vehicle.viewMore');
        const brands = document.querySelector('.brands');
        if (brands) {
            setText(brands.querySelector('.section-badge span'), t('veh.brands.badge'));
            setText(brands.querySelector('.section-header h2'), t('veh.brands.title'));
            setText(brands.querySelector('.section-header p'), t('veh.brands.desc'));
        }
    },

    'apropos.html'(t, setText, setHtml) {
        setText(document.querySelector('.about-page-hero__badge span'), t('about.hero.badge'));
        setHtml(document.querySelector('.about-page-hero__title'), t('about.hero.title'));
        setText(document.querySelector('.about-page-hero__subtitle'), t('about.hero.desc'));
        const blocks = document.querySelectorAll('.about-text-block');
        if (blocks[0]) {
            setText(blocks[0].querySelector('.about-kicker'), t('about.s1.kicker'));
            setText(blocks[0].querySelector('.about-title'), t('about.s1.title'));
            setText(blocks[0].querySelector('.about-description'), t('about.s1.desc'));
            setText(blocks[0].querySelector('.about-highlight strong'), t('about.s1.highlight'));
            setText(blocks[0].querySelector('.about-highlight span'), t('about.s1.highlightDesc'));
        }
        if (blocks[1]) {
            setText(blocks[1].querySelector('.about-kicker'), t('about.s3.kicker'));
            setText(blocks[1].querySelector('.about-title'), t('about.s3.title'));
            setText(blocks[1].querySelector('.about-description'), t('about.s3.desc'));
            blocks[1].querySelectorAll('.about-btn').forEach((b) => setText(b, t('cta.learnMore')));
        }
        if (blocks[2]) {
            setText(blocks[2].querySelector('.about-kicker'), t('about.s2.kicker'));
            setText(blocks[2].querySelector('.about-title'), t('about.s2.title'));
            setText(blocks[2].querySelector('.about-description'), t('about.s2.desc'));
            blocks[2].querySelectorAll('.about-btn').forEach((b) => setText(b, t('cta.learnMore')));
        }
    },

    'contact.html'(t, setText, setHtml) {
        const hero = document.querySelector('.contact-hero');
        if (hero) {
            setText(hero.querySelector('.section-badge span'), t('contact.hero.badge'));
            setHtml(hero.querySelector('.hero-title'), t('contact.hero.title'));
            setText(hero.querySelector('.hero-subtitle'), t('contact.hero.desc'));
            const hbtns = hero.querySelectorAll('.hero-actions .btn');
            if (hbtns[0]) setText(hbtns[0], t('contact.hero.btn1'));
            if (hbtns[1]) setText(hbtns[1], t('contact.hero.btn2'));
        }
        setText(document.querySelector('.section-title-modern .title-text'), t('contact.section.title'));
        setText(document.querySelector('.section-subtitle-modern'), t('contact.section.desc'));
        setText(document.querySelector('.form-header h3'), t('contact.form.title'));
        setText(document.querySelector('.form-header p'), t('contact.form.desc'));
        const submit = document.querySelector('.submit-btn-modern .btn-text');
        if (submit) setText(submit, t('contact.form.submit'));
    },

    'services.html'(t, setText, setHtml) {
        const hero = document.querySelector('.services-hero');
        if (!hero) return;
        setText(hero.querySelector('.services-hero__eyebrow'), t('services.hero.eyebrow'));
        setText(hero.querySelector('.services-hero__badge span'), t('services.hero.badge'));
        setHtml(hero.querySelector('.services-hero__title'), t('services.hero.title'));
        setText(hero.querySelector('.services-hero__subtitle'), t('services.hero.desc'));
        const btns = hero.querySelectorAll('.services-hero__actions .btn');
        if (btns[0]) setText(btns[0], t('services.hero.btn1'));
        if (btns[1]) setText(btns[1], t('services.hero.btn2'));
        const labels = hero.querySelectorAll('.stat-label');
        if (labels[0]) setText(labels[0], t('services.stat1'));
        if (labels[1]) setText(labels[1], t('services.stat2'));
        if (labels[2]) setText(labels[2], t('services.stat3'));
    },

    'garage.html'(t, setText, setHtml) {
        const hero = document.querySelector('.parallax-cta');
        if (!hero) return;
        setText(hero.querySelector('.section-badge span'), t('garage.hero.badge'));
        setHtml(hero.querySelector('.parallax-container h1'), t('garage.hero.title'));
        setText(hero.querySelector('.parallax-container > p'), t('garage.hero.desc'));
    },

    'reservation.html'(t, setText, setHtml) {
        const hero = document.querySelector('.parallax-cta');
        if (hero) {
            setText(hero.querySelector('.section-badge span'), t('res.hero.badge'));
            setHtml(hero.querySelector('h1'), t('res.hero.title'));
            setText(hero.querySelector('.parallax-container > p, p'), t('res.hero.desc'));
            const cta = document.getElementById('scrollToForm');
            if (cta) setText(cta, t('res.hero.cta'));
        }
        const prev = document.getElementById('prevBtn');
        const next = document.getElementById('nextBtn');
        const submit = document.getElementById('submitBtn');
        if (prev) setText(prev, t('cta.prev'));
        if (next) setText(next, t('cta.next'));
        if (submit) setText(submit, t('cta.confirm'));
    },

    '404.html'(t, setText, setHtml) {
        setText(document.querySelector('.error-page__content h1'), t('404.title'));
        setText(document.querySelector('.error-page__content p'), t('404.desc'));
        const btns = document.querySelectorAll('.error-page__actions .btn');
        if (btns[0]) setText(btns[0], t('404.home'));
        if (btns[1]) setText(btns[1], t('404.vehicles'));
    }
};
