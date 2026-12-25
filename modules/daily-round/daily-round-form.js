// Daily Round Form: a menu of sections, each opening on its own page.
// All inputs stay in one form, so nothing is lost when moving between pages.

const DailyRoundForm = {
    currentPatientId: null,
    vitalIds: ['heartRate', 'respRate', 'temperature', 'spo2'],

    show(patientId) {
        this.currentPatientId = patientId;
        const patient = Storage.getPatient(patientId);

        if (!patient) {
            alert(Language.t('card.not_found'));
            return;
        }

        document.body.appendChild(this.createModal(patient));
        if (document.getElementById('menu_maturity')) {
            Maturity.render(document.getElementById('maturityContainer'), patientId, () => {
                this.maturitySaved = true;
                this.open('menu');
            });
        }
        this.maturitySaved = false;
        this.updateMenu();
    },

    createModal(patient) {
        const t = key => Language.t(key);
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.id = 'roundModal';

        const options = (values, prefix) => values.map(v => `<option value="${v}">${t(prefix + v)}</option>`).join('');
        const vital = (id, unit, step) => `
            <div class="form-group">
                <label class="form-label" for="${id}">${t('round.' + id)} <span class="text-small text-muted">${unit}</span></label>
                <input type="number" id="${id}" class="form-input" min="0" step="${step}" inputmode="decimal" oninput="DailyRoundForm.checkVital('${id}')">
                <div class="vital-note" id="${id}Note"></div>
            </div>`;
        const menuButton = page => `
            <button type="button" class="menu-item" id="menu_${page}" onclick="DailyRoundForm.open('${page}')">
                <span class="menu-title">${t('round.' + page)} <span aria-hidden="true">›</span></span>
                <span class="menu-summary" id="summary_${page}"></span>
            </button>`;
        const page = (name, body, back = 'menu') => `
            <div class="round-page" data-page="${name}" hidden>
                <button type="button" class="btn btn-secondary btn-sm" onclick="DailyRoundForm.open('${back}')">← ${t('round.back')}</button>
                <h3 class="round-page-title">${t('round.' + name)}</h3>
                ${body}
                <button type="button" class="btn btn-primary popup-ok" onclick="DailyRoundForm.open('${back}')">${t('round.done')}</button>
            </div>`;

        overlay.innerHTML = `
            <div class="modal-content" style="max-width: 800px;">
                <div class="modal-header">
                    <h2 class="modal-title">${t('round.title')} · ${patient.name}</h2>
                    <button type="button" class="modal-close" onclick="DailyRoundForm.close()">&times;</button>
                </div>

                <form id="dailyRoundForm" novalidate onsubmit="DailyRoundForm.submit(event)">
                    <div class="round-page" data-page="menu">
                        ${[...(Maturity.needed(patient) ? ['maturity'] : []), 'vitals', 'weight', 'skin', 'state', 'plan'].map(menuButton).join('')}
                        <div class="modal-footer" style="margin-top: 1.5rem; display: flex; gap: 1rem; justify-content: flex-end;">
                            <button type="button" class="btn btn-secondary" onclick="DailyRoundForm.close()">${t('actions.cancel')}</button>
                            <button type="submit" class="btn btn-primary">${t('round.save')}</button>
                        </div>
                    </div>

                    ${page('maturity', `<div id="maturityContainer"></div>`)}

                    ${page('vitals', `
                        ${vital('heartRate', 'bpm', 1)}
                        ${vital('respRate', '/min', 1)}
                        ${vital('temperature', '°C', 0.1)}
                        ${vital('spo2', '%', 1)}
                        <div class="form-group">
                            <label class="form-label" for="oxygenSupport">${t('round.oxygen')}</label>
                            <select id="oxygenSupport" class="form-input">
                                <option value="RA">${t('round.room_air')}</option>
                                <option value="O2">O2</option>
                                <option value="CPAP">CPAP</option>
                                <option value="Ventilator">${t('round.ventilator')}</option>
                            </select>
                        </div>`)}

                    ${page('weight', `
                        <div class="form-group">
                            <label class="form-label" for="currentWeight">${t('round.current_weight')}</label>
                            <input type="number" id="currentWeight" class="form-input" step="0.001" min="0" inputmode="decimal">
                        </div>`)}

                    ${page('skin', `
                        <div class="form-group">
                            <label class="form-label" for="skinColor">${t('round.skin_colour')}</label>
                            <select id="skinColor" class="form-input" onchange="DailyRoundForm.handleSkinChange()">
                                ${options(['normal', 'pale', 'cyanosed', 'jaundiced', 'other'], 'round.skin_')}
                            </select>
                        </div>
                        <div id="otherSkinDescription" style="display: none;" class="form-group">
                            <label class="form-label" for="skinDescription">${t('round.describe')}</label>
                            <textarea id="skinDescription" class="form-input" rows="2"></textarea>
                        </div>
                        <button type="button" class="menu-item" id="openJaundice" hidden onclick="DailyRoundForm.open('jaundice')">
                            <span class="menu-title">${t('round.jaundice')} <span aria-hidden="true">›</span></span>
                            <span class="menu-summary" id="summary_jaundice"></span>
                        </button>`)}

                    ${page('jaundice', `<div id="jaundiceModuleContainer"></div>`, 'menu')}

                    ${page('state', `
                        <div class="form-group">
                            <label class="form-label" for="activity">${t('round.activity')}</label>
                            <select id="activity" class="form-input">
                                <option value="">${t('form.select')}</option>
                                ${options(['active', 'lethargic', 'unresponsive'], 'round.act_')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="feeding">${t('round.feeding')}</label>
                            <select id="feeding" class="form-input">
                                <option value="">${t('form.select')}</option>
                                ${options(['breastfeeding', 'ebm', 'formula', 'ngt', 'iv'], 'round.feed_')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="clinicalNotes">${t('round.notes')}</label>
                            <textarea id="clinicalNotes" class="form-input" rows="3"></textarea>
                        </div>`)}

                    ${page('plan', `
                        <div class="form-group">
                            <label class="form-label" for="plan">${t('round.plan_today')}</label>
                            <textarea id="plan" class="form-input" rows="6"></textarea>
                        </div>`)}
                </form>
            </div>
        `;

        // Enter in a number field must not save a half-filled round
        overlay.addEventListener('keydown', e => {
            if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
                e.preventDefault();
                e.target.blur();
            }
        });
        return overlay;
    },

    open(name) {
        const modal = document.getElementById('roundModal');
        modal.querySelectorAll('.round-page').forEach(p => { p.hidden = p.dataset.page !== name; });
        if (name === 'menu' || name === 'skin') this.updateMenu();
        modal.scrollTop = 0;
        modal.querySelector('.modal-content').scrollTop = 0;
    },

    value(id) {
        return document.getElementById(id).value;
    },

    number(id) {
        const n = parseFloat(this.value(id));
        return Number.isNaN(n) ? null : n;
    },

    // Abnormal values are accepted and flagged, never refused
    checkVital(id) {
        const level = Alerts.vital(id, this.number(id));
        const note = document.getElementById(id + 'Note');
        note.className = 'vital-note' + (level ? ' level-' + level : '');
        note.textContent = level ? `${Alerts.icon[level]} ${Language.t('round.abnormal_' + level)}` : '';
    },

    updateMenu() {
        const t = key => Language.t(key);
        const set = (name, text, level) => {
            const summary = document.getElementById('summary_' + name);
            summary.textContent = text || t('round.not_filled');
            const button = summary.closest('.menu-item');
            button.classList.remove('level-red', 'level-orange', 'level-yellow', 'filled');
            if (text) button.classList.add('filled');
            if (level) button.classList.add('level-' + level);
        };
        const worst = levels => levels.filter(Boolean).sort((a, b) => Alerts.rank[b] - Alerts.rank[a])[0];
        const chosen = id => {
            const select = document.getElementById(id);
            return select.value ? select.options[select.selectedIndex].text : '';
        };

        if (document.getElementById('menu_maturity')) {
            const score = Storage.getPatient(this.currentPatientId).maturityScore;
            set('maturity', score ? `✅ ${score.weeks}+${score.days} · ${Maturity.scales[score.scale].name}` : '', null);
        }

        const levels = this.vitalIds.map(id => Alerts.vital(id, this.number(id)));
        set('vitals', this.vitalIds.map((id, i) => this.number(id) === null ? '' :
            `• ${t('round.short_' + id)} ${this.number(id)}${levels[i] ? ' ' + Alerts.icon[levels[i]] : ''}`)
            .filter(Boolean).join('\n'), worst(levels));
        set('weight', this.number('currentWeight') === null ? '' : `${this.number('currentWeight')} ${t('card.kg')}`);

        const jaundiced = this.value('skinColor') === 'jaundiced';
        const result = jaundiced ? this.jaundiceSummary() : '';
        set('skin', [this.value('skinColor') === 'normal' ? t('round.skin_normal') : chosen('skinColor'), result].filter(Boolean).join('\n'),
            jaundiced ? (window.JaundiceModule.getData()?.kramerScore >= 4 ? 'red' : 'orange') : this.value('skinColor') === 'cyanosed' ? 'red' : null);
        document.getElementById('openJaundice').hidden = !jaundiced;
        if (jaundiced) set('jaundice', result);

        set('state', [chosen('activity'), chosen('feeding'), this.value('clinicalNotes')].filter(Boolean).map(x => '• ' + x).join('\n'),
            { unresponsive: 'red', lethargic: 'orange' }[this.value('activity')]);
        set('plan', this.value('plan'));
    },

    // The result of the jaundice page, without all the explanations
    jaundiceSummary() {
        const data = window.JaundiceModule && JaundiceModule.getData();
        if (!data) return '';
        const lines = [`${Language.t('alert.kramer')} ${data.kramerScore}` + (data.motherBloodGroup ? ` · ${Language.t('round.mother')} ${data.motherBloodGroup}` : '')];
        const preterm = data.isHighRisk && data.kramerScore < 3;
        const key = preterm ? 'round.do_risk' : data.kramerScore === 2 && data.dol < 3 ? 'round.do_2young' : 'round.do_' + data.kramerScore;
        // one line per action and per test, so a tired eye can scan it
        const bullet = text => '• ' + text.charAt(0).toUpperCase() + text.slice(1);
        lines.push('', Language.t('round.todo') + ':', ...Language.t(key).split(/[,;]\s*/).map(bullet));
        if (data.investigations.length) lines.push('', Language.t('round.tests') + ':', ...data.investigations.map(i => bullet(i.name)));
        return lines.join('\n');
    },

    submit(event) {
        event.preventDefault();

        const roundData = {
            type: 'daily',
            vitals: {
                heartRate: this.number('heartRate'),
                respRate: this.number('respRate'),
                temperature: this.number('temperature'),
                spo2: this.number('spo2'),
                oxygenSupport: this.value('oxygenSupport')
            },
            weight: this.number('currentWeight') || null,
            clinical: {
                skinColor: this.value('skinColor'),
                skinDescription: this.value('skinDescription'),
                jaundice: this.getJaundiceData(),
                activity: this.value('activity'),
                feeding: this.value('feeding'),
                notes: this.value('clinicalNotes')
            },
            plan: this.value('plan'),
            timestamp: new Date().toISOString()
        };

        // Update patient's current weight if measured
        if (roundData.weight) {
            const patient = Storage.getPatient(this.currentPatientId);
            patient.currentWeight = roundData.weight;
            Storage.savePatient(patient);
        }

        Storage.addRound(this.currentPatientId, roundData);
        this.close();
        PatientCard.show(this.currentPatientId);
        window.scrollTo(0, 0);
    },

    getJaundiceData() {
        if (this.value('skinColor') !== 'jaundiced') return null;
        return window.JaundiceModule ? JaundiceModule.getData() : null;
    },

    handleSkinChange() {
        const skinColor = this.value('skinColor');
        const container = document.getElementById('jaundiceModuleContainer');
        document.getElementById('otherSkinDescription').style.display = skinColor === 'other' ? 'block' : 'none';
        document.getElementById('openJaundice').hidden = skinColor !== 'jaundiced';

        if (skinColor === 'jaundiced') {
            if (!container.innerHTML.trim()) JaundiceModule.render(container, this.currentPatientId);
            this.open('jaundice');
        } else {
            container.innerHTML = '';
        }
    },

    close() {
        document.getElementById('roundModal')?.remove();
        // a saved score stays even if the round itself is cancelled
        if (this.maturitySaved) PatientCard.show(this.currentPatientId);
        this.maturitySaved = false;
    },

    // View existing round (placeholder)
    view(patientId, roundIndex) {
        alert('Round details view - coming soon!\n\nFor now, you can see summary in the patient card.');
    }
};

// Make available globally
window.DailyRoundForm = DailyRoundForm;
