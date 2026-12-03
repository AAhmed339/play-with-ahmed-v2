import questions from '../assets/questions.js';
let e;
export function setDatabase(db) {
  e = { DB: db };
}
var t = JSON.parse(
    `[{"letter":"ا","q":"ما المصطلح الجغرافي لمجموعة جزر متقاربة؟","a":"أرخبيل"},{"letter":"ا","q":"ما الأداة الفلكية القديمة التي استُخدمت لقياس ارتفاع الأجرام السماوية؟","a":"أسطرلاب"},{"letter":"ا","q":"ما العنصر الغازي الذي رمزه الكيميائي O؟","a":"أكسجين"},{"letter":"ا","q":"ما اسم الأبنية الجنائزية المصرية القديمة ذات الأوجه المثلثة التي تلتقي في قمة؟","a":"أهرام"},{"letter":"ا","q":"ما الرخوي البحري الذي يملك ثمانية أذرع وثلاثة قلوب؟","a":"أخطبوط"},{"letter":"ب","q":"ما الممر الضيق من اليابسة الذي يصل بين كتلتين أرضيتين ويفصل بين مسطحين مائيين؟","a":"برزخ"},{"letter":"ب","q":"ما الجهاز المستخدم لقياس الضغط الجوي؟","a":"بارومتر","aliases":["باروميتر"]},{"letter":"ب","q":"ما التكوين الجيولوجي الذي تخرج منه الحمم والغازات إلى سطح الأرض؟","a":"بركان"},{"letter":"ب","q":"ما الأداة التي تساعد إبرتها المغناطيسية على تحديد الاتجاهات؟","a":"بوصلة"},{"letter":"ب","q":"ما المعدن النفيس الذي رمزه الكيميائي Pt؟","a":"بلاتين"},{"letter":"ت","q":"ما تحول السائل إلى غاز من سطحه دون اشتراط بلوغ الغليان؟","a":"تبخر"},{"letter":"ت","q":"ما تحول بخار الماء إلى قطرات سائلة عند تبريده؟","a":"تكاثف"},{"letter":"ت","q":"ما عملية نقل معنى النص من لغة إلى لغة أخرى؟","a":"ترجمة"},{"letter":"ت","q":"ما الجهاز البصري الذي يجمع ضوء الأجرام البعيدة لرصدها؟","a":"تلسكوب"},{"letter":"ت","q":"ما عملية صنع النباتات غذاءها باستخدام الطاقة الضوئية، ويبدأ اسمها بكلمة تمثيل؟","a":"تمثيل ضوئي","aliases":["التمثيل الضوئي"]},{"letter":"ث","q":"ما الحيوان من فصيلة الكلبيات الذي يُضرب به المثل في المكر؟","a":"ثعلب"},{"letter":"ث","q":"ما الهطول المكوّن من بلورات جليدية تتجمع في رقائق؟","a":"ثلج"},{"letter":"ث","q":"ما الجزء الذي يتطور عادة من مبيض الزهرة بعد الإخصاب ويحمل البذور؟","a":"ثمرة"},{"letter":"ث","q":"ما الجسم الكوني الذي لا يستطيع الضوء الإفلات من داخل أفق الحدث الخاص به؟","a":"ثقب أسود"},{"letter":"ث","q":"ما عدد رؤوس المكعب؟ أجب بالكلمة لا بالرقم.","a":"ثمانية"},{"letter":"ج","q":"ما القوة التي تبقي الكواكب في مداراتها حول الشمس؟","a":"جاذبية"},{"letter":"ج","q":"ما العلم الذي يدرس الصخور وتاريخ الأرض وبنيتها؟","a":"جيولوجيا"},{"letter":"ج","q":"ما الجهة التي تراقب البضائع العابرة للحدود وتحصّل الرسوم عليها؟","a":"جمارك","aliases":["الجمارك"]},{"letter":"ج","q":"ما اسم الماء في حالته الصلبة؟","a":"جليد"},{"letter":"ج","q":"ما المنشأة التي تصل بين طرفي عائق كوادٍ أو نهر لمرور الناس والمركبات؟","a":"جسر"},{"letter":"ح","q":"ما اسم قطعة الشطرنج التي تتحرك على هيئة حرف L؟","a":"حصان"},{"letter":"ح","q":"ما العضو الذي يحتوي الحبال الصوتية؟","a":"حنجرة"},{"letter":"ح","q":"ما المادة الملونة السائلة أو المعجونية المستخدمة في الكتابة والطباعة؟","a":"حبر"},{"letter":"ح","q":"ما المصطلح الذي يصف منجزات مجتمع في العمران والمعارف والنظم والفنون عبر الزمن؟","a":"حضارة"},{"letter":"ح","q":"ما الجهاز القابل للبرمجة الذي يعالج البيانات ويخزنها؟","a":"حاسوب"},{"letter":"خ","q":"ما مجموعة الخطوات المحددة والمنظمة لحل مسألة حسابية أو برمجية؟","a":"خوارزمية"},{"letter":"خ","q":"ما أصغر وحدة بنائية ووظيفية في الكائنات الحية؟","a":"خلية"},{"letter":"خ","q":"ما الظاهرة التي تحدث عندما يقع القمر في ظل الأرض؟","a":"خسوف","aliases":["خسوف القمر"]},{"letter":"خ","q":"ما التمثيل المصغر لسطح الأرض أو جزء منه باستخدام الرموز ومقياس رسم؟","a":"خريطة"},{"letter":"خ","q":"ما أعضاء التنفس التي تستخلص بها معظم الأسماك الأكسجين من الماء؟","a":"خياشيم"},{"letter":"د","q":"ما المنطقة الرسوبية التي تتكوّن عند مصب بعض الأنهار وتتفرع فيها مجاريها؟","a":"دلتا"},{"letter":"د","q":"ما المسار المغلق الذي يمكن أن يمر فيه تيار كهربائي؟","a":"دارة كهربائية","aliases":["دائرة كهربائية","دارة"]},{"letter":"د","q":"ما فن إدارة العلاقات والتفاوض الرسمي بين الدول؟","a":"دبلوماسية"},{"letter":"د","q":"ما الحيوان اللافقاري الذي يعيش في التربة ويساعد على تهويتها، ويبدأ اسمه بكلمة دودة؟","a":"دودة الأرض"},{"letter":"د","q":"ما اسم الكتاب الذي تُجمع فيه قصائد شاعر؟","a":"ديوان"},{"letter":"ذ","q":"ما أصغر وحدة من العنصر تحتفظ بهويته الكيميائية؟","a":"ذرة"},{"letter":"ذ","q":"ما العنصر النفيس الذي رمزه Au؟","a":"ذهب"},{"letter":"ذ","q":"ما عملية انتشار جزيئات مادة في مذيب لتكوين محلول؟","a":"ذوبان"},{"letter":"ذ","q":"ما الاسم الجامع للطلقات والقذائف المعدّة للاستخدام في الأسلحة؟","a":"ذخيرة","aliases":["ذخائر"]},{"letter":"ذ","q":"ما الجزء الذي يقع في مؤخرة جسم معظم الأسماك ويساعدها على الدفع والتوجيه؟","a":"ذيل"},{"letter":"ر","q":"ما الظاهرة التي يزداد فيها اتساع اهتزاز نظام عند إثارة قريبة من تردده الطبيعي؟","a":"رنين"},{"letter":"ر","q":"ما الجهاز الذي يستخدم الموجات الراديوية لكشف الأجسام وتحديد بعدها؟","a":"رادار"},{"letter":"ر","q":"ما العضو الإسفنجي الذي يتم فيه تبادل الغازات مع الدم لدى الإنسان؟","a":"رئة","aliases":["الرئتان"]},{"letter":"ر","q":"ما العمل الأدبي النثري الطويل الذي يروي أحداثًا وشخصيات؟","a":"رواية"},{"letter":"ر","q":"ما اسم مقياس الزلازل الذي طوره تشارلز سنة 1935؟","a":"ريختر","aliases":["رختر"]},{"letter":"ز","q":"ما المعدن الذي رمزه Hg ويكون سائلًا في درجة حرارة الغرفة المعتادة؟","a":"زئبق"},{"letter":"ز","q":"ما اسم الاهتزازات الأرضية الناتجة عن تحرر مفاجئ للطاقة في باطن الأرض؟","a":"زلازل","aliases":["زلزال"]},{"letter":"ز","q":"ما الحيوان طويل الرقبة الذي ينتمي مع الأوكابي إلى فصيلة واحدة؟","a":"زرافة"},{"letter":"ز","q":"ما النشاط الذي يشمل حراثة الأرض وغرس المحاصيل والعناية بها؟","a":"زراعة"},{"letter":"ز","q":"ما اسم إخراج الهواء من الرئتين أثناء التنفس؟","a":"زفير"},{"letter":"س","q":"ما المادة المعدنية الناتجة عن مزج عنصرين أو أكثر، يكون أحدها على الأقل فلزًا؟","a":"سبيكة"},{"letter":"س","q":"ما السحابة الفضائية الكبيرة المكوّنة من غاز وغبار؟","a":"سديم"},{"letter":"س","q":"ما التضاريس الواسعة قليلة الانحدار والمنبسطة نسبيًا؟","a":"سهل"},{"letter":"س","q":"ما الجهاز الذي يستخدم الموجات الصوتية لكشف الأجسام تحت الماء؟","a":"سونار"},{"letter":"س","q":"ما الزاحف الذي يحمي جسمه درع عظمي وهو عديم الأسنان؟","a":"سلحفاة"},{"letter":"ش","q":"ما الوعاء الدموي الذي ينقل الدم بعيدًا عن القلب؟","a":"شريان"},{"letter":"ش","q":"ما الجزء الهندسي الذي يبدأ من نقطة ويمتد بلا نهاية في اتجاه واحد؟","a":"شعاع"},{"letter":"ش","q":"ما اسم انحدار مياه النهر من موضع مرتفع إلى آخر أدنى بصورة شبه عمودية؟","a":"شلال"},{"letter":"ش","q":"ما الخاصية الفيزيائية التي تكون موجبة أو سالبة وتُقاس بالكولوم؟","a":"شحنة كهربائية"},{"letter":"ش","q":"ما لعبة الاستراتيجية التي يملك كل لاعب في بدايتها 16 قطعة؟","a":"شطرنج"},{"letter":"ص","q":"ما اسم الصخور المنصهرة الموجودة تحت سطح الأرض؟","a":"صهارة"},{"letter":"ص","q":"ما تكرار سماع الصوت بسبب انعكاسه عن سطح بعيد؟","a":"صدى"},{"letter":"ص","q":"ما الشجر المخروطي المعروف بأوراقه الإبرية، ويُستخرج من بعض أنواعه حبّ يؤكل؟","a":"صنوبر"},{"letter":"ص","q":"ما مادة التنظيف التي تُنتج تقليديًا بتفاعل الدهون مع مادة قلوية؟","a":"صابون"},{"letter":"ص","q":"ما قطعة الغلاف الصخري الكبيرة التي تتحرك ببطء فوق طبقة ألين منها؟","a":"صفيحة تكتونية"},{"letter":"ض","q":"ما الكمية الفيزيائية الناتجة عن قسمة القوة العمودية على المساحة؟","a":"ضغط"},{"letter":"ض","q":"ما الإشعاع الكهرومغناطيسي الذي تستطيع العين البشرية رؤيته؟","a":"ضوء مرئي","aliases":["ضوء"]},{"letter":"ض","q":"ما تجمع قطرات الماء الدقيقة المعلقة قرب سطح الأرض التي تحد من الرؤية؟","a":"ضباب"},{"letter":"ض","q":"ما القطعة المستقيمة التي تشكل أحد حدود المضلع؟","a":"ضلع"},{"letter":"ض","q":"ما الاسم النحوي الذي ينوب عن اسم ظاهر مثل هو وهي؟","a":"ضمير"},{"letter":"ط","q":"ما الكائنات التي يضم كثير منها أنواعًا مائية تقوم بالبناء الضوئي، ومنها الطحلب الأخضر؟","a":"طحالب"},{"letter":"ط","q":"ما المقدرة على بذل شغل في التعريف الفيزيائي المبسط؟","a":"طاقة"},{"letter":"ط","q":"ما الاسم الذي يُطلق على توزيع الضوء بحسب أطواله الموجية؟","a":"طيف"},{"letter":"ط","q":"ما المادة البيضاء اللينة التي استُخدمت تقليديًا للكتابة على السبورة؟","a":"طباشير"},{"letter":"ط","q":"ما العلم الذي يهتم بوصف تفاصيل سطح الأرض وتضاريسه وتمثيلها؟","a":"طبوغرافيا","aliases":["طوبوغرافيا"]},{"letter":"ظ","q":"ما المنطقة التي لا يصل إليها الضوء مباشرة بسبب جسم معتم؟","a":"ظل"},{"letter":"ظ","q":"ما الاسم النحوي الذي يدل على زمان الفعل أو مكانه؟","a":"ظرف"},{"letter":"ظ","q":"ما اسم الحيوان الرشيق من ذوات الظلف الذي يُشبَّه به جميل العينين؟","a":"ظبي"},{"letter":"ظ","q":"ما الظاهرة التي يتغير فيها التردد المسموع لصافرة مركبة بسبب اقترابها من السامع أو ابتعادها عنه؟","a":"ظاهرة دوبلر"},{"letter":"ظ","q":"ما الصفيحة الكيراتينية التي تغطي طرف الإصبع وتحميه؟","a":"ظفر"},{"letter":"ع","q":"ما الجسم الشفاف ذو السطح المنحني الذي يجمع الضوء أو يفرقه؟","a":"عدسة"},{"letter":"ع","q":"ما حزمة الألياف التي تنقل الإشارات بين الجهاز العصبي وبقية الجسم؟","a":"عصب"},{"letter":"ع","q":"ما المادة العطرية التي تتكون في جهاز حوت العنبر الهضمي؟","a":"عنبر"},{"letter":"ع","q":"ما المدينة التي تكون مقرًا رئيسيًا لحكومة دولة؟","a":"عاصمة"},{"letter":"ع","q":"ما الحيوان من العنكبيات الذي له كلابتان وذيل ينتهي بإبرة سامة؟","a":"عقرب"},{"letter":"غ","q":"ما طبقة الغازات المحيطة بالأرض؟","a":"غلاف جوي"},{"letter":"غ","q":"ما العضو أو مجموعة الخلايا التي تنتج مادة مثل الهرمونات أو اللعاب وتفرزها؟","a":"غدة"},{"letter":"غ","q":"ما تحول السائل إلى غاز مع تشكل فقاعات داخله عند درجة مناسبة للضغط؟","a":"غليان"},{"letter":"غ","q":"ما المركبة المصممة للتحرك تحت سطح الماء؟","a":"غواصة"},{"letter":"غ","q":"ما الحيوان الرشيق ذو القرون الذي يُذكر اسمه كثيرًا في وصف العيون الجميلة؟","a":"غزال"},{"letter":"ف","q":"ما نوع العناصر الذي يتميز غالبًا بتوصيل الحرارة والكهرباء وقابلية الطرق والسحب؟","a":"فلز","aliases":["فلزات"]},{"letter":"ف","q":"ما العلم الذي يدرس الأجرام السماوية والظواهر الكونية؟","a":"فلك"},{"letter":"ف","q":"ما القائمة التي تدلك على مواضع موضوعات الكتاب أو عناوينه؟","a":"فهرس"},{"letter":"ف","q":"ما اسم المصنوعات الطينية التي تُشكّل ثم تُحرق لتصبح صلبة؟","a":"فخار"},{"letter":"ف","q":"ما الكائن الذي لا يقوم بالبناء الضوئي، ومن أمثلته عيش الغراب؟","a":"فطر"},{"letter":"ق","q":"ما الجزء الحلزوني في الأذن الداخلية المسؤول عن تحويل الاهتزازات إلى إشارات عصبية؟","a":"قوقعة"},{"letter":"ق","q":"ما الجزء من محيط دائرة الواقع بين نقطتين عليه؟","a":"قوس"},{"letter":"ق","q":"ما الأنبوب الذي ينقل الهواء من الحنجرة نحو الشعبتين الرئويتين؟","a":"قصبة هوائية"},{"letter":"ق","q":"ما محصول الحبوب الذي يُطحن لإنتاج معظم دقيق الخبز؟","a":"قمح"},{"letter":"ق","q":"ما مجموعة القواعد الملزمة التي تنظم سلوك الأفراد في المجتمع وتطبقها الدولة؟","a":"قانون"},{"letter":"ك","q":"ما الكمية الفيزيائية التي تساوي الكتلة مقسومة على الحجم؟","a":"كثافة"},{"letter":"ك","q":"ما مقدار المادة في الجسم الذي يُقاس في النظام الدولي بالكيلوغرام؟","a":"كتلة"},{"letter":"ك","q":"ما العنصر الذي يتكون منه الألماس والغرافيت؟","a":"كربون"},{"letter":"ك","q":"ما العنصر الأصفر اللافلزي الذي رمزه S؟","a":"كبريت"},{"letter":"ك","q":"ما الظاهرة التي يحجب فيها القمر قرص الشمس كليًا أو جزئيًا عن بعض مناطق الأرض؟","a":"كسوف","aliases":["كسوف الشمس"]},{"letter":"ل","q":"ما المادة الكروية اللامعة التي تتكون داخل بعض الرخويات وتستخدم في الحلي؟","a":"لؤلؤ","aliases":["لؤلؤة"]},{"letter":"ل","q":"ما الفلز الخفيف الذي رمزه Li ويُستخدم في البطاريات القابلة للشحن؟","a":"ليثيوم"},{"letter":"ل","q":"ما النسيج النباتي الذي ينقل السكريات من الأوراق إلى أجزاء النبات الأخرى؟","a":"لحاء"},{"letter":"ل","q":"ما الخاصية التي تعبّر عن مقاومة السائل للانسياب؟","a":"لزوجة"},{"letter":"ل","q":"ما العضو العضلي في الفم الذي يساعد على التذوق والبلع والنطق؟","a":"لسان"},{"letter":"م","q":"ما الجسم الصغير الغني بالجليد الذي قد يظهر له ذيل عند اقترابه من الشمس؟","a":"مذنب"},{"letter":"م","q":"ما الجهاز البصري المستخدم لرؤية أجسام أصغر من أن تُرى بوضوح بالعين المجردة؟","a":"مجهر"},{"letter":"م","q":"ما الممر المائي الضيق الذي يصل بين مسطحين مائيين أكبر؟","a":"مضيق"},{"letter":"م","q":"ما الخط الذي يدور الجسم حوله، وقد يكون وهميًا مثل الذي تدور حوله الأرض؟","a":"محور"},{"letter":"م","q":"ما الجسم الذي يولد مجالًا يجذب الحديد وله قطبان شمالي وجنوبي؟","a":"مغناطيس"},{"letter":"ن","q":"ما الغاز الذي يشكل أكبر نسبة من هواء الغلاف الجوي للأرض؟","a":"نيتروجين"},{"letter":"ن","q":"ما الجزء المركزي من الذرة الذي يضم البروتونات والنيوترونات في معظم الذرات؟","a":"نواة"},{"letter":"ن","q":"ما مجموعة الخلايا المتشابهة التي تعمل معًا لأداء وظيفة في الكائن الحي؟","a":"نسيج"},{"letter":"ن","q":"ما الجرم السماوي الذي ينتج طاقته عادة من الاندماج النووي، والشمس مثال عليه؟","a":"نجم"},{"letter":"ن","q":"ما المصطلح الذي يعني بروزًا صغيرًا على سطح جسم أو عضو؟","a":"نتوء","aliases":["نتوءات"]},{"letter":"ه","q":"ما المجسم ذو القاعدة المضلعة والأوجه الجانبية المثلثة التي تلتقي في رأس واحد؟","a":"هرم"},{"letter":"ه","q":"ما الغاز النبيل الخفيف الذي رمزه He؟","a":"هيليوم"},{"letter":"ه","q":"ما فرع الرياضيات الذي يدرس الأشكال والزوايا والأبعاد؟","a":"هندسة","aliases":["هندسة رياضية"]},{"letter":"ه","q":"ما الانتقال الموسمي الذي تقوم به بعض الطيور بين مناطق التكاثر ومناطق أخرى؟","a":"هجرة"},{"letter":"ه","q":"ما مساحة اليابسة المرتفعة ذات السطح المستوي أو شبه المستوي؟","a":"هضبة"},{"letter":"و","q":"ما الوعاء الدموي الذي يعيد الدم نحو القلب؟","a":"وريد"},{"letter":"و","q":"ما المنطقة الخصبة في الصحراء التي يتوافر فيها الماء؟","a":"واحة"},{"letter":"و","q":"ما القطعة المستقيمة التي تصل بين نقطتين على محيط دائرة؟","a":"وتر"},{"letter":"و","q":"ما العلم الذي يدرس انتقال الصفات من الآباء إلى الأبناء؟","a":"وراثة"},{"letter":"و","q":"ما الآلة البسيطة التي تتكون من سطحين مائلين وتُستخدم لشق الأجسام أو فصلها؟","a":"وتد"},{"letter":"ي","q":"ما الحجر الكريم الذي يكون صنفه المعروف أحمر اللون، وهو من معدن الكورندوم؟","a":"ياقوت"},{"letter":"ي","q":"ما العنصر المشع الذي رمزه U ويستخدم وقودًا في بعض المفاعلات؟","a":"يورانيوم"},{"letter":"ي","q":"ما الطور غير البالغ الذي يخرج من بيضة الفراشة قبل طور العذراء؟","a":"يرقة"},{"letter":"ي","q":"ما مصدر الماء الذي يخرج طبيعيًا من باطن الأرض؟","a":"ينبوع"},{"letter":"ي","q":"ما العنصر الذي رمزه I وتحتاجه الغدة الدرقية لصنع هرموناتها؟","a":"يود"}]`,
  ),
  n = (e, t = 400) => {
    throw Object.assign(Error(e), { status: t });
  },
  r = (e) => crypto.getRandomValues(new Uint32Array(1))[0] % e,
  i = (e) => {
    e = [...e];
    for (let t = e.length - 1; t > 0; t--) {
      let n = r(t + 1);
      [e[t], e[n]] = [e[n], e[t]];
    }
    return e;
  },
  a = (e) =>
    String(e ?? ``)
      .normalize(`NFKC`)
      .replace(/[أإآ]/g, `ا`)
      .replace(/ى/g, `ي`)
      .replace(/ة/g, `ه`)
      .replace(/[\u064B-\u065F\u0670ـ]/g, ``)
      .replace(/[^\p{L}\p{N}]/gu, ``)
      .replace(/^ال/, ``),
  o = [...`ابتثجحخدذرزسشصضطظعغفقكلمنهوي`];
function s(e, t, r = `three`, i = 5) {
  return (
    e || n(`اكتب اسم القائد`),
    (!Number.isInteger(t) || t < 2 || t > 8) && n(`عدد الفرق من ٢ إلى ٨`),
    [`single`, `three`, `cup`].includes(r) || n(`اختر نوع المنافسة`),
    [4, 5, 6].includes(i) || n(`حجم اللوحة غير صحيح`),
    r !== `cup` && t !== 2 && n(`المباراة الواحدة لفريقين`),
    {
      host: crypto.randomUUID(),
      leader: e.slice(0, 24),
      created: Date.now(),
      teams: Array.from({ length: t }, (e, t) => ({
        id: t,
        name: `الفريق ` + (t + 1),
        wins: 0,
      })),
      players: [],
      events: [],
      mode: r,
      size: i,
      stage: `lobby`,
      used: {},
      history: [],
      closed: !1,
      match: null,
      queue: [],
      qualifiers: [],
      round: 1,
      champion: null,
    }
  );
}
function c(e, t, n) {
  let r = new Set(),
    i = [];
  for (let a = 0; a < t; a++) {
    let o = n === 0 ? a : a * t;
    e[o].owner === n && (r.add(o), i.push([o]));
  }
  for (; i.length;) {
    let a = i.shift(),
      o = a.at(-1),
      s = Math.floor(o / t),
      c = o % t;
    if (n === 0 ? s === t - 1 : c === t - 1) return a;
    // Odd rows are shifted right by half a cell, matching the SVG board.
    for (let [o, l] of [
      [0, -1], [0, 1], [-1, 0], [1, 0],
      [-1, s % 2 ? 1 : -1], [1, s % 2 ? 1 : -1],
    ]) {
      let u = s + o,
        d = c + l,
        f = u * t + d;
      u >= 0 &&
        u < t &&
        d >= 0 &&
        d < t &&
        !r.has(f) &&
        e[f].owner === n &&
        (r.add(f), i.push([...a, f]));
    }
  }
  return [];
}
function l(e, t) {
  let n = i(o);
  ((e.match = {
    id: crypto.randomUUID(),
    pair: t,
    board: Array.from({ length: e.size * e.size }, (e, t) => ({
      letter: n[t % n.length],
      owner: null,
    })),
    selector: t[0],
    selected: null,
    turn: crypto.randomUUID(),
    question: null,
    holder: null,
    deadline: null,
    remaining: 1e4,
    paused: !1,
    attempted: [],
    log: [],
    winner: null,
    path: [],
  }),
    (e.stage = `playing`));
}
function u(e) {
  let t = i(e.teams.map((e) => e.id)),
    n = 2;
  for (; n < t.length;) n *= 2;
  let r = n - t.length;
  ((e.qualifiers = t.splice(0, r)), (e.queue = []));
  for (let n = 0; n < t.length; n += 2) e.queue.push([t[n], t[n + 1]]);
  ((e.byes = [...e.qualifiers]), (e.round = 1), d(e));
}
function d(e) {
  if (e.queue.length) {
    l(e, e.queue.shift());
    return;
  }
  if (e.qualifiers.length === 1) {
    ((e.champion = e.qualifiers[0]), (e.stage = `champion`));
    return;
  }
  let t = [...e.qualifiers];
  ((e.qualifiers = []), e.round++);
  for (let n = 0; n < t.length; n += 2) e.queue.push([t[n], t[n + 1]]);
  l(e, e.queue.shift());
}
function f(room,letter){
 const pool=questions.filter(q=>q.letter===letter&&q.difficulty===(room.difficulty||'medium'));
 const used=room.used[letter]||[],available=pool.filter(q=>!used.includes(q.id));
 if(!available.length)n('انتهت أسئلة هذا الحرف دون تكرار؛ اختر حرفًا آخر أو جلسة جديدة.');
 const q=structuredClone(available[r(available.length)]);room.used[letter]=[...used,q.id];return q;
}
function p(e) {
  ((e.holder = null),
    (e.deadline = null),
    (e.paused = !1),
    (e.remaining = 1e4));
}
function m(e, t) {
  let r = e.match;
  (r.selected === null || r.winner !== null) && n(`اختر خلية أولًا`);
  let i = r.pair.indexOf(t);
  i < 0 && n(`الفريق ليس في المباراة`);
  let a = r.board[r.selected];
  ((a.owner = i),
    r.log.unshift({
      text: `كسب ` + e.teams[t].name + ` حرف ` + a.letter,
      team: t,
    }),
    (r.selector = t),
    p(r),
    (r.selected = null),
    (r.question = null),
    (r.turn = crypto.randomUUID()),
    (r.path = c(r.board, e.size, i)),
    r.path.length &&
      ((r.winner = t),
      e.teams[t].wins++,
      e.history.push({ round: e.round, pair: r.pair, winner: t }),
      e.qualifiers.push(t),
      (e.stage = `won`)));
}
function h(e, t) {
  let n = e.match;
  return e.stage === `playing` &&
    n?.holder !== null &&
    !n.paused &&
    n.deadline !== null &&
    t >= n.deadline
    ? (n.log.unshift({
        text: `انتهى وقت ` + e.teams[n.holder.team].name,
        team: n.holder.team,
      }),
      p(n),
      !0)
    : !1;
}
function g(e, t, r) {
  let i = t.token === e.host,
    o = e.players.find((e) => e.token === t.token && !e.removed);
  !i && !o && n(`انتهى دخولك`, 403);
  let s = t.action,
    c = e.match;
  if (
    ([
      `start`,
      `edit`,
      `move`,
      `kick`,
      `pause`,
      `resume`,
      `award`,
      `reject`,
      `newQuestion`,
      `next`,
      `restart`,
      `close`,
    ].includes(s) &&
      !i &&
      n(`للقائد فقط`, 403),
    s === `close`)
  ) {
    e.closed = !0;
    return;
  }
  if (s === `leave`) {
    o && (o.removed = !0);
    return;
  }
  if (s === `edit`) {
    e.stage !== `lobby` && n(`تعديل الفرق قبل بداية البطولة`);
    let r = Number(t.count);
    ((!Number.isInteger(r) ||
      r < 2 ||
      r > 8 ||
      (e.mode !== `cup` && r !== 2)) &&
      n(`عدد الفرق غير صحيح`),
      (e.teams = Array.from({ length: r }, (e, n) => ({
        id: n,
        name: String(t.names?.[n] || `الفريق ` + (n + 1))
          .trim()
          .slice(0, 24),
        wins: 0,
      }))),
      e.players.forEach((e) => {
        e.team >= r && (e.team = 0);
      }));
    return;
  }
  if (s === `move` || s === `kick`) {
    e.stage === `playing` && n(`عدّل الأعضاء بين المباريات`);
    let r = e.players.find((e) => e.id === t.player && !e.removed);
    (r || n(`اللاعب غير موجود`),
      s === `kick`
        ? (r.removed = !0)
        : (e.teams[t.team] || n(`اختر فريقًا`), (r.team = Number(t.team))));
    return;
  }
  if (s === `start`) {
    (e.stage !== `lobby` && n(`المنافسة بدأت بالفعل`),
      e.teams.some(
        (t) => !e.players.some((e) => !e.removed && e.team === t.id),
      ) && n(`أضف لاعبًا واحدًا على الأقل لكل فريق`),
      e.mode === `cup` ? u(e) : l(e, [0, 1]));
    return;
  }
  if (s === `restart`) {
    ([`won`, `champion`].includes(e.stage) || n(`أكمل المباراة أولًا`),
      (e.stage = `lobby`),
      (e.match = null),
      (e.queue = []),
      (e.qualifiers = []),
      (e.history = []),
      (e.champion = null),
      (e.round = 1),
      e.teams.forEach((e) => (e.wins = 0)));
    return;
  }
  if (s === `next`) {
    (e.stage !== `won` && n(`المباراة لم تنتهِ`),
      e.mode === `cup`
        ? d(e)
        : e.mode === `three`
          ? e.round >= 3
            ? ((e.champion = e.teams[0].wins > e.teams[1].wins ? 0 : 1),
              (e.stage = `champion`))
            : (e.round++, l(e, e.round % 2 == 0 ? [1, 0] : [0, 1]))
          : l(e, [0, 1]));
    return;
  }
  if (
    ((e.stage !== `playing` || !c) && n(`انتظر بداية المباراة`),
    (t.match !== c.id || t.turn !== c.turn) &&
      n(`تغيرت الخلية؛ حاول بعد التحديث`),
    s === `select`)
  ) {
    (!i && o.team !== c.selector && n(`اختيار الحرف للفريق صاحب الدور`),
      c.selected !== null && n(`أكمل السؤال الحالي`));
    let r = Number(t.cell);
    ((!Number.isInteger(r) || !c.board[r] || c.board[r].owner !== null) &&
      n(`اختر خلية فارغة`),
      (c.selected = r),
      (c.question = f(e, c.board[r].letter)),
      (c.attempted = []),
      (c.turn = crypto.randomUUID()));
    return;
  }
  if ((c.selected === null && n(`اختر حرفًا من اللوحة`), s === `award`)) {
    m(e, Number(t.team));
    return;
  }
  if (s === `newQuestion`) {
    (c.holder !== null && n(`أنه محاولة الفريق قبل تغيير السؤال`),
      (c.question = f(e, c.board[c.selected].letter)),
      (c.attempted = []),
      (c.turn = crypto.randomUUID()));
    return;
  }
  if (s === `buzz`) {
    ((!o || !c.pair.includes(o.team)) && n(`الجرس للاعبين في المباراة`),
      c.holder !== null && n(`حجز الفريق الآخر الإجابة`),
      c.attempted.includes(o.team) && n(`انتهت محاولة فريقك لهذا السؤال`),
      (c.holder = { team: o.team, player: o.id, name: o.name }),
      c.attempted.push(o.team),
      (c.deadline = r + 1e4),
      (c.remaining = 1e4),
      (c.paused = !1));
    return;
  }
  if (s === `pause`) {
    ((!c.holder || c.paused) && n(`لا يوجد عد يعمل`),
      (c.remaining = Math.max(0, c.deadline - r)),
      (c.deadline = null),
      (c.paused = !0));
    return;
  }
  if (s === `resume`) {
    ((!c.holder || !c.paused) && n(`العد غير موقوف`),
      (c.deadline = r + c.remaining),
      (c.paused = !1));
    return;
  }
  if (s === `reject`) {
    (c.holder || n(`لا توجد محاولة`),
      c.log.unshift({
        text: `لم تُقبل إجابة ` + e.teams[c.holder.team].name,
        team: c.holder.team,
      }),
      p(c));
    return;
  }
  if (s === `answer`) {
    ((!o || !c.holder || o.team !== c.holder.team) &&
      n(`الإجابة للفريق الذي ضغط`),
      !c.paused && r >= c.deadline && n(`انتهى الوقت`));
    let i = String(t.value ?? ``)
      .trim()
      .slice(0, 100);
    (i || n(`اكتب الإجابة`),
      c.log.unshift({ text: o.name + `: ` + i, team: o.team }),
      !(e.solo||e.automatic) ? (c.pendingAnswer={player:o.id,name:o.name,value:i},true) : [c.question.a, ...(c.question.aliases || [])].some((e) => a(e) === a(i))
        ? ((e.solo||e.automatic) ? m(e,o.team) : undefined)
        : (c.log.unshift({
            text: `إجابة غير صحيحة؛ الفرصة للفريق الآخر`,
            team: o.team,
          }),
          p(c)));
    return;
  }
  n(`إجراء غير معروف`);
}
function _(e, t, r, i = 0, a = Date.now()) {
  let o = r === e.host,
    s = e.players.find((e) => e.token === r && !e.removed);
  !o && !s && n(`انتهى دخولك`, 403);
  let c = e.match ? structuredClone(e.match) : null;
  return (
    c?.question &&
      (c.question = o
        ? c.question
        : { q: c.question.q, letter: c.question.letter }),
    {
      code: t,
      revision: i,
      serverNow: a,
      host: o,
      me: s?.id,
      team: s?.team,
      leader: e.leader,
      mode: e.mode,
      size: e.size,
      stage: e.stage,
      teams: e.teams,
      players: e.players
        .filter((e) => !e.removed)
        .map(({ token: e, ...t }) => t),
      match: c,
      queue: e.queue,
      qualifiers: e.qualifiers,
      byes: e.byes || [],
      round: e.round,
      history: e.history,
      champion: e.champion,
    }
  );
}
var v = (e, t = 200) =>
  Response.json(e, { status: t, headers: { "Cache-Control": `no-store` } });
async function y(t) {
  try {
    if (Number(t.headers.get(`content-length`) || 0) > 15e4)
      return v({ error: `الطلب كبير` }, 413);
    let i = await t.json(),
      a = e.DB,
      o = Date.now(),
      c = String(i.name ?? ``)
        .trim()
        .slice(0, 24);
    if (i.action === `create`) {
      let e = s(c, Number(i.count), i.mode, Number(i.size));
      for (let t = 0; t < 8; t++) {
        let t = String(1e5 + r(9e5));
        if (
          (
            await a
              .prepare(
                `INSERT OR IGNORE INTO rooms(code,data,revision) VALUES(?,?,0)`,
              )
              .bind(t, JSON.stringify(e))
              .run()
          ).meta.changes
        )
          return v({
            session: { code: t, token: e.host },
            view: _(e, t, e.host, 0),
          });
      }
      n(`أعد المحاولة`, 503);
    }
    let l = String(i.code ?? ``);
    /^\d{6}$/.test(l) || n(`اكتب رمز الغرفة المكون من ٦ أرقام`);
    for (let e = 0; e < 16; e++) {
      let e = await a
        .prepare(`SELECT data,revision FROM rooms WHERE code=?`)
        .bind(l)
        .first();
      if (!e) return v({ error: `الغرفة غير موجودة`, gone: !0 }, 404);
      let t = JSON.parse(e.data);
      if (t.closed || o - t.created > 864e5)
        return v({ error: `انتهت الغرفة`, gone: !0 }, 410);
      if (i.action === `info`)
        return v({
          leader: t.leader,
          teams: t.teams.map((e) => ({
            ...e,
            count: t.players.filter((t) => !t.removed && t.team === e.id)
              .length,
          })),
        });
      let r,
        s = !1;
      if (i.action === `join`) {
        (c || n(`اكتب اسم اللاعب`),
          t.stage !== `lobby` && n(`انتظر فتح غرفة جديدة؛ المنافسة بدأت`),
          t.teams[i.team] || n(`اختر فريقك`),
          (typeof i.joinKey != `string` ||
            !/^[-a-zA-Z0-9]{30,50}$/.test(i.joinKey)) &&
            n(`أعد فتح صفحة الانضمام`));
        let e = t.players.find((e) => e.token === i.joinKey);
        (e?.removed && n(`تم استبعادك من الغرفة`, 403),
          e ||
            (t.players.filter((e) => !e.removed).length >= 20 &&
              n(`اكتملت الغرفة: ٢٠ لاعبًا`),
            (e = {
              id: crypto.randomUUID(),
              token: i.joinKey,
              name: c,
              team: Number(i.team),
            }),
            t.players.push(e),
            (s = !0)),
          (r = { code: l, token: e.token }));
      } else {
        let r = i.token === t.host,
          a = t.players.find((e) => e.token === i.token && !e.removed);
        if (!r && !a)
          return v(
            { error: `خرجت من الغرفة أو استبعدك القائد`, gone: !0 },
            403,
          );
        if (((s = h(t, o)), i.action !== `state`)) {
          if (
            ((!i.event || typeof i.event != `string`) && n(`أعد المحاولة`),
            t.events.includes(i.event))
          )
            return v(_(t, l, i.token, e.revision));
          (g(t, i, o),
            t.events.push(i.event),
            (t.events = t.events.slice(-100)),
            (s = !0));
        }
      }
      if (!s)
        return v(
          r
            ? { session: r, view: _(t, l, r.token, e.revision) }
            : _(t, l, i.token, e.revision),
        );
      if (
        (
          await a
            .prepare(
              `UPDATE rooms SET data=?,revision=revision+1 WHERE code=? AND revision=?`,
            )
            .bind(JSON.stringify(t), l, e.revision)
            .run()
        ).meta.changes
      )
        return [`leave`, `close`].includes(i.action)
          ? v({ ok: !0 })
          : v(
              r
                ? { session: r, view: _(t, l, r.token, e.revision + 1) }
                : _(t, l, i.token, e.revision + 1),
            );
    }
    n(`ازدحام مؤقت؛ أعد المحاولة`, 503);
  } catch (e) {
    return e.status
      ? v({ error: e.message }, e.status)
      : (console.error(e),
        v({ error: `تعذر الاتصال بالخادم. حاول مجددًا` }, 500));
  }
}
export { y as POST };
export {t as originalBank,c as winningPath};
