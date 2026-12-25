// Fenton chart: the baby's weights against postmenstrual age
const GrowthChart = {
    card(patient) {
        if (!patient.gaWeeks || !patient.sex) return '';
        const ga = patient.gaWeeks + (patient.gaDays || 0) / 7;
        const pts = WeightChart.points(patient).map(p => ({ ...p, pma: ga + p.day / 7 }));
        const shown = pts.filter(p => p.pma >= 24 && p.pma <= 44);
        if (!shown.length) return '';

        const describe = p => {
            const z = Calculations.getZScore(p.weight, p.pma, patient.sex);
            const d = Calculations.getFentonPercentile(p.pma, patient.sex);
            const band = p.weight < d.p3 ? Language.t('gc.below') : p.weight < d.p10 ? '3–10' : p.weight <= d.p90 ? '10–90' : p.weight <= d.p97 ? '90–97' : Language.t('gc.above');
            return { z, text: Language.t('gc.z', { z: `${z > 0 ? '+' : ''}${z.toFixed(1)}`, band }) };
        };
        const birth = shown[0], last = shown[shown.length - 1];
        const b = describe(birth), l = describe(last);
        const change = Number(l.z.toFixed(1)) - Number(b.z.toFixed(1));

        return `<details class="card fold" style="margin-top: 1rem;">
            <summary><h2>${Language.t('gc.title')}</h2></summary>
            <div class="birth-row" style="margin-top: 1rem;"><span class="info-label">${Language.t('wc.' + birth.label)}</span><span class="info-value">${b.text}</span></div>
            ${last !== birth ? `<div class="birth-row"><span class="info-label">${Language.t('wc.row', { n: last.day })}</span><span class="info-value">${l.text}</span></div>
            <div class="birth-row"><span class="info-label">${Language.t('gc.change')}</span><span class="info-value">${change > 0 ? '+' : ''}${change.toFixed(1)}</span></div>` : ''}
            ${this.svg(patient.sex, ga, shown)}
            <p class="popup-source">${Language.t('gc.source')}</p>
        </details>`;
    },

    svg(sex, ga, pts) {
        const W = 320, H = 260, L = 34, R = 24, T = 10, B = 34;
        const from = Math.max(24, Math.floor(ga) - 1);
        const to = Math.min(44, Math.max(from + 8, Math.ceil(pts[pts.length - 1].pma) + 2));
        const weeks = [];
        for (let w = from; w <= to; w += 0.5) weeks.push(w);
        const curves = weeks.map(w => Calculations.getFentonPercentile(w, sex));
        const lo = Math.min(curves[0].p3, ...pts.map(p => p.weight)) * 0.9;
        const hi = Math.max(curves[curves.length - 1].p97, ...pts.map(p => p.weight)) * 1.04;
        const x = w => L + (w - from) / (to - from) * (W - L - R);
        const y = v => T + (hi - v) / (hi - lo) * (H - T - B);
        const text = (tx, ty, s, anchor) => `<text x="${tx}" y="${ty}" text-anchor="${anchor}" font-size="11" fill="var(--color-text-secondary)">${s}</text>`;

        let grid = '';
        const stepKg = hi - lo > 2.5 ? 0.5 : 0.25;
        for (let v = Math.ceil(lo / stepKg) * stepKg; v < hi; v += stepKg) {
            grid += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--color-border)"/>` + text(L - 4, y(v) + 4, v.toFixed(2), 'end');
        }
        const stepWk = to - from > 12 ? 4 : 2;
        for (let w = from; w <= to; w += stepWk) grid += text(x(w), H - B + 14, w, 'middle');

        const lines = [['p3', '3', '2 3'], ['p10', '10', '6 4'], ['p50', '50', ''], ['p90', '90', '6 4'], ['p97', '97', '2 3']].map(([key, label, dash]) =>
            `<polyline fill="none" stroke="#8A7BB0" stroke-width="${key === 'p50' ? 2 : 1.3}" stroke-dasharray="${dash}" points="${weeks.map((w, i) => `${x(w)},${y(curves[i][key])}`).join(' ')}"/>`
            + text(W - R + 3, y(curves[curves.length - 1][key]) + 4, label, 'start')).join('');

        return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Fenton growth chart">
            ${grid}${lines}
            <polyline fill="none" stroke="var(--color-primary-dark)" stroke-width="2.5" points="${pts.map(p => `${x(p.pma)},${y(p.weight)}`).join(' ')}"/>
            ${pts.map(p => `<circle cx="${x(p.pma)}" cy="${y(p.weight)}" r="4.5" fill="var(--color-accent)" stroke="var(--color-primary-dark)" stroke-width="2"/>`).join('')}
            ${text((L + W - R) / 2, H - 4, Language.t('gc.axis'), 'middle')}
        </svg>`;
    }
};

window.GrowthChart = GrowthChart;
