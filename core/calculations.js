// NICU Rounds App - Calculations Module
// Age calculations, weight conversions, dose calculations, etc.

const Calculations = {
    
    // Calculate Day of Life (DOL)
    calculateDOL(dateOfBirth) {
        const dob = new Date(dateOfBirth);
        const today = new Date();
        const diffTime = Math.abs(today - dob);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    },

    // Calculate Day Post Admission (DPA)
    calculateDPA(admissionDate) {
        const admission = new Date(admissionDate);
        const today = new Date();
        const diffTime = Math.abs(today - admission);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    },

    // Calculate Gestational Age from weeks+days format
    calculateGA(weeks, days = 0) {
        return {
            weeks: weeks,
            days: days,
            totalDays: (weeks * 7) + days,
            formatted: `${weeks}+${days}`
        };
    },

    // Determine maturity category based on GA
    getMaturityCategory(weeks) {
        if (weeks < 28) return { key: 'extremely_preterm', label: 'Extremely Preterm' };
        if (weeks < 32) return { key: 'very_preterm', label: 'Very Preterm' };
        if (weeks < 37) return { key: 'late_preterm', label: 'Moderate/Late Preterm' };
        if (weeks <= 42) return { key: 'term', label: 'Term' };
        return { key: 'post_term', label: 'Post-term' };
    },

    // Weight conversions
    kgToGrams(kg) {
        return kg * 1000;
    },

    gramsToKg(grams) {
        return grams / 1000;
    },

    // Calculate weight change
    calculateWeightChange(currentWeight, birthWeight) {
        const change = currentWeight - birthWeight;
        const percentChange = ((change / birthWeight) * 100).toFixed(1);
        return {
            absolute: change.toFixed(2),
            percent: percentChange,
            status: change >= 0 ? 'gain' : 'loss'
        };
    },

    // Medication dose calculations (weight-based)
    calculateDose(weightKg, dosePerKg, frequency = 1) {
        const singleDose = (weightKg * dosePerKg).toFixed(2);
        const dailyDose = (singleDose * frequency).toFixed(2);
        return {
            singleDose: parseFloat(singleDose),
            dailyDose: parseFloat(dailyDose),
            unit: 'mg' // default, should be specified per medication
        };
    },

    // Common NICU medication doses
    medications: {
        // Antibiotics
        ampicillin: (weightKg, age) => {
            const dose = age <= 7 ? 50 : 100; // mg/kg/dose
            return Calculations.calculateDose(weightKg, dose, 2); // BID
        },
        
        gentamicin: (weightKg, age) => {
            const dose = age <= 7 ? 4 : 5; // mg/kg/dose
            return Calculations.calculateDose(weightKg, dose, 1); // Once daily
        },
        
        ceftriaxone: (weightKg) => {
            return {
                ...Calculations.calculateDose(weightKg, 50, 1),
                warning: 'CONTRAINDICATED with jaundice/hyperbilirubinemia'
            };
        },

        cipro: (weightKg) => {
            return Calculations.calculateDose(weightKg, 10, 2); // 10mg/kg BID
        },

        // Anticonvulsants
        phenobarbital: {
            loading: (weightKg) => Calculations.calculateDose(weightKg, 20, 1),
            maintenance: (weightKg) => Calculations.calculateDose(weightKg, 5, 1)
        },

        // Jaundice treatment
        ursodeoxycholicAcid: (weightKg) => {
            return Calculations.calculateDose(weightKg, 10, 2); // 10mg/kg BID
        }
    },

    // IV fluid calculations
    calculateIVFluids(weightKg, ageInDays) {
        // Basic maintenance fluid calculation
        let mlPerKgPerDay;
        
        if (ageInDays === 1) mlPerKgPerDay = 60;
        else if (ageInDays === 2) mlPerKgPerDay = 80;
        else if (ageInDays === 3) mlPerKgPerDay = 100;
        else if (ageInDays <= 7) mlPerKgPerDay = 120;
        else if (ageInDays <= 30) mlPerKgPerDay = 150;
        else mlPerKgPerDay = 100;

        const totalDaily = weightKg * mlPerKgPerDay;
        const hourly = (totalDaily / 24).toFixed(1);

        return {
            dailyTotal: totalDaily.toFixed(0),
            hourlyRate: parseFloat(hourly),
            mlPerKgPerDay: mlPerKgPerDay
        };
    },

    // Normal vital signs ranges by age
    getNormalVitals(ageInDays) {
        // Heart Rate (bpm)
        const hr = ageInDays <= 7 
            ? { min: 120, max: 160 }
            : { min: 100, max: 150 };

        // Respiratory Rate (breaths/min)
        const rr = { min: 30, max: 60 };

        // Temperature (Celsius)
        const temp = { min: 36.5, max: 37.5 };

        // SpO2 (%)
        const spo2 = { min: 90, max: 100 };

        return { hr, rr, temp, spo2 };
    },

    // Check if vital sign is within normal range
    checkVitalStatus(value, range) {
        if (value < range.min) return 'low';
        if (value > range.max) return 'high';
        return 'normal';
    },

    // APGAR score interpretation
    interpretAPGAR(score) {
        if (score >= 7) return { status: 'normal', color: 'success' };
        if (score >= 4) return { status: 'moderate_distress', color: 'warning' };
        return { status: 'severe_distress', color: 'danger' };
    },

    // Calculate corrected age for preterm babies
    calculateCorrectedAge(dateOfBirth, gaWeeks) {
        const chronologicalAge = this.calculateDOL(dateOfBirth);
        const termEquivalent = 40; // weeks
        const correction = (termEquivalent - gaWeeks) * 7; // in days
        const correctedAge = chronologicalAge - correction;
        
        return {
            chronological: chronologicalAge,
            corrected: Math.max(0, correctedAge),
            correction: correction
        };
    },

    // Format date for display
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB'); // DD/MM/YYYY format
    },

    // Format date and time for display
    formatDateTime(dateString) {
        const date = new Date(dateString);
        return date.toLocaleString('en-GB'); // DD/MM/YYYY, HH:MM:SS format
    },

    // Weight category by birth weight (LBW, VLBW, ELBW)
    getBirthWeightCategory(weightKg) {
        const weightGrams = weightKg * 1000;
        
        if (weightGrams < 1000) {
            return {
                key: 'elbw',
                label: 'ELBW (Extremely Low Birth Weight)',
                fullLabel: 'Extremely Low Birth Weight',
                range: '< 1000g',
                color: 'danger',
                risk: 'All VLBW risks plus severe developmental delays, chronic lung disease'
            };
        } else if (weightGrams < 1500) {
            return {
                key: 'vlbw',
                label: 'VLBW (Very Low Birth Weight)',
                fullLabel: 'Very Low Birth Weight',
                range: '1000-1499g',
                color: 'warning',
                risk: 'Respiratory distress, intraventricular hemorrhage, necrotizing enterocolitis, retinopathy of prematurity'
            };
        } else if (weightGrams < 2500) {
            return {
                key: 'lbw',
                label: 'LBW (Low Birth Weight)',
                fullLabel: 'Low Birth Weight',
                range: '1500-2499g',
                color: 'warning',
                risk: 'Hypothermia, hypoglycemia, feeding difficulties, increased infection risk'
            };
        } else {
            return {
                key: 'normal',
                label: 'Normal Birth Weight',
                fullLabel: 'Normal Birth Weight',
                range: '≥ 2500g',
                color: 'success',
                risk: null
            };
        }
    },

    // Fenton 2013 weight curves, STG Tanzania 2019, Annex 10.
    // Traced from the printed chart, so approximate. Weeks 24..44 every 2 weeks, kg.
    fentonData: {
        F: {
            p3: [0.43, 0.49, 0.56, 0.7, 0.99, 1.39, 1.84, 2.25, 2.58, 2.89, 3.21],
            p10: [0.49, 0.59, 0.71, 0.91, 1.21, 1.62, 2.07, 2.49, 2.82, 3.15, 3.51],
            p50: [0.61, 0.79, 1.02, 1.31, 1.68, 2.13, 2.6, 3.05, 3.42, 3.79, 4.19],
            p90: [0.74, 1.01, 1.3, 1.69, 2.15, 2.67, 3.2, 3.7, 4.11, 4.49, 4.98],
            p97: [0.81, 1.09, 1.43, 1.85, 2.37, 2.9, 3.49, 4.04, 4.47, 4.92, 5.4]
        },
        M: {
            p3: [0.45, 0.52, 0.62, 0.77, 1.06, 1.47, 1.92, 2.34, 2.74, 3.12, 3.51],
            p10: [0.51, 0.63, 0.77, 0.98, 1.31, 1.72, 2.17, 2.59, 2.99, 3.39, 3.8],
            p50: [0.65, 0.84, 1.07, 1.38, 1.79, 2.25, 2.72, 3.15, 3.57, 4.01, 4.49],
            p90: [0.78, 1.04, 1.35, 1.74, 2.23, 2.77, 3.29, 3.75, 4.19, 4.7, 5.27],
            p97: [0.85, 1.13, 1.47, 1.86, 2.38, 3.01, 3.56, 4.04, 4.51, 4.99, 5.58]
        }
    },

    // Curve values at any age (weeks, may be fractional)
    getFentonPercentile(weeks, sex) {
        const table = this.fentonData[sex];
        if (!table || weeks < 24 || weeks > 44) return null;
        const i = Math.min(Math.floor((weeks - 24) / 2), 9);
        const f = (weeks - 24 - i * 2) / 2;
        const at = v => v[i] + (v[i + 1] - v[i]) * f;
        return { p3: at(table.p3), p10: at(table.p10), p50: at(table.p50), p90: at(table.p90), p97: at(table.p97) };
    },

    // Approximate z-score, interpolated between the five curves
    getZScore(weightKg, weeks, sex) {
        const d = this.getFentonPercentile(weeks, sex);
        if (!d) return null;
        const pts = [[d.p3, -1.881], [d.p10, -1.282], [d.p50, 0], [d.p90, 1.282], [d.p97, 1.881]];
        let i = 0;
        while (i < 3 && weightKg > pts[i + 1][0]) i++;
        const [[w1, z1], [w2, z2]] = [pts[i], pts[i + 1]];
        return z1 + (weightKg - w1) / (w2 - w1) * (z2 - z1);
    },

    // Weight for Gestational Age (SGA, AGA, LGA)
    getWeightForGA(weightKg, gaWeeks, sex) {
        const d = this.getFentonPercentile(gaWeeks, sex);
        if (!d) return null;
        if (weightKg < d.p10) {
            return { key: 'sga', label: 'SGA (Small for Gestational Age)', fullLabel: 'Small for Gestational Age',
                percentile: '< 10th percentile', color: 'warning',
                risk: 'Hypoglycemia, polycythemia, hypothermia, neurodevelopmental delays' };
        }
        if (weightKg <= d.p90) {
            return { key: 'aga', label: 'AGA (Appropriate for Gestational Age)', fullLabel: 'Appropriate for Gestational Age',
                percentile: '10th-90th percentile', color: 'success', risk: null };
        }
        return { key: 'lga', label: 'LGA (Large for Gestational Age)', fullLabel: 'Large for Gestational Age',
            percentile: '> 90th percentile', color: 'warning',
            risk: 'Birth trauma, hypoglycemia, respiratory distress, increased cesarean section risk' };
    }
};

// Make Calculations available globally
window.Calculations = Calculations;
