// Short explanations behind the ℹ️ buttons. Draft text: to be checked by the doctor.
// terms: English · Kiswahili · Russian
const Theory = {
    topics: {
        preterm: {
            terms: 'Prematurity · Njiti · Недоношенность',
            title: { en: 'Why preterm babies are at higher risk', sw: 'Kwa nini njiti wana hatari zaidi', ru: 'Почему недоношенный в группе риска' },
            body: {
                en: `<p><b>Preterm = before 37 weeks.</b> The earlier, the higher the risk. Under 35 weeks the treatment thresholds are lower. Babies of 34–36 weeks look big and are often underestimated.</p>
<ul><li><b>More bilirubin is made:</b> red blood cells live a shorter time.</li>
<li><b>Liver is slow:</b> little UGT1A1 enzyme, so conjugation is weak.</li>
<li><b>Gut is slow:</b> late feeding, bilirubin is reabsorbed (enterohepatic circulation).</li>
<li><b>Less albumin:</b> more free bilirubin in the blood.</li>
<li><b>Blood–brain barrier is immature:</b> free bilirubin enters the brain.</li></ul>
<p><b>Result:</b> kernicterus can happen at lower levels, and the signs may be weak or absent. Hypoxia, acidosis, sepsis, hypothermia, hypoglycaemia and ceftriaxone add risk.</p>`,
                sw: `<p><b>Njiti = kabla ya wiki 37.</b> Kadri alivyozaliwa mapema, hatari ni kubwa zaidi. Chini ya wiki 35 viwango vya kuanza matibabu ni vya chini. Watoto wa wiki 34–36 wanaonekana wakubwa na mara nyingi hupuuzwa.</p>
<ul><li><b>Bilirubin nyingi inatengenezwa:</b> chembe nyekundu za damu zinaishi muda mfupi.</li>
<li><b>Ini linafanya kazi polepole:</b> enzyme ya UGT1A1 ni kidogo, conjugation ni dhaifu.</li>
<li><b>Utumbo ni polepole:</b> ulishaji unachelewa, bilirubin inafyonzwa tena (enterohepatic circulation).</li>
<li><b>Albumin ni kidogo:</b> bilirubin huru (free) ni nyingi kwenye damu.</li>
<li><b>Blood–brain barrier haijakomaa:</b> bilirubin huru inaingia kwenye ubongo.</li></ul>
<p><b>Matokeo:</b> kernicterus inaweza kutokea kwa viwango vya chini, na dalili zinaweza kuwa hafifu au zisionekane. Hypoxia, acidosis, sepsis, hypothermia, hypoglycaemia na ceftriaxone huongeza hatari.</p>`,
                ru: `<p><b>Недоношенный (preterm) = до 37 недель.</b> Чем меньше срок, тем выше риск. До 35 недель пороги лечения ниже. Дети 34–36 недель выглядят крупными, их часто недооценивают.</p>
<ul><li><b>Билирубина образуется больше:</b> эритроциты (red blood cells) живут меньше.</li>
<li><b>Печень медленная:</b> мало фермента UGT1A1, поэтому слабая конъюгация (conjugation).</li>
<li><b>Кишечник медленный:</b> кормление позднее, билирубин всасывается обратно (enterohepatic circulation).</li>
<li><b>Мало альбумина (albumin):</b> больше свободного билирубина в крови.</li>
<li><b>Гематоэнцефалический барьер (blood–brain barrier) незрелый:</b> свободный билирубин проходит в мозг.</li></ul>
<p><b>Итог:</b> ядерная желтуха (kernicterus) возможна при более низких цифрах, а признаки слабые или их нет. Гипоксия, ацидоз, сепсис, переохлаждение, гипогликемия и цефтриаксон добавляют риск.</p>`
            }
        },
        first24h: {
            terms: 'Jaundice on day 1 · Manjano siku ya kwanza · Желтуха в первые сутки',
            title: { en: 'Why jaundice on day 1 is dangerous', sw: 'Kwa nini manjano ya siku ya kwanza ni hatari', ru: 'Почему желтуха в первые сутки опасна' },
            body: {
                en: `<p>Jaundice in the first 24 hours is <b>never physiological</b>.</p><p>Usual cause: <b>haemolysis</b> (Rh or ABO incompatibility, G6PD) or infection. Bilirubin rises fast, within hours. Measure serum bilirubin now and start phototherapy.</p>`,
                sw: `<p>Manjano ndani ya saa 24 za kwanza <b>si ya kawaida kamwe</b>.</p><p>Sababu ya kawaida: <b>haemolysis</b> (Rh au ABO, G6PD) au maambukizi. Bilirubin inapanda haraka, ndani ya masaa. Pima bilirubin sasa na anza phototherapy.</p>`,
                ru: `<p>Желтуха в первые 24 часа <b>никогда не бывает физиологической</b>.</p><p>Обычная причина: <b>гемолиз</b> (haemolysis: конфликт по Rh или ABO, дефицит G6PD) или инфекция. Билирубин растёт быстро, за часы. Билирубин крови взять сейчас и начать фототерапию.</p>`
            }
        },
        bilirubin: {
            terms: 'Total / direct bilirubin · Bilirubin jumla / direct · Общий и прямой билирубин',
            title: { en: 'Total and direct bilirubin', sw: 'Bilirubin total na direct', ru: 'Общий и прямой билирубин' },
            body: {
                en: `<p><b>Indirect (unconjugated):</b> not yet processed by the liver. Fat-soluble, carried by albumin. It <b>can enter the brain</b>. Phototherapy lowers it.</p>
<p><b>Direct (conjugated):</b> already processed by the liver. Water-soluble, goes into bile, then stool. If it is high, <b>bile is not draining</b>.</p>
<p><b>Total</b> = direct + indirect. The lab measures total and direct.<br><b>Indirect = total − direct.</b></p>
<p><b>Direct is abnormal</b> if above 1.0 mg/dL (17 µmol/L), or above 20% of total: refer. Do not treat high direct bilirubin with phototherapy (bronze baby).</p>`,
                sw: `<p><b>Indirect (unconjugated):</b> bado haijachakatwa na ini. Inayeyuka kwenye mafuta, inabebwa na albumin. <b>Inaweza kuingia kwenye ubongo</b>. Phototherapy inaishusha.</p>
<p><b>Direct (conjugated):</b> imeshachakatwa na ini. Inayeyuka kwenye maji, inaenda kwenye nyongo (bile), kisha kwenye kinyesi. Ikiwa juu, <b>nyongo haitoki vizuri</b>.</p>
<p><b>Total</b> = direct + indirect. Maabara inapima total na direct.<br><b>Indirect = total − direct.</b></p>
<p><b>Direct si ya kawaida</b> ikiwa zaidi ya 1.0 mg/dL (17 µmol/L), au zaidi ya 20% ya total: toa rufaa. Usitibu direct kubwa kwa phototherapy (bronze baby).</p>`,
                ru: `<p><b>Непрямой (indirect, unconjugated):</b> печень его ещё не обработала. Жирорастворимый, едет на альбумине. <b>Может проникать в мозг</b>. Его снижает фототерапия.</p>
<p><b>Прямой (direct, conjugated):</b> печень уже обработала. Водорастворимый, уходит в желчь (bile), потом в стул. Если он высокий, значит <b>желчь не оттекает</b>.</p>
<p><b>Общий (total)</b> = прямой + непрямой. Лаборатория измеряет общий и прямой.<br><b>Непрямой = общий − прямой.</b></p>
<p><b>Прямой повышен</b>, если больше 1,0 mg/dL (17 µmol/L) или больше 20% от общего: направить к специалисту. Высокий прямой фототерапией не лечат (bronze baby: кожа становится бронзовой).</p>`
            }
        },
        surgical: {
            terms: 'Cholestasis, biliary atresia · Nyongo kuziba · Холестаз, атрезия желчных путей',
            title: { en: 'When is it surgical?', sw: 'Ni lini ni tatizo la upasuaji?', ru: 'Когда это хирургия' },
            body: {
                en: `<p>High <b>direct</b> bilirubin means cholestasis. Medical causes: sepsis, TORCHES, hypothyroidism, metabolic disease, hepatitis. Surgical causes: <b>biliary atresia</b>, choledochal cyst.</p>
<p><b>Mechanism of atresia:</b> the bile ducts outside the liver become inflamed and scarred, and close. Bile stays in the liver and damages it (cirrhosis).</p>
<p><b>🔴 Look for:</b> pale or white stool, dark urine, big liver, jaundice longer than 14 days (preterm 21). The baby may look well.</p>
<p><b>Do:</b> direct bilirubin, ultrasound, urgent referral. The Kasai operation works best before 60 days of age.</p>`,
                sw: `<p>Bilirubin <b>direct</b> kubwa maana yake ni cholestasis. Sababu za kitabibu: sepsis, TORCHES, hypothyroidism, magonjwa ya metaboli, hepatitis. Sababu za upasuaji: <b>biliary atresia</b>, choledochal cyst.</p>
<p><b>Jinsi atresia inavyotokea:</b> mirija ya nyongo nje ya ini inavimba, inapata kovu na kuziba. Nyongo inabaki kwenye ini na kuliharibu (cirrhosis).</p>
<p><b>🔴 Angalia:</b> kinyesi cheupe au chenye rangi hafifu, mkojo mweusi, ini kubwa, manjano zaidi ya siku 14 (njiti 21). Mtoto anaweza kuonekana mzima.</p>
<p><b>Fanya:</b> direct bilirubin, ultrasound, rufaa ya haraka. Upasuaji wa Kasai unafanikiwa zaidi kabla ya siku 60.</p>`,
                ru: `<p>Высокий <b>прямой</b> билирубин означает холестаз (cholestasis). Нехирургические причины: сепсис, TORCHES, гипотиреоз, болезни обмена, гепатит. Хирургические: <b>атрезия желчных путей</b> (biliary atresia), киста холедоха (choledochal cyst).</p>
<p><b>Механизм атрезии:</b> желчные протоки вне печени воспаляются, рубцуются и закрываются. Желчь остаётся в печени и разрушает её (цирроз).</p>
<p><b>🔴 Смотри:</b> светлый или белый стул, тёмная моча, большая печень, желтуха дольше 14 дней (у недоношенных 21). Малыш может выглядеть здоровым.</p>
<p><b>Делать:</b> прямой билирубин, УЗИ (ultrasound), срочно направить. Операция Касаи (Kasai) лучше всего помогает до 60 дней жизни.</p>`
            }
        },
        thyroid: {
            terms: 'Hypothyroidism · Upungufu wa homoni ya thyroid · Гипотиреоз',
            title: { en: 'Why check the thyroid?', sw: 'Kwa nini kupima thyroid?', ru: 'Зачем щитовидная железа' },
            body: {
                en: `<p>Thyroid hormone helps the liver enzyme mature and keeps the gut moving. Without it: slow conjugation + constipation → <b>long indirect jaundice</b>.</p>
<p><b>Signs:</b> sleepy, poor feeding, constipation, big tongue, wide fontanelle, hoarse cry, umbilical hernia. Early there may be none.</p>
<p><b>Tests:</b> TSH and free T4. Primary hypothyroidism: T4 low, TSH high. It must be treated early to protect the brain.</p>`,
                sw: `<p>Homoni ya thyroid inasaidia enzyme ya ini kukomaa na utumbo kufanya kazi. Bila hiyo: conjugation polepole + choo kigumu → <b>manjano ya muda mrefu (indirect)</b>.</p>
<p><b>Dalili:</b> analala sana, hanyonyi vizuri, choo kigumu, ulimi mkubwa, utosi mpana, sauti ya kukwaruza, ngiri ya kitovu. Mwanzoni huenda hakuna dalili.</p>
<p><b>Vipimo:</b> TSH na free T4. Primary hypothyroidism: T4 chini, TSH juu. Lazima itibiwe mapema kulinda ubongo.</p>`,
                ru: `<p>Гормон щитовидной железы помогает созреть ферменту печени и двигает кишечник. Без него: медленная конъюгация + запоры → <b>затяжная непрямая желтуха</b>.</p>
<p><b>Признаки:</b> сонливость, плохо сосёт, запоры, большой язык, широкий родничок (fontanelle), хриплый крик, пупочная грыжа. Вначале их может не быть.</p>
<p><b>Анализы:</b> TSH (тиреотропный гормон) и свободный T4. Первичный гипотиреоз: T4 низкий, TSH высокий. Лечить рано, чтобы сохранить мозг.</p>`
            }
        },
        torches: {
            terms: 'Congenital infections · Maambukizi ya kuzaliwa nayo · Внутриутробные инфекции',
            title: { en: 'TORCHES and jaundice', sw: 'TORCHES na manjano', ru: 'TORCHES и желтуха' },
            body: {
                en: `<p><b>TO</b>xoplasmosis, <b>R</b>ubella, <b>C</b>ytomegalovirus, <b>HE</b>rpes, <b>S</b>yphilis: infections passed from mother to baby.</p>
<p><b>Why jaundice:</b> they inflame the liver (hepatitis → direct rises) and break red blood cells (indirect rises). So the picture is often mixed.</p>
<p><b>Think of it if:</b> rash or petechiae, microcephaly, big liver and spleen, low birth weight, eye changes, persistent jaundice.</p>`,
                sw: `<p><b>TO</b>xoplasmosis, <b>R</b>ubella, <b>C</b>ytomegalovirus, <b>HE</b>rpes, <b>S</b>yphilis (kaswende): maambukizi kutoka kwa mama kwenda kwa mtoto.</p>
<p><b>Kwa nini manjano:</b> yanaleta uvimbe wa ini (hepatitis → direct inapanda) na kuvunja chembe nyekundu (indirect inapanda). Hivyo mara nyingi ni mchanganyiko.</p>
<p><b>Fikiria ukiona:</b> vipele au petechiae, kichwa kidogo (microcephaly), ini na bandama kubwa, uzito mdogo, mabadiliko ya macho, manjano yasiyoisha.</p>`,
                ru: `<p><b>TO</b>xoplasmosis (токсоплазмоз), <b>R</b>ubella (краснуха), <b>C</b>ytomegalovirus (цитомегаловирус), <b>HE</b>rpes (герпес), <b>S</b>yphilis (сифилис): инфекции от матери к ребёнку.</p>
<p><b>Почему желтуха:</b> они воспаляют печень (гепатит → растёт прямой) и разрушают эритроциты (растёт непрямой). Поэтому картина часто смешанная.</p>
<p><b>Думать, если:</b> сыпь или петехии (petechiae), микроцефалия, большие печень и селезёнка, малый вес, изменения глаз, желтуха не проходит.</p>`
            }
        },
        syphilis: {
            terms: 'Congenital syphilis · Kaswende ya kuzaliwa nayo · Врождённый сифилис',
            title: { en: 'Syphilis and jaundice', sw: 'Kaswende na manjano', ru: 'Сифилис и желтуха' },
            body: {
                en: `<p><i>Treponema pallidum</i> crosses the placenta. It causes <b>hepatitis</b> and <b>haemolytic anaemia</b>, so both bilirubins can rise.</p>
<p><b>Signs:</b> blocked bloody nose (snuffles), peeling rash on palms and soles, big liver and spleen, anaemia, low platelets, painful limbs. Many babies have no signs at birth.</p>
<p><b>Check:</b> mother's VDRL / RPR and whether she was treated. Treat the baby according to the guideline; the mother and partner also need treatment.</p>`,
                sw: `<p><i>Treponema pallidum</i> anapita kwenye kondo. Analeta <b>hepatitis</b> na <b>upungufu wa damu (haemolytic anaemia)</b>, hivyo bilirubin zote mbili zinaweza kupanda.</p>
<p><b>Dalili:</b> mafua yenye damu (snuffles), ngozi ya viganja na nyayo kubabuka, ini na bandama kubwa, damu pungufu, platelets chache, maumivu ya viungo. Watoto wengi hawana dalili wakati wa kuzaliwa.</p>
<p><b>Angalia:</b> VDRL / RPR ya mama na kama alitibiwa. Mtibu mtoto kwa mujibu wa mwongozo; mama na mwenzi wake nao watibiwe.</p>`,
                ru: `<p>Бледная трепонема (<i>Treponema pallidum</i>) проходит через плаценту. Вызывает <b>гепатит</b> и <b>гемолитическую анемию</b> (haemolytic anaemia), поэтому растут оба билирубина.</p>
<p><b>Признаки:</b> заложенный нос с кровянистым отделяемым (snuffles), шелушащаяся сыпь на ладонях и стопах, большие печень и селезёнка, анемия, мало тромбоцитов, боль в конечностях. У многих при рождении признаков нет.</p>
<p><b>Проверить:</b> VDRL / RPR матери и лечилась ли она. Ребёнка лечить по гайдлайну; мать и партнёра тоже.</p>`
            }
        }
    },

    button(topic) {
        return `<button type="button" class="btn-info-icon" onclick="event.preventDefault(); event.stopPropagation(); Theory.show('${topic}')" aria-label="Info">ℹ️</button>`;
    },

    show(name) {
        const topic = this.topics[name];
        const lang = Language.current;
        const units = name !== 'bilirubin' ? '' : `
            <div class="converter">
                <p><b>mg/dL × 17.1 = µmol/L</b><br><b>µmol/L ÷ 17.1 = mg/dL</b></p>
                <label>mg/dL <input type="number" id="convMg" class="form-input" inputmode="decimal" oninput="Theory.convert('mg')"></label>
                <label>µmol/L <input type="number" id="convUmol" class="form-input" inputmode="decimal" oninput="Theory.convert('umol')"></label>
            </div>`;
        InfoPopup.show(topic.title[lang], `<p class="popup-source">${topic.terms}</p>${units}${topic.body[lang]}`);
    },

    convert(from) {
        const mg = document.getElementById('convMg'), umol = document.getElementById('convUmol');
        const source = from === 'mg' ? mg : umol, target = from === 'mg' ? umol : mg;
        const value = parseFloat(source.value);
        target.value = Number.isNaN(value) ? '' : from === 'mg' ? Math.round(value * 17.1) : (value / 17.1).toFixed(1);
    }
};

window.Theory = Theory;
