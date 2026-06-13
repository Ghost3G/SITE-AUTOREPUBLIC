/**
 * Formulaire de réservation multi-étapes + pré-remplissage véhicule
 */
(function () {
    class ReservationWizard {
        constructor() {
            this.form = document.querySelector('form.reservation-form');
            if (!this.form) return;
            this.steps = [...this.form.querySelectorAll('.form-step')];
            this.indicators = [...document.querySelectorAll('.form-steps .step')];
            this.current = 1;
            this.total = this.steps.length;
            this.prevBtn = document.getElementById('prevBtn');
            this.nextBtn = document.getElementById('nextBtn');
            this.submitBtn = document.getElementById('submitBtn');
            this.populateVehicles();
            this.prefillFromUrl();
            this.bindNav();
            window.ReservationWizard = this;
        }

        populateVehicles() {
            const select = document.getElementById('vehicleType');
            if (!select || !window.VEHICLE_CATALOG) return;
            const catalog = window.VEHICLE_CATALOG;
            const group = document.createElement('optgroup');
            group.label = 'Véhicules du showroom';
            catalog.slice(0, 40).forEach((v) => {
                const opt = document.createElement('option');
                opt.value = v.title;
                opt.textContent = `${v.title} (${v.specs})`;
                opt.dataset.category = v.category;
                group.appendChild(opt);
            });
            select.appendChild(group);
        }

        prefillFromUrl() {
            const params = new URLSearchParams(location.search);
            const vehicle = params.get('vehicle');
            if (!vehicle) return;
            const select = document.getElementById('vehicleType');
            if (select) {
                [...select.options].forEach((opt) => {
                    if (opt.value === vehicle || opt.textContent.startsWith(vehicle)) {
                        select.value = opt.value;
                    }
                });
                if (!select.value) {
                    const opt = document.createElement('option');
                    opt.value = vehicle;
                    opt.textContent = vehicle;
                    opt.selected = true;
                    select.appendChild(opt);
                }
            }
            const notes = document.getElementById('specialRequests');
            if (notes && !notes.value) {
                notes.value = `Véhicule souhaité : ${vehicle}`;
            }
        }

        bindNav() {
            if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.go(this.current - 1));
            if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.validateAndNext());
            this.updateUI();
        }

        validateStep(step) {
            const el = this.steps.find((s) => parseInt(s.dataset.step, 10) === step);
            if (!el) return true;
            const fields = el.querySelectorAll('input, select, textarea');
            let valid = true;
            fields.forEach((f) => {
                if (f.required && !f.value.trim()) {
                    valid = false;
                    f.style.borderColor = '#dc3545';
                } else {
                    f.style.borderColor = '';
                }
            });
            return valid;
        }

        validateAndNext() {
            if (!this.validateStep(this.current)) {
                if (window.autoRepublicApp) {
                    window.autoRepublicApp.showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
                }
                return;
            }
            if (this.current === this.total - 1) this.fillSummary();
            this.go(this.current + 1);
        }

        fillSummary() {
            const data = new FormData(this.form);
            const personal = document.getElementById('personalSummary');
            const reservation = document.getElementById('reservationSummary');
            const options = document.getElementById('optionsSummary');
            if (personal) {
                personal.innerHTML = `
                    <p>${data.get('firstName')} ${data.get('lastName')}</p>
                    <p>${data.get('email')} • ${data.get('phone')}</p>
                    <p>${data.get('address')}</p>`;
            }
            if (reservation) {
                reservation.innerHTML = `
                    <p><strong>Véhicule :</strong> ${data.get('vehicleType')}</p>
                    <p><strong>Transmission :</strong> ${data.get('transmission')}</p>
                    <p><strong>Dates :</strong> ${data.get('startDate')} ${data.get('startTime')} → ${data.get('endDate')} ${data.get('endTime')}</p>
                    <p><strong>Prise en charge :</strong> ${data.get('pickupLocation')}</p>`;
            }
            if (options) {
                const opts = [];
                if (data.get('insurance')) opts.push('Assurance complète');
                if (data.get('childSeat')) opts.push('Siège enfant');
                if (data.get('winterEquipment')) opts.push('Équipement hiver');
                if (data.get('gps')) opts.push('GPS');
                options.innerHTML = opts.length ? `<p>${opts.join(', ')}</p>` : '<p>Aucune option</p>';
            }
            const total = document.getElementById('totalAmount');
            if (total) total.textContent = 'Devis sur demande — confirmation par conseiller';
        }

        go(step) {
            if (step < 1 || step > this.total) return;
            this.current = step;
            this.steps.forEach((s) => s.classList.toggle('active', parseInt(s.dataset.step, 10) === step));
            this.indicators.forEach((s) => s.classList.toggle('active', parseInt(s.dataset.step, 10) === step));
            this.updateUI();
        }

        updateUI() {
            if (this.prevBtn) this.prevBtn.style.display = this.current > 1 ? 'inline-flex' : 'none';
            if (this.nextBtn) this.nextBtn.style.display = this.current < this.total ? 'inline-flex' : 'none';
            if (this.submitBtn) this.submitBtn.style.display = this.current === this.total ? 'inline-flex' : 'none';
        }

        reset() {
            this.go(1);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => new ReservationWizard());
    } else {
        new ReservationWizard();
    }
})();
