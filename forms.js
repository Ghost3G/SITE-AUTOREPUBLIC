/**
 * Envoi réel des formulaires via FormSubmit.co
 */
(function () {
    const cfg = window.SITE_CONFIG || {};

    async function submitToFormSubmit(form, subject, extra) {
        const email = cfg.forms?.contactEmail || cfg.email;
        if (!email) throw new Error('Email non configuré');

        const data = new FormData(form);
        data.append('_subject', subject);
        data.append('_captcha', 'false');
        data.append('_template', 'table');
        if (extra) Object.entries(extra).forEach(([k, v]) => data.append(k, v));

        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: data
        });

        if (!res.ok) throw new Error('Erreur réseau');
        const json = await res.json();
        if (json.success !== 'true' && json.success !== true) throw new Error(json.message || 'Échec envoi');
        return json;
    }

    function notify(msg, type) {
        if (window.autoRepublicApp?.showNotification) {
            window.autoRepublicApp.showNotification(msg, type);
        } else {
            alert(msg);
        }
    }

    function bindContactForm() {
        const form = document.querySelector('.modern-form');
        if (!form || form.dataset.bound) return;
        form.dataset.bound = '1';
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('[type="submit"]');
            if (btn) btn.disabled = true;
            try {
                await submitToFormSubmit(form, `AutoRepublic — Contact`);
                notify('Message envoyé ! Notre équipe vous répondra rapidement.', 'success');
                form.reset();
            } catch {
                notify('Erreur lors de l\'envoi. Contactez-nous sur WhatsApp.', 'error');
            } finally {
                if (btn) btn.disabled = false;
            }
        });
    }

    function bindNewsletter() {
        document.querySelectorAll('.newsletter').forEach((wrap) => {
            if (wrap.dataset.bound) return;
            wrap.dataset.bound = '1';
            const btn = wrap.querySelector('button');
            const input = wrap.querySelector('input[type="email"]');
            if (!btn || !input) return;
            btn.addEventListener('click', async (e) => {
                e.preventDefault();
                const email = input.value.trim();
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    notify('Veuillez entrer une adresse email valide.', 'error');
                    return;
                }
                const fakeForm = document.createElement('form');
                const hidden = document.createElement('input');
                hidden.name = 'email';
                hidden.value = email;
                fakeForm.appendChild(hidden);
                try {
                    await submitToFormSubmit(fakeForm, 'AutoRepublic — Newsletter');
                    notify('Merci ! Vous êtes inscrit à notre newsletter.', 'success');
                    input.value = '';
                } catch {
                    notify('Erreur d\'inscription. Réessayez plus tard.', 'error');
                }
            });
        });
    }

    function bindReservationForm() {
        const form = document.querySelector('form.reservation-form');
        if (!form || form.dataset.bound) return;
        form.dataset.bound = '1';
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('submitBtn');
            if (btn) btn.disabled = true;
            try {
                await submitToFormSubmit(form, 'AutoRepublic — Réservation VIP');
                notify('Réservation envoyée ! Un conseiller vous contactera sous peu.', 'success');
                form.reset();
                if (window.ReservationWizard) window.ReservationWizard.reset();
            } catch {
                notify('Erreur lors de l\'envoi. Appelez-nous au +243 990 288 880.', 'error');
            } finally {
                if (btn) btn.disabled = false;
            }
        });
    }

    function init() {
        bindContactForm();
        bindNewsletter();
        bindReservationForm();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.FormHandler = { submitToFormSubmit };
})();
