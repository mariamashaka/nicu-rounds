// Gestational age by examination: Finnström and New Ballard scores (STG Tanzania 2019, Annex 9).
// Every text is [English, Kiswahili, Russian]. Posture, scarf sign and heel to ear are pictures
// in the chart; the words here describe those pictures and are to be checked by the doctor.

// Ballard options are numbered from `from` upwards
const scored = (from, list) => list.map((text, i) => ({ score: from + i, text }));
const same = s => [s, s, s];

const Maturity = {
    scales: {
        finnstrom: {
            name: 'Finnström',
            days: 1,
            signs: [
                { id: 'breast', title: ['Breast size', 'Ukubwa wa titi', 'Размер грудной железы'],
                  how: ['Feel the breast tissue between two fingers and measure.', 'Shika titi kwa vidole viwili na upime.', 'Возьми ткань железы двумя пальцами и измерь.'],
                  options: scored(1, [same('< 5 mm'), same('5–10 mm'), same('> 10 mm')]) },
                { id: 'nipple', title: ['Nipple', 'Chuchu', 'Сосок'],
                  options: scored(1, [['Hardly visible', 'Inaonekana kwa shida', 'Едва виден'], ['Well defined', 'Inaonekana vizuri', 'Чётко очерчен'], ['Edge of areola raised', 'Ukingo wa areola umeinuka', 'Край ареолы приподнят']]) },
                { id: 'vessels', title: ['Skin vessels (abdomen)', 'Mishipa ya ngozi (tumbo)', 'Сосуды кожи (живот)'],
                  options: scored(1, [['Many veins and branches', 'Mishipa mingi na matawi', 'Много вен и веточек'], ['Some veins and branches', 'Baadhi ya mishipa na matawi', 'Видны некоторые вены и веточки'], ['Few vessels', 'Mishipa michache', 'Мало сосудов'], ['No vessels seen', 'Hakuna mishipa inayoonekana', 'Сосуды не видны']]) },
                { id: 'hair', title: ['Hair', 'Nywele', 'Волосы'],
                  options: scored(1, [['Thin and woolly', 'Nyembamba kama sufu', 'Тонкие, как пух'], ['Thick, silk-like', 'Nene, laini kama hariri', 'Плотные, шелковистые']]) },
                { id: 'nails', title: ['Finger nails', 'Kucha za mikono', 'Ногти на руках'],
                  options: scored(1, [['Do not reach fingertips', 'Hazifiki ncha ya kidole', 'Не доходят до кончиков пальцев'], ['Reach fingertips, far edge not distinct', 'Zinafika ncha, ukingo hauko wazi', 'Доходят до кончиков, край нечёткий'], ['Reach or pass fingertips, hard distinct edge', 'Zinafika au kupita ncha, ukingo mgumu', 'Доходят или заходят за край, твёрдые']]) },
                { id: 'ear', title: ['Ear cartilage', 'Gegedu la sikio', 'Хрящ уха'],
                  how: ['Feel for cartilage with your fingers.', 'Papasa gegedu kwa vidole.', 'Прощупай хрящ пальцами.'],
                  options: scored(1, [['None in antitragus', 'Hakuna kwenye antitragus', 'Нет в противокозелке (antitragus)'], ['In antitragus', 'Lipo kwenye antitragus', 'Есть в противокозелке (antitragus)'], ['In antihelix', 'Lipo kwenye antihelix', 'Есть в противозавитке (antihelix)'], ['Starting in the whole ear, also helix', 'Linaanza sikio zima, pia helix', 'Начинается во всём ухе, и в завитке (helix)']]) },
                { id: 'sole', title: ['Sole creases', 'Mistari ya nyayo', 'Складки на подошве'],
                  options: scored(1, [['No creases', 'Hakuna mistari', 'Нет складок'], ['No creases on the back 2/3', 'Hakuna mistari kwenye 2/3 ya nyuma', 'Нет складок на задних 2/3'], ['Some creases on the front 2/3', 'Baadhi ya mistari kwenye 2/3 ya mbele', 'Есть складки на передних 2/3'], ['Creases on the whole sole', 'Mistari nyayo nzima', 'Складки по всей подошве']]) }
            ]
        },
        ballard: {
            name: 'New Ballard',
            days: 4,
            signs: [
                { id: 'posture', group: 'nm', title: ['Posture', 'Mkao', 'Поза'],
                  how: ['Baby calm, on the back. Just look.', 'Mtoto ametulia, chali. Angalia tu.', 'Малыш спокоен, на спине. Просто смотри.'],
                  options: scored(0, [['Arms and legs straight', 'Mikono na miguu imenyooka', 'Руки и ноги выпрямлены'], ['Slight bend at hips and knees, arms straight', 'Nyonga na magoti yamekunjwa kidogo, mikono imenyooka', 'Чуть согнуты бёдра и колени, руки прямые'], ['Legs bent more, arms slightly bent', 'Miguu imekunjwa zaidi, mikono kidogo', 'Ноги согнуты сильнее, руки чуть согнуты'], ['Arms bent, legs bent and apart', 'Mikono imekunjwa, miguu imekunjwa na kutanuka', 'Руки согнуты, ноги согнуты и разведены'], ['Arms and legs fully flexed', 'Mikono na miguu imekunjwa kabisa', 'Руки и ноги полностью согнуты']]) },
                { id: 'window', group: 'nm', title: ['Square window (wrist)', 'Square window (kifundo cha mkono)', 'Квадратное окно (запястье)'],
                  how: ['Gently press the hand towards the forearm. Look at the angle.', 'Kunja kiganja taratibu kuelekea mkono. Angalia pembe.', 'Мягко согни кисть к предплечью. Смотри угол.'],
                  options: scored(-1, [same('> 90°'), same('90°'), same('60°'), same('45°'), same('30°'), same('0°')]) },
                { id: 'recoil', group: 'nm', title: ['Arm recoil', 'Mkono kurudi', 'Возврат руки (arm recoil)'],
                  how: ['Bend the elbows for 5 seconds, pull the arms straight, let go.', 'Kunja viwiko sekunde 5, nyoosha mikono, achia.', 'Согни локти на 5 секунд, выпрями, отпусти.'],
                  options: scored(0, [['180°: stays straight', '180°: unabaki umenyooka', '180°: остаётся прямой'], same('140–180°'), same('110–140°'), same('90–110°'), same('< 90°')]) },
                { id: 'popliteal', group: 'nm', title: ['Popliteal angle', 'Pembe ya nyuma ya goti', 'Подколенный угол'],
                  how: ['Hip flexed, thigh to the belly. Straighten the knee gently. Angle behind the knee.', 'Paja kwenye tumbo. Nyoosha goti taratibu. Pima pembe nyuma ya goti.', 'Бедро прижато к животу. Мягко разгибай колено. Угол под коленом.'],
                  options: scored(-1, [same('180°'), same('160°'), same('140°'), same('120°'), same('100°'), same('90°'), same('< 90°')]) },
                { id: 'scarf', group: 'nm', title: ['Scarf sign', 'Scarf sign (mkono kama skafu)', 'Симптом шарфа (scarf sign)'],
                  how: ['Pull the hand across the neck to the other shoulder. Where is the elbow?', 'Vuta mkono kupitia shingo hadi bega la pili. Kiwiko kinafika wapi?', 'Тяни ручку через шею к другому плечу. Где локоть?'],
                  options: scored(-1, [['Arm wraps round the neck, elbow past the other armpit', 'Mkono unazunguka shingo, kiwiko kinapita kwapa la pili', 'Обвивает шею, локоть за противоположной подмышкой'], ['Elbow to the other armpit line', 'Kiwiko kwenye mstari wa kwapa la pili', 'Локоть до противоположной подмышечной линии'], ['Elbow to the other nipple', 'Kiwiko kwenye chuchu ya pili', 'Локоть до противоположного соска'], ['Elbow at the midline', 'Kiwiko katikati ya kifua', 'Локоть на средней линии'], ['Elbow only to the same-side nipple', 'Kiwiko kwenye chuchu ya upande huo tu', 'Локоть только до соска своей стороны'], ['Elbow stays at the same-side armpit', 'Kiwiko kinabaki kwapani upande huo', 'Локоть остаётся у своей подмышки']]) },
                { id: 'heel', group: 'nm', title: ['Heel to ear', 'Kisigino hadi sikio', 'Пятка к уху'],
                  how: ['Baby on the back, pelvis on the bed. Bring the foot towards the head without force.', 'Mtoto chali, nyonga kitandani. Peleka mguu kuelekea kichwa bila nguvu.', 'На спине, таз на кровати. Веди стопу к голове без усилия.'],
                  options: scored(-1, [['Heel reaches the ear easily', 'Kisigino kinafika sikio kwa urahisi', 'Пятка легко достаёт ухо'], ['Heel almost at the ear', 'Karibu na sikio', 'Почти у уха'], ['Heel to the chin or face', 'Hadi kidevu au uso', 'До подбородка или лица'], ['Heel to the chest', 'Hadi kifua', 'До груди'], ['Heel to the navel', 'Hadi kitovu', 'До пупка'], ['Heel only to the groin', 'Hadi nyonga tu', 'Только до паха']]) },
                { id: 'skin', group: 'ph', title: ['Skin', 'Ngozi', 'Кожа'],
                  options: scored(-1, [['Sticky, friable, transparent', 'Inanata, inachubuka, inaonyesha ndani', 'Липкая, легко рвётся, прозрачная'], ['Gelatinous, red, translucent', 'Kama jeli, nyekundu, nyembamba', 'Желатиновая, красная, полупрозрачная'], ['Smooth, pink, visible veins', 'Laini, pinki, mishipa inaonekana', 'Гладкая, розовая, видны вены'], ['Surface peeling or rash, few veins', 'Inababuka juu au vipele, mishipa michache', 'Поверхностное шелушение или сыпь, мало вен'], ['Cracking, pale areas, rare veins', 'Nyufa, sehemu nyeupe, mishipa nadra', 'Трещины, бледные участки, вен почти нет'], ['Parchment, deep cracks, no vessels', 'Kama karatasi, nyufa kubwa, hakuna mishipa', 'Пергаментная, глубокие трещины, сосудов нет'], ['Leathery, cracked, wrinkled', 'Kama ngozi ngumu, nyufa, makunyanzi', 'Как кожа выделанная: трещины, морщины']]) },
                { id: 'lanugo', group: 'ph', title: ['Lanugo', 'Lanugo (nywele laini za mwili)', 'Лануго (пушок на теле)'],
                  options: scored(-1, [['None (too early)', 'Hakuna (mapema mno)', 'Нет (ещё рано)'], ['Sparse', 'Chache', 'Редкий'], ['Abundant', 'Nyingi', 'Обильный'], ['Thinning', 'Zinapungua', 'Редеет'], ['Bald areas', 'Kuna sehemu tupu', 'Есть участки без пушка'], ['Mostly bald', 'Sehemu kubwa hakuna', 'Почти нет']]) },
                { id: 'plantar', group: 'ph', title: ['Sole of the foot', 'Nyayo', 'Подошва'],
                  options: [
                      { score: -2, text: ['Heel to toe < 40 mm', 'Kisigino hadi kidole < 40 mm', 'Пятка–палец < 40 мм'] },
                      ...scored(-1, [['Heel to toe 40–50 mm', 'Kisigino hadi kidole 40–50 mm', 'Пятка–палец 40–50 мм'], ['> 50 mm, no crease', '> 50 mm, hakuna mstari', '> 50 мм, складок нет'], ['Faint red marks', 'Alama nyekundu hafifu', 'Слабые красные полоски'], ['Front crosswise crease only', 'Mstari mmoja wa mbele tu', 'Только передняя поперечная складка'], ['Creases on front 2/3', 'Mistari 2/3 ya mbele', 'Складки на передних 2/3'], ['Creases over the whole sole', 'Mistari nyayo nzima', 'Складки по всей подошве']])] },
                { id: 'breast', group: 'ph', title: ['Breast', 'Titi', 'Грудная железа'],
                  options: scored(-1, [['Imperceptible', 'Halionekani', 'Не определяется'], ['Barely perceptible', 'Linaonekana kwa shida', 'Едва определяется'], ['Flat areola, no bud', 'Areola bapa, hakuna bud', 'Плоская ареола, узелка нет'], ['Dotted areola, 1–2 mm bud', 'Areola yenye vidoti, bud 1–2 mm', 'Ареола с точками, узелок 1–2 мм'], ['Raised areola, 3–4 mm bud', 'Areola imeinuka, bud 3–4 mm', 'Приподнятая ареола, узелок 3–4 мм'], ['Full areola, 5–10 mm bud', 'Areola kamili, bud 5–10 mm', 'Полная ареола, узелок 5–10 мм']]) },
                { id: 'eyeear', group: 'ph', title: ['Eye / ear', 'Jicho / sikio', 'Глаза / уши'],
                  options: [
                      { score: -2, text: ['Lids fused tightly', 'Kope zimeshikana kabisa', 'Веки плотно сращены'] },
                      ...scored(-1, [['Lids fused loosely', 'Kope zimeshikana kidogo', 'Веки сращены неплотно'], ['Lids open; ear flat, stays folded', 'Macho yamefunguka; sikio bapa, linabaki limekunjwa', 'Глаза открыты; ухо плоское, остаётся сложенным'], ['Ear slightly curved, soft, slow recoil', 'Sikio limepinda kidogo, laini, linarudi polepole', 'Чуть загнуто, мягкое, расправляется медленно'], ['Well curved, soft, ready recoil', 'Limepinda vizuri, laini, linarudi', 'Хорошо загнуто, мягкое, расправляется легко'], ['Formed and firm, instant recoil', 'Limekamilika, gumu, linarudi mara moja', 'Сформировано, упругое, расправляется сразу'], ['Thick cartilage, ear stiff', 'Gegedu nene, sikio gumu', 'Толстый хрящ, ухо жёсткое']])] },
                { id: 'genm', group: 'ph', sex: 'M', title: ['Genitals (boy)', 'Via vya uzazi (kiume)', 'Половые органы (мальчик)'],
                  options: scored(-1, [['Scrotum flat, smooth', 'Korodani bapa, laini', 'Мошонка плоская, гладкая'], ['Scrotum empty, faint rugae', 'Korodani tupu, mikunjo hafifu', 'Мошонка пустая, складки едва заметны'], ['Testes in upper canal, rare rugae', 'Korodani juu kwenye njia, mikunjo michache sana', 'Яички в верхней части канала, редкие складки'], ['Testes coming down, few rugae', 'Zinashuka, mikunjo michache', 'Яички опускаются, складок немного'], ['Testes down, good rugae', 'Zimeshuka, mikunjo mizuri', 'Яички в мошонке, складки хорошие'], ['Testes hanging, deep rugae', 'Zinaning’inia, mikunjo mirefu', 'Яички свисают, складки глубокие']]) },
                { id: 'genf', group: 'ph', sex: 'F', title: ['Genitals (girl)', 'Via vya uzazi (kike)', 'Половые органы (девочка)'],
                  options: scored(-1, [['Clitoris prominent, labia flat', 'Kinembe kimejitokeza, midomo bapa', 'Клитор выступает, губы плоские'], ['Prominent clitoris, small labia minora', 'Kinembe kimejitokeza, midomo midogo ni midogo', 'Клитор выступает, малые губы маленькие'], ['Prominent clitoris, minora enlarging', 'Kinembe kimejitokeza, midomo midogo inakua', 'Клитор выступает, малые губы растут'], ['Majora and minora equally prominent', 'Midomo mikubwa na midogo sawa', 'Большие и малые губы выступают одинаково'], ['Majora large, minora small', 'Midomo mikubwa ni mikubwa, midogo ni midogo', 'Большие губы крупные, малые маленькие'], ['Majora cover clitoris and minora', 'Midomo mikubwa inafunika yote', 'Большие губы прикрывают клитор и малые']]) }
            ]
        }
    },

    labels: {
        nm: ['Neuromuscular maturity', 'Ukomavu wa neva na misuli', 'Нервно-мышечная зрелость'],
        ph: ['Physical maturity', 'Ukomavu wa mwili', 'Физическая зрелость'],
        points: ['points', 'alama', 'баллов'],
        weeks: ['weeks', 'wiki', 'нед'],
        answered: ['answered', 'zimejibiwa', 'отвечено'],
        save: ['Save the result', 'Hifadhi matokeo', 'Сохранить результат'],
        saved: ['Saved', 'Imehifadhiwa', 'Сохранено'],
        finish: ['Answer every sign to save', 'Jibu kila kipengele ili kuhifadhi', 'Чтобы сохранить, отметь все признаки'],
        other: ['Use', 'Tumia', 'Взять шкалу'],
        late1: ['Finnström is meant for day 1–2. This baby is older: New Ballard is preferable.', 'Finnström ni kwa siku ya 1–2. Mtoto huyu ni mkubwa zaidi: bora New Ballard.', 'Finnström рассчитана на 1–2 день. Малыш старше: лучше New Ballard.'],
        late4: ['More than 4 days old: the score is less accurate.', 'Zaidi ya siku 4: alama si sahihi sana.', 'Старше 4 дней: оценка менее точная.']
    },

    pick(text) {
        return text[{ en: 0, sw: 1, ru: 2 }[Language.current] || 0];
    },

    ageDays(patient) {
        return WeightChart.dayOfLife(patient.dateOfBirth, new Date().toLocaleDateString('en-CA'));
    },

    // Preterm, or gestational age unknown and low birth weight; asked until it is saved
    needed(patient) {
        if (patient.maturityScore) return false;
        return patient.gaWeeks ? patient.gaWeeks < 37 : patient.birthWeight < 2.5;
    },

    // Finnström starts at 27 weeks and is for day 1-2; everyone else gets New Ballard
    suggest(patient) {
        const tiny = patient.gaWeeks ? patient.gaWeeks < 28 : patient.birthWeight < 1;
        return tiny || this.ageDays(patient) > 1 ? 'ballard' : 'finnstrom';
    },

    signs(scale, patient) {
        return this.scales[scale].signs.filter(s => !s.sex || s.sex === patient.sex);
    },

    result(scale, patient, answers) {
        const signs = this.signs(scale, patient);
        const done = signs.filter(s => answers[s.id] !== undefined);
        const total = done.reduce((sum, s) => sum + answers[s.id], 0);
        let days = null;
        if (done.length === signs.length) {
            // Finnström table of the guideline: 7 points = 27 weeks ... 23 points = 42 weeks
            const table = [27, 28, 29, 30, 31, 32, 33, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42];
            // New Ballard: every 5 points = 2 weeks, 0 points = 24 weeks
            days = scale === 'finnstrom' ? table[total - 7] * 7 : Math.round((24 + total * 0.4) * 7);
        }
        return { total, done: done.length, of: signs.length, weeks: days && Math.floor(days / 7), days: days && days % 7 };
    },

    render(container, patientId, onSaved) {
        const patient = Storage.getPatient(patientId);
        const stored = patient.maturityScore || patient.maturityDraft;
        const state = { scale: stored ? stored.scale : this.suggest(patient), answers: stored ? { ...stored.answers } : {} };
        const draw = () => {
            const scale = this.scales[state.scale];
            const other = state.scale === 'ballard' ? 'finnstrom' : 'ballard';
            const late = this.ageDays(patient) > scale.days ? this.labels['late' + scale.days] : null;
            let group = '';
            const blocks = this.signs(state.scale, patient).map(sign => {
                const heading = sign.group && sign.group !== group ? `<h4 class="score-group">${this.pick(this.labels[group = sign.group])}</h4>` : '';
                return `${heading}<div class="score-sign"><div class="score-title">${this.pick(sign.title)}</div>
                    ${sign.how ? `<div class="score-how">${this.pick(sign.how)}</div>` : ''}
                    ${sign.options.map(o => `<button type="button" class="score-option${state.answers[sign.id] === o.score ? ' active' : ''}" data-sign="${sign.id}" data-score="${o.score}" aria-pressed="${state.answers[sign.id] === o.score}">
                        <span class="score-points">${o.score}</span><span>${this.pick(o.text)}</span></button>`).join('')}</div>`;
            }).join('');
            container.innerHTML = `
                <p class="popup-source">${scale.name} · STG 2019, Annex 9</p>
                <button type="button" class="btn btn-secondary btn-sm score-switch">${this.pick(this.labels.other)}: ${this.scales[other].name}</button>
                ${late ? `<div class="vital-note level-yellow">${this.pick(late)}</div>` : ''}
                ${blocks}
                <div class="score-total"></div>`;
            total();
        };
        const total = () => {
            const r = this.result(state.scale, patient, state.answers);
            container.querySelector('.score-total').innerHTML = `
                <div><b>${r.total}</b> ${this.pick(this.labels.points)} · ${r.done}/${r.of} ${this.pick(this.labels.answered)}
                ${r.weeks ? `<div class="score-weeks">≈ ${r.weeks}+${r.days} ${this.pick(this.labels.weeks)}</div>` : `<div class="score-how">${this.pick(this.labels.finish)}</div>`}</div>
                <button type="button" class="btn btn-primary score-save" ${r.weeks ? '' : 'disabled'}>${this.pick(this.labels.save)}</button>`;
        };
        container.onclick = e => {
            const option = e.target.closest('.score-option');
            if (option) {
                const id = option.dataset.sign;
                state.answers[id] = Number(option.dataset.score);
                container.querySelectorAll(`[data-sign="${id}"]`).forEach(b => {
                    b.classList.toggle('active', b === option);
                    b.setAttribute('aria-pressed', b === option);
                });
                total();
                this.keepDraft(patientId, state);
            } else if (e.target.closest('.score-switch')) {
                state.scale = state.scale === 'ballard' ? 'finnstrom' : 'ballard';
                state.answers = {};
                draw();
            } else if (e.target.closest('.score-save')) {
                this.save(patientId, state);
                onSaved();
            }
        };
        draw();
    },

    keepDraft(patientId, state) {
        const patient = Storage.getPatient(patientId);
        if (patient.maturityScore) return; // an edit counts only when saved
        patient.maturityDraft = { scale: state.scale, answers: state.answers };
        Storage.savePatient(patient);
    },

    save(patientId, state) {
        const patient = Storage.getPatient(patientId);
        const r = this.result(state.scale, patient, state.answers);
        patient.maturityScore = { scale: state.scale, answers: state.answers, total: r.total, weeks: r.weeks, days: r.days, dayOfLife: this.ageDays(patient) };
        delete patient.maturityDraft;
        // Without a gestational age by dates, the examination is what we have
        if (!patient.gaWeeks || patient.gaSource === 'exam') {
            Object.assign(patient, { gaWeeks: r.weeks, gaDays: r.days, gaSource: 'exam' });
        }
        Storage.savePatient(patient);
    },

    // Correcting a saved score from the patient page
    edit(patientId) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.innerHTML = `<div class="modal-content"><div class="modal-header">
            <h2 class="modal-title">${Language.t('round.maturity')}</h2>
            <button type="button" class="modal-close">&times;</button></div><div></div></div>`;
        overlay.querySelector('.modal-close').onclick = () => overlay.remove();
        document.body.appendChild(overlay);
        this.render(overlay.querySelector('.modal-content > div:last-child'), patientId, () => {
            overlay.remove();
            PatientCard.show(patientId);
        });
    }
};

window.Maturity = Maturity;
