/**
 * Configuration centrale AutoRepublic
 * Modifiez l'email, l'URL du site et l'ID Google Analytics ici.
 */
window.SITE_CONFIG = {
    name: 'AUTOREPUBLIC',
    tagline: "L'excellence automobile à Kinshasa",
    siteUrl: 'https://www.autorepublic.cd',
    email: 'info@autorepublic.cd',
    phone: '+243 990 288 880',
    phoneRaw: '+243990288880',
    whatsapp: '243990288880',
    address: 'Croisement des avenues Haut Commandement et Dracena, Commune de la Gombe, Kinshasa, RD Congo',
    coordinates: { lat: -4.314473, lng: 15.286854 },
    legal: {
        rccm: 'CD/KNG/RCCM/24-B-00915',
        idNat: '01-F4300-N56295F',
        impot: 'A220513H'
    },
    forms: {
        contactEmail: 'info@autorepublic.cd'
    },
    analytics: {
        ga4: ''
    },
    slider: {
        intervalMs: 3000
    },
    social: {
        facebook: 'https://www.facebook.com/autorepublicrdc',
        instagram: 'https://www.instagram.com/autorepublicrdc',
        whatsapp: 'https://wa.me/243990288880',
        linkedin: 'https://www.linkedin.com/company/autorepublic'
    },
    fleetBrands: [
        { name: 'Toyota', slug: 'toyota', logo: 'images/marques/toyota.png', color: '#eb0a1e' },
        { name: 'Nissan', slug: 'nissan', logo: 'images/marques/nissan.png', color: '#c3002f' },
        { name: 'Mercedes', slug: 'mercedes', logo: 'images/marques/mercedes.png', color: '#00adef' },
        { name: 'Lexus', slug: 'lexus', logo: 'images/marques/lexus.png', color: '#9c9fa2' },
        { name: 'Ford', slug: 'ford', logo: 'images/marques/ford.png', color: '#003478' },
        { name: 'Range Rover', slug: 'range-rover', logo: 'images/marques/range-rover.svg', color: '#7c8a2d' },
        { name: 'Jaguar', slug: 'jaguar', logo: '', color: '#1c1c1c' },
        { name: 'Cadillac', slug: 'cadillac', logo: '', color: '#000000' },
        { name: 'Infiniti', slug: 'infiniti', logo: 'images/marques/infiniti.png', color: '#0c2340' },
        { name: 'Hyundai', slug: 'hyundai', logo: 'images/marques/hyundai.png', color: '#002c5f' },
        { name: 'Renault', slug: 'renault', logo: 'images/marques/renault.png', color: '#ffcc33' },
        { name: 'Rivian', slug: 'rivian', logo: '', color: '#1c453b' }
    ],
    pages: {
        'index.html': {
            title: 'AUTOREPUBLIC — Concession automobile premium à Kinshasa',
            description: 'Vente, location et garage de véhicules premium à Kinshasa. Toyota, Nissan, Mercedes-AMG, Lexus et plus. Conciergerie WhatsApp 24/7.',
            image: 'slider-images/lc300-header.jpg'
        },
        'vehicules.html': {
            title: 'Nos Véhicules — Catalogue AutoRepublic Kinshasa',
            description: 'Découvrez notre showroom : 70+ véhicules neufs, occasions certifiées et location prestige. Land Cruiser, Patrol, AMG G 63…',
            image: 'images/vehicules/web/img-1330.jpg'
        },
        'services.html': {
            title: 'Services — Vente, Location & Garantie | AUTOREPUBLIC',
            description: 'Acquisition, location prestige avec chauffeur, financement et garanties exclusives. Service certifié ISO 9001.',
            image: 'slider-images/2024-05-2025-toyota-landcruiser-prado-3.jpg'
        },
        'garage.html': {
            title: 'Garage Officiel — Entretien & Diagnostic | AUTOREPUBLIC',
            description: 'Atelier certifié : diagnostic électronique, entretien constructeur, carrosserie et pièces d\'origine à Kinshasa.',
            image: 'image-garage/specialiste-bipoc-dans-le-service-automobile-utilisant-des-outils-mecaniques-professionnels-pour-reparer-le-systeme-d-allumage-casse-specialiste-agree-dans-la-reparation-d-automobiles-de-garage-garantissant-des-performances-automobiles-opti.jpg'
        },
        'reservation.html': {
            title: 'Réservation VIP — Location Prestige | AUTOREPUBLIC',
            description: 'Réservez votre véhicule premium en ligne. Confirmation rapide par notre conciergerie automobile.',
            image: 'reservation-image/homme-beau-et-elegant-dans-un-salon-de-voiture.jpg'
        },
        'contact.html': {
            title: 'Contact — Conciergerie AutoRepublic Kinshasa',
            description: 'Contactez nos conseillers experts. Showroom Gombe, WhatsApp, téléphone et formulaire en ligne.',
            image: 'image-contact/elegante-femme-noire-dans-un-salon-de-l-automobile.jpg'
        },
        'apropos.html': {
            title: 'À propos — AutoRepublic RDC',
            description: 'AutoRepublic, référence automobile premium en RDC depuis plus de 10 ans. Excellence, transparence et service VIP.',
            image: 'slider-images/2024-05-2025-toyota-landcruiser-prado-3.jpg'
        },
        'mentions-legales.html': {
            title: 'Mentions légales — AUTOREPUBLIC',
            description: 'Informations légales et coordonnées de la société AUTOREPUBLIC RDC.',
            image: 'logo-officiel/logo.png'
        },
        'cgv.html': {
            title: 'Conditions Générales de Vente — AUTOREPUBLIC',
            description: 'CGV AutoRepublic : vente, location et services automobiles en République Démocratique du Congo.',
            image: 'logo-officiel/logo.png'
        },
        'confidentialite.html': {
            title: 'Politique de confidentialité — AUTOREPUBLIC',
            description: 'Protection de vos données personnelles chez AutoRepublic RDC.',
            image: 'logo-officiel/logo.png'
        },
        '404.html': {
            title: 'Page introuvable — AUTOREPUBLIC',
            description: 'La page demandée n\'existe pas. Retournez au showroom AutoRepublic.',
            image: 'logo-officiel/logo.png'
        }
    }
};
