/**
 * SEO : meta tags, Open Graph, Schema.org, Analytics
 */
(function () {
    const cfg = window.SITE_CONFIG || {};
    const filename = (location.pathname.split('/').pop() || 'index.html') || 'index.html';
    const page = (cfg.pages && cfg.pages[filename]) || cfg.pages?.['index.html'] || {};
    const siteUrl = (cfg.siteUrl || '').replace(/\/$/, '');
    const canonical = siteUrl ? `${siteUrl}/${filename === 'index.html' ? '' : filename}`.replace(/\/$/, '') || siteUrl : location.href;
    const title = page.title || `${cfg.name || 'AUTOREPUBLIC'} — Kinshasa`;
    const desc = page.description || cfg.tagline || '';
    const image = page.image ? (page.image.startsWith('http') ? page.image : `${siteUrl}/${page.image}`) : '';

    document.title = title;

    function setMeta(name, content, prop) {
        if (!content) return;
        const attr = prop ? 'property' : 'name';
        let el = document.querySelector(`meta[${attr}="${name}"]`);
        if (!el) {
            el = document.createElement('meta');
            el.setAttribute(attr, name);
            document.head.appendChild(el);
        }
        el.setAttribute('content', content);
    }

    setMeta('description', desc);
    setMeta('robots', 'index, follow');
    setMeta('og:title', title, true);
    setMeta('og:description', desc, true);
    setMeta('og:type', 'website', true);
    setMeta('og:site_name', cfg.name, true);
    setMeta('og:locale', 'fr_CD', true);
    if (image) setMeta('og:image', image, true);
    if (siteUrl) setMeta('og:url', canonical, true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', desc);
    if (image) setMeta('twitter:image', image);

    let linkCanon = document.querySelector('link[rel="canonical"]');
    if (!linkCanon && siteUrl) {
        linkCanon = document.createElement('link');
        linkCanon.rel = 'canonical';
        document.head.appendChild(linkCanon);
    }
    if (linkCanon && siteUrl) linkCanon.href = canonical;

    const orgSchema = {
        '@context': 'https://schema.org',
        '@type': 'AutoDealer',
        name: cfg.name,
        description: desc,
        url: siteUrl || undefined,
        telephone: cfg.phoneRaw,
        email: cfg.email,
        image: image || undefined,
        address: {
            '@type': 'PostalAddress',
            streetAddress: cfg.address,
            addressLocality: 'Kinshasa',
            addressCountry: 'CD'
        },
        geo: cfg.coordinates ? {
            '@type': 'GeoCoordinates',
            latitude: cfg.coordinates.lat,
            longitude: cfg.coordinates.lng
        } : undefined,
        openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '08:00',
            closes: '18:00'
        },
        sameAs: Object.values(cfg.social || {}).filter(Boolean)
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(orgSchema);
    document.head.appendChild(script);

    function injectVehicleListSchema() {
        if (filename !== 'vehicules.html' || !window.VEHICLE_CATALOG) return;
        const listSchema = {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Catalogue véhicules AutoRepublic',
            numberOfItems: window.VEHICLE_CATALOG.length,
            itemListElement: window.VEHICLE_CATALOG.slice(0, 20).map((v, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                item: {
                    '@type': 'Car',
                    name: v.title,
                    description: v.specs,
                    image: v.cover?.startsWith('http') ? v.cover : `${siteUrl}/${v.cover}`,
                    offers: {
                        '@type': 'Offer',
                        availability: 'https://schema.org/InStock',
                        seller: { '@type': 'AutoDealer', name: cfg.name }
                    }
                }
            }))
        };
        const listScript = document.createElement('script');
        listScript.type = 'application/ld+json';
        listScript.textContent = JSON.stringify(listSchema);
        document.head.appendChild(listScript);
    }

    if (window.VEHICLE_CATALOG) {
        injectVehicleListSchema();
    } else {
        document.addEventListener('DOMContentLoaded', injectVehicleListSchema);
    }

    const gaId = cfg.analytics?.ga4;
    if (gaId) {
        const gtag = document.createElement('script');
        gtag.async = true;
        gtag.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
        document.head.appendChild(gtag);
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', gaId);
    }
})();
