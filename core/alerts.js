// Alerts shown at the top of the patient page. Levels: red = act now, orange = today, yellow = watch.
// Draft thresholds (STG 2019 triage checklist and normal ranges); to be reviewed by the doctor.
const Alerts = {
    rank: { red: 3, orange: 2, yellow: 1 },
    icon: { red: '🔴', orange: '🟠', yellow: '🟡' },

    vital(name, v) {
        if (v === null || v === undefined || Number.isNaN(v)) return null;
        if (name === 'respRate') return v < 30 || v > 60 ? 'red' : null;
        if (name === 'heartRate') return v < 100 || v > 180 ? 'red' : v > 160 ? 'orange' : null;
        if (name === 'temperature') return v < 36 || v > 37.5 ? 'red' : v < 36.5 ? 'yellow' : null;
        if (name === 'spo2') return v < 90 ? 'red' : v < 95 ? 'yellow' : null;
        return null;
    },

    today() {
        return new Date().toLocaleDateString('en-CA');
    },

    when(date) {
        const days = WeightChart.dayOfLife(date, this.today());
        if (days <= 0) return Language.t('alert.today');
        if (days === 1) return Language.t('alert.yesterday');
        return date.split('-').reverse().slice(0, 2).join('.');
    },

    jaundiceLevel(patient, round) {
        const j = round.clinical?.jaundice;
        const day = WeightChart.dayOfLife(patient.dateOfBirth, new Date(round.timestamp).toLocaleDateString('en-CA'));
        const preterm = patient.gaWeeks && patient.gaWeeks < 37;
        const kramer = j ? j.kramerScore : null;
        if (day < 1 || kramer >= 4) return 'red';
        if (kramer >= 3 || preterm || kramer === null) return 'orange';
        return kramer >= 1 ? 'yellow' : null;
    },

    list(patient) {
        const out = [];
        const add = (level, text, date) => level && out.push({ level, text, when: date ? this.when(date) : '' });
        const t = (k, v) => Language.t(k, v);
        const round = (patient.rounds || [])[(patient.rounds || []).length - 1];

        if (round) {
            const date = new Date(round.timestamp).toLocaleDateString('en-CA');
            const vitals = round.vitals || {};
            ['respRate', 'heartRate', 'temperature', 'spo2'].forEach(k =>
                add(this.vital(k, vitals[k]), `${t('round.short_' + k)} ${vitals[k]}`, date));
            const c = round.clinical || {};
            if (c.skinColor === 'cyanosed') add('red', t('alert.cyanosis'), date);
            if (c.skinColor === 'pale') add('orange', t('alert.pale'), date);
            if (c.skinColor === 'jaundiced') {
                const k = c.jaundice ? c.jaundice.kramerScore : null;
                add(this.jaundiceLevel(patient, round), t('alert.jaundice') + (k !== null ? `, ${t('alert.kramer')} ${k}` : ''), date);
            }
            if (c.activity === 'unresponsive') add('red', t('alert.unresponsive'), date);
            if (c.activity === 'lethargic') add('orange', t('alert.lethargic'), date);
        }

        const points = WeightChart.points(patient);
        const last = points[points.length - 1];
        const loss = (patient.birthWeight - last.weight) / patient.birthWeight * 100;
        const lossText = t('alert.loss', { p: loss.toFixed(1) });
        if (loss > 15) add('red', lossText);
        else if (loss > 10) add('yellow', lossText);

        // Weighing: daily for preterm, low birth weight or loss over 10%, otherwise every 2 days
        const every = (patient.gaWeeks && patient.gaWeeks < 37) || patient.birthWeight < 2.5 || loss > 10 ? 1 : 2;
        const since = WeightChart.dayOfLife(patient.dateOfBirth, this.today()) - last.day;
        if (since >= every) add(every === 1 ? 'orange' : 'yellow', t('alert.weigh', { n: since }));

        return out.sort((a, b) => this.rank[b.level] - this.rank[a.level]);
    },

    block(patient) {
        const items = this.list(patient);
        if (!items.length) return `<div class="alerts"><div class="alert-line level-none">${Language.t('alert.none')}</div></div>`;
        return `<div class="alerts">${items.map(a =>
            `<div class="alert-line level-${a.level}"><span>${this.icon[a.level]} ${a.text}</span><span class="alert-when">${a.when}</span></div>`).join('')}</div>`;
    }
};

window.Alerts = Alerts;
