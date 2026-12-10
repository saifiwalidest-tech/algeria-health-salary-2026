(() => {
  'use strict';

  const GRADES = [
    // Paramedical (Decree 24-422)
    {
      id: 'isp_10',
      groupAr: 'السلك شبه الطبي (المرسوم 24-422)',
      groupFr: 'Corps Paramédical (Décret 24-422)',
      labelAr: 'ممرض للصحة العمومية — الصنف 10 (الرقم 653)',
      labelFr: 'Infirmier de Santé Publique — Cat. 10 (Indice 653)',
      idx: 653, prime: 80, guard: 2500, rend: 35
    },
    {
      id: 'isp_11',
      groupAr: 'السلك شبه الطبي (المرسوم 24-422)',
      groupFr: 'Corps Paramédical (Décret 24-422)',
      labelAr: 'ممرض مختص / تقني — الصنف 11 (الرقم 698)',
      labelFr: 'Infirmier Spécialisé / Technicien — Cat. 11 (Indice 698)',
      idx: 698, prime: 85, guard: 2800, rend: 35
    },
    {
      id: 'isp_12',
      groupAr: 'السلك شبه الطبي (المرسوم 24-422)',
      groupFr: 'Corps Paramédical (Décret 24-422)',
      labelAr: 'ممرض رئيسي / تقني سامي صحة — الصنف 12 (الرقم 737)',
      labelFr: 'Infirmier Major / Tech. Sup. Santé — Cat. 12 (Indice 737)',
      idx: 737, prime: 100, guard: 3200, rend: 35
    },
    {
      id: 'isp_13',
      groupAr: 'السلك شبه الطبي (المرسوم 24-422)',
      groupFr: 'Corps Paramédical (Décret 24-422)',
      labelAr: 'ممرض كفوء / شبه طبي مؤهل — الصنف 13 (الرقم 778)',
      labelFr: 'Infirmier Qualifié / Paramédical Major — Cat. 13 (Indice 778)',
      idx: 778, prime: 100, guard: 3500, rend: 35
    },
    // General Practitioners (Gazette 86)
    {
      id: 'med_gen',
      groupAr: 'الأطباء العامون للصحة العمومية (العدد 86)',
      groupFr: 'Médecins Généralistes de Santé Publique (JO 86)',
      labelAr: 'طبيب عام للصحة العمومية — الصنف 16 (الرقم 913)',
      labelFr: 'Médecin Généraliste — Cat. 16 (Indice 913)',
      idx: 913, prime: 110, guard: 5500, rend: 40
    },
    {
      id: 'med_princ',
      groupAr: 'الأطباء العامون للصحة العمومية (العدد 86)',
      groupFr: 'Médecins Généralistes de Santé Publique (JO 86)',
      labelAr: 'طبيب عام رئيسي — الصنف 17 (الرقم 962)',
      labelFr: 'Médecin Généraliste Principal — Cat. 17 (Indice 962)',
      idx: 962, prime: 115, guard: 6000, rend: 40
    },
    {
      id: 'med_ref',
      groupAr: 'الأطباء العامون للصحة العمومية (العدد 86)',
      groupFr: 'Médecins Généralistes de Santé Publique (JO 86)',
      labelAr: 'طبيب مرجعي (رتبة مستحدثة) — خارج الصنف (الرقم 1030)',
      labelFr: 'Médecin Référent (Nouveau grade) — Hors Cat. (Indice 1030)',
      idx: 1030, prime: 120, guard: 6500, rend: 40
    },
    // Specialists (Gazette 86)
    {
      id: 'spec_asst',
      groupAr: 'الأطباء الأخصائيون (العدد 86)',
      groupFr: 'Médecins Spécialistes (JO 86)',
      labelAr: 'طبيب أخصائي مساعد — خارج الصنف (الرقم 1090)',
      labelFr: 'Praticien Spécialiste Assistant — Hors Cat. (Indice 1090)',
      idx: 1090, prime: 125, guard: 7500, rend: 40
    },
    {
      id: 'spec_princ',
      groupAr: 'الأطباء الأخصائيون (العدد 86)',
      groupFr: 'Médecins Spécialistes (JO 86)',
      labelAr: 'طبيب أخصائي رئيسي — خارج الصنف (الرقم 1155)',
      labelFr: 'Praticien Spécialiste Principal — Hors Cat. (Indice 1155)',
      idx: 1155, prime: 130, guard: 8500, rend: 40
    },
    {
      id: 'spec_dist',
      groupAr: 'الأطباء الأخصائيون (العدد 86)',
      groupFr: 'Médecins Spécialistes (JO 86)',
      labelAr: 'طبيب أخصائي خارج الصنف المميز — (الرقم 1225)',
      labelFr: 'Praticien Spécialiste Hors Cat. Émérite — (Indice 1225)',
      idx: 1225, prime: 135, guard: 9500, rend: 40
    }
  ];

  const CONTAGION_OPTIONS = [
    { value: 4000, ar: 'مصلحة عادية (+4,000 دج)', fr: 'Service normal (+4 000 DA)' },
    { value: 7500, ar: 'استعجالات / إنعاش / مخبر (+7,500 دج)', fr: 'Urgences / Réa / Labo (+7 500 DA)' },
    { value: 0, ar: 'غير مطبقة (0 دج)', fr: 'Non applicable (0 DA)' }
  ];

  const IRG_BRACKETS = [
    { rangeAr: '0 إلى 20,000 دج', rangeFr: '0 à 20 000 DA', rate: '0%', noteAr: 'شريحة معفاة كلياً', noteFr: 'Tranche totalement exonérée' },
    { rangeAr: '20,001 إلى 40,000 دج', rangeFr: '20 001 à 40 000 DA', rate: '23%', noteAr: 'إعفاء كلي لمن يقل أجره الخاضع عن 30,000 دج + تخفيض تدرجي حتى 35,000 دج', noteFr: 'Exonération totale ≤ 30 000 DA + abattement dégressif jusqu’à 35 000 DA' },
    { rangeAr: '40,001 إلى 80,000 دج', rangeFr: '40 001 à 80 000 DA', rate: '27%', noteAr: 'تخفيض 40% على الضريبة (محصور بين 1,000 و1,500 دج)', noteFr: 'Abattement de 40% sur l’impôt (plafonné entre 1 000 et 1 500 DA)' },
    { rangeAr: '80,001 إلى 160,000 دج', rangeFr: '80 001 à 160 000 DA', rate: '30%', noteAr: 'تخفيض إضافي 50% لولايات الجنوب الكبير', noteFr: 'Abattement supplémentaire de 50% pour le Grand Sud' },
    { rangeAr: '160,001 إلى 320,000 دج', rangeFr: '160 001 à 320 000 DA', rate: '33%', noteAr: 'الضريبة تُجبر لأقرب دينار', noteFr: 'Impôt arrondi au dinar le plus proche' },
    { rangeAr: 'أكثر من 320,000 دج', rangeFr: 'Plus de 320 000 DA', rate: '35%', noteAr: 'السقف الأعلى لسلم DGI 2022', noteFr: 'Tranche maximale du barème DGI 2022' }
  ];

  const FAQS = [
    {
      qAr: 'ما هي أبرز المنح الجديدة للشبه طبيين وفق المرسوم 24-422؟',
      aAr: 'يشمل النظام التعويضي تعويض الإلزام (40%)، تعويض دعم النشاطات شبه الطبية (40% للأصناف 10 فما دون و50% للأصناف 12 فما فوق)، تعويض التقنية (10% للأصناف 12 فما فوق)، وعلاوة تحسين الأداء الفصلية (10% إلى 35%).',
      qFr: 'Quelles sont les principales primes des paramédicaux selon le décret 24-422 ?',
      aFr: 'Le régime indemnitaire inclut la prime d’astreinte (40%), le soutien aux activités paramédicales (40% pour cat. ≤ 10 et 50% pour cat. ≥ 12), la technicité (10% pour cat. ≥ 12) et la prime trimestrielle de rendement (10% à 35%).'
    },
    {
      qAr: 'ما هي الرتب المستحدثة للأطباء العامين والأخصائيين في الجريدة الرسمية 86؟',
      aAr: 'استُحدثت رتبة "طبيب مرجعي" للأطباء العامين (خارج الصنف، الرقم الاستدلالي 1030) ورتبة "طبيب أخصائي خارج الصنف المميز" للأخصائيين (الرقم الاستدلالي 1225)، مع رفع قيم المناوبات الاستشفائية والتعويضات النظامية.',
      qFr: 'Quels sont les nouveaux grades créés pour les médecins (JO n°86) ?',
      aFr: 'Le statut crée le grade de « Médecin Référent » (Hors Catégorie, indice 1030) pour les généralistes et « Praticien Spécialiste Hors Catégorie Émérite » (indice 1225) pour les spécialistes, avec revalorisation des gardes.'
    },
    {
      qAr: 'كيف يُحسب تخفيض الجنوب الكبير في ضريبة IRG؟',
      aAr: 'يستفيد موظفو ولايات الجنوب الكبير من تخفيض بنسبة 50% على الضريبة على الدخل الإجمالي (IRG) الشهرية وعلى الضريبة المقتطعة من علاوة تحسين الأداء الفصلية (5% بدل 10%).',
      qFr: 'Comment s’applique l’abattement IRG du Grand Sud ?',
      aFr: 'Les personnels exerçant dans les wilayas du Grand Sud bénéficient d’une réduction de 50% sur l’IRG mensuel ainsi que sur l’IRG de la prime de rendement (5% au lieu de 10%).'
    },
    {
      qAr: 'هل يشمل المحاكي اقتطاع الضمان الاجتماعي CNAS 9%؟',
      aAr: 'نعم، يتم اقتطاع نسبة 9% بعنوان الضمان الاجتماعي (CNAS) من إجمالي الأجر الخام الخاضع (الأجر الرئيسي + التعويضات النظامية + المناوبات ومنحة العدوى) قبل حساب ضريبة الدخل IRG.',
      qFr: 'La retenue CNAS de 9% est-elle incluse dans le calcul ?',
      aFr: 'Oui, la cotisation sociale CNAS de 9% est déduite du salaire brut cotisable (salaire principal + indemnités + gardes et contagion) avant le calcul de l’IRG.'
    }
  ];

  const I18N = {
    ar: {
      brandTitle: 'محاكي راتب الصحة 2026',
      brandSub: 'الجزائر — المرسوم 24-422 • الجريدة الرسمية 86–87',
      btnPrint: 'طباعة',
      bcHome: 'الرئيسية',
      bcCalc: 'حاسبات الرواتب 2026',
      bcCurrent: 'محاكي راتب قطاع الصحة 2026',
      decreeBadge: 'الجريدة الرسمية العددان 86 و87 — المرسوم 24-422 (2025–2026)',
      heroTitle: 'محاكي راتب قطاع الصحة في الجزائر 2026 (طبيب عام، أخصائي، ممرض وشبه طبي)',
      heroDesc: 'احسب راتبك الشهري الصافي وعلاوة تحسين الأداء الفصلية بدقة باحتساب تعويض الإلزام، الدعم، التقنية، عدد المناوبات الاستشفائية الشهرية، منحة العدوى والخطر، واقتطاع CNAS 9% وضريبة IRG 2022.',
      inputTitle: 'بيانات المسار المهني والتعويضات',
      lblGrade: 'السلك والرتبة في قطاع الصحة (القوانين الأساسية 2025–2026)',
      metaIdx: 'الرقم الاستدلالي',
      metaPrime: 'التعويض النظامي',
      metaGuard: 'قيمة المناوبة',
      metaRend: 'المردودية',
      lblEchelon: 'الدرجة (الخبرة المهنية: 0 إلى 12)',
      lblContagion: 'منحة العدوى والخطر',
      lblGuards: 'عدد المناوبات الشهرية (0 إلى 10)',
      lblZone: 'المنطقة الجغرافية',
      zoneNorth: 'الشمال والهضاب العليا',
      zoneSouth: 'الجنوب الكبير (تخفيض IRG -50%)',
      resNetTitle: 'الراتب الشهري الصافي التقديري',
      resRendTitle: 'علاوة تحسين الأداء الفصلية الصافية (كل 3 أشهر):',
      chartGross: 'الأجر الخام',
      legMain: 'الأجر الرئيسي',
      legPrimes: 'التعويضات النظامية',
      legGuard: 'المناوبات والخطر',
      rowMain: 'الأجر الرئيسي (القاعدي + الخبرة)',
      rowPrimes: 'التعويضات النظامية (الإلزام، الدعم، التقنية)',
      rowGuard: 'تعويض المناوبات + العدوى والخطر',
      rowGross: 'الأجر الخام الإجمالي (Brut)',
      rowCnas: 'اقتطاع الضمان الاجتماعي (CNAS 9%)',
      rowIrg: 'الضريبة على الدخل (IRG 2022)',
      annualLabel: 'إجمالي الدخل السنوي الصافي (12 شهراً + 4 علاوات أداء):',
      btnCopy: 'نسخ الملخص',
      btnPin: 'تثبيت للمقارنة',
      cmpTitle: 'المقارنة المباشرة بين وضعيتين (قبل / بعد الترقية أو المنطقة)',
      cmpA: 'الوضعية المرجعية (المثبّتة)',
      cmpB: 'الوضعية الحالية (المختارة الآن)',
      cmpDiffLabel: 'الفارق الشهري الصافي بين الوضعيتين:',
      refTitle: 'المرجع القانوني، الجداول الاستدلالية وطريقة الحساب 2026',
      tabGrades: 'جدول الرتب والتعويضات',
      tabIrg: 'سلم ضريبة IRG 2022',
      tabMethod: 'طريقة الحساب والمراسيم',
      thGrade: 'الرتبة / السلك',
      thIdx: 'الرقم الاستدلالي',
      thBase: 'القاعدي (الدرجة 0)',
      thPrime: 'التعويض النظامي',
      thGuard: 'المناوبة',
      thRend: 'المردودية',
      thBracket: 'الشريحة الشهرية الخاضعة (دج)',
      thRate: 'النسبة المطبقة',
      thNotes: 'ملاحظات قانون المالية 2022',
      infoParaTitle: 'السلك شبه الطبي (المرسوم 24-422)',
      infoParaDesc: 'تعويض الإلزام بنسبة 40% شهرياً، دعم النشاطات شبه الطبية (40% للأصناف ≤ 10 و50% للأصناف ≥ 12)، تعويض التقنية (10% للأصناف ≥ 12)، وعلاوة تحسين الأداء الفصلية بين 10% و35%.',
      infoMedTitle: 'السلك الطبي (الأطباء العامون والأخصائيون)',
      infoMedDesc: 'تشمل الرتب المستحدثة رتبة الطبيب المرجعي ورتبة الأخصائي خارج الصنف المميز، مع تعويضات المناوبة الاستشفائية والعدوى والخطر وعلاوة تحسين الأداء الفصلية.',
      formulaTitle: 'معادلة الحساب المعتمدة (1 إلى 7)',
      formulaSteps: '1) الأجر القاعدي = الرقم الاستدلالي للرتبة (المراسيم التنفيذية 24-422 — الجريدة الرسمية 86 و87) × 45 دج. 2) الأجر الرئيسي = القاعدي × (1 + الدرجة × 5%). 3) التعويضات النظامية (الإلزام، الدعم، التقنية) = الأجر الرئيسي × نسبة السلك. 4) المناوبات والخطر = عدد المناوبات × قيمة المناوبة + منحة العدوى والخطر. 5) اقتطاع CNAS = 9% من الخام الخاضع. 6) ضريبة IRG وفق سلم DGI (قانون المالية 2022) على الراتب الخاضع مجبوراً لعشرة دنانير (−50% بالجنوب الكبير). 7) علاوة تحسين الأداء الفصلية = 3 × الأجر الرئيسي × النسبة − 9% CNAS − 10% IRG (5% بالجنوب).',
      disclaimer: '⚠️ أداة محاكاة تقديرية مستقلة غير تابعة لأي وزارة أو جهة حكومية.',
      faqTitle: 'الأسئلة الشائعة حول رواتب قطاع الصحة 2026',
      footerText: 'محاكي راتب قطاع الصحة في الجزائر 2026 — مبني وفق المرسوم التنفيذي 24-422 وسلّم IRG 2022.',
      copiedToast: 'تم نسخ ملخص الراتب بنجاح!',
      pinnedToast: 'تم تثبيت الوضعية الحالية للمقارنة!',
      echelonPrefix: 'الدرجة',
      guardsUnit: 'مناوبات'
    },
    fr: {
      brandTitle: 'Simulateur Salaire Santé 2026',
      brandSub: 'Algérie — Décret 24-422 • JO n°86–87',
      btnPrint: 'Imprimer',
      bcHome: 'Accueil',
      bcCalc: 'Calculateurs 2026',
      bcCurrent: 'Simulateur Salaire Santé 2026',
      decreeBadge: 'Journal Officiel n°86 & 87 — Décret Exécutif 24-422 (2025–2026)',
      heroTitle: 'Simulateur de Salaire Secteur Santé en Algérie 2026 (Médecin, Spécialiste, Infirmier)',
      heroDesc: 'Calculez précisément votre salaire mensuel net et votre prime trimestrielle de rendement en intégrant l’astreinte, le soutien, la technicité, les gardes, la contagion, la CNAS (9%) et l’IRG 2022.',
      inputTitle: 'Paramètres de carrière et indemnités',
      lblGrade: 'Corps et grade de santé (Statuts particuliers 2025–2026)',
      metaIdx: 'Indice minimal',
      metaPrime: 'Indemnités',
      metaGuard: 'Garde',
      metaRend: 'Rendement',
      lblEchelon: 'Échelon (Ancienneté : 0 à 12)',
      lblContagion: 'Prime de contagion et risque',
      lblGuards: 'Nombre de gardes mensuelles (0 à 10)',
      lblZone: 'Zone géographique',
      zoneNorth: 'Nord & Hauts Plateaux',
      zoneSouth: 'Grand Sud (Abattement IRG -50%)',
      resNetTitle: 'Salaire Mensuel Net Estimé',
      resRendTitle: 'Prime trimestrielle de rendement nette (tous les 3 mois) :',
      chartGross: 'Salaire Brut',
      legMain: 'Salaire principal',
      legPrimes: 'Indemnités statutaires',
      legGuard: 'Gardes & contagion',
      rowMain: 'Salaire principal (Base + Échelon)',
      rowPrimes: 'Indemnités statutaires (Astreinte, Soutien, Technicité)',
      rowGuard: 'Gardes hospitalières + Contagion',
      rowGross: 'Salaire Brut Imposable',
      rowCnas: 'Cotisation Sécurité Sociale (CNAS 9%)',
      rowIrg: 'Impôt sur le Revenu Global (IRG 2022)',
      annualLabel: 'Revenu annuel net estimé (12 mois + 4 primes de rendement) :',
      btnCopy: 'Copier le résumé',
      btnPin: 'Épingler pour comparer',
      cmpTitle: 'Comparaison directe entre deux situations (Avant / Après promotion ou zone)',
      cmpA: 'Situation de référence (Épinglée)',
      cmpB: 'Situation actuelle (Sélectionnée)',
      cmpDiffLabel: 'Écart mensuel net entre les deux situations :',
      refTitle: 'Références légales, grilles indiciaires et méthode de calcul 2026',
      tabGrades: 'Grille des grades & primes',
      tabIrg: 'Barème IRG 2022',
      tabMethod: 'Méthode de calcul & Décrets',
      thGrade: 'Grade / Corps',
      thIdx: 'Indice',
      thBase: 'Base (Éch. 0)',
      thPrime: 'Indemnités',
      thGuard: 'Garde',
      thRend: 'Rendement',
      thBracket: 'Tranche mensuelle imposable (DA)',
      thRate: 'Taux applicable',
      thNotes: 'Notes Loi de Finances 2022',
      infoParaTitle: 'Corps Paramédical (Décret 24-422)',
      infoParaDesc: 'Indemnité d’astreinte (40%), soutien aux activités paramédicales (40% pour cat. ≤ 10 et 50% pour cat. ≥ 12), technicité (10% pour cat. ≥ 12) et prime de rendement trimestrielle de 10% à 35%.',
      infoMedTitle: 'Corps Médical (Généralistes & Spécialistes)',
      infoMedDesc: 'Inclut les nouveaux grades de Médecin Référent et Praticien Spécialiste Hors Catégorie Émérite, avec revalorisation des gardes, de la contagion et de la prime de rendement.',
      formulaTitle: 'Formule de calcul appliquée (1 à 7)',
      formulaSteps: '1) Salaire de base = Indice minimal (Décrets 24-422 — JO 86/87) × 45 DA. 2) Salaire principal = Base × (1 + Échelon × 5%). 3) Indemnités statutaires = Salaire principal × Taux du corps. 4) Gardes & Risque = Nb gardes × Tarif garde + Contagion. 5) CNAS = 9% du brut. 6) IRG selon barème DGI 2022 sur salaire imposable arrondi à la dizaine inférieure (−50% Grand Sud). 7) Prime de rendement trimestrielle = 3 × Salaire principal × Taux − 9% CNAS − 10% IRG (5% Grand Sud).',
      disclaimer: '⚠️ Outil de simulation estimatif indépendant, non affilié à un ministère ou organisme public.',
      faqTitle: 'Questions fréquentes sur les salaires de la santé 2026',
      footerText: 'Simulateur Salaire Santé Algérie 2026 — Conforme au Décret Exécutif 24-422 et au barème IRG 2022.',
      copiedToast: 'Résumé du salaire copié dans le presse-papiers !',
      pinnedToast: 'Situation actuelle épinglée pour comparaison !',
      echelonPrefix: 'Échelon',
      guardsUnit: 'gardes'
    }
  };

  // Exact IRG 2022 calculation matching the target site
  function calculateIRG(taxableIncome, isSouth) {
    const a = Math.floor(taxableIncome / 10) * 10;
    if (a <= 30000) return 0;

    const brackets = [
      { max: 20000, rate: 0 },
      { max: 40000, rate: 0.23 },
      { max: 80000, rate: 0.27 },
      { max: 160000, rate: 0.30 },
      { max: 320000, rate: 0.33 },
      { max: Infinity, rate: 0.35 }
    ];

    let rawTax = 0;
    let prevMax = 0;
    for (const b of brackets) {
      if (a > prevMax) {
        rawTax += (Math.min(a, b.max) - prevMax) * b.rate;
        prevMax = b.max;
      }
    }

    const abattement = Math.min(1500, Math.max(1000, rawTax * 0.4));
    let irg = Math.max(0, rawTax - abattement);

    if (a > 30000 && a <= 35000) {
      irg = Math.max(0, irg * (137 / 51) - 27925 / 8);
    }

    if (isSouth) {
      irg *= 0.5;
    }

    return Math.round(irg);
  }

  function simulateSalary(state) {
    const grade = GRADES.find((g) => g.id === state.gradeId) || GRADES[2];
    const echelon = Math.max(0, Math.min(12, Number(state.echelon) || 0));
    const guards = Math.max(0, Math.min(10, Number(state.guards) || 0));
    const isSouth = state.zone === 'south';
    const contagion = Number(state.contagion) || 0;

    const mainSalary = grade.idx * 45 * (1 + echelon * 0.05);
    const primes = mainSalary * (grade.prime / 100);
    const guardAndContagion = guards * grade.guard + contagion;
    const gross = mainSalary + primes + guardAndContagion;
    const cnas = Math.round(gross * 0.09);
    const taxable = gross - cnas;
    const irg = calculateIRG(taxable, isSouth);
    const net = taxable - irg;
    const rendement = mainSalary * (grade.rend / 100) * 3 * 0.91 * (1 - (isSouth ? 0.05 : 0.1));
    const annualNet = net * 12 + rendement * 4;

    return {
      grade,
      echelon,
      guards,
      isSouth,
      contagion,
      mainSalary,
      primes,
      guardAndContagion,
      gross,
      cnas,
      irg,
      net,
      rendement,
      annualNet
    };
  }

  let lang = localStorage.getItem('health_sim_lang') || 'ar';
  let theme = localStorage.getItem('health_sim_theme') || 'light';

  const currentState = {
    gradeId: 'isp_12',
    echelon: 0,
    guards: 4,
    zone: 'north',
    contagion: 7500
  };

  let pinnedState = {
    gradeId: 'isp_10',
    echelon: 0,
    guards: 0,
    zone: 'north',
    contagion: 4000
  };

  const el = (id) => document.getElementById(id);

  function currencyUnit() {
    return lang === 'fr' ? 'DA' : 'دج';
  }

  function fmt(num) {
    return `${Math.round(num).toLocaleString('fr-FR')} ${currencyUnit()}`;
  }

  function showToast(msg) {
    const t = el('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2400);
  }

  function populateSelects() {
    const gradeSelect = el('hlt-grade');
    const prevGrade = currentState.gradeId;
    gradeSelect.innerHTML = '';

    const groups = new Map();
    for (const g of GRADES) {
      const grpName = lang === 'fr' ? g.groupFr : g.groupAr;
      if (!groups.has(grpName)) groups.set(grpName, []);
      groups.get(grpName).push(g);
    }

    for (const [grpLabel, items] of groups.entries()) {
      const optgroup = document.createElement('optgroup');
      optgroup.label = grpLabel;
      for (const item of items) {
        const opt = document.createElement('option');
        opt.value = item.id;
        opt.textContent = lang === 'fr' ? item.labelFr : item.labelAr;
        if (item.id === prevGrade) opt.selected = true;
        optgroup.appendChild(opt);
      }
      gradeSelect.appendChild(optgroup);
    }

    const echSelect = el('hlt-echelon');
    echSelect.innerHTML = '';
    for (let i = 0; i <= 12; i++) {
      const opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = `${I18N[lang].echelonPrefix} ${i} (+${i * 5}%)`;
      if (i === currentState.echelon) opt.selected = true;
      echSelect.appendChild(opt);
    }

    const contSelect = el('hlt-contagion');
    contSelect.innerHTML = '';
    for (const c of CONTAGION_OPTIONS) {
      const opt = document.createElement('option');
      opt.value = String(c.value);
      opt.textContent = lang === 'fr' ? c.fr : c.ar;
      if (c.value === currentState.contagion) opt.selected = true;
      contSelect.appendChild(opt);
    }
  }

  function renderTablesAndFaq() {
    const gBody = el('grades-table-body');
    gBody.innerHTML = GRADES.map((g) => `
      <tr>
        <td><strong>${lang === 'fr' ? g.labelFr : g.labelAr}</strong></td>
        <td>${g.idx}</td>
        <td>${fmt(g.idx * 45)}</td>
        <td>${g.prime}%</td>
        <td>${fmt(g.guard)}</td>
        <td>${g.rend}%</td>
      </tr>
    `).join('');

    const iBody = el('irg-table-body');
    iBody.innerHTML = IRG_BRACKETS.map((b) => `
      <tr>
        <td><strong>${lang === 'fr' ? b.rangeFr : b.rangeAr}</strong></td>
        <td><span class="label-pill">${b.rate}</span></td>
        <td>${lang === 'fr' ? b.noteFr : b.noteAr}</td>
      </tr>
    `).join('');

    const faqList = el('faq-list');
    faqList.innerHTML = FAQS.map((f, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="faq-q">
          <span>${lang === 'fr' ? f.qFr : f.qAr}</span>
          <span class="faq-chevron">⌄</span>
        </button>
        <div class="faq-a">${lang === 'fr' ? f.aFr : f.aAr}</div>
      </div>
    `).join('');

    faqList.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.parentElement.classList.toggle('open');
      });
    });
  }

  function updateDonutChart(res) {
    const C = 2 * Math.PI * 46; // ~289.026
    const total = res.gross || 1;
    const pMain = res.mainSalary / total;
    const pPrimes = res.primes / total;
    const pGuard = res.guardAndContagion / total;

    const lenMain = pMain * C;
    const lenPrimes = pPrimes * C;
    const lenGuard = pGuard * C;

    const segMain = el('seg-main');
    const segPrimes = el('seg-primes');
    const segGuard = el('seg-guard');

    segMain.setAttribute('stroke-dasharray', `${lenMain} ${C}`);
    segMain.setAttribute('stroke-dashoffset', '0');

    segPrimes.setAttribute('stroke-dasharray', `${lenPrimes} ${C}`);
    segPrimes.setAttribute('stroke-dashoffset', String(-lenMain));

    segGuard.setAttribute('stroke-dasharray', `${lenGuard} ${C}`);
    segGuard.setAttribute('stroke-dashoffset', String(-(lenMain + lenPrimes)));

    el('leg-main-pct').textContent = `${Math.round(pMain * 100)}%`;
    el('leg-primes-pct').textContent = `${Math.round(pPrimes * 100)}%`;
    el('leg-guard-pct').textContent = `${Math.round(pGuard * 100)}%`;
  }

  function updateComparison(currentRes) {
    const pinnedRes = simulateSalary(pinnedState);
    const getDesc = (s, r) => {
      const gName = (lang === 'fr' ? r.grade.labelFr : r.grade.labelAr).split('—')[0].trim();
      const zoneLabel = s.zone === 'south' ? (lang === 'fr' ? 'Sud' : 'الجنوب') : (lang === 'fr' ? 'Nord' : 'الشمال');
      return `${gName} • ${I18N[lang].echelonPrefix} ${s.echelon} • ${s.guards} ${I18N[lang].guardsUnit} • ${zoneLabel}`;
    };

    el('cmp-a-desc').textContent = getDesc(pinnedState, pinnedRes);
    el('cmp-a-net').textContent = fmt(pinnedRes.net);
    el('cmp-b-desc').textContent = getDesc(currentState, currentRes);
    el('cmp-b-net').textContent = fmt(currentRes.net);

    const diff = currentRes.net - pinnedRes.net;
    const pct = pinnedRes.net > 0 ? ((diff / pinnedRes.net) * 100).toFixed(1) : '0.0';
    const sign = diff >= 0 ? '+' : '';
    const diffEl = el('cmp-diff-val');
    diffEl.textContent = `${sign}${fmt(diff)} (${sign}${pct}%)`;
    diffEl.style.color = diff >= 0 ? 'var(--primary-dark)' : 'var(--danger)';
  }

  function render() {
    const res = simulateSalary(currentState);

    el('meta-idx-val').textContent = String(res.grade.idx);
    el('meta-prime-val').textContent = `${res.grade.prime}%`;
    el('meta-guard-val').textContent = fmt(res.grade.guard);
    el('meta-rend-val').textContent = `${res.grade.rend}%`;

    el('echelon-pill').textContent = `+${currentState.echelon * 5}%`;
    el('guards-pill').textContent = `${currentState.guards} ${I18N[lang].guardsUnit}`;

    el('hlt-res-net').textContent = fmt(res.net);
    el('hlt-res-rend').textContent = fmt(res.rendement);
    el('hlt-res-gross-short').textContent = fmt(res.gross);
    el('hlt-res-main').textContent = fmt(res.mainSalary);
    el('hlt-res-primes').textContent = fmt(res.primes);
    el('hlt-res-guard').textContent = fmt(res.guardAndContagion);
    el('hlt-res-gross').textContent = fmt(res.gross);
    el('hlt-res-cnas').textContent = `- ${fmt(res.cnas)}`;
    el('hlt-res-irg').textContent = `- ${fmt(res.irg)}`;
    el('hlt-res-annual').textContent = fmt(res.annualNet);

    updateDonutChart(res);
    updateComparison(res);
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    el('lang-label').textContent = lang === 'ar' ? 'FR' : 'AR';

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (I18N[lang][key]) {
        node.textContent = I18N[lang][key];
      }
    });

    populateSelects();
    renderTablesAndFaq();
    render();
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    el('theme-toggle').textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  // Event listeners
  el('hlt-grade').addEventListener('change', (e) => {
    currentState.gradeId = e.target.value;
    render();
  });

  el('hlt-echelon').addEventListener('change', (e) => {
    currentState.echelon = Number(e.target.value);
    render();
  });

  el('hlt-contagion').addEventListener('change', (e) => {
    currentState.contagion = Number(e.target.value);
    render();
  });

  el('hlt-guards').addEventListener('input', (e) => {
    currentState.guards = Number(e.target.value);
    render();
  });

  document.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentState.zone = btn.getAttribute('data-zone');
      render();
    });
  });

  el('lang-toggle').addEventListener('click', () => {
    lang = lang === 'ar' ? 'fr' : 'ar';
    localStorage.setItem('health_sim_lang', lang);
    applyLanguage();
  });

  el('theme-toggle').addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('health_sim_theme', theme);
    applyTheme();
  });

  el('print-btn').addEventListener('click', () => window.print());

  el('pin-compare-btn').addEventListener('click', () => {
    pinnedState = { ...currentState };
    render();
    showToast(I18N[lang].pinnedToast);
  });

  el('copy-btn').addEventListener('click', async () => {
    const res = simulateSalary(currentState);
    const gradeLabel = lang === 'fr' ? res.grade.labelFr : res.grade.labelAr;
    const summary = [
      `🩺 ${I18N[lang].brandTitle}`,
      `${gradeLabel} | ${I18N[lang].echelonPrefix} ${currentState.echelon}`,
      `✅ ${I18N[lang].resNetTitle}: ${fmt(res.net)}`,
      `📈 ${I18N[lang].resRendTitle} ${fmt(res.rendement)}`,
      `• ${I18N[lang].rowMain}: ${fmt(res.mainSalary)}`,
      `• ${I18N[lang].rowPrimes}: ${fmt(res.primes)}`,
      `• ${I18N[lang].rowGuard}: ${fmt(res.guardAndContagion)}`,
      `• CNAS (9%): -${fmt(res.cnas)} | IRG: -${fmt(res.irg)}`
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      showToast(I18N[lang].copiedToast);
    } catch {
      showToast(I18N[lang].copiedToast);
    }
  });

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.getAttribute('data-tab');
      document.querySelectorAll('.tab-panel').forEach((p) => {
        p.classList.toggle('hidden', p.id !== target);
      });
    });
  });

  applyTheme();
  applyLanguage();
})();
