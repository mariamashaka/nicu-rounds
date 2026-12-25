// Weight chart: birth, admission and daily-round weights by day of life.
// Thresholds: >10% loss = yellow (2019 guideline), >15% = red (2024 draft).
const WeightChart = {
    dayOfLife(dob, date) {
        return Math.round((Date.parse(date) - Date.parse(dob)) / 86400000);
    },

    points(patient) {
        const list = [{ day: 0, weight: patient.birthWeight, label: 'birth' }];
        if (patient.admissionWeight) {
            list.push({ day: this.dayOfLife(patient.dateOfBirth, patient.admissionDate), weight: patient.admissionWeight, label: 'admission' });
        }
        (patient.rounds || []).filter(r => r.weight).forEach(r => {
            const date = new Date(r.timestamp).toLocaleDateString('en-CA');
            list.push({ day: this.dayOfLife(patient.dateOfBirth, date), weight: r.weight, label: 'round' });
        });
        return list.filter(p => p.day >= 0).sort((a, b) => a.day - b.day);
    },

    status(patient) {
        const pts = this.points(patient);
        const say = (level, key, vars) => ({ level, text: Language.t(key, vars) });
        if (pts.length < 2) return say('info', 'wc.only_birth');
        const last = pts[pts.length - 1];
        const change = (last.weight - patient.birthWeight) / patient.birthWeight * 100;
        const vars = { n: last.day, p: Math.abs(change).toFixed(1) };
        if (change >= 0) return say('success', 'wc.above', vars);
        if (-change > 15) return say('danger', 'wc.over15', vars);
        if (-change > 10) return say('warning', 'wc.over10', vars);
        if (last.day > 14) return say('warning', 'wc.late', vars);
        return say('success', 'wc.normal', vars);
    },

    svg(patient) {
        const pts = this.points(patient);
        const bw = patient.birthWeight;
        const W = 320, H = 220, L = 40, R = 10, T = 10, B = 34;
        const maxDay = Math.max(14, ...pts.map(p => p.day));
        const values = [...pts.map(p => p.weight), bw * 0.85];
        const lo = Math.min(...values) * 0.96, hi = Math.max(...values, bw * 1.05) * 1.02;
        const x = d => L + d / maxDay * (W - L - R);
        const y = w => T + (hi - w) / (hi - lo) * (H - T - B);
        const text = (tx, ty, s, anchor) => `<text x="${tx}" y="${ty}" text-anchor="${anchor}" font-size="11" fill="var(--color-text-secondary)">${s}</text>`;
        const line = (w, color, label) => `<line x1="${L}" x2="${W - R}" y1="${y(w)}" y2="${y(w)}" stroke="${color}" stroke-width="1.5" stroke-dasharray="5 4"/>` + text(W - R, y(w) - 3, label, 'end');

        let grid = '';
        for (let i = 0; i <= 4; i++) {
            const w = lo + (hi - lo) * i / 4;
            grid += `<line x1="${L}" x2="${W - R}" y1="${y(w)}" y2="${y(w)}" stroke="var(--color-border)"/>` + text(L - 4, y(w) + 4, w.toFixed(2), 'end');
        }
        const step = Math.max(1, Math.ceil(maxDay / 7));
        for (let d = 0; d <= maxDay; d += step) grid += text(x(d), H - B + 14, d, 'middle');

        return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Weight by day of life">
            ${grid}
            ${line(bw, 'var(--color-primary)', Language.t('wc.line'))}
            ${line(bw * 0.9, '#D9A400', '-10%')}
            ${line(bw * 0.85, 'var(--color-danger)', '-15%')}
            <polyline fill="none" stroke="var(--color-primary-dark)" stroke-width="2.5" points="${pts.map(p => `${x(p.day)},${y(p.weight)}`).join(' ')}"/>
            ${pts.map(p => `<circle cx="${x(p.day)}" cy="${y(p.weight)}" r="4.5" fill="var(--color-accent)" stroke="var(--color-primary-dark)" stroke-width="2"><title>${Language.t('wc.' + p.label)}, ${Language.t('wc.row', { n: p.day })}: ${p.weight} ${Language.t('card.kg')}</title></circle>`).join('')}
            ${text((L + W) / 2, H - 4, Language.t('wc.axis'), 'middle')}
        </svg>`;
    },

    card(patient) {
        const s = this.status(patient);
        const rows = this.points(patient).map(p =>
            `<div class="birth-row"><span class="info-label">${Language.t('wc.row', { n: p.day })} · ${Language.t('wc.' + p.label)}</span><span class="info-value">${p.weight} ${Language.t('card.kg')}</span></div>`).join('');
        return `<details class="card fold" style="margin-top: 1rem;">
            <summary><h2>${Language.t('wc.title')}</h2></summary>
            <div class="alert alert-${s.level}" style="margin-top: 1rem;">${s.text}</div>
            ${this.svg(patient)}
            ${rows}
        </details>`;
    }
};

window.WeightChart = WeightChart;
