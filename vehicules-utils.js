/**
 * Utilitaires catalogue véhicules
 */
window.VehicleUtils = (function () {
    const BRAND_PREFIXES = [
        'Mercedes-AMG', 'Mercedes-Benz', 'Range Rover', 'Land Rover',
        'Toyota', 'Nissan', 'Lexus', 'Ford', 'Jaguar', 'Cadillac',
        'Infiniti', 'Hyundai', 'Rivian', 'Renault', 'BMW', 'Porsche', 'Audi'
    ];

    const BADGE_LABELS = { neuf: 'NEUF', occasion: 'OCCASION', location: 'LOCATION' };

    function extractBrand(title) {
        if (!title) return 'Autre';
        for (const prefix of BRAND_PREFIXES) {
            if (title.startsWith(prefix)) return prefix;
        }
        if (title.startsWith('Auto Republic')) return 'AutoRepublic';
        return title.split(' ')[0];
    }

    function brandSlug(brand) {
        const map = {
            'Mercedes-AMG': 'mercedes-amg',
            'Mercedes-Benz': 'mercedes-amg',
            'Mercedes': 'mercedes-amg',
            'Range Rover': 'range-rover'
        };
        if (map[brand]) return map[brand];
        return brand.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    }

    function enrichVehicle(vehicle) {
        const brand = vehicle.brand || extractBrand(vehicle.title);
        return { ...vehicle, brand, brandSlug: brandSlug(brand) };
    }

    function enrichCatalog(catalog) {
        return (catalog || []).map(enrichVehicle);
    }

    function whatsappUrl(vehicle, lang) {
        const cfg = window.SITE_CONFIG || {};
        const num = cfg.whatsapp || '243990288880';
        const isEn = lang === 'en';
        const msg = isEn
            ? `Hello AutoRepublic, I'm interested in the ${vehicle.title} (${vehicle.specs}). Could you provide more information?`
            : `Bonjour AutoRepublic, je suis intéressé(e) par le ${vehicle.title} (${vehicle.specs}). Pouvez-vous me donner plus d'informations ?`;
        return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
    }

    function reservationUrl(vehicle) {
        const params = new URLSearchParams({
            vehicle: vehicle.title,
            category: vehicle.category || ''
        });
        return `reservation.html?${params.toString()}`;
    }

    function findById(catalog, id) {
        return catalog.find((v) => v.id === id);
    }

    function parseDeepLink() {
        const params = new URLSearchParams(location.search);
        return params.get('v') || params.get('vehicle');
    }

    return {
        BRAND_PREFIXES,
        BADGE_LABELS,
        extractBrand,
        brandSlug,
        enrichVehicle,
        enrichCatalog,
        whatsappUrl,
        reservationUrl,
        findById,
        parseDeepLink
    };
})();
