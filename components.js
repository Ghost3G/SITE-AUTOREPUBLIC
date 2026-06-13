/**
 * Composants réutilisables pour AUTOREPUBLIC
 */

const LOGO_MARKUP = `
<img
    src="logo-officiel/logo.png"
    alt="Auto Republic"
    class="logo-img"
    loading="eager"
    onerror="this.onerror=null; this.src='logo-officiel/logo.jpg';"
/>`;

const LOGO_MARKUP_SMALL = `
<img
    src="logo-officiel/logoblanc.png"
    alt="Auto Republic"
    class="logo-img-small"
    loading="lazy"
    onerror="this.onerror=null; this.src='logo-officiel/logo.png';"
/>`;

const NAV_ITEMS = [
    { href: 'index.html', text: 'Accueil', page: 'accueil', i18n: 'nav.home' },
    { href: 'apropos.html', text: 'À propos', page: 'apropos', i18n: 'nav.about' },
    { href: 'vehicules.html', text: 'Véhicules', page: 'vehicules', i18n: 'nav.vehicles' },
    { href: 'services.html', text: 'Services', page: 'services', i18n: 'nav.services' },
    { href: 'garage.html', text: 'Garage', page: 'garage', i18n: 'nav.garage' },
    { href: 'reservation.html', text: 'Réservation', page: 'reservation', i18n: 'nav.reservation' },
    { href: 'contact.html', text: 'Contact', page: 'contact', i18n: 'nav.contact' }
];

function getSocial() {
    return (window.SITE_CONFIG && window.SITE_CONFIG.social) || {
        facebook: 'https://www.facebook.com/autorepublicrdc',
        instagram: 'https://www.instagram.com/autorepublicrdc',
        whatsapp: 'https://wa.me/243990288880',
        linkedin: 'https://www.linkedin.com/company/autorepublic'
    };
}

function isHomePage() {
    const file = (window.location.pathname.split('/').pop() || 'index.html');
    return !file || file === 'index.html';
}

function generateNavigation(activePage = '') {
    const currentPage = activePage || getCurrentPage();
    const social = getSocial();
    const immersiveClass = isHomePage() ? ' navbar--immersive' : '';

    return `
    <nav class="navbar notranslate${immersiveClass}" aria-label="Navigation principale" translate="no">
        <div class="nav-container">
            <div class="nav-brand-cluster">
                <a href="index.html" class="logo-container" aria-label="Retour à l'accueil">
                    <div class="logo-ar">${LOGO_MARKUP}</div>
                </a>
            </div>
            <div class="nav-menu" id="nav-menu">
                <div class="nav-menu-header">
                    <span class="nav-menu-kicker">AUTOREPUBLIC</span>
                    <p data-i18n="nav.menu.desc">Une navigation premium, pensée pour guider rapidement vers chaque univers.</p>
                </div>
                ${NAV_ITEMS.map(item => `
                    <a href="${item.href}" class="nav-link notranslate ${currentPage === item.page ? 'active' : ''}"
                       ${item.page ? `data-page="${item.page}"` : ''} translate="no">
                        <span data-i18n="${item.i18n}">${item.text}</span>
                    </a>
                `).join('')}
                <div class="nav-mobile-actions">
                    <div class="nav-lang-slot nav-lang-slot--mobile" id="nav-lang-slot-mobile"></div>
                    <a href="${social.whatsapp}" class="nav-contact-pill" target="_blank" rel="noopener noreferrer">
                        <i class="fab fa-whatsapp"></i>
                        <span data-i18n="nav.whatsapp">Conciergerie WhatsApp</span>
                    </a>
                    <a href="reservation.html" class="nav-reserve-btn">
                        <span data-i18n="nav.reserve">Réserver</span>
                        <i class="fas fa-arrow-up-right-from-square"></i>
                    </a>
                </div>
            </div>
            <div class="nav-actions">
                <div class="nav-lang-slot" id="nav-lang-slot"></div>
                <a href="${social.whatsapp}" class="nav-contact-pill nav-contact-pill--icon" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="Conciergerie WhatsApp">
                    <i class="fab fa-whatsapp"></i>
                </a>
                <a href="reservation.html" class="nav-reserve-btn">
                    <span data-i18n="nav.reserve">Réserver</span>
                    <i class="fas fa-arrow-up-right-from-square"></i>
                </a>
            </div>
            <button class="nav-toggle" id="nav-toggle" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="nav-menu">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </button>
        </div>
    </nav>`;
}

function generateFooter() {
    const social = getSocial();
    const legal = (window.SITE_CONFIG && window.SITE_CONFIG.legal) || {};

    return `
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <div class="footer-logo">
                        <div class="logo-ar-small">${LOGO_MARKUP_SMALL}</div>
                    </div>
                    <p class="footer-slogan" data-i18n="footer.slogan">L'excellence automobile à votre service en RDC.</p>
                    <p data-i18n="footer.desc">Accompagnement premium, précis et digne des plus grandes concessions.</p>
                    <div class="social-links">
                        <a href="${social.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fab fa-facebook"></i></a>
                        <a href="${social.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                        <a href="${social.whatsapp}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                        <a href="${social.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>
                    </div>
                </div>
                <div class="footer-section">
                    <h4 data-i18n="footer.services">Services</h4>
                    <ul>
                        <li><a href="vehicules.html" data-i18n="footer.sale">Vente de véhicules</a></li>
                        <li><a href="services.html" data-i18n="footer.rental">Location</a></li>
                        <li><a href="garage.html" data-i18n="footer.garage">Garage</a></li>
                        <li><a href="services.html" data-i18n="footer.warranty">Garantie</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4 data-i18n="footer.info">Informations</h4>
                    <ul>
                        <li><a href="contact.html">Contact</a></li>
                        <li><a href="apropos.html">À propos</a></li>
                        <li><a href="mentions-legales.html" data-i18n="footer.legal">Mentions légales</a></li>
                        <li><a href="cgv.html" data-i18n="footer.cgv">CGV</a></li>
                        <li><a href="confidentialite.html" data-i18n="footer.privacy">Confidentialité</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4 data-i18n="footer.newsletter">Newsletter</h4>
                    <p data-i18n="footer.newsletter.desc">Recevez nos offres.</p>
                    <div class="newsletter">
                        <input type="email" placeholder="Votre email" aria-label="Email pour newsletter" data-i18n="footer.newsletter.placeholder">
                        <button type="submit" aria-label="S'abonner"><i class="fas fa-paper-plane"></i></button>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <div class="legal-info">
                    <p><strong>RCCM:</strong> ${legal.rccm || 'CD/KNG/RCCM/24-B-00915'}</p>
                    <p><strong>ID.NAT.:</strong> ${legal.idNat || '01-F4300-N56295F'}</p>
                    <p><strong>N° IMPOT:</strong> ${legal.impot || 'A220513H'}</p>
                </div>
                <p class="footer-rights">&copy; ${new Date().getFullYear()} AUTOREPUBLIC RDC. <span data-i18n="footer.rights">Tous droits réservés.</span></p>
            </div>
        </div>
    </footer>`;
}

function generateFloatingButtons() {
    const social = getSocial();
    return `
    <div class="floating-buttons">
        <a href="reservation.html" class="floating-btn reservation-btn" id="floatingReservation" aria-label="Réserver un véhicule">
            <i class="fas fa-calendar-check"></i>
            <span class="btn-tooltip" data-i18n="float.reserve">Réserver un véhicule</span>
        </a>
        <a href="${social.whatsapp}" class="floating-btn whatsapp-btn" id="floatingWhatsApp" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <i class="fab fa-whatsapp"></i>
            <span class="btn-tooltip" data-i18n="float.whatsapp">Nous contacter sur WhatsApp</span>
        </a>
    </div>`;
}

function getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop() || 'index.html';
    const pageMap = {
        'index.html': 'accueil',
        'apropos.html': 'apropos',
        'vehicules.html': 'vehicules',
        'services.html': 'services',
        'garage.html': 'garage',
        'reservation.html': 'reservation',
        'contact.html': 'contact',
        'mentions-legales.html': 'legal',
        'cgv.html': 'legal',
        'confidentialite.html': 'legal'
    };
    return pageMap[filename] || '';
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateNavigation, generateFooter, generateFloatingButtons, getCurrentPage };
}

if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        if (isHomePage()) document.body.classList.add('page-home');
        document.body.insertAdjacentHTML('afterbegin', generateNavigation());
        document.body.insertAdjacentHTML('beforeend', generateFooter());
        document.body.insertAdjacentHTML('beforeend', generateFloatingButtons());
        document.dispatchEvent(new CustomEvent('components-ready'));
        if (window.I18n) window.I18n.apply();
    });
}
