// Logo Loader - charge le logo blanc pour footer / sections sombres uniquement
(function() {
    function applyWhiteLogo(img) {
        if (!img || img.dataset.logoWhiteApplied === 'true') return;
        const testImg = new Image();
        testImg.onload = function() {
            img.src = 'logo-officiel/logoblanc.png';
            img.dataset.logoWhiteApplied = 'true';
        };
        testImg.src = 'logo-officiel/logoblanc.png';
    }

    document.addEventListener('DOMContentLoaded', function() {
        document.querySelectorAll('.logo-img-small, .footer .logo-img').forEach(applyWhiteLogo);
        document.querySelectorAll('.section--dark .logo-img').forEach(applyWhiteLogo);
    });
})();
