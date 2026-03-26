// ===== بيانات المحاضرات والأسئلة =====
// Mohamed Atef Biochemistry Quiz Platform

const LECTURES_DATA = {
  lecture1: {
    id: 'lecture1',
    title: 'المحاضرة الأولى: مقدمة في الكيمياء الحيوية',
    titleEn: 'Introduction to Biochemistry',
    icon: '🧬',
    color: '#6C63FF',
    summary: [
      { title: 'تعريف الكيمياء الحيوية', content: 'علم يدرس الأساس الكيميائي للحياة والمواد داخل الخلية الحية (البروتوبلازم).' },
      { title: 'المركبات العضوية مقابل غير العضوية', content: 'العضوية: تحتوي على كربون وهيدروجين، جزيئات كبيرة، غير كهارل. غير العضوية: نادراً ما تحتوي كربون، جزيئات صغيرة، كهارل.' },
      { title: 'المركبات العضوية الرئيسية الأربعة', content: 'الكربوهيدرات، الليبيدات (الدهون)، البروتينات، الأحماض النووية.' },
      { title: 'البوليمرات والمونومرات', content: 'المونومر = وحدة بنائية واحدة. البوليمر = سلسلة من المونومرات. تتكون بتفاعل التكثيف (نزع ماء).' },
      { title: 'تفاعل التكثيف والتحلل المائي', content: 'التكثيف: يبني البوليمرات بنزع جزيء ماء. التحلل المائي: يكسر البوليمرات بإضافة ماء.' },
      { title: 'الكربوهيدرات', content: 'مصدر رئيسي للطاقة. الصيغة العامة (CH₂O)n. نسبة C:H:O = 1:2:1.' },
      { title: 'الأيض (Metabolism)', content: 'البناء (Anabolism): يصنع جزيئات كبيرة من صغيرة ويستهلك ATP. الهدم (Catabolism): يكسر جزيئات كبيرة وينتج طاقة.' },
      { title: 'أنواع الروابط الكيميائية (من الأقوى للأضعف)', content: 'تساهمية > أيونية > هيدروجينية > كارهة للماء > فان دير فال' }
    ],
    keyTerms: [
      { term: 'Protoplasm', meaning: 'البروتوبلازم - المادة الحية داخل الخلية' },
      { term: 'Monomer', meaning: 'مونومر - الوحدة البنائية الواحدة' },
      { term: 'Polymer', meaning: 'بوليمر - جزيء كبير من وحدات متكررة' },
      { term: 'Anabolism', meaning: 'البناء - تصنيع جزيئات كبيرة يستهلك ATP' },
      { term: 'Catabolism', meaning: 'الهدم - تكسير الجزيئات وإنتاج الطاقة' },
      { term: 'Condensation', meaning: 'تفاعل التكثيف - ربط المونومرات بنزع ماء' },
      { term: 'Hydrolysis', meaning: 'التحلل المائي - كسر البوليمرات بإضافة ماء' },
      { term: 'Covalent Bond', meaning: 'الرابطة التساهمية - مشاركة الإلكترونات (أقوى رابطة)' }
    ],
    questions: [
      {
        id: 'l1q1',
        question: 'Which of the following reactions removes water to join monomers?',
        questionAr: 'أي التفاعلات التالية ينزع الماء لربط المونومرات؟',
        options: ['Hydrolysis', 'Condensation', 'Oxidation', 'Reduction'],
        correct: 1,
        explanation: 'تفاعل التكثيف (Condensation) هو الذي يربط المونومرات عن طريق نزع جزيء ماء لتكوين البوليمرات.'
      },
      {
        id: 'l1q2',
        question: 'Which of the following reactions breaks polymers by adding water?',
        questionAr: 'أي التفاعلات يكسر البوليمرات بإضافة الماء؟',
        options: ['Condensation', 'Neutralization', 'Hydrolysis', 'Polymerization'],
        correct: 2,
        explanation: 'التحلل المائي (Hydrolysis) هو عكس التكثيف، يضيف ماء ليكسر الروابط بين المونومرات.'
      },
      {
        id: 'l1q3',
        question: 'Which of the following represents the general carbohydrate formula?',
        questionAr: 'ما هي الصيغة العامة للكربوهيدرات؟',
        options: ['CH₄', 'CO₂', '(CH₂O)n', 'C₂H₆'],
        correct: 2,
        explanation: 'الصيغة العامة للكربوهيدرات هي (CH₂O)n حيث n عدد ذرات الكربون.'
      },
      {
        id: 'l1q4',
        question: 'Which of the following is the primary role of carbohydrates?',
        questionAr: 'ما هو الدور الرئيسي للكربوهيدرات؟',
        options: ['Hormone production', 'Structural DNA storage', 'Energy source', 'Insulation'],
        correct: 2,
        explanation: 'الكربوهيدرات هي المصدر الرئيسي للطاقة في الجسم، توفر أكثر من 50% من الاحتياج اليومي.'
      },
      {
        id: 'l1q5',
        question: 'Which of the following best describes lipids?',
        questionAr: 'أي مما يلي يصف الليبيدات بشكل أفضل؟',
        options: ['Polar molecules', 'Long hydrocarbon chains', 'Nitrogen-rich compounds', 'Water-soluble molecules'],
        correct: 1,
        explanation: 'الليبيدات تتميز بسلاسل هيدروكربونية طويلة وهي غير قطبية وغير قابلة للذوبان في الماء.'
      },
      {
        id: 'l1q6',
        question: 'Which of the following are the monomers of a protein polymer?',
        questionAr: 'ما هي المونومرات المكونة للبروتين؟',
        options: ['Fatty acids', 'Nucleotides', 'Amino acids', 'Sugars'],
        correct: 2,
        explanation: 'الأحماض الأمينية (Amino acids) هي الوحدات البنائية للبروتينات، وترتبط ببعضها برابطة ببتيدية.'
      },
      {
        id: 'l1q7',
        question: 'Which of the following bonds links amino acids?',
        questionAr: 'ما هي الرابطة التي تربط الأحماض الأمينية؟',
        options: ['Ionic bond', 'Hydrogen bond', 'Peptide bond', 'Glycosidic bond'],
        correct: 2,
        explanation: 'الرابطة الببتيدية (Peptide bond) هي التي تربط الأحماض الأمينية ببعضها في سلسلة البروتين.'
      },
      {
        id: 'l1q8',
        question: 'Which of the following describes cellular metabolism?',
        questionAr: 'أي مما يلي يصف الأيض الخلوي؟',
        options: ['DNA replication only', 'All chemical reactions in cells', 'Oxygen transport', 'Heat production'],
        correct: 1,
        explanation: 'الأيض الخلوي يشمل كل التفاعلات الكيميائية داخل الخلية الحية.'
      },
      {
        id: 'l1q9',
        question: 'Which of the following defines anabolism?',
        questionAr: 'أي مما يلي يعرّف عملية البناء (Anabolism)؟',
        options: ['Molecule breakdown', 'Energy release', 'Biomolecule synthesis', 'Waste elimination'],
        correct: 2,
        explanation: 'البناء (Anabolism) هو تصنيع الجزيئات الحيوية الكبيرة من وحدات صغيرة مع استهلاك الطاقة (ATP).'
      },
      {
        id: 'l1q10',
        question: 'Which of the following bonds is strongest?',
        questionAr: 'أي الروابط هي الأقوى؟',
        options: ['Van der Waals', 'Hydrogen bond', 'Ionic bond', 'Covalent bond'],
        correct: 3,
        explanation: 'الرابطة التساهمية (Covalent bond) هي الأقوى لأنها تعتمد على مشاركة متبادلة للإلكترونات.'
      },
      {
        id: 'l1q11',
        question: 'Which of the following bonds involves electron sharing?',
        questionAr: 'أي الروابط تتضمن مشاركة الإلكترونات؟',
        options: ['Ionic bond', 'Covalent bond', 'Hydrogen bond', 'Hydrophobic interaction'],
        correct: 1,
        explanation: 'الرابطة التساهمية (Covalent) تعتمد على المشاركة المتبادلة للإلكترونات بين ذرتين.'
      },
      {
        id: 'l1q12',
        question: 'Which of the following describes ionic bonding?',
        questionAr: 'أي مما يلي يصف الرابطة الأيونية؟',
        options: ['Equal electron sharing', 'Electron transfer between atoms', 'Temporary dipole attraction', 'Water exclusion'],
        correct: 1,
        explanation: 'الرابطة الأيونية تعتمد على انتقال (نقل) الإلكترونات من ذرة لأخرى، مما ينشئ أيونات موجبة وسالبة تتجاذب.'
      },
      {
        id: 'l1q13',
        question: 'Which of the following reactions would a cell use to build a protein chain?',
        questionAr: 'أي التفاعلات تستخدمها الخلية لبناء سلسلة بروتين؟',
        options: ['Hydrolysis', 'Condensation', 'Oxidation', 'Ionization'],
        correct: 1,
        explanation: 'الخلية تستخدم تفاعل التكثيف (Condensation) لربط الأحماض الأمينية ببعضها لبناء سلاسل البروتين.'
      },
      {
        id: 'l1q14',
        question: 'Which of the following explains why lipids cluster in water?',
        questionAr: 'لماذا تتجمع الليبيدات في الماء؟',
        options: ['Hydrogen bonding', 'Ionic attraction', 'Hydrophobic interaction', 'Covalent bonding'],
        correct: 2,
        explanation: 'الليبيدات غير قطبية، لذا تتجمع بسبب التفاعل الكاره للماء (Hydrophobic interaction) بعيداً عن جزيئات الماء.'
      },
      {
        id: 'l1q15',
        question: 'Which metabolic pathway generates ATP from nutrients?',
        questionAr: 'أي المسارات الأيضية تنتج ATP من المغذيات؟',
        options: ['Anabolism', 'Catabolism', 'Polymerization', 'Condensation'],
        correct: 1,
        explanation: 'الهدم (Catabolism) هو الذي يكسر الجزيئات الكبيرة وينتج الطاقة على شكل ATP.'
      },
      {
        id: 'l1q16',
        question: 'Which bond is considered the weakest chemical bond?',
        questionAr: 'أي الروابط يعتبر الأضعف؟',
        options: ['Covalent bond', 'Ionic bond', 'Hydrogen bond', 'Hydrophobic bond'],
        correct: 3,
        explanation: 'الرابطة الأضعف من بين هذه الخيارات هي الكارهة للماء (Hydrophobic), وفي الواقع قوى فان دير فال هي الأضعف بشكل عام.'
      }
    ]
  },

  lecture2: {
    id: 'lecture2',
    title: 'المحاضرة الثانية: تركيب الخلية ووظائفها',
    titleEn: 'Cell Structure and Function',
    icon: '🔬',
    color: '#FF6B6B',
    summary: [
      { title: 'تعريف الخلية', content: 'أصغر وحدة قادرة على أداء وظائف الحياة. تتكون من: غشاء خلوي، نواة (في الخلايا حقيقية النواة)، وسيتوبلازم.' },
      { title: 'الغشاء الخلوي', content: 'يتكون من طبقة ثنائية من الفوسفوليبيدات. البروتينات تعمل كقنوات ومضخات للنقل. الكربوهيدرات مسؤولة عن التعرف بين الخلايا (Cell recognition).' },
      { title: 'وظائف الغشاء', content: '1-حماية الخلية، 2-النقل المنظم (النفاذية الاختيارية)، 3-التعرف على الخلايا الأخرى.' },
      { title: 'النواة', content: 'مركز التحكم في الخلية. تحتوي على DNA والكروماتين. الكروماتين = DNA + بروتينات هيستون. يتحول إلى كروموسومات أثناء انقسام الخلية.' },
      { title: 'الميتوكوندريا', content: 'أكبر عضية في السيتوبلازم. "مصنع الطاقة" - تنتج ATP. لها غشاء خارجي وداخلي.' },
      { title: 'الشبكة الإندوبلازمية', content: 'الخشنة (Rough ER): عليها ريبوسومات، تصنع البروتينات للتصدير. الملساء (Smooth ER): تصنع الفوسفوليبيدات والدهون.' },
      { title: 'الريبوسومات', content: '"مصانع البروتين". أصغر عضية. نوعان: حرة (بروتينات للداخل) ومرتبطة بالـ ER (بروتينات للتصدير).' },
      { title: 'الليزوسومات', content: '"طاقم التنظيف". تحتوي على إنزيمات هاضمة. إذا انفجرت داخل الخلية → هضم ذاتي للخلية وموتها.' }
    ],
    keyTerms: [
      { term: 'Selective Permeability', meaning: 'النفاذية الاختيارية - التحكم في دخول وخروج المواد' },
      { term: 'Organelle', meaning: 'عضية - تركيب خلوي صغير يؤدي وظيفة متخصصة' },
      { term: 'Chromatin', meaning: 'كروماتين - DNA مرتبط ببروتينات الهيستون' },
      { term: 'Histones', meaning: 'هيستونات - بروتينات مرتبطة بـ DNA في النواة' },
      { term: 'Mitochondria', meaning: 'ميتوكوندريا - مصنع الطاقة (ATP) في الخلية' },
      { term: 'Lysosome', meaning: 'ليزوسوم - يحتوي إنزيمات هاضمة لتنظيف الخلية' },
      { term: 'Ribosome', meaning: 'ريبوسوم - مصنع البروتين في الخلية' },
      { term: 'Endoplasmic Reticulum', meaning: 'الشبكة الإندوبلازمية - جهاز تصنيع ونقل داخل الخلية' }
    ],
    questions: [
      {
        id: 'l2q1',
        question: 'Which of the following is the smallest unit capable of performing life functions?',
        questionAr: 'أي مما يلي هو أصغر وحدة قادرة على أداء وظائف الحياة؟',
        options: ['Tissue', 'Organ', 'Cell', 'Organelle'],
        correct: 2,
        explanation: 'الخلية (Cell) هي أصغر وحدة حية قادرة على أداء جميع وظائف الحياة.'
      },
      {
        id: 'l2q2',
        question: 'Which of the following primarily makes up the cell membrane?',
        questionAr: 'ما المكون الرئيسي للغشاء الخلوي؟',
        options: ['DNA strands', 'Lipid bilayer', 'Ribosomal RNA', 'Enzymes'],
        correct: 1,
        explanation: 'الغشاء الخلوي مكون أساساً من طبقة ثنائية من الفوسفوليبيدات (Lipid bilayer).'
      },
      {
        id: 'l2q3',
        question: 'Which of the following structures is found only in eukaryotic cells?',
        questionAr: 'أي التراكيب توجد فقط في الخلايا حقيقية النواة؟',
        options: ['Cytoplasm', 'Ribosome', 'Nucleus', 'Cell membrane'],
        correct: 2,
        explanation: 'النواة الحقيقية (Nucleus) المحاطة بغشاء توجد فقط في الخلايا حقيقية النواة (Eukaryotes).'
      },
      {
        id: 'l2q4',
        question: 'Which of the following is a major function of membrane proteins?',
        questionAr: 'ما هي الوظيفة الرئيسية لبروتينات الغشاء؟',
        options: ['Energy storage', 'Acting as channels and pumps', 'DNA replication', 'Chromosome formation'],
        correct: 1,
        explanation: 'بروتينات الغشاء تعمل كقنوات ومضخات تتحكم في مرور الجزيئات داخل وخارج الخلية.'
      },
      {
        id: 'l2q5',
        question: 'Which membrane component is responsible for cell recognition?',
        questionAr: 'أي مكون في الغشاء مسؤول عن التعرف بين الخلايا؟',
        options: ['Phospholipids', 'Proteins', 'Carbohydrates', 'ATP'],
        correct: 2,
        explanation: 'الكربوهيدرات المرتبطة بسطح الغشاء تلعب دوراً أساسياً في تعرف الخلايا على بعضها (Cell recognition).'
      },
      {
        id: 'l2q6',
        question: 'Which of the following best explains selective permeability?',
        questionAr: 'أي مما يلي يفسر النفاذية الاختيارية؟',
        options: ['Energy production', 'Controlled transport of substances', 'Cell digestion', 'Chromosome division'],
        correct: 1,
        explanation: 'النفاذية الاختيارية تعني التحكم المنظم في دخول وخروج المواد من خلال الغشاء.'
      },
      {
        id: 'l2q7',
        question: 'Which of the following proteins are associated with DNA in chromatin?',
        questionAr: 'أي البروتينات مرتبطة بـ DNA في الكروماتين؟',
        options: ['Enzymes', 'Histones', 'Ribosomal proteins', 'Membrane proteins'],
        correct: 1,
        explanation: 'بروتينات الهيستون (Histones) هي التي ترتبط بـ DNA لتكوين الكروماتين داخل النواة.'
      },
      {
        id: 'l2q8',
        question: 'Which of the following organelles is known as the powerhouse of the cell?',
        questionAr: 'أي العضيات تُعرف بأنها "مصنع الطاقة" في الخلية؟',
        options: ['Ribosome', 'Lysosome', 'Mitochondrion', 'Nucleus'],
        correct: 2,
        explanation: 'الميتوكوندريا (Mitochondrion) هي مصنع الطاقة لأن معظم جزيئات ATP تُصنع فيها.'
      },
      {
        id: 'l2q9',
        question: 'Which organelle is most likely defective in a cell with reduced ATP production?',
        questionAr: 'أي عضية من المرجح أن تكون معطلة في خلية تنتج ATP بكمية قليلة؟',
        options: ['Lysosome', 'Ribosome', 'Mitochondrion', 'Nucleus'],
        correct: 2,
        explanation: 'الميتوكوندريا هي المسؤولة عن إنتاج ATP، لذا تعطلها يقلل من الطاقة المتاحة للخلية.'
      },
      {
        id: 'l2q10',
        question: 'Which is the primary function of rough endoplasmic reticulum?',
        questionAr: 'ما هي الوظيفة الرئيسية للشبكة الإندوبلازمية الخشنة؟',
        options: ['Lipid synthesis', 'Protein synthesis', 'Waste removal', 'DNA storage'],
        correct: 1,
        explanation: 'الشبكة الإندوبلازمية الخشنة (Rough ER) متخصصة في تصنيع البروتينات بسبب وجود الريبوسومات عليها.'
      },
      {
        id: 'l2q11',
        question: 'Which organelles are called protein factories?',
        questionAr: 'أي العضيات تسمى "مصانع البروتين"؟',
        options: ['Lysosomes', 'Ribosomes', 'Mitochondria', 'Nucleus'],
        correct: 1,
        explanation: 'الريبوسومات (Ribosomes) هي مصانع البروتين حيث تتم عملية ترجمة الشيفرة الوراثية لتصنيع البروتينات.'
      },
      {
        id: 'l2q12',
        question: 'Which is the main function of lysosomes?',
        questionAr: 'ما هي الوظيفة الرئيسية للليزوسومات؟',
        options: ['ATP production', 'Intracellular digestion', 'Cell recognition', 'Protein export'],
        correct: 1,
        explanation: 'الليزوسومات تحتوي على إنزيمات هاضمة تقوم بهضم المواد غير المرغوب فيها داخل الخلية.'
      },
      {
        id: 'l2q13',
        question: 'What is expected if lysosomes rupture inside a cell?',
        questionAr: 'ماذا يحدث إذا انفجرت الليزوسومات داخل الخلية؟',
        options: ['Increased energy production', 'Enhanced protein synthesis', 'Cellular self-digestion', 'Faster cell division'],
        correct: 2,
        explanation: 'إذا انفجرت الليزوسومات، تتحرر الإنزيمات الهاضمة وتبدأ في هضم مكونات الخلية نفسها (الهضم الذاتي).'
      },
      {
        id: 'l2q14',
        question: 'What process is impaired if ribosomes cannot attach to ER?',
        questionAr: 'أي عملية ستتأثر إذا لم تتمكن الريبوسومات من الارتباط بالشبكة الإندوبلازمية؟',
        options: ['Lipid synthesis', 'Protein export', 'DNA replication', 'Cellular digestion'],
        correct: 1,
        explanation: 'الريبوسومات المرتبطة بالشبكة الإندوبلازمية الخشنة تصنع البروتينات المخصصة للتصدير خارج الخلية.'
      },
      {
        id: 'l2q15',
        question: 'Which function is impaired if membrane carbohydrates are removed?',
        questionAr: 'أي وظيفة ستتأثر إذا أُزيلت الكربوهيدرات من الغشاء؟',
        options: ['ATP generation', 'Cell recognition', 'Chromatin formation', 'Lipid synthesis'],
        correct: 1,
        explanation: 'الكربوهيدرات السطحية مسؤولة عن تعرف الخلايا على بعضها، وإزالتها يعطل هذه الوظيفة.'
      }
    ]
  },

  lecture3: {
    id: 'lecture3',
    title: 'المحاضرة الثالثة: كيمياء الكربوهيدرات',
    titleEn: 'Carbohydrate Chemistry',
    icon: '🍬',
    color: '#4ECDC4',
    summary: [
      { title: 'تعريف الكربوهيدرات', content: 'مواد عضوية تتكون من كربون وهيدروجين وأكسجين. كيميائياً: Polyhydroxyaldehyde أو Polyhydroxyketone. الصيغة العامة: (CH₂O)n' },
      { title: 'أهميتها', content: 'توفر أكثر من نصف الطاقة اليومية. تدخل في تركيب الأحماض النووية (Ribose, Deoxyribose).' },
      { title: 'التصنيف', content: 'أحادية (1 وحدة): جلوكوز، فركتوز. ثنائية (2 وحدة): سكروز، لاكتوز، مالتوز. قليلة التعدد (3-7). متعددة (>7): نشا، جليكوجين، سليلوز.' },
      { title: 'السكريات الأحادية المهمة', content: 'جلوكوز: سكر الدم الرئيسي. فركتوز: سكر الفاكهة. جالاكتوز: في الحليب. ريبوز (5 كربون): في RNA. ديوكسي ريبوز: في DNA.' },
      { title: 'السكريات الثنائية', content: 'سكروز = جلوكوز + فركتوز (غير مختزل). لاكتوز = جلوكوز + جالاكتوز (سكر الحليب). مالتوز = جلوكوز + جلوكوز.' },
      { title: 'السكريات المتعددة', content: 'النشا: مخزن الطاقة في النبات. جليكوجين: مخزن الطاقة في الحيوانات. سليلوز: في جدار النبات، غير قابل للهضم، يمنع الإمساك.' },
      { title: 'الكربوهيدرات المعقدة (GAGs)', content: 'حمض الهيالورونيك: في المفاصل والعين (الوحيد الخالي من الكبريت). هيبارين: مضاد للتجلط.' },
      { title: 'D و L form', content: 'يحدد بناءً على اتجاه مجموعة OH على الكربون قبل الأخير. D: OH لليمين. L: OH لليسار.' }
    ],
    keyTerms: [
      { term: 'Monosaccharide', meaning: 'سكر أحادي - وحدة سكر واحدة' },
      { term: 'Disaccharide', meaning: 'سكر ثنائي - وحدتا سكر' },
      { term: 'Polysaccharide', meaning: 'سكر متعدد - أكثر من 7 وحدات' },
      { term: 'Glycogen', meaning: 'جليكوجين - مخزن الطاقة في الحيوانات' },
      { term: 'Cellulose', meaning: 'سليلوز - ألياف غذائية لا يهضمها الإنسان' },
      { term: 'Heparin', meaning: 'هيبارين - مضاد للتجلط من نوع GAG' },
      { term: 'Hyaluronic acid', meaning: 'حمض الهيالورونيك - لتزييت المفاصل (خالٍ من الكبريت)' },
      { term: 'Lactose', meaning: 'لاكتوز - سكر الحليب (جلوكوز + جالاكتوز)' }
    ],
    questions: [
      {
        id: 'l3q1',
        question: 'Which of the following best describes carbohydrates?',
        questionAr: 'أي مما يلي يصف الكربوهيدرات بشكل أفضل؟',
        options: ['Organic compounds containing nitrogen', 'Organic substances containing carbon, hydrogen, and oxygen', 'Lipids containing oxygen', 'Proteins containing carbon'],
        correct: 1,
        explanation: 'الكربوهيدرات مواد عضوية تحتوي على كربون وهيدروجين وأكسجين.'
      },
      {
        id: 'l3q2',
        question: 'Which of the following defines carbohydrates chemically?',
        questionAr: 'ما هو التعريف الكيميائي للكربوهيدرات؟',
        options: ['Polyhydroxy alcohols only', 'Polyhydroxyaldehydes or polyhydroxyketones', 'Amino acids with hydroxyl groups', 'Fatty acids with oxygen'],
        correct: 1,
        explanation: 'تعريف الكربوهيدرات كيميائياً: Polyhydroxyaldehydes أو Polyhydroxyketones.'
      },
      {
        id: 'l3q3',
        question: 'Which of the following represents the general formula of monosaccharides?',
        questionAr: 'ما هي الصيغة العامة للسكريات الأحادية؟',
        options: ['CnH2n+2', 'CnH2nOn', 'CnHnOn', 'CnH2nO2'],
        correct: 1,
        explanation: 'الصيغة العامة للسكريات الأحادية هي CnH2nOn.'
      },
      {
        id: 'l3q4',
        question: 'Which macromolecule provides more than half of the body\'s daily energy requirement?',
        questionAr: 'أي الجزيئات الكبيرة توفر أكثر من نصف الاحتياج اليومي للطاقة؟',
        options: ['Proteins', 'Lipids', 'Carbohydrates', 'Vitamins'],
        correct: 2,
        explanation: 'الكربوهيدرات هي المصدر الرئيسي للطاقة وتوفر أكثر من 50% من احتياجات الجسم اليومية.'
      },
      {
        id: 'l3q5',
        question: 'Which monosaccharide is the principal sugar in blood?',
        questionAr: 'أي السكريات الأحادية هو السكر الرئيسي في الدم؟',
        options: ['Fructose', 'Ribose', 'Glucose', 'Galactose'],
        correct: 2,
        explanation: 'الجلوكوز (Glucose) هو السكر الرئيسي في الدم، وهو المصدر الأساسي للطاقة للخلايا.'
      },
      {
        id: 'l3q6',
        question: 'Which of the following is classified as a pentose?',
        questionAr: 'أي مما يلي يصنف كسكر خماسي (Pentose)؟',
        options: ['Glucose', 'Fructose', 'Ribose', 'Maltose'],
        correct: 2,
        explanation: 'الريبوز (Ribose) سكر خماسي (5 كربون) يدخل في تركيب RNA.'
      },
      {
        id: 'l3q7',
        question: 'Which of the following determines whether a monosaccharide is D or L form?',
        questionAr: 'ما الذي يحدد شكل D أو L للسكر الأحادي؟',
        options: ['Number of carbons', 'Position of carbonyl group', 'Orientation of the OH group on the carbon before the last', 'Ring size'],
        correct: 2,
        explanation: 'يُحدد شكل D أو L بناءً على اتجاه مجموعة OH على ذرة الكربون قبل الأخيرة. D: OH لليمين، L: OH لليسار.'
      },
      {
        id: 'l3q8',
        question: 'Which is a non-reducing sugar?',
        questionAr: 'أي من السكريات التالية سكر غير مختزل؟',
        options: ['Glucose', 'Lactose', 'Maltose', 'Sucrose'],
        correct: 3,
        explanation: 'السكروز (Sucrose) هو السكر الثنائي الوحيد غير المختزل لأن الرابطة بين وحدتيه تمنعه من الاختزال.'
      },
      {
        id: 'l3q9',
        question: 'Which disaccharide consists of glucose and galactose?',
        questionAr: 'أي السكريات الثنائية يتكون من جلوكوز وجالاكتوز؟',
        options: ['Sucrose', 'Maltose', 'Lactose', 'Cellulose'],
        correct: 2,
        explanation: 'اللاكتوز (Lactose) = جلوكوز + جالاكتوز. هو سكر الحليب ويحتاج إنزيم اللاكتاز للهضم.'
      },
      {
        id: 'l3q10',
        question: 'Which disaccharide is hydrolyzed by maltase into two glucose units?',
        questionAr: 'أي السكريات الثنائية يتحلل بواسطة مالتاز إلى وحدتين جلوكوز؟',
        options: ['Lactose', 'Sucrose', 'Maltose', 'Fructose'],
        correct: 2,
        explanation: 'المالتوز (Maltose) = جلوكوز + جلوكوز، ويتحلل بواسطة إنزيم المالتاز.'
      },
      {
        id: 'l3q11',
        question: 'Which of the following is a storage polysaccharide in plants?',
        questionAr: 'أي مما يلي هو سكر التخزين في النباتات؟',
        options: ['Glycogen', 'Cellulose', 'Starch', 'Heparin'],
        correct: 2,
        explanation: 'النشا (Starch) هو سكر التخزين في النباتات، بينما الجليكوجين هو سكر التخزين في الحيوانات.'
      },
      {
        id: 'l3q12',
        question: 'Which is the storage polysaccharide in animals?',
        questionAr: 'ما هو سكر التخزين في الحيوانات؟',
        options: ['Starch', 'Glycogen', 'Cellulose', 'Amylose'],
        correct: 1,
        explanation: 'الجليكوجين (Glycogen) هو سكر التخزين في الحيوانات، يُخزن في الكبد والعضلات.'
      },
      {
        id: 'l3q13',
        question: 'Which increases the bulk of stool and prevents constipation?',
        questionAr: 'أي مما يلي يزيد حجم البراز ويمنع الإمساك؟',
        options: ['Glycogen', 'Starch', 'Cellulose', 'Sucrose'],
        correct: 2,
        explanation: 'السليلوز (Cellulose) غير قابل للهضم في الإنسان، يزيد حجم البراز ويحفز حركة الأمعاء.'
      },
      {
        id: 'l3q14',
        question: 'Which is responsible for joint lubrication in synovial fluid?',
        questionAr: 'أي مما يلي مسؤول عن تزييت المفاصل في السائل الزلالي؟',
        options: ['Keratan sulfate', 'Hyaluronic acid', 'Dermatan sulfate', 'Amylopectin'],
        correct: 1,
        explanation: 'حمض الهيالورونيك (Hyaluronic acid) يتواجد في السائل الزلالي للمفاصل وهو الوحيد الخالي من الكبريت بين GAGs.'
      },
      {
        id: 'l3q15',
        question: 'Which is an anticoagulant glycosaminoglycan?',
        questionAr: 'أي مما يلي هو glycosaminoglycan مضاد للتجلط؟',
        options: ['Chondroitin sulfate', 'Dermatan sulfate', 'Heparin', 'Cellulose'],
        correct: 2,
        explanation: 'الهيبارين (Heparin) هو مضاد التجلط الطبيعي من نوع GAG، يفرز إنزيم ليبوبروتين ليباز.'
      },
      {
        id: 'l3q16',
        question: 'Which polysaccharide contains branched chains and is found in plants?',
        questionAr: 'أي السكريات المتعددة له سلاسل متفرعة ويوجد في النباتات؟',
        options: ['Amylose', 'Amylopectin', 'Cellulose', 'Ribose'],
        correct: 1,
        explanation: 'الأميلوبكتين (Amylopectin) هو الجزء المتفرع من النشا الموجود في النباتات، بينما الأميلوز هو الجزء غير المتفرع.'
      },
      {
        id: 'l3q17',
        question: 'Which carbohydrate is most likely deficient in a patient with lactase deficiency?',
        questionAr: 'أي الكربوهيدرات يتأثر هضمه في مريض يعاني من نقص إنزيم اللاكتاز؟',
        options: ['Sucrose digestion', 'Maltose digestion', 'Lactose digestion', 'Glucose absorption'],
        correct: 2,
        explanation: 'نقص إنزيم اللاكتاز يمنع هضم اللاكتوز (سكر الحليب) مما يسبب إسهالاً وانتفاخاً.'
      }
    ]
  },

  lecture4: {
    id: 'lecture4',
    title: 'المحاضرة الرابعة: أيض الكربوهيدرات',
    titleEn: 'Carbohydrate Metabolism',
    icon: '⚡',
    color: '#FFA500',
    summary: [
      { title: 'الأيض بشكل عام', content: 'مجموع التفاعلات الكيميائية في الخلية. البناء: يصنع جزيئات كبيرة (يحتاج ATP). الهدم: يكسر جزيئات (ينتج طاقة).' },
      { title: 'نواتج هضم الكربوهيدرات', content: 'الهضم ينتج في النهاية: جلوكوز + جالاكتوز + فركتوز (سكريات أحادية).' },
      { title: 'تحلل السكر (Glycolysis)', content: 'الموقع: السيتوزول في جميع الخلايا. يحول جلوكوز → 2 بيروفات. الظروف الهوائية: صافي 7 ATP. الظروف اللاهوائية: 2 ATP فقط. كريات الدم الحمراء تعتمد عليه فقط (لا ميتوكوندريا).' },
      { title: 'مسار HMP (Hexose Monophosphate)', content: 'ينتج NADPH (حماية من الأكسدة) و Ribose-5-phosphate (لبناء DNA/RNA). نقصه يسبب مرض الفوال.' },
      { title: 'بناء الجليكوجين (Glycogenesis)', content: 'تحويل الجلوكوز الزائد → جليكوجين مخزون. يحفزه الأنسولين.' },
      { title: 'تحلل الجليكوجين (Glycogenolysis)', content: 'تكسير الجليكوجين → جلوكوز. يرفع سكر الدم. يحفزه الجلوكاجون والأدرينالين.' },
      { title: 'استحداث السكر (Gluconeogenesis)', content: 'تصنيع جلوكوز من مصادر غير سكرية (لاكتات، أحماض أمينية). الموقع: الكبد والكلى فقط. يحدث في الصيام الطويل.' },
      { title: 'تأثير الأنسولين والجلوكاجون', content: 'الأنسولين: يحفز Glycolysis، Glycogenesis (يخفض السكر). الجلوكاجون والأدرينالين: يحفزان Glycogenolysis، Gluconeogenesis (يرفعان السكر).' }
    ],
    keyTerms: [
      { term: 'Glycolysis', meaning: 'تحلل السكر - تكسير الجلوكوز في السيتوزول لإنتاج طاقة' },
      { term: 'Glycogenesis', meaning: 'بناء الجليكوجين - تخزين الجلوكوز الزائد' },
      { term: 'Glycogenolysis', meaning: 'تحلل الجليكوجين - تكسير المخزون لرفع السكر' },
      { term: 'Gluconeogenesis', meaning: 'استحداث السكر - تصنيع سكر جديد من مصادر غير سكرية' },
      { term: 'NADPH', meaning: 'NADPH - ناتج مسار HMP للحماية من التأكسد' },
      { term: 'Pyruvate', meaning: 'بيروفات - الناتج النهائي لتحلل السكر في الظروف الهوائية' },
      { term: 'HMP Shunt', meaning: 'مسار السكر الفوسفاتي - يعطي NADPH و Ribose-5-P' },
      { term: 'Acetyl-CoA', meaning: 'أسيتيل-CoA - وسيط التمثيل الغذائي للدخول لدورة كريبس' }
    ],
    questions: [
      {
        id: 'l4q1',
        question: 'Which is defined as all chemical reactions occurring inside a cell?',
        questionAr: 'ما الذي يُعرَّف بأنه جميع التفاعلات الكيميائية داخل الخلية؟',
        options: ['Digestion', 'Metabolism', 'Respiration', 'Oxidation'],
        correct: 1,
        explanation: 'الأيض (Metabolism) هو مجموع جميع التفاعلات الكيميائية داخل الخلية.'
      },
      {
        id: 'l4q2',
        question: 'Which best describes an anabolic pathway?',
        questionAr: 'أي مما يلي يصف المسار البنائي (Anabolic) بشكل أفضل؟',
        options: ['Breakdown of glycogen', 'Formation of macromolecules from smaller units', 'Oxidation of acetyl-CoA', 'Conversion of glucose to lactate'],
        correct: 1,
        explanation: 'المسار البنائي يصنع جزيئات كبيرة من وحدات صغيرة مع استهلاك الطاقة.'
      },
      {
        id: 'l4q3',
        question: 'Which represents a catabolic pathway?',
        questionAr: 'أي مما يلي يمثل مساراً هدمياً (Catabolic)؟',
        options: ['Protein synthesis', 'Glycogenesis', 'Breakdown of macromolecules into smaller molecules', 'Nucleotide synthesis'],
        correct: 2,
        explanation: 'المسار الهدمي يكسر الجزيئات الكبيرة إلى صغيرة مع إنتاج الطاقة.'
      },
      {
        id: 'l4q4',
        question: 'What is the final stage in ATP production from food?',
        questionAr: 'ما هي المرحلة النهائية في إنتاج ATP من الغذاء؟',
        options: ['Glycolysis in cytosol', 'Conversion to acetyl-CoA', 'Oxidation of acetyl-CoA in the citric acid cycle', 'Hydrolysis of starch'],
        correct: 2,
        explanation: 'المرحلة النهائية هي أكسدة Acetyl-CoA في دورة كريبس (Citric acid cycle) في الميتوكوندريا.'
      },
      {
        id: 'l4q5',
        question: 'What is the ATP yield from oxidation of one NADH + H⁺?',
        questionAr: 'كم ATP ينتج من أكسدة جزيء NADH واحد؟',
        options: ['1 ATP', '1.5 ATP', '2.5 ATP', '3 ATP'],
        correct: 2,
        explanation: 'أكسدة NADH + H⁺ تنتج 2.5 ATP.'
      },
      {
        id: 'l4q6',
        question: 'What is the ATP yield from oxidation of one FADH₂?',
        questionAr: 'كم ATP ينتج من أكسدة جزيء FADH₂ واحد؟',
        options: ['1 ATP', '1.5 ATP', '2.5 ATP', '3 ATP'],
        correct: 1,
        explanation: 'أكسدة FADH₂ تنتج 1.5 ATP فقط (أقل من NADH).'
      },
      {
        id: 'l4q7',
        question: 'What are the final products of carbohydrate digestion?',
        questionAr: 'ما هي النواتج النهائية لهضم الكربوهيدرات؟',
        options: ['Maltose only', 'Glucose only', 'Glucose, galactose, and fructose', 'Lactose and sucrose'],
        correct: 2,
        explanation: 'هضم الكربوهيدرات ينتج في النهاية: جلوكوز + جالاكتوز + فركتوز.'
      },
      {
        id: 'l4q8',
        question: 'What is the site of glycolysis?',
        questionAr: 'أين يحدث تحلل السكر (Glycolysis)؟',
        options: ['Mitochondria', 'Cytosol', 'Nucleus', 'Ribosomes'],
        correct: 1,
        explanation: 'تحلل السكر يحدث في السيتوزول (Cytosol) في جميع الخلايا.'
      },
      {
        id: 'l4q9',
        question: 'What is produced from glycolysis under aerobic conditions?',
        questionAr: 'ما الذي ينتج من تحلل السكر في الظروف الهوائية؟',
        options: ['Lactate', 'Acetyl-CoA', '2 Pyruvate', 'CO₂'],
        correct: 2,
        explanation: 'في الظروف الهوائية، تحلل السكر ينتج 2 بيروفات (Pyruvate) تدخل بعدها الميتوكوندريا.'
      },
      {
        id: 'l4q10',
        question: 'What is the net ATP gain from glycolysis under aerobic conditions?',
        questionAr: 'كم ATP صافي ينتج من تحلل السكر في الظروف الهوائية؟',
        options: ['2 ATP', '4 ATP', '7 ATP', '9 ATP'],
        correct: 2,
        explanation: 'الصافي من تحلل السكر الهوائي = 7 ATP (ينتج 9 ويستهلك 2 في البداية).'
      },
      {
        id: 'l4q11',
        question: 'Which is the only source of energy for red blood cells?',
        questionAr: 'ما هو المصدر الوحيد للطاقة لكريات الدم الحمراء؟',
        options: ['Electron transport chain', 'Citric acid cycle', 'Glycolysis', 'Beta-oxidation'],
        correct: 2,
        explanation: 'كريات الدم الحمراء لا تحتوي على ميتوكوندريا، لذا تعتمد فقط على تحلل السكر (Glycolysis) في السيتوبلازم.'
      },
      {
        id: 'l4q12',
        question: 'What is the main product of the hexose monophosphate pathway?',
        questionAr: 'ما هو الناتج الرئيسي لمسار HMP؟',
        options: ['ATP', 'NADPH and ribose-5-phosphate', 'Acetyl-CoA', 'Lactate'],
        correct: 1,
        explanation: 'مسار HMP ينتج NADPH (للحماية من الأكسدة) و Ribose-5-phosphate (لبناء الأحماض النووية).'
      },
      {
        id: 'l4q13',
        question: 'Which enzyme requires NADPH for its function?',
        questionAr: 'أي إنزيم يحتاج NADPH ليعمل؟',
        options: ['Pyruvate kinase', 'Glutathione reductase', 'Hexokinase', 'Lactate dehydrogenase'],
        correct: 1,
        explanation: 'إنزيم Glutathione reductase يحتاج NADPH ليحمي كريات الدم الحمراء من التأكسد والانفجار.'
      },
      {
        id: 'l4q14',
        question: 'Which is the main site of gluconeogenesis?',
        questionAr: 'أين يحدث استحداث السكر (Gluconeogenesis) بشكل رئيسي؟',
        options: ['Muscle', 'Liver and kidney', 'Brain', 'RBCs'],
        correct: 1,
        explanation: 'استحداث السكر يحدث بشكل رئيسي في الكبد والكلى.'
      },
      {
        id: 'l4q15',
        question: 'A patient develops hemolysis after eating fava beans due to impaired HMP pathway. What is decreased?',
        questionAr: 'مريض يصاب بتحلل دموي بعد أكل الفول بسبب خلل مسار HMP. ما الذي نقص؟',
        options: ['ATP', 'NADH', 'NADPH', 'Glycogen'],
        correct: 2,
        explanation: 'مرض الفوال ينتج عن نقص NADPH بسبب خلل مسار HMP، مما يضعف حماية كريات الدم الحمراء من التأكسد.'
      },
      {
        id: 'l4q16',
        question: 'During fasting, blood glucose is maintained by liver glycogen breakdown. Which process is responsible?',
        questionAr: 'أثناء الصيام، كيف يحافظ الكبد على مستوى السكر؟',
        options: ['Glycolysis', 'Glycogenesis', 'Glycogenolysis', 'Lipogenesis'],
        correct: 2,
        explanation: 'تحلل الجليكوجين (Glycogenolysis) هو المسؤول عن رفع سكر الدم أثناء الصيام القصير.'
      },
      {
        id: 'l4q17',
        question: 'A patient with severe hypoxia accumulates lactate. Which pathway is activated?',
        questionAr: 'مريض يعاني من نقص أكسجين حاد ويتراكم عنده اللاكتات. أي مسار تفعّل؟',
        options: ['Citric acid cycle', 'Oxidative phosphorylation', 'Anaerobic glycolysis', 'HMP shunt'],
        correct: 2,
        explanation: 'في غياب الأكسجين، يتحول الجسم للتحلل السكري اللاهوائي الذي ينتج لاكتات بدلاً من البيروفات.'
      },
      {
        id: 'l4q18',
        question: 'After a carbohydrate-rich meal, insulin levels increase. Which process is stimulated?',
        questionAr: 'بعد وجبة غنية بالكربوهيدرات، يرتفع الأنسولين. أي عملية تُحفَّز؟',
        options: ['Glycogenolysis', 'Gluconeogenesis', 'Glycogenesis', 'Lipolysis'],
        correct: 2,
        explanation: 'الأنسولين يحفز Glycogenesis (بناء الجليكوجين) لتخزين الجلوكوز الزائد.'
      },
      {
        id: 'l4q19',
        question: 'During prolonged starvation, glucose is synthesized from lactate and amino acids. Which process?',
        questionAr: 'أثناء الصيام الطويل، يُصنع الجلوكوز من اللاكتات والأحماض الأمينية. أي عملية هذه؟',
        options: ['Glycolysis', 'Glycogenesis', 'Gluconeogenesis', 'HMP pathway'],
        correct: 2,
        explanation: 'استحداث السكر (Gluconeogenesis) يصنع جلوكوزاً من الصفر من مصادر غير سكرية في الكبد والكلى.'
      }
    ]
  },

  lecture5: {
    id: 'lecture5',
    title: 'المحاضرة الخامسة: تنظيم سكر الدم والسكري',
    titleEn: 'Blood Glucose Regulation & Diabetes Mellitus',
    icon: '💉',
    color: '#E91E63',
    summary: [
      { title: 'مستوى السكر الطبيعي', content: 'مستوى سكر الصائم الطبيعي: 70-100 مجم/ديسيلتر. يرتفع بعد الأكل ويعود للطبيعي خلال 2-3 ساعات.' },
      { title: 'الأنسولين', content: 'الهرمون الوحيد الذي يخفض السكر. 51 حمض أميني. يُفرز من خلايا بيتا في البنكرياس عند ارتفاع السكر. يحفز: امتصاص الجلوكوز، Glycolysis، Glycogenesis. يثبط: Glycogenolysis، Gluconeogenesis.' },
      { title: 'الهرمونات المضادة للأنسولين', content: 'تشمل: الجلوكاجون (خلايا ألفا)، الأدرينالين، الكورتيكوستيرويدات. كلها ترفع مستوى السكر.' },
      { title: 'تعريف السكري (DM)', content: 'مرض أيضي يتسبب في اضطراب أيض الكربوهيدرات والدهون والبروتين. الأعراض: تعدد التبول، العطش، كثرة الأكل، فقدان الوزن، تأخر التئام الجروح.' },
      { title: 'النوع الأول vs الثاني', content: 'النوع الأول (IDDM): 10%، أقل من 20 سنة، تدمير خلايا بيتا، يحتاج أنسولين. النوع الثاني (NIDDM): 90%، أكثر من 40 سنة، مقاومة الأنسولين، يُعالج بأدوية فموية.' },
      { title: 'مضاعفات السكري', content: 'كبيرة (Macrovascular): جلطة قلب، سكتة دماغية. دقيقة (Microvascular): Retinopathy (عين)، Nephropathy (كلى)، Neuropathy (أعصاب).' },
      { title: 'الغيبوبة السكرية', content: 'Hyperglycemic: جلد جاف، تنفس سريع، نبض ضعيف. تُعالج بالأنسولين. Hypoglycemic: جلد رطب، تعرق، نبض قوي. تُعالج بالجلوكوز.' },
      { title: 'تشخيص السكري (HbA1c)', content: 'طبيعي: 4.5-5.6%. ما قبل السكري: 5.7-6.4%. سكري: ≥6.5%. العتبة الكلوية للجلوكوز: 180 مجم/ديسيلتر.' }
    ],
    keyTerms: [
      { term: 'Hyperglycemia', meaning: 'فرط سكر الدم - ارتفاع الجلوكوز فوق المعدل الطبيعي' },
      { term: 'Hypoglycemia', meaning: 'نقص سكر الدم - انخفاض الجلوكوز عن المعدل الطبيعي' },
      { term: 'Glucosuria', meaning: 'بيلة جلوكوزية - وجود الجلوكوز في البول' },
      { term: 'HbA1c', meaning: 'الهيموجلوبين السكري - يقيس متوسط السكر خلال 3 أشهر' },
      { term: 'Insulin Resistance', meaning: 'مقاومة الأنسولين - عدم استجابة الخلايا للأنسولين' },
      { term: 'Polyuria', meaning: 'بوال - كثرة التبول' },
      { term: 'Polydipsia', meaning: 'عطاش - العطش الشديد المستمر' },
      { term: 'Ketogenesis', meaning: 'تكوين الأجسام الكيتونية - تراكمها يؤدي للحماض' }
    ],
    questions: [
      {
        id: 'l5q1',
        question: 'What represents the normal fasting plasma glucose level?',
        questionAr: 'ما هو مستوى السكر الصائم الطبيعي في البلازما؟',
        options: ['40–60 mg/dl', '70–100 mg/dl', '110–140 mg/dl', '150–200 mg/dl'],
        correct: 1,
        explanation: 'مستوى السكر الصائم الطبيعي هو 70-100 مجم/ديسيلتر.'
      },
      {
        id: 'l5q2',
        question: 'After a normal meal, blood glucose usually returns to normal within:',
        questionAr: 'بعد وجبة عادية، متى يعود السكر لمستواه الطبيعي؟',
        options: ['30 minutes', '1 hour', '2–3 hours', '6 hours'],
        correct: 2,
        explanation: 'السكر يرتفع بعد الأكل ويعود للمستوى الطبيعي خلال 2-3 ساعات.'
      },
      {
        id: 'l5q3',
        question: 'Insulin is a protein hormone composed of how many amino acids?',
        questionAr: 'كم حمض أميني يتكون منه الأنسولين؟',
        options: ['25 amino acids', '40 amino acids', '51 amino acids', '75 amino acids'],
        correct: 2,
        explanation: 'الأنسولين بروتين يتكون من 51 حمض أميني، مرتبطة في سلسلتين A وB.'
      },
      {
        id: 'l5q4',
        question: 'Insulin is secreted from which cells of the pancreas?',
        questionAr: 'من أي خلايا البنكرياس يُفرز الأنسولين؟',
        options: ['Alpha cells', 'Beta cells', 'Delta cells', 'Acinar cells'],
        correct: 1,
        explanation: 'الأنسولين يُفرز من خلايا بيتا (Beta cells) في جزر لانجرهانز بالبنكرياس.'
      },
      {
        id: 'l5q5',
        question: 'Insulin secretion is mainly stimulated by:',
        questionAr: 'ما الذي يحفز إفراز الأنسولين بشكل رئيسي؟',
        options: ['Hypoglycemia', 'Hyperglycemia', 'Low protein intake', 'Dehydration'],
        correct: 1,
        explanation: 'الأنسولين يُفرز استجابةً لارتفاع سكر الدم (Hyperglycemia).'
      },
      {
        id: 'l5q6',
        question: 'Insulin decreases blood glucose mainly by:',
        questionAr: 'كيف يخفض الأنسولين سكر الدم بشكل رئيسي؟',
        options: ['Increasing gluconeogenesis', 'Increasing glycogenolysis', 'Increasing glucose uptake by tissues', 'Increasing ketone production'],
        correct: 2,
        explanation: 'الأنسولين يزيد من امتصاص الجلوكوز من الدم بواسطة الأنسجة المحيطية.'
      },
      {
        id: 'l5q7',
        question: 'Which process is stimulated by insulin?',
        questionAr: 'أي العمليات يحفزها الأنسولين؟',
        options: ['Glycogenolysis', 'Gluconeogenesis', 'Glycogenesis', 'Lipolysis'],
        correct: 2,
        explanation: 'الأنسولين يحفز Glycogenesis (بناء الجليكوجين) لتخزين الجلوكوز الزائد.'
      },
      {
        id: 'l5q8',
        question: 'Which is considered an anti-insulin hormone?',
        questionAr: 'أي مما يلي يعتبر هرموناً مضاداً للأنسولين؟',
        options: ['Insulin', 'Glucagon', 'Albumin', 'Hemoglobin'],
        correct: 1,
        explanation: 'الجلوكاجون (Glucagon) يُفرز من خلايا ألفا ويعمل عكس الأنسولين برفع سكر الدم.'
      },
      {
        id: 'l5q9',
        question: 'The renal threshold for glucose is approximately:',
        questionAr: 'ما هو العتبة الكلوية للجلوكوز؟',
        options: ['100 mg/dl', '140 mg/dl', '180 mg/dl', '220 mg/dl'],
        correct: 2,
        explanation: 'العتبة الكلوية للجلوكوز هي 180 مجم/ديسيلتر، فوق هذا الرقم يظهر الجلوكوز في البول.'
      },
      {
        id: 'l5q10',
        question: 'Which is a microvascular complication of diabetes?',
        questionAr: 'أي مما يلي مضاعفة للأوعية الدموية الدقيقة في السكري؟',
        options: ['Stroke', 'Coronary artery disease', 'Retinopathy', 'Peripheral vascular disease'],
        correct: 2,
        explanation: 'اعتلال الشبكية (Retinopathy) مضاعفة للأوعية الدموية الدقيقة (Microvascular). أما السكتة والجلطة فهي مضاعفات كبيرة (Macrovascular).'
      },
      {
        id: 'l5q11',
        question: 'HbA1c level diagnostic for diabetes is:',
        questionAr: 'ما مستوى HbA1c الذي يشير لتشخيص السكري؟',
        options: ['≥5%', '≥5.5%', '≥6.5%', '≥7.5%'],
        correct: 2,
        explanation: 'مستوى HbA1c ≥6.5% يعني السكري. 5.7-6.4% = ما قبل السكري. أقل من 5.7% = طبيعي.'
      },
      {
        id: 'l5q12',
        question: 'Oral antidiabetic drugs are mainly used for:',
        questionAr: 'الأدوية الفموية لمرض السكر تُستخدم بشكل رئيسي لـ:',
        options: ['Type I DM', 'Type II DM', 'Gestational diabetes only', 'Hypoglycemia'],
        correct: 1,
        explanation: 'الأدوية الفموية تُستخدم للنوع الثاني فقط، أما النوع الأول فيحتاج حتماً حقن الأنسولين.'
      },
      {
        id: 'l5q13',
        question: 'A diabetic patient has blood glucose 210 mg/dl and glucose in urine. The most likely reason is:',
        questionAr: 'سكر دم مريض السكري 210 مجم/ديسيلتر ويظهر سكر في البول. ما السبب الأرجح؟',
        options: ['Increased insulin secretion', 'Blood glucose exceeded renal threshold', 'Kidney failure', 'Increased glycogen synthesis'],
        correct: 1,
        explanation: 'السكر في البول ظهر لأن سكر الدم (210) تجاوز العتبة الكلوية (180 مجم/ديسيلتر).'
      },
      {
        id: 'l5q14',
        question: 'A diabetic patient has HbA1c = 7.2%. This indicates:',
        questionAr: 'مريض سكري لديه HbA1c = 7.2%. ماذا يعني هذا؟',
        options: ['Normal glucose control', 'Prediabetes', 'Diabetes mellitus', 'Hypoglycemia'],
        correct: 2,
        explanation: 'HbA1c 7.2% أعلى من 6.5%، مما يشير لمرض السكري وضعف التحكم في مستوى السكر.'
      }
    ]
  }
};

// ===== أسئلة الكويز المجمع (20 سؤال من الأسئلة الأصلية) =====
const MEGA_QUIZ_QUESTIONS = [
  LECTURES_DATA.lecture1.questions[0],  // Condensation
  LECTURES_DATA.lecture1.questions[9],  // Covalent bond strongest
  LECTURES_DATA.lecture2.questions[1],  // Lipid bilayer
  LECTURES_DATA.lecture2.questions[7],  // Mitochondria powerhouse
  LECTURES_DATA.lecture2.questions[12], // Lysosomes rupture
  LECTURES_DATA.lecture3.questions[4],  // Glucose in blood
  LECTURES_DATA.lecture3.questions[7],  // Non-reducing sugar
  LECTURES_DATA.lecture3.questions[8],  // Lactose
  LECTURES_DATA.lecture3.questions[12], // Cellulose
  LECTURES_DATA.lecture3.questions[14], // Heparin
  LECTURES_DATA.lecture4.questions[7],  // Glycolysis site
  LECTURES_DATA.lecture4.questions[9],  // Net ATP glycolysis
  LECTURES_DATA.lecture4.questions[10], // RBC energy source
  LECTURES_DATA.lecture4.questions[14], // Fava bean NADPH
  LECTURES_DATA.lecture4.questions[18], // Gluconeogenesis starvation
  LECTURES_DATA.lecture5.questions[3],  // Insulin from beta cells
  LECTURES_DATA.lecture5.questions[8],  // Renal threshold
  LECTURES_DATA.lecture5.questions[9],  // Microvascular complication
  LECTURES_DATA.lecture5.questions[10], // HbA1c diagnostic
  LECTURES_DATA.lecture5.questions[11], // Type II oral drugs
];

// ===== شرح أهم الأسئلة =====
const DETAILED_EXPLANATIONS = [
  {
    lectureId: 'lecture1',
    lectureName: 'مقدمة في الكيمياء الحيوية',
    questions: [
      {
        question: 'لماذا تتجمع الليبيدات في الماء؟',
        shortQ: 'Why do lipids cluster in water?',
        answer: 'الليبيدات تتجمع في الماء بسبب التفاعل الكاره للماء (Hydrophobic Interaction).',
        detail: 'الليبيدات جزيئات غير قطبية (Nonpolar) لا تستطيع تكوين روابط هيدروجينية مع الماء. عندما توضع في الماء، تتجمع معاً لتقليل تلامسها مع جزيئات الماء. هذا ليس رابطة كيميائية قوية بل ظاهرة تُسمى الاستبعاد المائي. هذا المبدأ هو ما يجعل الغشاء الخلوي يتشكل تلقائياً كطبقة ثنائية.'
      },
      {
        question: 'الفرق بين التكثيف والتحلل المائي',
        shortQ: 'Condensation vs Hydrolysis',
        answer: 'التكثيف: يبني (ينزع ماء). التحلل المائي: يكسر (يضيف ماء).',
        detail: 'التكثيف (Condensation/Dehydration synthesis): يربط مونومرين معاً بنزع جزيء ماء (H₂O) بينهما. يُستخدم لبناء البروتينات من الأحماض الأمينية والكربوهيدرات من السكريات البسيطة والدهون من الأحماض الدهنية والجلسرول.\n\nالتحلل المائي (Hydrolysis): العكس تماماً - يضيف جزيء ماء لكسر الروابط وتفكيك البوليمرات. يُستخدم في الهضم حين تتفكك الجزيئات الكبيرة في الغذاء إلى وحدات صغيرة قابلة للامتصاص.'
      },
      {
        question: 'ترتيب قوة الروابط الكيميائية',
        shortQ: 'Bond strength order',
        answer: 'تساهمية > أيونية > هيدروجينية > كارهة للماء > فان دير فال',
        detail: 'الروابط التساهمية (Covalent): الأقوى - مشاركة متبادلة للإلكترونات. تشكّل الهيكل الأساسي للجزيئات مثل C-C و C-H.\nالروابط الأيونية (Ionic): قوية - انتقال إلكتروني بين ذرتين (مثال: NaCl).\nالروابط الهيدروجينية (Hydrogen): متوسطة - مهمة جداً في بنية DNA والبروتينات وخصائص الماء.\nتفاعلات الهيدروفوبية (Hydrophobic): ضعيفة - استبعاد الجزيئات غير القطبية من الماء.\nقوى فان دير فال (Van der Waals): الأضعف - تفاعلات مؤقتة بسبب توزيع غير منتظم مؤقت للشحنات.'
      },
      {
        question: 'الفرق بين البناء والهدم (Anabolism vs Catabolism)',
        shortQ: 'Anabolism vs Catabolism',
        answer: 'البناء يصنع ويستهلك ATP. الهدم يكسر وينتج ATP.',
        detail: 'البناء (Anabolism): مسارات بنائية تصنع جزيئات معقدة من وحدات بسيطة. تستهلك الطاقة (ATP). أمثلة: تصنيع البروتين من الأحماض الأمينية، بناء الجليكوجين، تصنيع الدهون.\n\nالهدم (Catabolism): مسارات هدمية تكسر الجزيئات الكبيرة إلى صغيرة. تنتج الطاقة (ATP). أمثلة: تحلل الجلوكوز (Glycolysis)، تكسير الدهون (Beta-oxidation)، تحلل البروتينات.'
      },
      {
        question: 'لماذا الكربون مميز في الكيمياء الحيوية؟',
        shortQ: 'Why is Carbon special?',
        answer: 'قدرة الكربون على تكوين سلاسل وحلقات وروابط متعددة.',
        detail: 'الكربون فريد لعدة أسباب:\n1. يستطيع تكوين 4 روابط تساهمية في وقت واحد.\n2. يتبند مع نفسه لتكوين سلاسل طويلة أو حلقات (benzene ring).\n3. يتبند مع N, O, S, P, H لتكوين مجموعات وظيفية متنوعة.\n4. الجزيئات العضوية كبيرة ومعقدة بسبب هذه الخاصية.\n5. الحياة كما نعرفها تعتمد على الكيمياء العضوية المبنية على الكربون.'
      }
    ]
  },
  {
    lectureId: 'lecture2',
    lectureName: 'تركيب الخلية ووظائفها',
    questions: [
      {
        question: 'ما يحدث عند انفجار الليزوسومات؟',
        shortQ: 'Lysosome rupture effects',
        answer: 'انفجارها يؤدي للهضم الذاتي وموت الخلية.',
        detail: 'الليزوسومات تحتوي على أكثر من 50 إنزيماً هاضماً حامضياً. هذه الإنزيمات تعمل بكفاءة عند pH منخفض (حمضي). إذا انفجرت الليزوسومات:\n- تنتشر الإنزيمات في السيتوبلازم\n- تبدأ بهضم مكونات الخلية نفسها (بروتينات، دهون، DNA)\n- يسمى هذا "الهضم الذاتي" أو Autolysis\n- في النهاية تموت الخلية\n\nملاحظة: هذه العملية تُستغل طبيعياً في موت الخلية المبرمج (Apoptosis).'
      },
      {
        question: 'الفرق بين الريبوسومات الحرة والمرتبطة',
        shortQ: 'Free vs Bound Ribosomes',
        answer: 'الحرة: بروتين للداخل. المرتبطة: بروتين للتصدير.',
        detail: 'الريبوسومات الحرة (Free Ribosomes): تطفو في السيتوبلازم. تصنع بروتينات تبقى داخل الخلية للاستخدام الداخلي مثل إنزيمات السيتوبلازم.\n\nالريبوسومات المرتبطة (Bound Ribosomes): مرتبطة بالشبكة الإندوبلازمية الخشنة (Rough ER). تصنع بروتينات مخصصة للتصدير خارج الخلية أو للغشاء الخلوي. البروتين ينتقل مباشرة إلى تجويف الـ ER ثم للجهاز Golgi ثم للخارج.'
      },
      {
        question: 'أهمية بروتينات الغشاء الخلوي',
        shortQ: 'Membrane Proteins function',
        answer: 'تعمل كقنوات ومضخات للتحكم في دخول وخروج المواد.',
        detail: 'بروتينات الغشاء متنوعة الوظائف:\n\n1- قنوات (Channel proteins): تسمح لجزيئات معينة بالمرور السريع عبر الغشاء (مثل قنوات الماء - Aquaporins).\n\n2- مضخات (Pump proteins): تنقل الجزيئات عكس تدرج التركيز باستخدام الطاقة (ATP). أشهرها مضخة الصوديوم-البوتاسيوم.\n\n3- مستقبلات (Receptors): تستقبل الإشارات الكيميائية من الخارج.\n\n4- إنزيمات: تنفذ تفاعلات كيميائية على سطح الغشاء.'
      },
      {
        question: 'لماذا الميتوكوندريا "مصنع الطاقة"؟',
        shortQ: 'Mitochondria as powerhouse',
        answer: 'لأنها تنتج معظم الـ ATP عبر الأكسدة التأكسدية.',
        detail: 'الميتوكوندريا تُسمى مصنع الطاقة لأن:\n\n1- تحتوي على الغشاء الداخلي المطوي (Cristae) الذي يزيد المساحة للتفاعلات.\n\n2- فيها تحدث دورة كريبس (Citric acid cycle) وسلسلة نقل الإلكترونات.\n\n3- تنتج معظم ATP الخلوي (حوالي 34 جزيء ATP من جزيء جلوكوز واحد).\n\n4- الطاقة المنتجة أكبر بكثير مما ينتجه تحلل السكر الذي يعطي 7 ATP فقط.\n\n5- الكريات الدمراء الحمراء لا تملكها لذا تعتمد فقط على Glycolysis.'
      },
      {
        question: 'دور الكروماتين والهيستونات',
        shortQ: 'Chromatin and Histones',
        answer: 'الكروماتين = DNA + هيستونات، يُنظم عمل الجينات.',
        detail: 'الهيستونات بروتينات قلوية غنية بالأحماض الأمينية الموجبة الشحنة (Lysine وArginine). ترتبط بشكل قوي بـ DNA السالب الشحنة.\n\nالكروماتين = DNA + هيستونات في شكل نيوكليوسومات (Nucleosomes). كل نيوكليوسوم = 8 جزيئات هيستون ملفوف حولها 146 زوج قاعدي من DNA.\n\nأهمية الهيستونات:\n- تحزم DNA الطويل جداً (2 متر) داخل نواة صغيرة\n- تنظم قراءة الجينات (Gene expression)\n- عند انقسام الخلية يتكثف الكروماتين ليكون كروموسومات مرئية.'
      }
    ]
  },
  {
    lectureId: 'lecture3',
    lectureName: 'كيمياء الكربوهيدرات',
    questions: [
      {
        question: 'لماذا السكروز غير مختزل؟',
        shortQ: 'Why is Sucrose non-reducing?',
        answer: 'لأن كلا الجزأين مرتبطان عبر مجموعتي الألدهيد والكيتون.',
        detail: 'السكر المختزل يملك مجموعة ألدهيد (CHO) أو كيتون (C=O) حرة تستطيع اختزال المواد الأخرى.\n\nالمالتوز واللاكتوز: لديهما مجموعة ألدهيد حرة على الجلوكوز غير المرتبط، لذا هما مختزلان.\n\nأما السكروز: يرتبط فيه الجلوكوز من مجموعة الألدهيد والفركتوز من مجموعة الكيتون، مما يحجب كلتيهما ولا توجد مجموعة حرة - لذا هو غير مختزل (Non-reducing).\n\nاختبار Benedict أو Fehling: يكشف السكريات المختزلة فقط.'
      },
      {
        question: 'الفرق بين الأميلوز والأميلوبكتين',
        shortQ: 'Amylose vs Amylopectin',
        answer: 'الأميلوز: خطي. الأميلوبكتين: متفرع. كلاهما في النشا.',
        detail: 'النشا (Starch) يتكون من نوعين:\n\nالأميلوز (Amylose): 20-25% من النشا. سلاسل خطية غير متفرعة من الجلوكوز. الروابط α-1,4 glycosidic.\n\nالأميلوبكتين (Amylopectin): 75-80% من النشا. سلاسل متفرعة بشكل كثيف. روابط α-1,4 في الخط الرئيسي وα-1,6 عند نقاط التفرع.\n\nالجليكوجين (Glycogen) يشبه الأميلوبكتين لكنه أكثر تفرعاً وأكبر حجماً، وهو مخزن الطاقة الحيواني.'
      },
      {
        question: 'أنواع الـ GAGs وأهميتها',
        shortQ: 'GAGs types and importance',
        answer: 'كربوهيدرات معقدة مهمة في النسيج الضام.',
        detail: 'الجليكوزأمينوجليكانات (GAGs) كربوهيدرات معقدة طويلة مكونة من تكرار وحدات ثنائية السكر:\n\n1- حمض الهيالورونيك (Hyaluronic acid): الوحيد الخالي من الكبريت. في السائل الزلالي للمفاصل والسائل الزجاجي للعين.\n\n2- كيراتان سلفات (Keratan sulfate): في القرنية والغضاريف.\n\n3- كوندرويتين سلفات (Chondroitin sulfate): في الغضاريف والعظام.\n\n4- الهيبارين (Heparin): مضاد التجلط. يُفعّل ليبوبروتين ليباز.\n\n5- الدرماتان سلفات: في الجلد.'
      },
      {
        question: 'أهمية مرض نقص اللاكتاز',
        shortQ: 'Lactase deficiency',
        answer: 'لا يستطيع هضم لاكتوز الحليب مما يسبب إسهالاً وانتفاخاً.',
        detail: 'اللاكتاز (Lactase) إنزيم في الأمعاء الدقيقة يهضم اللاكتوز (سكر الحليب) إلى جلوكوز + جالاكتوز.\n\nعند نقصه:\n- اللاكتوز لا يُهضم ويصل للأمعاء الغليظة\n- البكتيريا تتخمر اللاكتوز منتجةً غازات وأحماض\n- الأعراض: إسهال مائي، انتفاخ، ألم بطني، غثيان بعد شرب الحليب\n\nالحل: تجنب منتجات الألبان أو استخدام أقراص اللاكتاز أو منتجات الحليب الخالي من اللاكتوز.'
      },
      {
        question: 'D form vs L form في السكريات',
        shortQ: 'D form vs L form sugars',
        answer: 'يُحدد بناءً على اتجاه OH على الكربون قبل الأخير.',
        detail: 'D/L تصنيف نسبي للسكريات:\n\nيُنظر إلى مجموعة OH على ذرة الكربون قبل الأخيرة (آخر كربون قبل CH₂OH):\n- D form: مجموعة OH تتجه لليمين\n- L form: مجموعة OH تتجه لليسار\n\nأهمية التصنيف:\n- معظم السكريات الطبيعية في جسم الإنسان D form\n- الجلوكوز الطبيعي: D-Glucose\n- L form نادر في الطبيعة البيولوجية\n- هذا لا علاقة له باتجاه الضوء المستقطب (α, β مختلف)'
      }
    ]
  },
  {
    lectureId: 'lecture4',
    lectureName: 'أيض الكربوهيدرات',
    questions: [
      {
        question: 'لماذا صافي ATP في Glycolysis = 7 وليس 9؟',
        shortQ: 'Why net ATP = 7 in aerobic glycolysis?',
        answer: 'لأن المرحلة الأولى تستهلك 2 ATP لتنشيط الجلوكوز.',
        detail: 'تحلل السكر (Glycolysis) ينقسم لمرحلتين:\n\nمرحلة الاستثمار (Investment): تستهلك 2 جزيء ATP لتنشيط الجلوكوز (فسفرة الجلوكوز).\n\nمرحلة الإرجاع (Return): تنتج 4 ATP مباشرة + 2 NADH (ينتج كل منهما 2.5 ATP في الأكسدة التأكسدية).\n\nالحساب: 4 ATP - 2 ATP = 2 ATP مباشرة + (2 × 2.5 = 5 ATP من NADH) = 7 ATP إجمالي.\n\nأما في اللاهوائية: الـ NADH لا يُؤكسد في الميتوكوندريا، لذا الصافي = 2 ATP فقط.'
      },
      {
        question: 'مرض الفوال (Favism) وعلاقته بـ HMP',
        shortQ: 'Favism and HMP pathway',
        answer: 'نقص G6PD يعطل HMP فينقص NADPH فتنهار كريات الدم الحمراء.',
        detail: 'مرض الفوال (Favism / G6PD Deficiency):\n\n- السبب: نقص إنزيم Glucose-6-Phosphate Dehydrogenase (G6PD)\n- التأثير: يتعطل مسار HMP الذي ينتج NADPH\n- نقص NADPH → نقص Glutathione المختزل → لا حماية من الجذور الحرة\n- عند أكل الفول أو بعض الأدوية → إجهاد تأكسدي → تدمير الكريات الحمراء → Hemolytic anemia\n- الأعراض: يرقان، شحوب، بول داكن بعد أكل الفول\n- الوراثة: مرتبطة بالكروموسوم X'
      },
      {
        question: 'الفرق بين Glycogenolysis و Gluconeogenesis',
        shortQ: 'Glycogenolysis vs Gluconeogenesis',
        answer: 'تحلل الجليكوجين مصدر سريع، استحداث السكر مصدر بطيء في الصيام.',
        detail: 'كلاهما يرفع سكر الدم لكن بطرق مختلفة:\n\nتحلل الجليكوجين (Glycogenolysis):\n- يكسر الجليكوجين المخزون في الكبد\n- سريع: يعمل خلال دقائق\n- محدود: مخزون الجليكوجين ينفذ بعد 12-24 ساعة صيام\n- المحفز: الجلوكاجون والأدرينالين\n\nاستحداث السكر (Gluconeogenesis):\n- يصنع جلوكوز جديد من الصفر من: لاكتات، أحماض أمينية، جليسرول\n- أبطأ لكن مصدر مستدام\n- مهم في الصيام الطويل وحفاظ الدماغ على الجلوكوز\n- الموقع: الكبد والكلى فقط'
      },
      {
        question: 'لماذا كريات الدم الحمراء لا تستخدم الميتوكوندريا؟',
        shortQ: 'RBC rely only on Glycolysis',
        answer: 'لأن كريات الدم الحمراء الناضجة لا تحتوي على ميتوكوندريا.',
        detail: 'كريات الدم الحمراء الناضجة (Mature RBCs) فريدة لأنها تفتقر لـ:\n- الميتوكوندريا\n- النواة\n- معظم العضيات\n\nهذا التخصص يزيد من مساحة حمل الهيموجلوبين للأكسجين.\n\nلذا تعتمد كلياً على التحلل السكري (Glycolysis) في السيتوبلازم لإنتاج 2 ATP لكل جلوكوز.\n\nهذا الـ ATP يُستخدم لـ:\n- تشغيل مضخة Na/K\n- تصليح الغشاء\n- الحفاظ على الهيموجلوبين في شكله الطبيعي المختزل'
      },
      {
        question: 'تأثير الأنسولين على أيض الكربوهيدرات',
        shortQ: 'Insulin effect on carbohydrate metabolism',
        answer: 'الأنسولين يخفض السكر بتحفيز تخزينه واستهلاكه ومنع إنتاجه.',
        detail: 'الأنسولين هو "هرمون الشبع" يعمل في حالة ارتفاع السكر:\n\nيُحفّز:\n✓ Glycolysis: تكسير الجلوكوز لإنتاج طاقة\n✓ Glycogenesis: تخزين الجلوكوز كجليكوجين في الكبد والعضلات\n✓ Lipogenesis: تحويل الجلوكوز الزائد إلى دهون\n✓ امتصاص الجلوكوز من الدم بواسطة الأنسجة\n\nيُثبّط:\n✗ Glycogenolysis: يمنع تكسير الجليكوجين\n✗ Gluconeogenesis: يمنع تصنيع جلوكوز جديد\n✗ Lipolysis: يمنع تكسير الدهون\n\nالنتيجة: انخفاض سكر الدم'
      }
    ]
  },
  {
    lectureId: 'lecture5',
    lectureName: 'تنظيم سكر الدم والسكري',
    questions: [
      {
        question: 'الفرق بين النوع الأول والثاني من السكري',
        shortQ: 'Type I vs Type II DM',
        answer: 'النوع الأول: مناعي، شباب، يحتاج أنسولين. الثاني: مقاومة، بالغون، أدوية فموية.',
        detail: 'النوع الأول (IDDM - Type 1 DM):\n- 10% من حالات السكري\n- يصيب الأطفال والشباب (<20 سنة)\n- السبب: تدمير مناعي ذاتي لخلايا بيتا → لا يُنتج أنسولين\n- مستوى الأنسولين: منخفض جداً أو غائب\n- المضاعفات: أكثر حدة\n- العلاج: حقن الأنسولين إلزامي\n\nالنوع الثاني (NIDDM - Type 2 DM):\n- 90% من الحالات\n- يصيب البالغين (>40 سنة) وغالباً زيادة الوزن\n- السبب: مقاومة الأنسولين (Insulin Resistance) وتراجع إفرازه\n- مستوى الأنسولين: طبيعي أو مرتفع لكن غير فعال\n- المضاعفات: أقل حدة في البداية\n- العلاج: حمية + أدوية فموية'
      },
      {
        question: 'الفرق بين غيبوبة فرط وانخفاض السكر',
        shortQ: 'Hyperglycemic vs Hypoglycemic coma',
        answer: 'ارتفاع: جلد جاف + أنسولين. انخفاض: جلد رطب + جلوكوز.',
        detail: 'غيبوبة ارتفاع السكر (Hyperglycemic coma):\n- السبب: سكري غير متحكم به\n- الجلد: جاف (جفاف شديد)\n- التنفس: سريع وعميق (Kussmaul breathing) - للتخلص من CO₂\n- البول: يحتوي على جلوكوز وأجسام كيتونية\n- النبض: ضعيف وسريع\n- العلاج: أنسولين وريدي + سوائل\n\nغيبوبة انخفاض السكر (Hypoglycemic coma):\n- السبب: جرعة زائدة من أنسولين أو أدوية\n- الجلد: رطب، تعرق غزير\n- التنفس: طبيعي\n- البول: لا أسيتون\n- النبض: قوي وسريع\n- العلاج: إعطاء جلوكوز فوراً'
      },
      {
        question: 'أهمية HbA1c في تشخيص ومتابعة السكري',
        shortQ: 'HbA1c importance',
        answer: 'يقيس متوسط السكر خلال 3 أشهر ويُشخّص السكري.',
        detail: 'الهيموجلوبين السكري (HbA1c):\n\nكيف يتكون: الجلوكوز يرتبط بشكل دائم بالهيموجلوبين (عمر كرية الدم الحمراء 90-120 يوم).\n\nالقيم:\n- طبيعي: 4.5 - 5.6%\n- ما قبل السكري: 5.7 - 6.4%\n- سكري: ≥ 6.5%\n\nمزاياه على قياس السكر اليومي:\n✓ لا يتأثر بالوجبات\n✓ يعكس التحكم في السكر خلال 3 أشهر\n✓ مثالي لمتابعة المرضى\n\nعيوبه: يتأثر بمشاكل كريات الدم الحمراء (فقر الدم، هيموجلوبينوباتي)'
      },
      {
        question: 'مضاعفات السكري: Macro vs Microvascular',
        shortQ: 'DM complications classification',
        answer: 'كبيرة: قلب، دماغ. دقيقة: عيون، كلى، أعصاب.',
        detail: 'المضاعفات الوعائية الكبيرة (Macrovascular) - تصيب الأوعية الكبيرة:\n- أمراض الشريان التاجي (Coronary artery disease) → نوبة قلبية\n- السكتة الدماغية (Stroke)\n- مرض الأوعية المحيطية (Peripheral vascular disease) → القدم السكرية\n\nالمضاعفات الوعائية الدقيقة (Microvascular) - تصيب الشعيرات:\n- اعتلال الشبكية (Diabetic Retinopathy) → فقدان البصر\n- اعتلال الكلى (Diabetic Nephropathy) → الفشل الكلوي\n- اعتلال الأعصاب (Diabetic Neuropathy) → تنميل وألم\n\nالسبب الجذري: ارتفاع السكر المزمن يتلف جدران الأوعية الدموية.'
      },
      {
        question: 'أسباب ظهور الجلوكوز في البول (Glucosuria)',
        shortQ: 'Causes of Glucosuria',
        answer: 'تجاوز العتبة الكلوية (180 mg/dl) أو خلل كلوي أو حمل.',
        detail: 'ظهور الجلوكوز في البول (Glucosuria) له أسباب متعددة:\n\n1- السكري (الأكثر شيوعاً): سكر الدم ≥180 mg/dl يتجاوز قدرة الكلى على إعادة الامتصاص.\n\n2- البيلة الجلوكوزية الكلوية (Renal Glucosuria): خلل في الكلى يجعل العتبة أقل من 180 حتى مع سكر دم طبيعي.\n\n3- الحمل: تغيرات فسيولوجية مؤقتة ترفع معدل الترشيح وتخفض العتبة الكلوية. طبيعي في 20% من الحوامل.\n\n4- حالات الضغط والصدمات: إفراز هرمونات الضغط ترفع السكر مؤقتاً.'
      }
    ]
  }
];

// ===== الأسئلة المتشابهة =====
const SIMILAR_QUESTIONS = [
  {
    group: 'الكلمات المتشابهة: Glycolysis vs Glycogenolysis vs Glycogenesis vs Gluconeogenesis',
    icon: '🔄',
    color: '#6C63FF',
    description: 'أكثر المصطلحات الأيضية تشابهاً وتسبب خلطاً كبيراً',
    items: [
      { term: 'Glycolysis (تحلل السكر)', detail: 'يكسر الجلوكوز → طاقة. في السيتوزول. يحدث دائماً.', tip: 'Lysis = تكسير' },
      { term: 'Glycogenesis (بناء الجليكوجين)', detail: 'يحول جلوكوز → جليكوجين مخزون. يحفزه الأنسولين.', tip: 'Genesis = نشأة/بناء' },
      { term: 'Glycogenolysis (تحلل الجليكوجين)', detail: 'يكسر الجليكوجين → جلوكوز. يحفزه الجلوكاجون/أدرينالين.', tip: 'Glycogen + lysis = تكسير الجليكوجين' },
      { term: 'Gluconeogenesis (استحداث السكر)', detail: 'يصنع جلوكوز جديد من لاكتات/أحماض أمينية. في الصيام الطويل.', tip: 'Neo = جديد، genesis = تكوين' }
    ]
  },
  {
    group: 'السكريات الثنائية المتشابهة',
    icon: '🍭',
    color: '#FF6B6B',
    description: 'ثلاثة سكريات ثنائية مهمة، كل منها من مكونين مختلفين',
    items: [
      { term: 'Sucrose (سكروز)', detail: 'جلوكوز + فركتوز. سكر المائدة. غير مختزل.', tip: 'Sugar = سكر المائدة العادي' },
      { term: 'Lactose (لاكتوز)', detail: 'جلوكوز + جالاكتوز. سكر الحليب. مختزل.', tip: 'Lacto = حليب بالإنجليزية' },
      { term: 'Maltose (مالتوز)', detail: 'جلوكوز + جلوكوز. ناتج تحلل النشا. مختزل.', tip: 'Malt = الشعير المخمر' }
    ]
  },
  {
    group: 'نوع 1 vs نوع 2 من السكري',
    icon: '💉',
    color: '#E91E63',
    description: 'أكثر مقارنة شائعة في امتحانات السكري',
    items: [
      { term: 'النوع الأول (IDDM)', detail: 'عمر <20 سنة. 10%. تدمير خلايا بيتا. لا إنسولين. يحتاج حقن.', tip: 'I = Insulin Dependent' },
      { term: 'النوع الثاني (NIDDM)', detail: 'عمر >40 سنة. 90%. مقاومة الأنسولين. أدوية فموية.', tip: 'N = Non-Insulin Dependent' }
    ]
  },
  {
    group: 'الغيبوبة السكرية: فرط vs انخفاض السكر',
    icon: '🏥',
    color: '#FFA500',
    description: 'التفريق مهم جداً لأن العلاج معاكس تماماً!',
    items: [
      { term: 'Hyperglycemic Coma', detail: 'سكر مرتفع. جلد جاف. تنفس سريع. أسيتون في البول. علاج: أنسولين.', tip: 'Hyper = فوق/مرتفع' },
      { term: 'Hypoglycemic Coma', detail: 'سكر منخفض. جلد رطب. تعرق. لا أسيتون. علاج: جلوكوز.', tip: 'Hypo = تحت/منخفض' }
    ]
  },
  {
    group: 'Macrovascular vs Microvascular complications',
    icon: '🩸',
    color: '#4ECDC4',
    description: 'تصنيف مضاعفات السكري حسب حجم الوعاء المتضرر',
    items: [
      { term: 'Macrovascular (أوعية كبيرة)', detail: 'يصيب الشرايين الكبيرة. يشمل: جلطة قلب، سكتة دماغية، مرض الأوعية المحيطية.', tip: 'Macro = كبير' },
      { term: 'Microvascular (أوعية دقيقة)', detail: 'يصيب الشعيرات. يشمل: Retinopathy (عيون)، Nephropathy (كلى)، Neuropathy (أعصاب).', tip: 'Micro = صغير' }
    ]
  },
  {
    group: 'الروابط الكيميائية من الأقوى للأضعف',
    icon: '⚡',
    color: '#9C27B0',
    description: 'ترتيب قوة الروابط - سؤال متكرر في المحاضرة الأولى',
    items: [
      { term: 'Covalent Bond (تساهمية)', detail: 'الأقوى. مشاركة متبادلة للإلكترونات. مثال: C-C, C-H.', tip: 'Co = معاً، مشاركة' },
      { term: 'Ionic Bond (أيونية)', detail: 'قوية. نقل إلكتروني. مثال: NaCl.', tip: 'Ion = أيون مشحون' },
      { term: 'Hydrogen Bond (هيدروجينية)', detail: 'متوسطة. بين H موجب وذرة سالبة. مهمة في DNA والبروتين.', tip: 'تربط H مع O أو N أو F' },
      { term: 'Van der Waals (فان دير فال)', detail: 'الأضعف. تفاعلات مؤقتة بسبب توزيع عشوائي للشحنات.', tip: 'فان دير فال = الأضعف دائماً' }
    ]
  },
  {
    group: 'الريبوسومات الحرة vs المرتبطة',
    icon: '🔬',
    color: '#009688',
    description: 'نفس العضية لكن موقعها يحدد وجهة البروتين',
    items: [
      { term: 'Free Ribosomes (حرة)', detail: 'تطفو في السيتوبلازم. تصنع بروتينات للاستخدام الداخلي في الخلية.', tip: 'حرة = تعمل للداخل' },
      { term: 'Bound Ribosomes (مرتبطة)', detail: 'مرتبطة بالشبكة الإندوبلازمية الخشنة. تصنع بروتينات للتصدير خارج الخلية.', tip: 'مرتبطة = تعمل للخارج' }
    ]
  },
  {
    group: 'HbA1c: طبيعي vs ما قبل السكري vs سكري',
    icon: '🩺',
    color: '#FF5722',
    description: 'أرقام مهمة يجب حفظها بدقة للتشخيص',
    items: [
      { term: 'طبيعي (Normal)', detail: 'HbA1c: 4.5 - 5.6%', tip: 'أقل من 5.7' },
      { term: 'ما قبل السكري (Prediabetes)', detail: 'HbA1c: 5.7 - 6.4%', tip: 'بين 5.7 و 6.5' },
      { term: 'سكري (Diabetes)', detail: 'HbA1c: ≥ 6.5%', tip: '6.5 فأكثر = سكري' }
    ]
  }
];

// ===== الأسئلة المقالية =====
const ESSAY_QUESTIONS = [
  {
    id: 'e1',
    category: 'كيمياء حيوية - الكيمياء العضوية',
    question: 'Define metabolism and differentiate between catabolism and anabolism.',
    questionAr: 'عرّف الأيض وفرّق بين الهدم والبناء.',
    answer: 'الأيض (Metabolism): هو مجموعة التفاعلات الكيميائية التي تحدث في الكائنات الحية للحفاظ على الحياة وإنتاج الطاقة وبناء التراكيب الخلوية.\n\nالهدم (Catabolism): تكسير الجزيئات الكبيرة إلى جزيئات أصغر مع إطلاق الطاقة. مثال: تحلل الجلوكوز.\n\nالبناء (Anabolism): بناء الجزيئات الكبيرة من جزيئات أصغر مع استهلاك الطاقة. مثال: تصنيع البروتينات من الأحماض الأمينية.',
    keywords: ['metabolism', 'catabolism', 'anabolism', 'ATP', 'energy']
  },
  {
    id: 'e2',
    category: 'كيمياء الكربوهيدرات',
    question: 'Classify carbohydrates with examples.',
    questionAr: 'صنّف الكربوهيدرات مع ذكر أمثلة.',
    answer: 'الكربوهيدرات تصنف حسب عدد وحدات السكر:\n\n1. أحادية السكر (Monosaccharides): وحدة واحدة. أمثلة: جلوكوز، فركتوز، جالاكتوز، ريبوز.\n\n2. ثنائية السكر (Disaccharides): وحدتان. أمثلة: سكروز (جلوكوز+فركتوز)، لاكتوز (جلوكوز+جالاكتوز)، مالتوز (جلوكوز+جلوكوز).\n\n3. قليلة التعدد (Oligosaccharides): 3-10 وحدات.\n\n4. متعددة السكر (Polysaccharides): أكثر من 10 وحدات. أمثلة: نشا، جليكوجين، سليلوز.',
    keywords: ['monosaccharides', 'disaccharides', 'polysaccharides', 'glucose', 'glycogen']
  },
  {
    id: 'e3',
    category: 'كيمياء الكربوهيدرات',
    question: 'Classify polysaccharides with examples.',
    questionAr: 'صنّف السكريات المتعددة مع أمثلة.',
    answer: 'السكريات المتعددة (Polysaccharides) تصنف إلى:\n\n1. متجانسة (Homopolysaccharides): مكونة من نفس نوع السكر الأحادي:\n- النشا (Starch): جليكوجين النبات، يتكون من أميلوز وأميلوبكتين\n- الجليكوجين (Glycogen): مخزن الطاقة في الحيوان\n- السليلوز (Cellulose): في جدار خلايا النبات، غير قابل للهضم في الإنسان\n\n2. غير متجانسة (Heteropolysaccharides): مكونة من أنواع مختلفة من السكر:\n- الجليكوزأمينوجليكانات (GAGs) مثل حمض الهيالورونيك والهيبارين',
    keywords: ['homopolysaccharides', 'heteropolysaccharides', 'starch', 'glycogen', 'cellulose', 'GAGs']
  },
  {
    id: 'e4',
    category: 'مرض السكري',
    question: 'Enumerate three metabolic changes that occur in diabetes mellitus.',
    questionAr: 'عدّد ثلاثة تغييرات أيضية تحدث في مرض السكري.',
    answer: '1. فرط سكر الدم (Hyperglycemia): ارتفاع الجلوكوز في الدم بسبب انخفاض امتصاصه وزيادة إنتاجه.\n\n2. زيادة تحلل الدهون (Increased Lipolysis): تكسير الدهون بشكل مفرط → إطلاق أحماض دهنية → فقدان وزن، كبد دهني.\n\n3. تكوين الأجسام الكيتونية (Ketogenesis): تحول الأحماض الدهنية إلى أجسام كيتونية → قد يؤدي لحماض كيتوني (Ketoacidosis).',
    keywords: ['hyperglycemia', 'lipolysis', 'ketogenesis', 'ketoacidosis', 'metabolic changes']
  },
  {
    id: 'e5',
    category: 'مرض السكري',
    question: 'Enumerate three complications that could occur in diabetes mellitus.',
    questionAr: 'عدّد ثلاثة مضاعفات يمكن أن تحدث في مرض السكري.',
    answer: '1. اعتلال الشبكية السكري (Diabetic Retinopathy): تلف الأوعية الدموية الدقيقة في الشبكية → قد يؤدي لفقدان البصر.\n\n2. اعتلال الكلى السكري (Diabetic Nephropathy): تلف الشعيرات الكلوية → بروتين في البول → قد يؤدي لفشل كلوي.\n\n3. اعتلال الأعصاب السكري (Diabetic Neuropathy): تلف الأعصاب الطرفية → تنميل، وخز، ألم خاصة في القدمين.',
    keywords: ['retinopathy', 'nephropathy', 'neuropathy', 'complications', 'microvascular']
  },
  {
    id: 'e6',
    category: 'مرض السكري',
    question: 'Enumerate three causes for glucosuria.',
    questionAr: 'عدّد ثلاثة أسباب للبيلة الجلوكوزية (وجود سكر في البول).',
    answer: '1. مرض السكري (Diabetes Mellitus): عندما يتجاوز سكر الدم العتبة الكلوية (180 مجم/ديسيلتر) يظهر جلوكوز في البول.\n\n2. البيلة الجلوكوزية الكلوية (Renal Glucosuria): خلل في قدرة الكلى على إعادة امتصاص الجلوكوز رغم أن سكر الدم طبيعي.\n\n3. الحمل (Pregnancy): تغيرات فسيولوجية مؤقتة في الكلى تخفض العتبة الكلوية، طبيعي في حوالي 20% من الحوامل.',
    keywords: ['glucosuria', 'renal threshold', 'pregnancy', 'diabetes', 'kidney']
  },
  {
    id: 'e7',
    category: 'كيمياء الكربوهيدرات',
    question: 'Mention the biological function of cellulose in the human body.',
    questionAr: 'اذكر الوظيفة البيولوجية للسليلوز في جسم الإنسان.',
    answer: 'رغم أن الإنسان لا يستطيع هضم السليلوز (لعدم وجود إنزيم السيلولاز)، إلا أنه له أهمية غذائية كبيرة:\n\n1. يزيد من حجم محتويات الأمعاء (Bulk of stool) مما يسرع انتقال الطعام.\n\n2. يحفز حركة الأمعاء الطبيعية (Intestinal motility).\n\n3. يمنع الإمساك (Prevents constipation).\n\n4. يقلل من خطر سرطان القولون.\n\n5. يساعد في التحكم في مستوى الكوليسترول والسكر في الدم (ألياف غذائية).',
    keywords: ['cellulose', 'dietary fiber', 'constipation', 'intestinal motility', 'insoluble']
  },
  {
    id: 'e8',
    category: 'تركيب الخلية',
    question: 'Describe the structure and functions of the cell membrane.',
    questionAr: 'اوصف تركيب ووظائف الغشاء الخلوي.',
    answer: 'التركيب:\n- طبقة ثنائية من الفوسفوليبيدات (Lipid bilayer)\n- الجزء الهيدروفيلي (محب للماء) للخارج والداخل\n- الجزء الهيدروفوبي (كاره للماء) في الوسط\n- بروتينات مدمجة تعمل كقنوات ومضخات ومستقبلات\n- كربوهيدرات على السطح الخارجي\n\nالوظائف:\n1. حماية الخلية ودعمها\n2. النفاذية الاختيارية (التحكم في ما يدخل ويخرج)\n3. التعرف بين الخلايا (Cell recognition)\n4. التواصل الخلوي عبر المستقبلات',
    keywords: ['phospholipids', 'bilayer', 'selective permeability', 'cell recognition', 'channels']
  }
];

// ===== المصطلحات الطبية للنطق =====
const MEDICAL_TERMS_AUDIO = [
  'Biochemistry', 'Metabolism', 'Anabolism', 'Catabolism', 'Protoplasm',
  'Monomer', 'Polymer', 'Condensation', 'Hydrolysis', 'Covalent',
  'Phospholipid', 'Mitochondria', 'Ribosome', 'Lysosome', 'Nucleus',
  'Chromatin', 'Histones', 'Cytoplasm', 'Organelle',
  'Monosaccharide', 'Disaccharide', 'Polysaccharide', 'Glucose', 'Glycogen',
  'Cellulose', 'Heparin', 'Hyaluronic', 'Sucrose', 'Lactose',
  'Glycolysis', 'Glycogenesis', 'Glycogenolysis', 'Gluconeogenesis',
  'NADPH', 'Pyruvate', 'Acetyl-CoA', 'Cytosol',
  'Hyperglycemia', 'Hypoglycemia', 'Glucosuria', 'Insulin', 'Glucagon',
  'Retinopathy', 'Nephropathy', 'Neuropathy', 'Ketogenesis', 'HbA1c',
  'Polyuria', 'Polydipsia', 'Polyphagia', 'IDDM', 'NIDDM'
];
