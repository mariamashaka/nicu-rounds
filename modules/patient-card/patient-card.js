// Patient Card Module - Individual patient view

const PatientCard = {
    currentPatientId: null,

    show(patientId) {
        this.currentPatientId = patientId;
        const patient = Storage.getPatient(patientId);
        
        if (!patient) {
            alert(Language.t('card.not_found'));
            return;
        }

        const content = document.getElementById('appContent');
        content.innerHTML = this.renderPatientCard(patient);
        Language.applyTranslations();
    },

    renderPatientCard(patient) {
        const dol = Calculations.calculateDOL(patient.dateOfBirth);
        const dpa = Calculations.calculateDPA(patient.admissionDate);
        const maturity = patient.gaWeeks ? Calculations.getMaturityCategory(patient.gaWeeks) : null;
        
        // Birth weight categories
        const birthWeightCat = Calculations.getBirthWeightCategory(patient.birthWeight);
        const weightForGA = patient.gaWeeks && patient.sex ? 
            Calculations.getWeightForGA(patient.birthWeight, patient.gaWeeks + (patient.gaDays || 0) / 7, patient.sex) : null;

        // Current weight and growth analysis
        const weightAnalysis = this.analyzeWeightGrowth(patient);

        const t = (key, vars) => Language.t(key, vars);
        const points = WeightChart.points(patient);
        const now = points[points.length - 1];
        const change = (now.weight - patient.birthWeight) / patient.birthWeight * 100;
        const grams = kg => t('card.g', { n: Math.round(kg * 1000) });
        const date = value => value ? value.split('-').reverse().join('.') : t('card.none');
        const ageDays = (patient.gaDays || 0) + WeightChart.dayOfLife(patient.dateOfBirth, new Date().toLocaleDateString('en-CA'));
        const pma = patient.gaWeeks ? `${patient.gaWeeks + Math.floor(ageDays / 7)}+${ageDays % 7}` : '';
        const apgar = patient.apgarScores || {};
        const source = patient.admissionSource && patient.admissionSource !== 'Not specified' ? patient.admissionSource : t('card.none');
        const chip = (label, color, type, key) => `<button type="button" class="chip chip-${color}" ${type ? `onclick="PatientCard.showInfo('${type}', '${key}')"` : 'disabled'}>${label}${type ? ' ℹ️' : ''}</button>`;
        const cell = (label, value, extra = '') => `<div class="summary-cell"><span class="info-label">${label}</span><span class="summary-value">${value}</span>${extra ? `<span class="summary-extra">${extra}</span>` : ''}</div>`;

        return `
            <div class="patient-detail">
                <div class="patient-detail-header">
                    <button class="btn btn-secondary btn-sm" onclick="App.loadPage('patients')">← ${t('common.back')}</button>
                </div>

                <!-- Compact summary: who this is -->
                <div class="card summary">
                    <div class="summary-title">
                        <h1>${patient.name}</h1>
                        <span class="sex-badge ${patient.sex}">${t(patient.sex === 'M' ? 'patient.male' : 'patient.female')}</span>
                    </div>
                    <div class="chips">
                        ${maturity ? chip(t('maturity.' + maturity.key), maturity.key === 'term' ? 'success' : 'warning', 'maturity', maturity.key) : ''}
                        ${chip(t('bw.' + birthWeightCat.key), birthWeightCat.color, birthWeightCat.risk ? 'birthWeight' : '', birthWeightCat.key)}
                        ${weightForGA ? chip(t('wfg.' + weightForGA.key), weightForGA.color, weightForGA.risk ? 'weightForGA' : '', weightForGA.key) : ''}
                    </div>
                    <div class="summary-grid">
                        ${cell(t('card.dol'), dol)}
                        ${cell(t('card.ga'), patient.gaWeeks ? `${patient.gaWeeks}+${patient.gaDays || 0}` : t('card.none'), pma ? t('card.pma', { a: pma }) : '')}
                        ${patient.maturityScore ? `<button type="button" class="summary-cell tap" onclick="Maturity.edit('${patient.id}')"><span class="info-label">${t('card.ga_exam')}</span><span class="summary-value">${patient.maturityScore.weeks}+${patient.maturityScore.days} ✎</span><span class="summary-extra">${Maturity.scales[patient.maturityScore.scale].name} · ${patient.maturityScore.total} · STG 2019</span></button>` : ''}
                        ${cell(t('card.weight_now'), grams(now.weight), points.length > 1 ? `${change > 0 ? '+' : ''}${change.toFixed(1)}%` : '')}
                        ${cell(t('card.birth_weight'), grams(patient.birthWeight))}
                        ${cell(t('card.admitted'), date(patient.admissionDate), t('card.day', { n: dpa }))}
                        ${cell(t('card.born'), date(patient.dateOfBirth))}
                        ${cell(t('card.from'), source)}
                        ${cell(t('card.apgar'), apgar.oneMin != null ? `${apgar.oneMin} / ${apgar.fiveMin ?? '-'} / ${apgar.tenMin ?? '-'}` : t('card.none'))}
                    </div>
                    <button type="button" class="btn btn-secondary btn-sm" style="margin-top: 10px;" onclick="AddPatientForm.show('${patient.id}')">✎ ${t('card.edit')}</button>
                </div>

                ${Alerts.block(patient)}

                <!-- Current Status Card -->
                ${weightAnalysis.hasCurrentWeight ? `
                    <div class="card" style="margin-top: 1rem; border-left: 4px solid var(--color-success);">
                        <h2>${t('card.status')}</h2>
                        <div class="patient-info-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 1rem;">
                            <div>
                                <div class="info-label">${t('card.age')}</div>
                                <div class="info-value">
                                    ${t('card.dol')}: ${dol}
                                    ${patient.gaWeeks ? `<br>PMA: ${patient.gaWeeks + Math.floor(dol/7)}+${dol % 7} weeks` : ''}
                                </div>
                            </div>
                            <div>
                                <div class="info-label">${t('card.weight_now')}</div>
                                <div class="info-value">
                                    ${weightAnalysis.currentWeight} ${t('card.kg')}
                                    <div class="text-small text-muted">${t('card.measured', { n: weightAnalysis.daysSinceLastWeight })}</div>
                                </div>
                            </div>
                            <div>
                                <div class="info-label">${t('card.change')}</div>
                                <div class="info-value">
                                    ${weightAnalysis.weightChange > 0 ? '📈' : '📉'} 
                                    ${weightAnalysis.weightChangeDisplay}
                                    <div class="text-small ${weightAnalysis.changeStatus === 'good' ? 'text-success' : 'text-warning'}">
                                        ${weightAnalysis.changePercent}
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div class="info-label">${t('card.gain')}</div>
                                <div class="info-value">
                                    ${t('card.g_day', { n: weightAnalysis.avgDailyGain })}
                                    ${weightAnalysis.gainStatus === 'good' ? '✅' : '⚠️'}
                                </div>
                            </div>
                            ${weightAnalysis.currentWeightForGA ? `
                                <div>
                                    <div class="info-label">${t('card.wfg_now')}</div>
                                    <div class="info-value">
                                        <span class="badge badge-${weightAnalysis.currentWeightForGA.color}">
                                            ${t('wfg.' + weightAnalysis.currentWeightForGA.key)}
                                        </span>
                                    </div>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                ` : ''}

                <!-- Rounds History -->
                <div class="card" style="margin-top: 1rem;">
                    <div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; align-items: center;">
                        <h2>${t('card.rounds')}</h2>
                        <button class="btn btn-primary" onclick="DailyRoundForm.show('${patient.id}')">
                            ${t('card.add_round')}
                        </button>
                    </div>
                    
                    ${this.renderRoundsHistory(patient)}
                </div>

                ${WeightChart.card(patient)}

                ${GrowthChart.card(patient)}

                <!-- Actions -->
                <div class="card" style="margin-top: 1rem;">
                    <h3>${t('card.actions')}</h3>
                    <div style="display: flex; gap: 1rem; margin-top: 1rem; flex-wrap: wrap;">
                        <button class="btn btn-secondary" onclick="PatientCard.archivePatient('${patient.id}', 'discharged')">
                            ${t('card.discharge')}
                        </button>
                        <button class="btn btn-secondary" onclick="PatientCard.archivePatient('${patient.id}', 'transferred')">
                            ${t('card.transfer')}
                        </button>
                        <button class="btn btn-danger" onclick="PatientCard.archivePatient('${patient.id}', 'deceased')">
                            ${t('card.deceased')}
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    renderRoundsHistory(patient) {
        if (!patient.rounds || patient.rounds.length === 0) {
            return `
                <p class="text-muted" style="margin-top: 1rem;">
                    ${Language.t('card.no_rounds')}
                </p>
            `;
        }

        const rounds = [...patient.rounds].reverse(); // Most recent first
        
        return `
            <div class="rounds-list" style="margin-top: 1rem;">
                ${rounds.map((round, index) => `
                    <div class="round-item card" style="margin-bottom: 1rem; border-left: 3px solid var(--color-primary);">
                        <div style="display: flex; justify-content: space-between; align-items: start;">
                            <div>
                                <h4>${Calculations.formatDateTime(round.timestamp)}</h4>
                                ${round.vitals ? `
                                    <div style="margin-top: 0.5rem; font-size: 0.9rem;">
                                        <strong>${Language.t('card.vitals')}:</strong> 
                                        ${Language.t('round.short_heartRate')} ${round.vitals.heartRate ?? '-'}, 
                                        ${Language.t('round.short_respRate')} ${round.vitals.respRate ?? '-'}, 
                                        ${Language.t('round.short_temperature')} ${round.vitals.temperature ?? '-'}°C, 
                                        SpO2 ${round.vitals.spo2 ?? '-'}%
                                    </div>
                                ` : ''}
                            </div>
                            <button class="btn btn-secondary btn-sm" onclick="DailyRoundForm.view('${patient.id}', ${patient.rounds.length - 1 - index})">
                                ${Language.t('card.view')}
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    archivePatient(patientId, status) {
        if (!confirm(Language.t('card.confirm_' + status))) return;
        const reason = prompt(Language.t('card.reason')) || 'Not specified';
        Storage.archivePatient(patientId, status, reason);
        App.loadPage('patients');
        alert(Language.t('card.archived'));
    },

    // Analyze weight growth
    analyzeWeightGrowth(patient) {
        const result = {
            hasCurrentWeight: false,
            currentWeight: null,
            daysSinceLastWeight: null,
            reminder: false,
            weightChange: 0,
            weightChangeDisplay: '',
            changePercent: '',
            changeStatus: 'unknown',
            avgDailyGain: 0,
            gainStatus: 'unknown',
            currentWeightForGA: null
        };

        // Find most recent weight from rounds
        if (patient.rounds && patient.rounds.length > 0) {
            const roundsWithWeight = patient.rounds.filter(r => r.weight);
            
            if (roundsWithWeight.length > 0) {
                const lastRound = roundsWithWeight[roundsWithWeight.length - 1];
                const lastWeightDate = new Date(lastRound.timestamp);
                const today = new Date();
                const daysSince = Math.floor((today - lastWeightDate) / (1000 * 60 * 60 * 24));

                result.hasCurrentWeight = true;
                result.currentWeight = lastRound.weight;
                result.daysSinceLastWeight = daysSince;
                result.reminder = daysSince > 3;

                // Calculate weight change
                const weightChange = lastRound.weight - patient.birthWeight;
                const percentChange = ((weightChange / patient.birthWeight) * 100).toFixed(1);
                
                result.weightChange = weightChange;
                result.weightChangeDisplay = `${weightChange > 0 ? '+' : ''}${weightChange.toFixed(2)} kg`;
                result.changePercent = `${percentChange}%`;
                result.changeStatus = weightChange >= 0 ? 'good' : 'concern';

                // Calculate average daily gain
                const dol = Calculations.calculateDOL(patient.dateOfBirth);
                const avgGain = ((weightChange * 1000) / dol).toFixed(1);
                result.avgDailyGain = avgGain;
                
                // Expected gain: ~15-30g/day depending on age/size
                result.gainStatus = avgGain >= 10 ? 'good' : 'concern';

                // Current weight for GA
                if (patient.gaWeeks && patient.sex) {
                    const currentGA = patient.gaWeeks + ((patient.gaDays || 0) + dol) / 7;
                    result.currentWeightForGA = Calculations.getWeightForGA(
                        lastRound.weight, 
                        currentGA, 
                        patient.sex
                    );
                }
            }
        }

        return result;
    },

    // Show info popups
    showInfo(type, category) {
        const t = key => Language.t(key);
        if (type === 'maturity') {
            const keys = ['extremely_preterm', 'very_preterm', 'late_preterm', 'term', 'post_term'];
            const rows = ['ga_extreme', 'ga_very', 'ga_late', 'ga_term', 'ga_post'].map(k => t('popup.' + k));
            InfoPopup.show(t('popup.maturity'), InfoPopup.list(rows, keys.indexOf(category)));
            return;
        }

        const risks = {
            elbw: ['all_vlbw', 'delay', 'cld'],
            vlbw: ['resp', 'ivh', 'nec', 'rop'],
            lbw: ['hypothermia', 'hypoglycemia', 'feeding', 'infection'],
            sga: ['hypoglycemia', 'polycythemia', 'hypothermia', 'neuro'],
            lga: ['trauma', 'hypoglycemia', 'resp', 'caesarean']
        };
        InfoPopup.show(t(type === 'birthWeight' ? 'popup.bw' : 'popup.wfg'),
            InfoPopup.list((risks[category] || []).map(k => t('risk.' + k))));
    }
};

// Make available globally
window.PatientCard = PatientCard;
