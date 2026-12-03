import questions from '../assets/questions.js';
let e;
export function setDatabase(db) {
  e = { DB: db };
}
var t = {
    food: `أكلات وفواكه`,
    objects: `أشياء`,
    players: `لاعبو كرة قدم`,
    cities: `مدن`,
  },
  n = [
    [`food`, `موز`, [`موزة`, `موزه`, `banana`]],
    [`food`, `برتقال`, [`برتقالة`, `برتقاله`, `orange`]],
    [`food`, `تفاح`, [`تفاحة`, `تفاحه`, `apple`]],
    [`food`, `بطيخ`, [`بطيخة`, `حبحب`, `watermelon`]],
    [`food`, `برجر`, [`همبرجر`, `هامبرغر`, `برغر`, `burger`]],
    [`food`, `بيتزا`, [`pizza`]],
    [`objects`, `مفتاح`, [`key`]],
    [`objects`, `ساعة`, [`ساعة يد`, `watch`]],
    [
      `objects`,
      `نظارة شمسية`,
      [`نظارة`, `نظارات`, `نظارات شمسية`, `sunglasses`],
    ],
    [`objects`, `مظلة`, [`شمسية`, `umbrella`]],
    [`objects`, `حقيبة ظهر`, [`حقيبة`, `شنطة`, `شنطة ظهر`, `backpack`]],
    [`objects`, `دراجة`, [`دراجة هوائية`, `سيكل`, `بسكليت`, `bicycle`]],
    [
      `players`,
      `ليونيل ميسي`,
      [`ميسي`, `ميسى`, `ليونيل ميسى`, `messi`, `lionel messi`],
    ],
    [
      `players`,
      `كريستيانو رونالدو`,
      [`رونالدو`, `كريستيانو`, `cristiano ronaldo`, `ronaldo`],
    ],
    [`players`, `محمد صلاح`, [`صلاح`, `mohamed salah`, `salah`]],
    [`players`, `نيمار`, [`نيمار جونيور`, `neymar`]],
    [`players`, `كيليان مبابي`, [`مبابي`, `امبابي`, `كيليان امبابي`, `mbappe`]],
    [`players`, `كريم بنزيما`, [`بنزيما`, `بنزيمة`, `كريم بنزيمة`, `benzema`]],
    [`cities`, `باريس`, [`paris`]],
    [`cities`, `لندن`, [`london`]],
    [`cities`, `دبي`, [`dubai`]],
    [`cities`, `القاهرة`, [`قاهرة`, `cairo`]],
    [`cities`, `الرياض`, [`رياض`, `riyadh`]],
    [`cities`, `إسطنبول`, [`اسطنبول`, `استانبول`, `istanbul`]],
  ].map(([e, t, n], r) => ({
    id: r,
    category: e,
    name: t,
    aliases: n,
    image: `./guess-images/card-` + r + `.webp`,
  })),
  r = (e) => {
    throw Object.assign(Error(e), { status: 400 });
  },
  i = (e) =>
    String(e)
      .normalize(`NFKC`)
      .replace(/[أإآ]/g, `ا`)
      .replace(/ى/g, `ي`)
      .replace(/ة/g, `ه`)
      .replace(/[\u064B-\u065F\u0670ـ]/g, ``)
      .replace(/[^\p{L}\p{N}]/gu, ``)
      .toLowerCase()
      .replace(/^ال/, ``);
function a(e, i, a, o) {
  (e.teams.length !== 2 &&
    r(`وش صورتي؟ تحتاج طرفين فقط؛ عدل عدد الفرق إلى اثنين`),
    [0, 1].every((e) => i.some((t) => t.team === e)) ||
      r(`يلزم لاعب واحد على الأقل في كل طرف`),
    e.guessMode === `solo` && i.length !== 2 && r(`الفردي يحتاج لاعبين فقط`));
  let s = e.guessCategory || `random`;
  (s === `random` &&
    ((e.guessCategories ??= []),
    e.guessCategories.length >= 4 && (e.guessCategories = []),
    (s = o(Object.keys(t).filter((t) => !e.guessCategories.includes(t)))[0]),
    e.guessCategories.push(s)),
    t[s] || r(`تصنيف غير صحيح`),
    (e.guessUsed ??= {}));
  let c = e.guessUsed[s] || [],
    l = n.filter((e) => e.category === s && !c.includes(e.id));
  l.length < 2 && ((c = []), (l = n.filter((e) => e.category === s)));
  let u = o(l).slice(0, 2);
  ((e.guessUsed[s] = [...c, ...u.map((e) => e.id)]),
    e.number++,
    (e.round = {
      id: crypto.randomUUID(),
      game: `guess`,
      stage: `play`,
      start: a,
      deadline: a + 6e5,
      category: s,
      cards: u,
      participants: i.map((e) => e.id),
      sides: Object.fromEntries(i.map((e) => [e.id, e.team])),
      attempts: {},
      lastGuess: {},
      point: 1,
      awarded: !1,
    }));
}
function o(e, t, n) {
  let r = e.round;
  r.stage !== `done` &&
    ((r.stage = `done`),
    (r.winners = t === null ? [] : [t]),
    (r.reason = n),
    (r.awarded = !0),
    t !== null && e.teams[t].score++,
    e.history.unshift({
      game: `guess`,
      number: e.number,
      winners: r.winners,
      reason: n,
    }),
    (e.history = e.history.slice(0, 12)));
}
function s(e, t, n, a, s) {
  let c = e.round;
  if ((c.stage === `done` && r(`انتهت الجولة`), s >= c.deadline)) {
    o(e, null, `انتهت الدقائق العشر دون تخمين صحيح`);
    return;
  }
  if (t.action === `end`) {
    (a || r(`هذا الخيار للقائد فقط`), o(e, null, `أنهى القائد الجولة`));
    return;
  }
  if (t.action === `guessAward`) {
    a || r(`هذا الخيار للقائد فقط`);
    let n = Number(t.team);
    ([0, 1].includes(n) || r(`اختر الطرف الفائز`),
      o(e, n, `إجابة صحيحة اعتمدها القائد`));
    return;
  }
  (t.action !== `answer` || !n || !c.participants.includes(n.id)) &&
    r(`أنت مشاهد لهذه الجولة`);
  let l = String(t.value ?? ``)
    .trim()
    .slice(0, 80);
  (l || r(`اكتب تخمين صورتك`),
    c.lastGuess[n.id] !== void 0 &&
      s - c.lastGuess[n.id] < 2e3 &&
      r(`انتظر ثانيتين قبل التخمين التالي`),
    (c.lastGuess[n.id] = s));
  let u = c.sides[n.id],
    d = c.cards[u],
    f = [d.name, ...d.aliases].some((e) => i(l) === i(e));
  ((c.attempts[n.id] = [
    ...(c.attempts[n.id] || []),
    { value: l, correct: f },
  ].slice(-15)),
    f && o(e, u, `خُمّنت الصورة أولًا`));
}
var c = (e) => ({ name: e.name, image: e.image });
function l(e, n, r) {
  let i = e.sides[n?.id],
    a = i !== void 0,
    o = e.stage === `done`;
  return {
    id: e.id,
    game: `guess`,
    stage: e.stage,
    deadline: e.deadline,
    start: e.start,
    participants: e.participants,
    category: e.category,
    categoryName: t[e.category],
    point: 1,
    side: i,
    attempts: e.attempts[n?.id] || [],
    winners: e.winners,
    reason: e.reason,
    ...(r || o
      ? { cards: e.cards.map(c) }
      : a
        ? { opponentCard: c(e.cards[1 - i]) }
        : {}),
  };
}
var u = (e) => {
    throw Object.assign(Error(e), { status: 400 });
  },
  d = (e) => (e < 8 ? 1 : e < 12 ? 2 : 3),
  f = (e) => e.participants.filter((t) => !e.dead.includes(t));
function p(e, t) {
  let n = t(e.map((e) => e.id)),
    r = d(n.length);
  return Object.fromEntries(
    n.map((e, t) => [
      e,
      t < r
        ? `mafia`
        : t === r
          ? `detective`
          : t === r + 1
            ? `doctor`
            : `citizen`,
    ]),
  );
}
function m(e, t, n, r) {
  ((t.length < 5 || t.length > 20) &&
    u(`مافيا تحتاج من ٥ إلى ٢٠ لاعبًا دون القائد`),
    e.mode === `mafia` &&
      t.length !== e.capacity &&
      u(`انتظر اكتمال عدد اللاعبين المحدد`));
  let i = r(t.map((e) => e.id)),
    a = d(i.length),
    o = Object.keys(e.roleDraft || {}).some((e) => i.includes(e))
      ? Object.fromEntries(i.map((t) => [t, e.roleDraft[t]]))
      : p(t, r);
  (i.some((e) => ![`mafia`, `doctor`, `detective`, `citizen`].includes(o[e])) ||
    Object.values(o).filter((e) => e === `mafia`).length !== a ||
    Object.values(o).filter((e) => e === `doctor`).length !== 1 ||
    Object.values(o).filter((e) => e === `detective`).length !== 1) &&
    u(
      `أكمل توزيع الأدوار: ` +
        a +
        ` مافيا، طبيب واحد، محقق واحد والبقية مواطنون`,
    );
  let s = {
    id: crypto.randomUUID(),
    game: `mafia`,
    stage: `night`,
    phase: `mafia`,
    cycle: 1,
    start: n,
    deadline: null,
    participants: i,
    roles: {},
    dead: [],
    night: {},
    votes: {},
    entries: {},
    log: [],
    intel: {},
    lastProtected: null,
    step: 1,
    awarded: !1,
    mafiaCount: a,
  };
  ((s.roles = o), (e.roleDraft = {}), (e.round = s), e.number++);
}
function h(e) {
  let t = e.round,
    n = f(t),
    r = n.filter((e) => t.roles[e] === `mafia`).length;
  return r === 0 || r >= n.length - r
    ? ((t.stage = `done`),
      (t.winner = r ? `mafia` : `citizen`),
      (t.winnerPlayers = t.participants.filter(
        (e) => (t.roles[e] === `mafia`) == (t.winner === `mafia`),
      )),
      (t.awarded = !0),
      (t.deadline = null),
      (t.reason = r ? `فازت المافيا` : `فاز المواطنون`),
      e.history.unshift({
        game: `mafia`,
        number: e.number,
        reason: t.reason,
        winners: [],
      }),
      (e.history = e.history.slice(0, 12)),
      !0)
    : !1;
}
function g(e) {
  let t = e.round,
    n = Object.values(t.night.mafia || {})[0];
  (n && n !== t.night.doctor && t.dead.push(n),
    t.log.push({
      cycle: t.cycle,
      text:
        n && n !== t.night.doctor
          ? `خرج لاعب في الليل`
          : `نجا الجميع هذه الليلة`,
      player: n && n !== t.night.doctor ? n : null,
    }),
    (t.lastProtected = t.night.doctor ?? null),
    h(e) || ((t.stage = `day`), (t.phase = `discussion`), (t.deadline = null)));
}
function _(e) {
  let t = e.round;
  (t.cycle++,
    (t.stage = `night`),
    (t.phase = `mafia`),
    (t.night = {}),
    (t.votes = {}),
    (t.runoff = null),
    t.step++);
}
function v(e) {
  let t = e.round,
    n = {};
  Object.values(t.votes).forEach((e) => (n[e] = (n[e] || 0) + 1));
  let r = Math.max(0, ...Object.values(n)),
    i = Object.keys(n).filter((e) => n[e] === r);
  if (((t.tally = n), i.length > 1 && !t.runoff)) {
    ((t.runoff = i), (t.votes = {}), t.step++);
    return;
  }
  (i.length === 1
    ? (t.dead.push(i[0]),
      t.log.push({ cycle: t.cycle, text: `استُبعد بالتصويت`, player: i[0] }))
    : t.log.push({ cycle: t.cycle, text: `تعادل التصويت؛ لم يُستبعد أحد` }),
    h(e) || _(e));
}
function y(e, t, n, r) {
  let i = e.round,
    a = t.action;
  if (
    (i.stage === `done` && u(`انتهت المباراة`),
    t.step !== i.step && u(`انتقلت المرحلة؛ حاول مجددًا`),
    a === `mafiaAbort`)
  ) {
    (r || u(`هذا الخيار للقائد فقط`),
      (i.stage = `done`),
      (i.reason = `ألغى القائد المباراة`),
      (i.awarded = !0));
    return;
  }
  if (a === `mafiaNext`) {
    r || u(`هذا الخيار للقائد فقط`);
    let t = f(i);
    if (i.phase === `mafia`) {
      let e = t
        .filter((e) => i.roles[e] === `mafia`)
        .map((e) => i.night.mafia?.[e]);
      ((e.some((e) => !e) || new Set(e).size !== 1) &&
        u(`انتظر اتفاق جميع أعضاء المافيا على لاعب واحد`),
        (i.phase = t.some((e) => i.roles[e] === `detective`)
          ? `detective`
          : t.some((e) => i.roles[e] === `doctor`)
            ? `doctor`
            : `dawn`));
    } else
      i.phase === `detective`
        ? (i.night.detective || u(`انتظر اختيار المحقق`),
          (i.phase = t.some((e) => i.roles[e] === `doctor`)
            ? `doctor`
            : `dawn`))
        : i.phase === `doctor`
          ? (i.night.doctor || u(`انتظر اختيار الطبيب`), (i.phase = `dawn`))
          : i.phase === `discussion`
            ? ((i.stage = `vote`),
              (i.phase = `vote`),
              (i.votes = {}),
              (i.runoff = null))
            : u(`انتظر اكتمال التصويت`);
    (i.step++, i.phase === `dawn` && g(e));
    return;
  }
  (!n || !i.participants.includes(n.id) || i.dead.includes(n.id)) &&
    u(`أنت مشاهد لهذه المرحلة`);
  let o = t.value;
  if (
    (f(i).includes(o) || u(`اختر لاعبًا موجودًا في المباراة`),
    a === `mafiaChoose` && i.stage === `night`)
  ) {
    (i.roles[n.id] !== i.phase && u(`انتظر دورك الليلي`),
      i.phase === `mafia`
        ? (i.roles[o] === `mafia` && u(`اختر لاعبًا من خارج المافيا`),
          (i.night.mafia ??= {}),
          (i.night.mafia[n.id] = o))
        : i.phase === `detective`
          ? (i.night.detective && u(`استخدمت التحقيق لهذه الليلة`),
            o === n.id && u(`اختر لاعبًا آخر`),
            (i.night.detective = o),
            (i.intel[n.id] ??= []),
            i.intel[n.id].push({
              cycle: i.cycle,
              player: o,
              mafia: i.roles[o] === `mafia`,
            }))
          : i.phase === `doctor` &&
            (o === i.lastProtected &&
              u(`لا يمكن حماية اللاعب نفسه ليلتين متتاليتين`),
            (i.night.doctor = o)));
    return;
  }
  if (a === `mafiaVote` && i.stage === `vote`) {
    (i.votes[n.id] && u(`تم تثبيت صوتك`),
      o === n.id && u(`اختر لاعبًا آخر`),
      i.runoff && !i.runoff.includes(o) && u(`التصويت بين المتعادلين فقط`),
      (i.votes[n.id] = o),
      f(i)
        .filter((e) => !i.runoff || i.runoff.some((t) => t !== e))
        .every((e) => i.votes[e]) && v(e));
    return;
  }
  u(`هذا الإجراء غير متاح الآن`);
}
function b(e, t, n) {
  let r = e.stage === `done`,
    i = t?.id,
    a = f(e);
  return {
    id: e.id,
    game: `mafia`,
    stage: e.stage,
    phase: e.phase,
    cycle: e.cycle,
    step: e.step,
    deadline: e.autoDeadline ?? null,
    participants: e.participants,
    dead: e.dead,
    mafiaCount: e.mafiaCount,
    log: e.log,
    reason: e.reason,
    winner: e.winner,
    winnerPlayers: e.winnerPlayers,
    runoff: e.runoff,
    tally: e.tally,
    votesCount: Object.keys(e.votes).length,
    liveCount: a.length,
    myVote: e.votes[i],
    myRole: e.roles[i],
    myChoice:
      e.phase === `mafia`
        ? e.night.mafia?.[i]
        : e.roles[i] === e.phase
          ? e.night[e.phase]
          : void 0,
    lastProtected: e.roles[i] === `doctor` ? e.lastProtected : void 0,
    intel: n ? e.intel : e.intel[i],
    ...(n || r ? { roles: e.roles } : {}),
    ...(e.roles[i] === `mafia`
      ? {
          allies: e.participants.filter((t) => e.roles[t] === `mafia`),
          mafiaChoices: e.night.mafia || {},
        }
      : {}),
    ...(n
      ? {
          night: e.night,
          ready:
            e.phase === `mafia`
              ? a
                  .filter((t) => e.roles[t] === `mafia`)
                  .every((t) => e.night.mafia?.[t]) &&
                new Set(Object.values(e.night.mafia || {})).size === 1
              : e.phase === `discussion` || !!e.night[e.phase],
        }
      : {}),
  };
}
var x = {
    link: [
      { q: `مطر، ثلج، بخار، جليد`, a: `الماء` },
      { q: `إيقاع، أوتار، لحن، عازف`, a: `الموسيقى` },
      { q: `شراع، مرساة، قبطان، ميناء`, a: `السفينة` },
      { q: `جذور، جذع، أغصان، أوراق`, a: `الشجرة` },
      { q: `صفحات، غلاف، مؤلف، فهرس`, a: `الكتاب` },
      { q: `عدسة، صورة، فلاش، مصور`, a: `الكاميرا` },
      { q: `مدرج، جناح، طيار، إقلاع`, a: `الطائرة` },
      { q: `دقيق، عجن، فرن، رغيف`, a: `الخبز` },
      { q: `خريطة، حقيبة، جواز، رحلة`, a: `السفر` },
      { q: `نجوم، كواكب، مجرات، مذنبات`, a: `الفضاء` },
      { q: `مرمى، ركلة، تسلل، حارس`, a: `كرة القدم` },
      { q: `طباشير، سبورة، درس، معلم`, a: `المدرسة` },
      { q: `خلية، عسل، شمع، ملكة`, a: `النحل` },
      { q: `مضرب، شبكة، إرسال، مجموعة`, a: `التنس` },
      { q: `رمل، أمواج، أصداف، سباحة`, a: `الشاطئ` },
      { q: `موعد، عقارب، دقائق، ثوان`, a: `الساعة` },
      { q: `تاج، قلعة، فيل، بيدق`, a: `الشطرنج` },
      { q: `برمجة، شاشة، لوحة مفاتيح، فأرة`, a: `الحاسوب` },
      { q: `مقص، مشط، مرآة، حلاقة`, a: `الحلاق` },
      { q: `حبر، طابع، ظرف، بريد`, a: `الرسالة` },
      {
        q: `سلعة، منافسة، مزايدة، أعلى سعر: ما العملية المشتركة؟`,
        a: `المزاد`,
        difficulty: `medium`,
        aliases: [`مزاد`, `مزاد علني`],
      },
      {
        q: `شاهد، قاضٍ، مرافعة، حكم: ما المكان المشترك؟`,
        a: `المحكمة`,
        difficulty: `medium`,
        aliases: [`محكمة`],
      },
      {
        q: `عملة، سعر صرف، تحويل، فئات نقدية: ما الخدمة المشتركة؟`,
        a: `الصرافة`,
        difficulty: `medium`,
        aliases: [`صرف العملات`],
      },
      {
        q: `رمز، مفتاح سري، رسالة، فك الترميز: ما المجال؟`,
        a: `التشفير`,
        difficulty: `medium`,
        aliases: [`تعمية`],
      },
      {
        q: `صهارة، فوهة، حمم، ثوران: ما الظاهرة؟`,
        a: `البركان`,
        difficulty: `medium`,
      },
      {
        q: `رواسب، طبقات، تنقيب، بقايا كائنات: ما الذي يبحث عنه العلماء؟`,
        a: `الأحافير`,
        difficulty: `medium`,
        aliases: [`الحفريات`, `أحافير`, `حفريات`],
      },
      {
        q: `عرض، طلب، سعر، مشترون: ما الإطار الاقتصادي الجامع؟`,
        a: `السوق`,
        difficulty: `medium`,
      },
      {
        q: `مرآة، عدسة، بؤرة، انكسار: ما فرع العلم؟`,
        a: `البصريات`,
        difficulty: `medium`,
      },
      {
        q: `مقياس رسم، مفتاح رموز، إحداثيات، اتجاه الشمال: ما الشيء؟`,
        a: `الخريطة`,
        difficulty: `medium`,
      },
      {
        q: `نبض، صمامات، شرايين تاجية، أذين: ما العضو؟`,
        a: `القلب`,
        difficulty: `medium`,
      },
      {
        q: `ملح، مياه بحر، أغشية، إزالة الأملاح: ما العملية؟`,
        a: `تحلية المياه`,
        difficulty: `medium`,
        aliases: [`التحلية`, `تحلية ماء البحر`],
      },
      {
        q: `إيداع، اقتراض، حساب، تحويل مالي: ما المؤسسة؟`,
        a: `البنك`,
        difficulty: `medium`,
      },
      {
        q: `حبوب لقاح، ميسم، أزهار، انتقال: ما العملية النباتية؟`,
        a: `التلقيح`,
        difficulty: `medium`,
      },
      {
        q: `منارة، ميناء، رصيف بحري، رسو: ما الوسيلة التي تخدمها؟`,
        a: `السفن`,
        difficulty: `medium`,
      },
      {
        q: `زئبق، كحول، تدريج، حرارة: ما أداة القياس التقليدية؟`,
        a: `مقياس الحرارة`,
        difficulty: `medium`,
        aliases: [`ميزان الحرارة`, `ترمومتر`],
      },
      {
        q: `وزن، قافية، بحر، تفعيلة: ما الفن؟`,
        a: `الشعر`,
        difficulty: `medium`,
      },
      {
        q: `صفائح، صدع، بؤرة، موجات زلزالية: ما الحدث؟`,
        a: `الزلزال`,
        difficulty: `medium`,
      },
      {
        q: `مباراة، حكم، تعادل، وقت إضافي: ما نوع المنافسة؟`,
        a: `منافسة رياضية`,
        difficulty: `medium`,
        aliases: [`الرياضة`, `رياضة`, `منافسة رياضية جماعية`],
      },
      {
        q: `مخزون، جرد، رفوف، شحنات: ما المكان؟`,
        a: `المستودع`,
        difficulty: `medium`,
      },
      {
        q: `جلد، غلاف، ترميم، مخطوط: ما الحرفة التي تحافظ على الكتب؟`,
        a: `تجليد الكتب`,
        difficulty: `medium`,
      },
      {
        q: `جاذبية، مدار، إطلاق، محطة أرضية: ما الجسم الاصطناعي؟`,
        a: `القمر الصناعي`,
        difficulty: `medium`,
        aliases: [`قمر صناعي`, `قمر اصطناعي`],
      },
      {
        q: `مكونات، كميات، خطوات، نضج: ما التعليمات التي نتبعها؟`,
        a: `وصفة طبخ`,
        difficulty: `medium`,
        aliases: [`وصفة`, `وصفة طعام`],
      },
      {
        q: `شفرة مصدرية، أخطاء، اختبار، مترجم: ما النشاط؟`,
        a: `البرمجة`,
        difficulty: `medium`,
      },
      {
        q: `كثبان، واحة، جفاف، رمال: ما البيئة؟`,
        a: `الصحراء`,
        difficulty: `medium`,
      },
      {
        q: `تصويت، مرشح، صندوق، فرز: ما العملية؟`,
        a: `الانتخابات`,
        difficulty: `medium`,
      },
    ],
    estimate: [
      { q: `كم دقيقة في ثلاث ساعات؟`, a: 180 },
      { q: `كم ضلعًا في الشكل السداسي؟`, a: 6 },
      { q: `كم شهرًا في خمس سنوات؟`, a: 60 },
      { q: `كم وجهًا للمكعب؟`, a: 6 },
      { q: `كم درجة في الزاوية القائمة؟`, a: 90 },
      { q: `كم مربعًا في لوحة شطرنج قياسية؟`, a: 64 },
      { q: `كم يومًا في السنة الميلادية الكبيسة؟`, a: 366 },
      { q: `كم سنتيمترًا في مترين ونصف؟`, a: 250 },
      { q: `كم ثانية في ربع ساعة؟`, a: 900 },
      { q: `كم عدد الأعداد الأولية الأصغر من عشرة؟`, a: 4 },
      { q: `كم مجموع زوايا المثلث بالدرجات في الهندسة المستوية؟`, a: 180 },
      { q: `كم حرفًا في الأبجدية الإنجليزية؟`, a: 26 },
      { q: `كم رِجلًا لأربعة عناكب سليمة؟`, a: 32 },
      { q: `كم ضلعًا لخمس مثلثات منفصلة؟`, a: 15 },
      { q: `كم ساعة في أسبوع؟`, a: 168 },
      { q: `كم صفرًا في العدد مليون؟`, a: 6 },
      { q: `كم حاصل ضرب 12 في 12؟`, a: 144 },
      { q: `كم عدد المربعات الصغيرة في شبكة 5 × 5؟`, a: 25 },
      { q: `كم ملليلترًا في ثلاثة لترات؟`, a: 3e3 },
      { q: `كم عدد أوجه حجر النرد المكعب؟`, a: 6 },
      {
        q: `قطار يسير بسرعة ثابتة 80 كم/ساعة. كم كيلومترًا يقطع خلال ساعتين وربع؟`,
        a: 180,
        explanation: `80 × 2.25 = 180`,
        difficulty: `medium`,
      },
      {
        q: `كتاب من 240 صفحة. قرأت ربعه ثم 30 صفحة. كم صفحة بقيت؟`,
        a: 150,
        explanation: `240 − 60 − 30 = 150`,
        difficulty: `medium`,
      },
      {
        q: `ثمن سلعة 160 ريالًا وخُفّض 15٪. ما السعر بعد التخفيض بالريال؟`,
        a: 136,
        explanation: `160 × 0.85 = 136`,
        difficulty: `medium`,
      },
      {
        q: `متوسط ثلاثة أعداد 18. العددان الأولان 12 و20. ما الثالث؟`,
        a: 22,
        explanation: `18 × 3 − 12 − 20 = 22`,
        difficulty: `medium`,
      },
      {
        q: `في بطولة من 8 فرق يلعب كل فريق ضد كل فريق آخر مرة واحدة. كم مباراة؟`,
        a: 28,
        explanation: `8 × 7 ÷ 2 = 28`,
        difficulty: `medium`,
      },
      {
        q: `مستطيل محيطه 54 سم وطوله 17 سم. ما عرضه بالسنتيمتر؟`,
        a: 10,
        explanation: `54 ÷ 2 − 17 = 10`,
        difficulty: `medium`,
      },
      {
        q: `ما مجموع الأعداد الصحيحة من 1 إلى 20 شاملًا؟`,
        a: 210,
        explanation: `20 × 21 ÷ 2 = 210`,
        difficulty: `medium`,
      },
      {
        q: `تحتوي علبة على 5 كرات حمراء و3 زرقاء و2 خضراوين. ما احتمال سحب كرة زرقاء كنسبة مئوية؟`,
        a: 30,
        explanation: `3 ÷ 10 × 100 = 30`,
        difficulty: `medium`,
      },
      {
        q: `ساعة تتأخر 3 دقائق كل يوم. بعد 8 أيام، كم دقيقة تتأخر؟`,
        a: 24,
        explanation: `3 × 8 = 24`,
        difficulty: `medium`,
      },
      {
        q: `ما الزاوية الصغرى بين عقربي الساعة عند 3:30 بالدرجات؟`,
        a: 75,
        explanation: `عقرب الساعات عند 105 درجات والدقائق عند 180: الفرق 75`,
        difficulty: `medium`,
      },
      {
        q: `كم مستطيلًا مختلفًا يمكن رسمه على شبكة من مربعين × ثلاثة مربعات باستعمال خطوطها؟`,
        a: 18,
        explanation: `اختيار خطين من 3 وخطين من 4: 3 × 6 = 18`,
        difficulty: `medium`,
      },
      {
        q: `كم مربعًا بكل الأحجام في شبكة مربعة من 3 × 3 مربعات؟`,
        a: 14,
        explanation: `9 + 4 + 1 = 14`,
        difficulty: `medium`,
      },
      {
        q: `خزان سعته 150 لترًا، ممتلئ بنسبة 40٪. كم لترًا إضافيًا يحتاج ليمتلئ؟`,
        a: 90,
        explanation: `150 − 60 = 90`,
        difficulty: `medium`,
      },
      {
        q: `بدأ فيلم الساعة 19:45 وانتهى الساعة 21:30 في اليوم نفسه. كم دقيقة استغرق؟`,
        a: 105,
        explanation: `ساعة و45 دقيقة = 105 دقائق`,
        difficulty: `medium`,
      },
      {
        q: `وصفة تكفي 6 أشخاص وتحتاج 450 غرامًا من الأرز. كم غرامًا نحتاج لـ10 أشخاص بالنسبة نفسها؟`,
        a: 750,
        explanation: `450 ÷ 6 × 10 = 750`,
        difficulty: `medium`,
      },
      {
        q: `عدد إذا زدت عليه نصفه أصبح 42. ما هو؟`,
        a: 28,
        explanation: `42 ÷ 1.5 = 28`,
        difficulty: `medium`,
      },
      {
        q: `ما أصغر عدد صحيح موجب يقبل القسمة على 6 و8 معًا؟`,
        a: 24,
        explanation: `المضاعف المشترك الأصغر = 24`,
        difficulty: `medium`,
      },
      {
        q: `قُسم مبلغ بنسبة 2 إلى 3. نصيب الطرف الأكبر 90 ريالًا. كم المبلغ الكلي؟`,
        a: 150,
        explanation: `90 ÷ 3 × 5 = 150`,
        difficulty: `medium`,
      },
      {
        q: `إذا صافح 6 أشخاص بعضهم بعضًا مرة واحدة، كم مصافحة تحدث؟`,
        a: 15,
        explanation: `6 × 5 ÷ 2 = 15`,
        difficulty: `medium`,
      },
      {
        q: `مكعب طول حرفه 4 سم. ما مجموع أطوال جميع أحرفه بالسنتيمتر؟`,
        a: 48,
        explanation: `12 × 4 = 48`,
        difficulty: `medium`,
      },
      {
        q: `كم عدد الأقطار في مضلع خماسي؟`,
        a: 5,
        explanation: `5 × (5 − 3) ÷ 2 = 5`,
        difficulty: `medium`,
      },
      {
        q: `في صف 30 طالبًا، 60٪ منهم حضروا مبكرًا. كم طالبًا لم يحضر مبكرًا؟`,
        a: 12,
        explanation: `30 × 0.4 = 12`,
        difficulty: `medium`,
      },
      {
        q: `قطعة أرض مستطيلة 12 مترًا × 9 أمتار. ما مساحتها بالمتر المربع؟`,
        a: 108,
        explanation: `12 × 9 = 108`,
        difficulty: `medium`,
      },
      {
        q: `أودعت 500 ريال ثم أنفقت 35٪ من المبلغ. كم بقي بالريال؟`,
        a: 325,
        explanation: `500 × 0.65 = 325`,
        difficulty: `medium`,
      },
      {
        q: `في صندوق 4 جوارب سوداء و4 بيضاء. كم جوربًا تسحب دون نظر لتضمن زوجًا من اللون نفسه؟`,
        a: 3,
        explanation: `في أسوأ حالة أول جوربين مختلفان؛ الثالث يطابق أحدهما`,
        difficulty: `medium`,
      },
      {
        q: `عدّاء يقطع لفة طولها 400 متر في 80 ثانية. ما سرعته بالمتر في الثانية؟`,
        a: 5,
        explanation: `400 ÷ 80 = 5`,
        difficulty: `medium`,
      },
      {
        q: `مربع مساحته 81 سم². ما محيطه بالسنتيمتر؟`,
        a: 36,
        explanation: `الجذر التربيعي 9؛ 9 × 4 = 36`,
        difficulty: `medium`,
      },
      {
        q: `في كيس أرقام من 1 إلى 30. كم رقمًا يقبل القسمة على 3 أو 5، مع احتساب المشترك مرة واحدة؟`,
        a: 14,
        explanation: `10 + 6 − 2 = 14`,
        difficulty: `medium`,
      },
      {
        q: `كم ترتيبًا مختلفًا يمكن تكوينه للحروف الثلاثة أ، ب، ج باستخدام كل حرف مرة واحدة؟`,
        a: 6,
        explanation: `3 × 2 × 1 = 6`,
        difficulty: `medium`,
      },
      {
        q: `حوض مستطيل طوله 50 سم وعرضه 40 سم وعمق الماء 30 سم. كم لتر ماء فيه؟`,
        a: 60,
        explanation: `50 × 40 × 30 ÷ 1000 = 60`,
        difficulty: `medium`,
      },
    ],
    proverb: [
      { q: `من جدّ ...`, a: `وجد` },
      { q: `الصبر مفتاح ...`, a: `الفرج` },
      { q: `الوقت كـ ...`, a: `السيف` },
      { q: `الجار قبل ...`, a: `الدار` },
      { q: `رب أخ لك لم تلده ...`, a: `أمك` },
      { q: `خير الكلام ما قلّ و ...`, a: `دلّ` },
      { q: `في التأني السلامة وفي العجلة ...`, a: `الندامة` },
      { q: `الوقاية خير من ...`, a: `العلاج` },
      { q: `من زرع ...`, a: `حصد` },
      { q: `اليد الواحدة لا ...`, a: `تصفق` },
      { q: `على قدر أهل العزم تأتي ...`, a: `العزائم` },
      { q: `ما كل ما يتمنى المرء ...`, a: `يدركه` },
      { q: `إذا كان الكلام من فضة فالسكوت من ...`, a: `ذهب` },
      { q: `عصفور في اليد خير من عشرة على ...`, a: `الشجرة` },
      { q: `القناعة كنز لا ...`, a: `يفنى` },
      { q: `من حفر حفرة لأخيه وقع ...`, a: `فيها` },
      { q: `اسأل مجربًا ولا تسأل ...`, a: `طبيبًا` },
      { q: `الكتاب يُعرف من ...`, a: `عنوانه` },
      { q: `من شبّ على شيء شاب ...`, a: `عليه` },
      { q: `لسانك حصانك إن صنته ...`, a: `صانك` },
      { q: `أكمل المثل: لكل جواد ...`, a: `كبوة`, difficulty: `medium` },
      { q: `أكمل المثل: رُبَّ ضارة ...`, a: `نافعة`, difficulty: `medium` },
      { q: `أكمل المثل: أهل مكة أدرى ...`, a: `بشعابها`, difficulty: `medium` },
      {
        q: `أكمل المثل: تجري الرياح بما لا تشتهي ...`,
        a: `السفن`,
        difficulty: `medium`,
      },
      {
        q: `أكمل المثل: من راقب الناس مات ...`,
        a: `همًّا`,
        difficulty: `medium`,
      },
      { q: `أكمل المثل: سبق السيف ...`, a: `العذل`, difficulty: `medium` },
      {
        q: `أكمل المثل: عند جهينة الخبر ...`,
        a: `اليقين`,
        difficulty: `medium`,
      },
      { q: `أكمل المثل: وافق شن ...`, a: `طبقة`, difficulty: `medium` },
      { q: `أكمل المثل: ليس كل ما يلمع ...`, a: `ذهبًا`, difficulty: `medium` },
      { q: `أكمل المثل: اتق شر من أحسنت ...`, a: `إليه`, difficulty: `medium` },
      {
        q: `أكمل المثل: مصائب قوم عند قوم ...`,
        a: `فوائد`,
        difficulty: `medium`,
      },
      { q: `أكمل المثل: دوام الحال من ...`, a: `المحال`, difficulty: `medium` },
      { q: `أكمل المثل: ما حك جلدك مثل ...`, a: `ظفرك`, difficulty: `medium` },
      {
        q: `أكمل المثل: إذا عرف السبب بطل ...`,
        a: `العجب`,
        difficulty: `medium`,
      },
      {
        q: `أكمل المثل: رُبَّ رمية من غير ...`,
        a: `رامٍ`,
        difficulty: `medium`,
        aliases: [`رامي`, `رام`],
      },
      { q: `أكمل المثل: أعط القوس ...`, a: `باريها`, difficulty: `medium` },
      {
        q: `أكمل المثل: لا يُلدغ المؤمن من جحر ...`,
        a: `مرتين`,
        difficulty: `medium`,
      },
      { q: `أكمل المثل: كل إناء بما فيه ...`, a: `ينضح`, difficulty: `medium` },
      {
        q: `أكمل المثل: من طلب العلا سهر ...`,
        a: `الليالي`,
        difficulty: `medium`,
      },
      { q: `أكمل المثل: إن غدًا لناظره ...`, a: `قريب`, difficulty: `medium` },
    ],
    islamic: [
      { q: `ما اسم أول سورة في ترتيب المصحف؟`, a: `الفاتحة` },
      { q: `ما اسم آخر سورة في ترتيب المصحف؟`, a: `الناس` },
      { q: `ما قبلة المسلمين في الصلاة؟`, a: `الكعبة` },
      { q: `ما الشهر الذي يصومه المسلمون؟`, a: `رمضان` },
      {
        q: `ما اسم الغار الذي نزل فيه الوحي أول مرة على النبي محمد ﷺ؟`,
        a: `حراء`,
      },
      { q: `ما اسم أم النبي محمد ﷺ؟`, a: `آمنة بنت وهب` },
      { q: `ما اسم أبي النبي محمد ﷺ؟`, a: `عبد الله بن عبد المطلب` },
      { q: `ما اسم النبي الذي ابتلعه الحوت؟`, a: `يونس` },
      { q: `ما اسم النبي الذي بنى السفينة بأمر الله؟`, a: `نوح` },
      { q: `من النبي الذي كلّمه الله؟`, a: `موسى` },
      { q: `ما اسم الملك الذي نزل بالوحي على النبي محمد ﷺ؟`, a: `جبريل` },
      { q: `ما اسم الكتاب الذي أنزل على النبي محمد ﷺ؟`, a: `القرآن` },
      { q: `ما المدينة التي هاجر إليها النبي محمد ﷺ؟`, a: `المدينة المنورة` },
      { q: `ما اسم زوجة النبي محمد ﷺ الأولى؟`, a: `خديجة بنت خويلد` },
      { q: `من أول الخلفاء الراشدين؟`, a: `أبو بكر الصديق` },
      { q: `ما أطول سورة في القرآن؟`, a: `البقرة` },
      { q: `ما أقصر سورة في القرآن؟`, a: `الكوثر` },
      { q: `ما اسم العيد الذي يلي شهر رمضان؟`, a: `عيد الفطر` },
      {
        q: `ما اسم الصلاة الأسبوعية التي تُقام ظهر يوم الجمعة؟`,
        a: `صلاة الجمعة`,
      },
      {
        q: `من النبي الذي أُلقي في النار فكانت عليه بردًا وسلامًا؟`,
        a: `إبراهيم`,
      },
      {
        q: `ما السورة التي وردت فيها البسملة ضمن رسالة سليمان عليه السلام؟`,
        a: `النمل`,
        difficulty: `medium`,
        aliases: [`سورة النمل`],
      },
      {
        q: `في أي سورة وردت آية الكرسي؟`,
        a: `البقرة`,
        difficulty: `medium`,
        aliases: [`سورة البقرة`],
      },
      {
        q: `ما السورة التي تروي قصة أصحاب الكهف وذي القرنين؟`,
        a: `الكهف`,
        difficulty: `medium`,
        aliases: [`سورة الكهف`],
      },
      {
        q: `ما السورة التي لا تبدأ بالبسملة في المصحف؟`,
        a: `التوبة`,
        difficulty: `medium`,
        aliases: [`سورة التوبة`],
      },
      {
        q: `في أي سورة وردت آية الدَّين، أطول آية في القرآن؟`,
        a: `البقرة`,
        difficulty: `medium`,
        aliases: [`سورة البقرة`],
      },
      {
        q: `ما السورة التي وردت فيها وصايا لقمان لابنه؟`,
        a: `لقمان`,
        difficulty: `medium`,
        aliases: [`سورة لقمان`],
      },
      {
        q: `ما السورة التي تحمل اسم معدن وتذكر أن فيه بأسًا شديدًا؟`,
        a: `الحديد`,
        difficulty: `medium`,
        aliases: [`سورة الحديد`],
      },
      {
        q: `من النبي الذي كان أخًا لموسى عليه السلام وسانده في دعوته؟`,
        a: `هارون`,
        difficulty: `medium`,
      },
      {
        q: `من النبي الذي بشرته الملائكة بيحيى؟`,
        a: `زكريا`,
        difficulty: `medium`,
      },
      {
        q: `من والد النبي يوسف عليه السلام؟`,
        a: `يعقوب`,
        difficulty: `medium`,
      },
      { q: `من النبي الذي أُرسل إلى قوم عاد؟`, a: `هود`, difficulty: `medium` },
      {
        q: `من النبي الذي أُرسل إلى قوم ثمود؟`,
        a: `صالح`,
        difficulty: `medium`,
      },
      {
        q: `ما الطائر الذي أخبر سليمان عليه السلام عن سبأ؟`,
        a: `الهدهد`,
        difficulty: `medium`,
      },
      {
        q: `ما السورة التي تضمنت قصة الغراب الذي علّم ابن آدم كيف يواري جثمان أخيه؟`,
        a: `المائدة`,
        difficulty: `medium`,
        aliases: [`سورة المائدة`],
      },
      {
        q: `ما السورة التي تبدأ بذكر رحلة الإسراء؟`,
        a: `الإسراء`,
        difficulty: `medium`,
        aliases: [`سورة الإسراء`],
      },
      {
        q: `ما اسم الجبل الذي استوت عليه سفينة نوح كما ورد في سورة هود؟`,
        a: `الجودي`,
        difficulty: `medium`,
      },
      {
        q: `من النبي الذي دعا ربه أن يشرح صدره وييسر أمره ويحلل عقدة من لسانه؟`,
        a: `موسى`,
        difficulty: `medium`,
      },
      {
        q: `ما اللقب الذي اشتهر به حاكم مصر الذي واجهه موسى عليه السلام؟`,
        a: `فرعون`,
        difficulty: `medium`,
      },
      {
        q: `ما السورة التي تحمل اسم قبيلة النبي محمد ﷺ؟`,
        a: `قريش`,
        difficulty: `medium`,
        aliases: [`سورة قريش`],
      },
      {
        q: `من النبي الذي وصفه القرآن بذي النون؟`,
        a: `يونس`,
        difficulty: `medium`,
      },
    ],
    letters: [
      { q: `بحرف الباء: مدينة هي عاصمة لبنان؟`, a: `بيروت` },
      { q: `بحرف الميم: آلة نستخدمها لقص الورق؟`, a: `مقص` },
      { q: `بحرف القاف: جرم طبيعي يدور حول الأرض؟`, a: `قمر` },
      { q: `بحرف الشين: مصدر الضوء الطبيعي نهارًا؟`, a: `شمس` },
      { q: `بحرف النون: حشرة تنتج العسل؟`, a: `نحلة` },
      { q: `بحرف الفاء: حيوان ضخم له خرطوم؟`, a: `فيل` },
      {
        q: `بحرف الكاف: شيء له صفحات وغلاف، نقرأ فيه قصة أو معلومات؟`,
        a: `كتاب`,
      },
      { q: `بحرف السين: مركبة تسير على الطريق بأربع عجلات غالبًا؟`, a: `سيارة` },
      {
        q: `بحرف الحاء: أداة تُستخدم لتشغيل البرامج وتخزين الملفات؟`,
        a: `حاسوب`,
      },
      { q: `بحرف الطاء: وسيلة نقل لها جناحان؟`, a: `طائرة` },
      { q: `بحرف الزاي: حيوان طويل الرقبة؟`, a: `زرافة` },
      { q: `بحرف الواو: زهرة مشهورة ذات أشواك؟`, a: `وردة` },
      { q: `بحرف التاء: فاكهة تؤكل طازجة وقد تكون حمراء أو خضراء؟`, a: `تفاح` },
      { q: `بحرف الجيم: حيوان يُلقب بسفينة الصحراء؟`, a: `جمل` },
      { q: `بحرف الراء: فصل يأتي بعد الشتاء؟`, a: `ربيع` },
      { q: `بحرف العين: عضو الإبصار؟`, a: `عين` },
      { q: `بحرف الصاد: طائر جارح مشهور بالصيد؟`, a: `صقر` },
      { q: `بحرف الدال: طائر منزلي يصيح صباحًا؟`, a: `ديك` },
      { q: `بحرف اللام: فاكهة حمضية صفراء؟`, a: `ليمون` },
      { q: `بحرف الألف: حيوان يُعرف بملك الغابة؟`, a: `أسد` },
      {
        q: `بحرف التاء: تحول المادة من الحالة السائلة إلى الصلبة؟`,
        a: `تجمد`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الباء: جهاز يقيس الضغط الجوي؟`,
        a: `بارومتر`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الميم: أداة تكبّر الأجسام الدقيقة مثل الخلايا؟`,
        a: `مجهر`,
        difficulty: `medium`,
      },
      {
        q: `بحرف التاء: عملية تحويل النص من لغة إلى أخرى؟`,
        a: `ترجمة`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الجيم: القوة التي تجذب الأجسام نحو الأرض؟`,
        a: `جاذبية`,
        difficulty: `medium`,
      },
      {
        q: `بحرف القاف: جزء من محيط الدائرة يقع بين نقطتين عليه؟`,
        a: `قوس`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الصاد: آلة إيقاعية تتكون من قرصين معدنيين يُضرب أحدهما بالآخر؟`,
        a: `صنج`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الراء: مادة تُستخرج من الأشجار وتدخل في صناعة بعض العطور؟`,
        a: `راتنج`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الفاء: فن إنشاء أوانٍ من الطين وحرقها لتصبح صلبة؟`,
        a: `فخار`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الهاء: شكل هندسي له قاعدة وأوجه جانبية مثلثة تلتقي في رأس؟`,
        a: `هرم`,
        difficulty: `medium`,
      },
      {
        q: `بحرف النون: مجرى مائي طبيعي يصب في بحر أو بحيرة أو نهر آخر؟`,
        a: `نهر`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الخاء: مجموعة خطوات محددة لحل مسألة أو تنفيذ مهمة؟`,
        a: `خوارزمية`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الذال: أصغر وحدة من العنصر تحتفظ بخصائصه الكيميائية؟`,
        a: `ذرة`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الزاي: انتقال محسوس للأرض ينتج عن تحرير طاقة في القشرة الأرضية؟`,
        a: `زلزال`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الطاء: جهاز يحوّل النصوص الرقمية إلى نسخة على الورق؟`,
        a: `طابعة`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الواو: بقعة خصبة في الصحراء يتوفر فيها الماء؟`,
        a: `واحة`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الألف: بقايا أو آثار كائنات قديمة محفوظة في الصخور؟`,
        a: `أحافير`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الدال: مبلغ يستحقه طرف على طرف آخر؟`,
        a: `دين`,
        difficulty: `medium`,
      },
      {
        q: `بحرف العين: تدفق للماء من باطن الأرض إلى سطحها طبيعيًا؟`,
        a: `عين`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الشين: خط يبدأ من نقطة ويمتد بلا نهاية في اتجاه واحد؟`,
        a: `شعاع`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الكاف: مقدار المادة في الجسم، ويُقاس بالكيلوغرام؟`,
        a: `كتلة`,
        difficulty: `medium`,
      },
      {
        q: `بحرف اللام: معدن خفيف رمزه Li ويُستخدم في البطاريات؟`,
        a: `ليثيوم`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الغين: طبقة تحيط بالأرض وتتكون من غازات؟`,
        a: `غلاف جوي`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الياء: حجر كريم يُعرف بصنفه الأحمر؟`,
        a: `ياقوت`,
        difficulty: `medium`,
      },
      {
        q: `بحرف الحاء: وسيلة حماية رقمية تمنع أو تسمح بمرور اتصالات الشبكة وفق قواعد؟`,
        a: `حاجز ناري`,
        difficulty: `medium`,
      },
    ],
    who: [
      {
        q: `من أنا؟`,
        a: `القمر`,
        clues: [
          `أُرى كثيرًا في الليل`,
          `يتغير الجزء المضيء الذي نراه مني`,
          `أنا تابع طبيعي للأرض`,
        ],
      },
      {
        q: `من أنا؟`,
        a: `النحلة`,
        clues: [`أنا حشرة`, `أتنقل بين الأزهار`, `أنتج العسل`],
      },
      {
        q: `من أنا؟`,
        a: `الكتاب`,
        clues: [
          `يمكن حمل معظم أنواعي باليد`,
          `أنقل معرفة أو حكاية`,
          `لدي صفحات وغلاف`,
        ],
      },
      {
        q: `من أنا؟`,
        a: `المظلة`,
        clues: [`أُفتح وأُغلق`, `لي مقبض`, `أحميك من المطر`],
      },
      {
        q: `من أنا؟`,
        a: `البوصلة`,
        clues: [
          `أرافق الرحالة`,
          `أساعد في معرفة الاتجاهات`,
          `تشير إبرتي المغناطيسية نحو الشمال المغناطيسي`,
        ],
      },
      {
        q: `من أنا؟`,
        a: `الثلاجة`,
        clues: [
          `أعيش غالبًا في المطبخ`,
          `أعمل بالكهرباء`,
          `أحافظ على برودة الطعام`,
        ],
      },
      {
        q: `من أنا؟`,
        a: `الزرافة`,
        clues: [`أنا من الثدييات`, `جسمي مرقط`, `رقبتي طويلة جدًا`],
      },
      {
        q: `من أنا؟`,
        a: `الشطرنج`,
        clues: [`يتنافس فيّ لاعبان`, `لدي ملك وملكة`, `لوحتي من 64 مربعًا`],
      },
      {
        q: `من أنا؟`,
        a: `قوس قزح`,
        clues: [
          `ظاهرة بصرية`,
          `قد أظهر عندما يجتمع ضوء الشمس وقطرات المطر`,
          `أظهر كقوس متعدد الألوان`,
        ],
      },
      {
        q: `من أنا؟`,
        a: `القلم`,
        clues: [`أداة صغيرة`, `قد أحتاج حبرًا`, `تكتب بي على الورق`],
      },
      {
        q: `من أنا؟`,
        a: `الأخطبوط`,
        clues: [`أعيش في البحر`, `جسمي رخو`, `لدي ثمانية أذرع`],
      },
      {
        q: `من أنا؟`,
        a: `المرآة`,
        clues: [
          `سطحي أملس`,
          `تعتمد فائدتي على انعكاس الضوء`,
          `ترى صورتك عندما تنظر إليّ`,
        ],
      },
      {
        q: `من أنا؟`,
        a: `النخلة`,
        clues: [`أنا نبات`, `أعيش في مناطق حارة`, `أنتج التمر`],
      },
      {
        q: `من أنا؟`,
        a: `المفتاح`,
        clues: [`قد أكون معدنيًا`, `تضعني أحيانًا في جيبك`, `أفتح القفل`],
      },
      {
        q: `من أنا؟`,
        a: `الكرة الأرضية`,
        clues: [
          `أنا نموذج`,
          `أُظهر القارات والمحيطات`,
          `أمثل كوكب الأرض بشكل كروي`,
        ],
      },
      {
        q: `من أنا؟ جسم شفاف له أوجه مستوية`,
        a: `المنشور الزجاجي`,
        clues: [
          `جسم شفاف له أوجه مستوية`,
          `أغيّر اتجاه الضوء عند مروره`,
          `يمكنني تحليل الضوء الأبيض إلى ألوانه`,
        ],
        difficulty: `medium`,
        aliases: [`منشور`],
      },
      {
        q: `من أنا؟ أداة قياس`,
        a: `البارومتر`,
        clues: [
          `أداة قياس`,
          `قد أستخدم الزئبق أو علبة معدنية مرنة`,
          `أقيس الضغط الجوي`,
        ],
        difficulty: `medium`,
        aliases: [`بارومتر`],
      },
      {
        q: `من أنا؟ أداة ذات تدريج أو شاشة`,
        a: `الترمومتر`,
        clues: [
          `أداة ذات تدريج أو شاشة`,
          `تُستخدم لي وحدات مثل الدرجة المئوية`,
          `أقيس درجة الحرارة`,
        ],
        difficulty: `medium`,
        aliases: [`مقياس الحرارة`, `ميزان حرارة`],
      },
      {
        q: `من أنا؟ خط مرجعي في الدوران`,
        a: `المحور`,
        clues: [
          `خط مرجعي في الدوران`,
          `قد أكون وهميًا عندما يتعلق الأمر بالأرض`,
          `تدور الأرض حولي لتعاقب الليل والنهار`,
        ],
        difficulty: `medium`,
        aliases: [`محور الأرض`],
      },
      {
        q: `من أنا؟ أجمع الضوء من أجسام بعيدة`,
        a: `التلسكوب`,
        clues: [
          `أجمع الضوء من أجسام بعيدة`,
          `قد أستخدم عدسات أو مرايا`,
          `أساعد على رصد الأجرام السماوية`,
        ],
        difficulty: `medium`,
        aliases: [`مقراب`],
      },
      {
        q: `من أنا؟ شكل من أشكال اليابسة`,
        a: `شبه الجزيرة`,
        clues: [
          `شكل من أشكال اليابسة`,
          `يحيطني الماء من معظم الجهات`,
          `أتصل بكتلة يابسة أكبر من جهة`,
        ],
        difficulty: `medium`,
        aliases: [],
      },
      {
        q: `من أنا؟ شكل أرضي عند بعض المصبات`,
        a: `الدلتا`,
        clues: [
          `شكل أرضي عند بعض المصبات`,
          `تكوّنني رواسب يحملها النهر`,
          `سُمّيت لشبهي بحرف يوناني`,
        ],
        difficulty: `medium`,
        aliases: [`دلتا`],
      },
      {
        q: `من أنا؟ ممر مائي`,
        a: `المضيق`,
        clues: [
          `ممر مائي`,
          `أفصل بين كتلتين من اليابسة`,
          `أصل بين مسطحين مائيين أكبر`,
        ],
        difficulty: `medium`,
        aliases: [`مضيق`],
      },
      {
        q: `من أنا؟ خط وهمي`,
        a: `خط الاستواء`,
        clues: [
          `خط وهمي`,
          `درجتي صفر في نظام دوائر العرض`,
          `أقسم الأرض إلى نصفيها الشمالي والجنوبي`,
        ],
        difficulty: `medium`,
        aliases: [`الاستواء`],
      },
      {
        q: `من أنا؟ منشأة للعبور`,
        a: `الجسر المتحرك`,
        clues: [
          `منشأة للعبور`,
          `أسمح أحيانًا بمرور السفن من تحتي`,
          `يُرفع جزء مني أو يتحرك لفتح الممر`,
        ],
        difficulty: `medium`,
        aliases: [],
      },
      {
        q: `من أنا؟ أتحرك ذهابًا وإيابًا حول موضع اتزان`,
        a: `البندول`,
        clues: [
          `أتحرك ذهابًا وإيابًا حول موضع اتزان`,
          `استخدمت لضبط الساعات`,
          `أنا ثقل معلق يمكنه التأرجح`,
        ],
        difficulty: `medium`,
        aliases: [`رقاص الساعة`],
      },
      {
        q: `من أنا؟ أنقل سائلًا باستخدام أنبوب`,
        a: `السيفون`,
        clues: [
          `أنقل سائلًا باستخدام أنبوب`,
          `يساعد فرق الارتفاع على عملي`,
          `يكون طرف الخروج أقل من سطح السائل في الخزان المصدر`,
        ],
        difficulty: `medium`,
        aliases: [],
      },
      {
        q: `من أنا؟ أحافظ على ذاكرة المؤسسات`,
        a: `الأرشيف`,
        clues: [
          `أحافظ على ذاكرة المؤسسات`,
          `أضم وثائق مرتبة يمكن الرجوع إليها`,
          `قد أكون ورقيًا أو رقميًا`,
        ],
        difficulty: `medium`,
        aliases: [`أرشيف`],
      },
      {
        q: `من أنا؟ أساعدك على الوصول بسرعة`,
        a: `الفهرس`,
        clues: [
          `أساعدك على الوصول بسرعة`,
          `أربط الموضوعات أو العناوين بمواضعها`,
          `تجدني في كتاب غالبًا`,
        ],
        difficulty: `medium`,
        aliases: [`فهرس`],
      },
      {
        q: `من أنا؟ أداة هندسية مدرجة`,
        a: `المنقلة`,
        clues: [
          `أداة هندسية مدرجة`,
          `لي شكل نصف دائري غالبًا`,
          `أقيس الزوايا بالدرجات`,
        ],
        difficulty: `medium`,
        aliases: [`منقلة`],
      },
      {
        q: `من أنا؟ أداة لها ساقان`,
        a: `الفرجار`,
        clues: [`أداة لها ساقان`, `إحدى ساقيّ تُثبت في نقطة`, `أرسم دوائر دقيقة`],
        difficulty: `medium`,
        aliases: [`فرجار`, `برجل`],
      },
      {
        q: `من أنا؟ أربط الواقع بتمثيله المصغر`,
        a: `مقياس الرسم`,
        clues: [
          `أربط الواقع بتمثيله المصغر`,
          `أُكتب مثل 1 إلى 1000`,
          `أحدد كيف تحوّل المسافة على الخريطة إلى مسافة حقيقية`,
        ],
        difficulty: `medium`,
        aliases: [],
      },
      {
        q: `من أنا؟ أربط جزءين وأسمح بالحركة`,
        a: `المفصل`,
        clues: [
          `أربط جزءين وأسمح بالحركة`,
          `لي أمثلة في الأبواب والجسم`,
          `الركبة مثال عليّ في الإنسان`,
        ],
        difficulty: `medium`,
        aliases: [`مفصل`],
      },
      {
        q: `من أنا؟ تحول في حالة المادة`,
        a: `التكاثف`,
        clues: [
          `تحول في حالة المادة`,
          `أحدث عندما يفقد البخار حرارة كافية`,
          `أكوّن قطرات الماء على سطح بارد`,
        ],
        difficulty: `medium`,
        aliases: [`تكاثف`],
      },
      {
        q: `من أنا؟ وسيلة للارتفاع في الهواء`,
        a: `المنطاد`,
        clues: [
          `وسيلة للارتفاع في الهواء`,
          `يمكن ملئي بهواء ساخن`,
          `تتدلى مني سلة للركاب`,
        ],
        difficulty: `medium`,
        aliases: [`منطاد`],
      },
    ],
    career: [
      {
        q: `من اللاعب؟ اكشف التلميحات بالترتيب. تشمل محطات مختارة من مسيرته.`,
        a: `زين الدين زيدان`,
        clues: [`كان`, `بوردو`, `يوفنتوس`, `ريال مدريد`],
      },
      {
        q: `من اللاعب؟ اكشف التلميحات بالترتيب. تشمل محطات مختارة من مسيرته.`,
        a: `رونالدو نازاريو`,
        clues: [`كروزيرو`, `آيندهوفن`, `برشلونة`, `إنتر ميلان`, `ريال مدريد`],
      },
      {
        q: `من اللاعب؟ اكشف التلميحات بالترتيب. تشمل محطات مختارة من مسيرته.`,
        a: `رونالدينيو`,
        clues: [`غريميو`, `باريس سان جيرمان`, `برشلونة`, `ميلان`],
      },
      {
        q: `من اللاعب؟ اكشف التلميحات بالترتيب. تشمل محطات مختارة من مسيرته.`,
        a: `لويس فيغو`,
        clues: [`سبورتينغ لشبونة`, `برشلونة`, `ريال مدريد`],
      },
      {
        q: `من اللاعب؟ اكشف التلميحات بالترتيب. تشمل محطات مختارة من مسيرته.`,
        a: `دافيد فيا`,
        clues: [
          `سبورتينغ خيخون`,
          `ريال سرقسطة`,
          `فالنسيا`,
          `برشلونة`,
          `أتلتيكو مدريد`,
        ],
      },
      {
        q: `من اللاعب؟ اكشف التلميحات بالترتيب. تشمل محطات مختارة من مسيرته.`,
        a: `تييري هنري`,
        clues: [`موناكو`, `يوفنتوس`, `أرسنال`, `برشلونة`],
      },
      {
        q: `من اللاعب؟ اكشف التلميحات بالترتيب. تشمل محطات مختارة من مسيرته.`,
        a: `صامويل إيتو`,
        clues: [`مايوركا`, `برشلونة`, `إنتر ميلان`, `تشيلسي`],
      },
      {
        q: `من اللاعب؟ اكشف التلميحات بالترتيب. تشمل محطات مختارة من مسيرته.`,
        a: `تشافي هيرنانديز`,
        clues: [`برشلونة`, `السد القطري`, `لاعب وسط إسباني اعتزل في 2019`],
      },
      {
        q: `من اللاعب؟ اكشف التلميحات بالترتيب. تشمل محطات مختارة من مسيرته.`,
        a: `كاكا`,
        clues: [`ساو باولو`, `ميلان`, `ريال مدريد`],
      },
      {
        q: `من اللاعب؟ اكشف التلميحات بالترتيب. تشمل محطات مختارة من مسيرته.`,
        a: `راؤول غونزاليس`,
        clues: [`ريال مدريد`, `شالكه`, `السد القطري`, `نيويورك كوزموس`],
      },
      {
        q: `من اللاعب؟ اكشف التلميحات بالترتيب. تشمل محطات مختارة من مسيرته.`,
        a: `لويس إنريكي`,
        clues: [`سبورتينغ خيخون`, `ريال مدريد`, `برشلونة`],
      },
      {
        q: `من اللاعب؟ اكشف التلميحات بالترتيب. تشمل محطات مختارة من مسيرته.`,
        a: `كارليس بويول`,
        clues: [
          `برشلونة طوال مسيرته الاحترافية`,
          `مدافع إسباني`,
          `قائد ذو شعر طويل وفاز بمونديال 2010`,
        ],
      },
    ],
    spy: [
      {
        q: `اذكر شيئًا تأخذه إلى الشاطئ`,
        other: `اذكر شيئًا تأخذه إلى رحلة برية`,
      },
      { q: `اذكر فاكهة تحبها`, other: `اذكر خضارًا تحبه` },
      {
        q: `اذكر حيوانًا قد تراه في مزرعة`,
        other: `اذكر حيوانًا قد تراه في حديقة حيوانات`,
      },
      { q: `اذكر شيئًا يوجد في المطبخ`, other: `اذكر شيئًا يوجد في غرفة الجلوس` },
      { q: `اذكر وسيلة نقل برية`, other: `اذكر وسيلة نقل تسع عدة أشخاص` },
      { q: `اذكر شيئًا تفعله صباحًا`, other: `اذكر شيئًا تفعله قبل النوم` },
      { q: `اذكر شيئًا لونه أخضر`, other: `اذكر شيئًا لونه أصفر` },
      { q: `اذكر مشروبًا ساخنًا`, other: `اذكر مشروبًا باردًا` },
      { q: `اذكر مكانًا هادئًا`, other: `اذكر مكانًا مزدحمًا` },
      { q: `اذكر هدية مناسبة لصديق`, other: `اذكر غرضًا تشتريه لنفسك` },
      { q: `اذكر شيئًا تحتاجه في الشتاء`, other: `اذكر شيئًا تحتاجه في الصيف` },
      { q: `اذكر لعبة تُلعب بالكرة`, other: `اذكر رياضة جماعية` },
      { q: `اذكر شيئًا يوجد في المدرسة`, other: `اذكر شيئًا يوجد في المكتب` },
      { q: `اذكر طبقًا يصلح للفطور`, other: `اذكر طبقًا يصلح للعشاء` },
      { q: `اذكر شيئًا تصدر منه أصوات`, other: `اذكر شيئًا يعمل بالكهرباء` },
      { q: `اذكر بلدًا تتمنى زيارته`, other: `اذكر بلدًا تعرف عنه طعامًا مشهورًا` },
    ],
    prompts:
      `فتح مظلة في المطر.طباخ يقلب الفطائر.قط يبحث عن طعام.رائد فضاء يمشي على القمر.التقاط صورة جماعية.صياد يسحب سمكة.طفل يطير طائرة ورقية.رجل ثلج.سفينة ذات شراع.قلعة على جبل.نخلة بجانب بئر.بيت فوق شجرة.قطة تنام على أريكة.كرة تدخل المرمى.غواص يسبح.قراءة كتاب ضخم.دراجة بثلاث عجلات.حقيبة سفر مفتوحة.مهرج يحمل بالونات.بناء برج من مكعبات.فيل يستحم.أخطبوط يلبس قبعة.روبوت ينظف المنزل.زرافة تأكل من شجرة.حارس مرمى يتصدى لكرة.عداء يربط حذاءه.بائع آيس كريم.قرد يأكل موزة.طائر يبني عشًا.بطريق يتزحلق.قارب في موج عال.قطار يعبر جسرًا.طائرة تقلع.مزارع يسقي النباتات.إطفائي يحمل خرطوم ماء.طبيب يفحص مريضًا.حلاق يقص الشعر.خباز يعجن.عازف بيانو.شخص يبحث عن نظارته.مصباح سحري.كنز داخل صندوق.جبل مغطى بالثلج.كاميرا على حامل.ساعة رملية.خوذة دراجة.صاروخ بين النجوم.حديقة فراشات.تنين ينفخ فقاعات.تسلق سلم طويل.منارة على جزيرة.منطاد فوق الجبال.طاحونة هواء.جسر معلق.غواصة في الأعماق.مصعد زجاجي.بوصلة.مجهر.تلسكوب.خريطة كنز.قفل ومفتاح.مخيم تحت المطر.بركان ثائر.شلال بين الصخور.بيت على شجرة.رجل إطفاء ينقذ قطة.غواص يبحث عن لؤلؤة.طبيب يفحص نبض المريض.خباز يعجن الخبز.حارس يصد ركلة جزاء.مصور يبحث عن زاوية.شخص يمشي على الجليد.مسافر فقد حقيبته.صياد يسحب سمكة ثقيلة.نجار يقيس قطعة خشب.مترجم لغة الإشارة.مزارع يحلب بقرة.عازف كمان.متسلق جبل.شخص ينفخ بالونًا ثم ينفجر.نادل يحمل صينية مزدحمة.عداء يصل خط النهاية.عامل ينظف نافذة عالية.شخص يفتح مظلة عالقة.طفل يحاول ربط حذائه.طاه يتذوق طعامًا حارًا.ساعي بريد في يوم ممطر.شخص يصنع طائرة ورقية`.split(
        `.`,
      ),
    categories:
      `فاكهة.خضار.حيوانات برية.حيوانات بحرية.طيور.أشياء في المطبخ.أشياء في المدرسة.وسائل نقل.دول عربية.مدن سعودية.رياضات.مهن.ألوان.أشياء مستديرة.أشياء تُفتح وتُغلق.أشياء تُحمل في الحقيبة.مشروبات.أطباق شعبية.أشياء باردة.أشياء ساخنة.أماكن نزورها في الإجازة.أشياء تعمل بالكهرباء.أشياء لونها أخضر.أسماء تبدأ بحرف الميم.أشياء لها عجلات.ملابس شتوية.أدوات مكتبية.ألعاب تُلعب داخل المنزل.أشياء تصدر صوتًا.أشياء نراها في السماء.زهور ونباتات.أغراض في غرفة النوم.أشياء مصنوعة من الخشب.أطعمة تؤكل بالملعقة.أشياء نأخذها للتخييم.آلات موسيقية وترية.أدوات قياس.أشياء تُستخدم في المختبر.وسائل حفظ الطعام.أشياء تعمل بالطاقة الشمسية.كلمات ترتبط بالملاحة.مهن تحتاج إلى زي مخصص.أشياء قد تُصنع من النحاس.أجزاء الدراجة.أدوات تستخدم في الخياطة.أشياء يمكن إعادة تدويرها.أسماء أشكال هندسية.أجهزة تستخدم في المستشفى.أشياء نجدها في الميناء.مواد عازلة للحرارة.أشياء تستخدم في الإسعافات الأولية.أسماء رياضات بلا كرة.أشياء يراها الغواص.أدوات البستاني.أشياء يتغير لونها مع الزمن`.split(
        `.`,
      ),
    truefalse: [
      { q: `المثلث له أربعة أضلاع.`, a: !1 },
      { q: `المربع له أربع زوايا قائمة.`, a: !0 },
      { q: `الشمس نجم.`, a: !0 },
      { q: `القمر يصدر ضوءه المرئي ذاتيًا مثل الشمس.`, a: !1 },
      { q: `الحوت من الأسماك.`, a: !1 },
      { q: `العنكبوت له ثماني أرجل.`, a: !0 },
      { q: `الساعة الواحدة تساوي 60 دقيقة.`, a: !0 },
      { q: `اللتر الواحد يساوي 100 ملليلتر.`, a: !1 },
      { q: `عدد زوجي زائد عدد زوجي يعطي عددًا زوجيًا.`, a: !0 },
      { q: `المكعب له ثمانية رؤوس.`, a: !0 },
      { q: `كل الطيور تستطيع الطيران.`, a: !1 },
      { q: `البطريق طائر.`, a: !0 },
      { q: `الماء النقي يتكون من الهيدروجين والأكسجين.`, a: !0 },
      { q: `الجذور من أجزاء النبات.`, a: !0 },
      { q: `الزاوية المستقيمة قياسها 90 درجة.`, a: !1 },
      { q: `فبراير يحتوي دائمًا على 30 يومًا.`, a: !1 },
      { q: `المحيط الهادئ أكبر من البحر الأحمر.`, a: !0 },
      { q: `الإنسان يتنفس بالخياشيم.`, a: !1 },
      { q: `الخفاش من الثدييات.`, a: !0 },
      { q: `الحرف الأول في كلمة «مدرسة» هو الميم.`, a: !0 },
      { q: `العدد ٢٩ عدد أولي.`, a: !0, difficulty: `medium` },
      {
        q: `مجموع الزوايا الداخلية للشكل الخماسي في المستوى يساوي ٥٤٠ درجة.`,
        a: !0,
        difficulty: `medium`,
      },
      { q: `الوتر هو أطول أضلاع المثلث القائم.`, a: !0, difficulty: `medium` },
      { q: `للمكعب اثنا عشر حرفًا.`, a: !0, difficulty: `medium` },
      { q: `الأخطبوط من الرخويات.`, a: !0, difficulty: `medium` },
      { q: `يحتاج الصوت إلى وسط مادي للانتقال.`, a: !0, difficulty: `medium` },
      {
        q: `خلايا الدم الحمراء البشرية الناضجة لا تحتوي على نواة.`,
        a: !0,
        difficulty: `medium`,
      },
      {
        q: `كل مربع مستطيل، لكن ليس كل مستطيل مربعًا.`,
        a: !0,
        difficulty: `medium`,
      },
      { q: `العدد صفر عدد زوجي.`, a: !0, difficulty: `medium` },
      {
        q: `كوكب الزهرة أقرب إلى الشمس من الأرض.`,
        a: !0,
        difficulty: `medium`,
      },
      {
        q: `النيتروجين أكثر الغازات وفرة في الغلاف الجوي للأرض.`,
        a: !0,
        difficulty: `medium`,
      },
      {
        q: `في الدائرة، طول القطر يساوي ضعفي نصف القطر.`,
        a: !0,
        difficulty: `medium`,
      },
    ],
    family: [
      {
        q: `شيء تحمله في حقيبة السفر`,
        answers: [`ملابس`, `حذاء`, `شاحن`, `فرشاة أسنان`, `جواز سفر`, `منشفة`],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء تجده في المطبخ`,
        answers: [`ثلاجة`, `فرن`, `قدر`, `ملعقة`, `كوب`, `سكين`],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء تفعله قبل النوم`,
        answers: [
          `تنظيف الأسنان`,
          `إطفاء الأنوار`,
          `ضبط المنبه`,
          `قراءة`,
          `تبديل الملابس`,
          `شحن الهاتف`,
        ],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء نأخذه إلى الشاطئ`,
        answers: [`منشفة`, `مظلة`, `نظارة شمسية`, `ماء`, `كرة`, `واقي شمس`],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `مكان قد تضطر فيه للانتظار`,
        answers: [
          `المستشفى`,
          `المطار`,
          `البنك`,
          `المطعم`,
          `محطة القطار`,
          `الطابور`,
        ],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء يُؤكل في الفطور`,
        answers: [`بيض`, `خبز`, `جبن`, `فول`, `تمر`, `حبوب الإفطار`],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء يعمل بالبطارية`,
        answers: [`هاتف`, `ساعة`, `ريموت`, `مصباح يدوي`, `لعبة`, `حاسوب محمول`],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `حيوان تراه في المزرعة`,
        answers: [`بقرة`, `خروف`, `دجاجة`, `حصان`, `ماعز`, `بط`],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء له عجلات`,
        answers: [`سيارة`, `دراجة`, `حافلة`, `شاحنة`, `حقيبة سفر`, `عربة تسوق`],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء يفعله الناس في الحديقة`,
        answers: [
          `المشي`,
          `الجري`,
          `اللعب`,
          `الجلوس`,
          `التصوير`,
          `تناول الطعام`,
        ],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء تحتاجه للتخييم`,
        answers: [`خيمة`, `ماء`, `مصباح`, `بطانية`, `طعام`, `حطب`],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء يوجد في فصل دراسي`,
        answers: [`سبورة`, `مكتب`, `كرسي`, `كتاب`, `قلم`, `حقيبة`],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `هدية يمكن تقديمها لصديق`,
        answers: [`كتاب`, `عطر`, `ساعة`, `ورد`, `شوكولاتة`, `قلم`],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء تستخدمه لتنظيف المنزل`,
        answers: [`مكنسة`, `ممسحة`, `ماء`, `منظف`, `إسفنجة`, `قطعة قماش`],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `سبب يجعل شخصًا يفتح هاتفه`,
        answers: [`اتصال`, `رسالة`, `تصوير`, `خريطة`, `لعبة`, `الساعة`],
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `سبب قد يجعلك تعدل خطة رحلة في اللحظة الأخيرة`,
        answers: [
          `الطقس`,
          `تأخر الرحلة`,
          `مرض`,
          `إغلاق الطريق`,
          `تغير الميزانية`,
          `عدم توفر حجز`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء تفحصه قبل شراء سيارة مستعملة`,
        answers: [
          `المحرك`,
          `المسافة المقطوعة`,
          `سجل الصيانة`,
          `الهيكل`,
          `الإطارات`,
          `الفرامل`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء يُفقد عادة أثناء الانتقال إلى منزل جديد`,
        answers: [`مفتاح`, `شاحن`, `ريموت`, `وثائق`, `براغي الأثاث`, `جورب`],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `تصرف من ضيف قد يربك صاحب المنزل`,
        answers: [
          `الحضور مبكرًا جدًا`,
          `إحضار ضيوف إضافيين`,
          `التأخر عن الطعام`,
          `سكب مشروب`,
          `عدم تأكيد الحضور`,
          `البقاء طويلًا`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `خدمة قد تحتاجها في مدينة تزورها أول مرة`,
        answers: [`خريطة`, `مواصلات`, `سكن`, `مطعم`, `صراف آلي`, `مرشد سياحي`],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء يجعل صورة جميلة تبدو سيئة`,
        answers: [
          `إضاءة ضعيفة`,
          `اهتزاز`,
          `خلفية مزدحمة`,
          `عدسة متسخة`,
          `قص غير مناسب`,
          `خروج عن التركيز`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `معلومة مهمة على ملصق منتج غذائي`,
        answers: [
          `المكونات`,
          `تاريخ الصلاحية`,
          `الحساسيات`,
          `السعرات`,
          `الوزن`,
          `طريقة الحفظ`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `سبب يجعل اجتماعًا يطول أكثر من المتوقع`,
        answers: [
          `الخروج عن الموضوع`,
          `كثرة الأسئلة`,
          `تأخر الحضور`,
          `مشكلات تقنية`,
          `عدم وجود جدول`,
          `تكرار الكلام`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء تحتاج إلى نسخه احتياطيًا`,
        answers: [
          `صور`,
          `مستندات`,
          `جهات اتصال`,
          `مشروع عمل`,
          `ملفات دراسة`,
          `فيديوهات`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء قد يجعلك تترك طابورًا قبل دورك`,
        answers: [
          `طول الانتظار`,
          `موعد آخر`,
          `نفاد المنتج`,
          `سوء التنظيم`,
          `الازدحام`,
          `تعطل النظام`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `سبب شائع لتلف نبات منزلي`,
        answers: [
          `قلة الماء`,
          `زيادة الماء`,
          `قلة الضوء`,
          `حرارة شديدة`,
          `آفات`,
          `تربة غير مناسبة`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء تنتبه له عند اختيار مكان للنزهة`,
        answers: [
          `الظل`,
          `النظافة`,
          `دورات المياه`,
          `المواقف`,
          `الأمان`,
          `سهولة الوصول`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `ميزة تبحث عنها في حقيبة سفر`,
        answers: [
          `خفة الوزن`,
          `متانة`,
          `عجلات جيدة`,
          `قفل`,
          `مساحة`,
          `مقبض مريح`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `موقف قد يجعلك تستخدم مصباح هاتفك`,
        answers: [
          `انقطاع الكهرباء`,
          `البحث تحت الأثاث`,
          `المشي في الظلام`,
          `فتح قفل ليلًا`,
          `التخييم`,
          `البحث داخل حقيبة`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء يحتاج إلى تنسيق مسبق في مناسبة عائلية`,
        answers: [
          `الموعد`,
          `عدد الحضور`,
          `الطعام`,
          `المكان`,
          `المواصلات`,
          `الأنشطة`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `سبب يجعلك تفضل الكتاب الورقي على الإلكتروني`,
        answers: [
          `راحة العين`,
          `عدم الحاجة للشحن`,
          `سهولة التدوين`,
          `الإحساس بالورق`,
          `قلة المشتتات`,
          `الاقتناء`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `سبب يجعلك تفضل الكتاب الإلكتروني على الورقي`,
        answers: [
          `سهولة الحمل`,
          `البحث في النص`,
          `تكبير الخط`,
          `الوصول السريع`,
          `توفير المساحة`,
          `إضاءة الشاشة`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء تتحقق منه قبل إرسال طرد`,
        answers: [
          `العنوان`,
          `رقم الهاتف`,
          `التغليف`,
          `الوزن`,
          `المحتويات`,
          `رسوم الشحن`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `شيء قد يفسد تجربة مشاهدة فيلم في المنزل`,
        answers: [
          `انقطاع الإنترنت`,
          `كثرة المقاطعات`,
          `صوت ضعيف`,
          `إضاءة مزعجة`,
          `نفاد البطارية`,
          `حرق الأحداث`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
      {
        q: `عامل يجعلك تعود إلى مطعم مرة أخرى`,
        answers: [
          `جودة الطعام`,
          `الخدمة`,
          `النظافة`,
          `السعر`,
          `الجو`,
          `سهولة الوصول`,
        ],
        difficulty: `medium`,
        note: `إجابات مقترحة للعبة وليست نتائج استطلاع رأي`,
      },
    ],
    sources: [
      {
        url: `https://www.realmadrid.com/en-US/the-club/history/football-legends/zinedine-zidane`,
        note: `محطات زيدان: كان وبوردو ويوفنتوس وريال مدريد`,
      },
      {
        url: `https://www.realmadrid.com/en-US/the-club/history/football-legends/ronaldo-luis-nazario-de-lima`,
        note: `محطات رونالدو نازاريو`,
      },
      {
        url: `https://players.fcbarcelona.com/en/player/763-ronaldinho-ronaldo-assis-moreira`,
        note: `مسيرة رونالدينيو`,
      },
      {
        url: `https://www.realmadrid.com/en-US/the-club/history/football-legends/luis-filipe-madeira-caeiro/`,
        note: `محطات لويس فيغو`,
      },
      {
        url: `https://www.laliga.com/en-GB/news/footballers-barcelona-atletico-de-madrid`,
        note: `محطات دافيد فيا`,
      },
      {
        url: `https://www.uefa.com/uefachampionsleague/news/024f-0e998b5a66c9-a7c946554f99-1000--champions-league-100-club-thierry-henry/`,
        note: `محطات تييري هنري`,
      },
      {
        url: `https://www.fcbarcelona.com/en/football/first-team/news/1642654/samueletoo-barca-mallorca-connection`,
        note: `محطات صامويل إيتو المختارة`,
      },
      {
        url: `https://www.fcbarcelona.com/en/football/barca-legends/players/4231987/xavi`,
        note: `تشافي من برشلونة إلى السد ثم الاعتزال`,
      },
      {
        url: `https://www.realmadrid.com/en-US/the-club/history/football-legends/ricardo-izecson-dos-santos-leite`,
        note: `محطات كاكا`,
      },
      {
        url: `https://www.realmadrid.com/es-ES/el-club/historia/leyendas-futbol/raul-gonzalez-blanco`,
        note: `محطات راؤول`,
      },
      {
        url: `https://www.fcbarcelona.com/en/football/first-team/news/1066203/twenty-years-since-luis-enrique-signed-for-fc-barcelona`,
        note: `محطات لويس إنريكي`,
      },
      {
        url: `https://www.fcbarcelona.com/en/football/barca-legends/players/3636694/puyol`,
        note: `بويول لاعب النادي الواحد`,
      },
    ],
  },
  S = [
    [
      `guess`,
      `وش صورتي؟`,
      `▣`,
      `ملاحظة`,
      `كل طرف يرى صورة خصمه ولا يرى صورته. اسألوا شفهيًا بالتناوب وأجيبوا بنعم أو لا فقط. اكتب تخمين صورتك؛ أول تخمين صحيح يصل للخادم يمنح نقطة واحدة وينهي الجولة. مهلة ١٠ دقائق. لاعب ضد لاعب أو فريقان؛ صور الطرفين مختلفة ومن التصنيف نفسه: أكلات، أشياء، لاعبو كرة أو مدن. صور توضيحية مرسومة؛ أسماء صور الخصم تظهر للمجيب لتفادي الالتباس. للقائد اعتماد إجابة شفوية صحيحة.`,
    ],
    [
      `mafia`,
      `مافيا`,
      `☾`,
      `خداع`,
      `لعبة أدوار سرية لـ٥–٢٠ لاعبًا وقائد. من ٥ إلى ٧: مافيا واحد، من ٨ إلى ١١: اثنان، ومن ١٢ إلى ٢٠: ثلاثة. ومعهم محقق وطبيب والبقية مواطنون. الفرق المعتادة لا تؤثر هنا. تتفق المافيا على ضحية ليلًا، ويحقق المحقق ويحمي الطبيب لاعبًا؛ لا تتكرر حماية الشخص ليلتين. يناقش الأحياء ثم يصوتون سرًا، والتعادل يعاد مرة ثم تمر الليلة بلا استبعاد. يفوز المواطنون بإخراج كل المافيا، والمافيا عند مساواة الباقين. الأدوار لا تكشف إلا في النهاية، والمستبعد يشاهد بصمت. لا تغير هذه المباراة رصيد فرق المنصة.`,
    ],
    [
      `draw`,
      `ارسموها`,
      `✎`,
      `إبداع`,
      `يرسم لاعب الكلمة السرية على جواله، ويتابع الجميع الرسم مباشرة. خمنوا قبل انتهاء الدقيقة. يمنع الكلام والحروف.`,
    ],
    [
      `estimate`,
      `قدّرها`,
      `≈`,
      `معرفة`,
      `كل لاعب يرسل رقمًا سرًا. نحسب متوسط خطأ كل فريق؛ الأقل يفوز، والتعادل يعطي النقاط للفريقين.`,
    ],
    [
      `spy`,
      `مين الجاسوس؟`,
      `◉`,
      `خداع`,
      `كل شخص يجيب سؤالًا سريًا؛ شخص واحد يحصل على سؤال مختلف دون أن يعرف. بعد الإجابات صوّتوا سرًا، وتفوز أعلى نسبة أصوات صحيحة بين الفرق.`,
    ],
    [
      `link`,
      `وش الرابط؟`,
      `⌘`,
      `كلمات`,
      `أربع كلمات بينها رابط مشترك. للفريق صاحب الدور محاولة، ثم فرصة للفرق الأخرى.`,
    ],
    [
      `act`,
      `بدون كلام`,
      `☝`,
      `إبداع`,
      `يرى الممثل كلمة سرية في جواله ويمثلها بصمت. زملاؤه يكتبون تخمينهم.`,
    ],
    [
      `family`,
      `إجابات الناس`,
      `☷`,
      `كلمات`,
      `خمنوا إجابات القائمة بالتناوب. ثلاث أخطاء لكل فريق. هذه قوائم تحريرية للمرح وليست نتائج استطلاع حقيقي.`,
    ],
    [
      `wordle`,
      `الكلمة السرية`,
      `▦`,
      `كلمات`,
      `كلمة عربية من خمسة أحرف. ست محاولات لكل لاعب. أخضر: صحيح بمكانه، أصفر: صحيح بمكان آخر. أول حل يمنح الفريق النقاط.`,
    ],
    [
      `proverb`,
      `كمّل المثل`,
      `❞`,
      `كلمات`,
      `أكمل المثل المعروف. للفريق صاحب الدور محاولة، ثم تنتقل فرصة الإجابة.`,
    ],
    [
      `islamic`,
      `إسلاميات`,
      `☾`,
      `معرفة`,
      `أسئلة أساسية من القرآن والسيرة. أجب في دور فريقك، ويمكن للقائد قبول اختلاف الصياغة.`,
    ],
    [
      `letters`,
      `لعبة حروف`,
      `أ`,
      `كلمات`,
      `اقرأ السؤال وانتبه إلى الحرف الذي يبدأ به الجواب. لكل فريق محاولة بالدور.`,
    ],
    [
      `change`,
      `وش تغيّر؟`,
      `◐`,
      `ملاحظة`,
      `احفظ أماكن الرموز خلال ١٠ ثوانٍ. بعدها يتغير رمز واحد؛ اضغط مكانه. أول إجابة صحيحة تفوز.`,
    ],
    [
      `auction`,
      `المزاد الأعمى`,
      `♜`,
      `تحديات`,
      `يزايد كل فريق سرًا بعدد كلمات يستطيع ذكرها. أعلى مزايدة تحصل على ٣٠ ثانية لإثباتها. القائد يحكم على صحة القائمة.`,
    ],
    [
      `precision`,
      `مين أدق؟`,
      `◎`,
      `تحديات`,
      `أوقف المؤشر المتحرك أقرب ما يمكن إلى المنتصف. يُحسب متوسط خطأ أعضاء الفريق، والتعادل مشترك.`,
    ],
    [
      `harmony`,
      `تحدي التناغم`,
      `≋`,
      `كلمات`,
      `دون تفاهم: كل لاعب يكتب كلمة من التصنيف. الفريق ذو أكبر نسبة إجابات متطابقة يفوز؛ يلزم لاعبان على الأقل بكل فريق.`,
    ],
    [
      `truth`,
      `صادق أو كاذب`,
      `◈`,
      `خداع`,
      `المتحدث يرى عبارة حقيقية، ويختار قولها أو اختراع نقيضها. الآخرون يحكمون قبل الكشف.`,
    ],
    [
      `picture`,
      `إيش في صورتي؟`,
      `▣`,
      `ملاحظة`,
      `يرى الممثل رمزًا سريًا. اسألوه شفهيًا أسئلة نعم/لا، بحد أقصى ٨ أسئلة؛ سجلوا التخمين قبل نهاية الوقت.`,
    ],
    [
      `location`,
      `وين مكانها؟`,
      `⌖`,
      `معرفة`,
      `ضع دبوسًا للمكان على خريطة العالم. نحسب المسافة الجغرافية ومتوسطها لكل فريق؛ الأقل يفوز.`,
    ],
    [
      `invent`,
      `اخترع إجابة`,
      `؟`,
      `خداع`,
      `اكتبوا أجوبة مضللة. تُخلط مع الجواب الصحيح ويصوّت كل لاعب. الصحيح بنقطتين وخداع الخصم بنقطة.`,
    ],
    [
      `who`,
      `مين أنا؟`,
      `♟`,
      `معرفة`,
      `تتكشف التلميحات تدريجيًا. اكتب تخمينك؛ ثلاث محاولات لكل لاعب، وأول جواب صحيح يفوز.`,
    ],
    [
      `career`,
      `مسيرة لاعب`,
      `⚽`,
      `معرفة`,
      `تظهر أندية لاعب معتزل بالترتيب. ثلاث محاولات لكل لاعب. أول من يعرفه يكسب.`,
    ],
    [
      `zoom`,
      `زووم`,
      `⊕`,
      `ملاحظة`,
      `رسم مكبّر يبتعد بالتدريج. اكتشف العنصر قبل الآخرين. الرسومات أصلية وتختلف عن صور المنصة المرجعية.`,
    ],
    [
      `dub`,
      `دبلجها`,
      `♫`,
      `إبداع`,
      `شاهدوا مشهدًا رسوميا قصيرًا صامتًا. كل فريق يدبلجه مباشرة أمام المجموعة؛ القائد يختار الأداء الأفضل.`,
    ],
    [
      `imitate`,
      `قلّدها`,
      `♪`,
      `إبداع`,
      `اسمعوا إيقاعًا صوتيًا مولدًا، ثم قلّدوه بالتناوب. القائد يمنح النقاط للأقرب. نسخة أصوات أصلية، لا مقاطع مشاهير.`,
    ],
    [
      `photo`,
      `وين الصورة؟`,
      `▧`,
      `معرفة`,
      `اعرف المدينة السعودية من رسم معلمها، ثم ضع الدبوس. نستخدم رسومات توضيحية أصلية للمعالم بدل صور فوتوغرافية.`,
    ],
    [
      `shot`,
      `طلقة`,
      `✦`,
      `تحديات`,
      `مبارزة خيالية بقلوب وطلقات ضوئية وفارغة. لكل فريق قلبان. الفارغة على نفسك تُبقي الدور لك، وآخر فريق يبقى يفوز.`,
    ],
    [
      `bomb`,
      `القنبلة`,
      `✹`,
      `كلمات`,
      `اذكر كلمة من التصنيف في دور فريقك ثم مرر. لا تكرر كلمة. ينتهي الوقت السري فتخسر الجهة التي معها القنبلة. القائد يراجع الملاءمة.`,
    ],
    [
      `memory`,
      `وش شفت؟`,
      `◫`,
      `ملاحظة`,
      `مشهد من ١٢ رمزًا يظهر ١٥ ثانية. بعدها اكتب الأشياء التي تتذكرها مفصولة بفواصل؛ يحتسب عدد العناصر الصحيحة.`,
    ],
    [
      `rebus`,
      `تحدي الصور`,
      `⊞`,
      `كلمات`,
      `ركّب مدلولي الصورتين في اسم واحد أو عبارة معروفة. صاحب الدور يبدأ.`,
    ],
    [
      `top`,
      `توب ١٠`,
      `10`,
      `معرفة`,
      `قائمة مخفية من عشرة عناصر. خمنوا بالتناوب، كل خانة نقاطها تساوي ترتيبها. ثلاث أخطاء لكل فريق.`,
    ],
    [
      `between`,
      `بين وبين`,
      `↔`,
      `تحديات`,
      `يرى الممثل موضعًا سريًا بين صفتين متضادتين. يقول مثالًا شفهيًا، ثم يحدد اللاعبون الموضع المتوقع. الأقرب يفوز.`,
    ],
    [
      `hot`,
      `حامي بارد`,
      `♨`,
      `كلمات`,
      `خمن الكلمة السرية. التصنيف الدلالي مبني على مجموعة علاقات معدّة لهذه النسخة؛ الرقم الأصغر أقرب. ليست خدمة ذكاء اصطناعي مفتوحة.`,
    ],
    [
      `higher`,
      `أعلى أو أقل`,
      `±`,
      `معرفة`,
      `قارن بين رقم ظاهر وآخر مخفي. كل إجابة صحيحة تضاعف الرصيد المؤقت. يمكنك تثبيته؛ والخطأ يفقده وينهي دورك.`,
    ],
    [
      `repeat`,
      `لا تعيدها`,
      `⟳`,
      `كلمات`,
      `كل فريق يكتب كلمة جديدة من التصنيف خلال ١٠ ثوانٍ. التكرار أو التأخير ينهي الجولة؛ القائد يراجع صحة الكلمات.`,
    ],
    [
      `circle`,
      `حوّطهم`,
      `◌`,
      `ملاحظة`,
      `نسخة تدريبية أصلية: حوّط العدد المطلوب من نقاط الضوء على اللوحة. لا تمثل النقاط أعداد سكان حقيقية. الأقرب للعدد يفوز.`,
    ],
  ].map(([e, t, n, r, i]) => ({ id: e, name: t, icon: n, group: r, rules: i })),
  C = [
    [`🍎`, `تفاحة`],
    [`🍌`, `موز`],
    [`🍇`, `عنب`],
    [`🍉`, `بطيخ`],
    [`🌴`, `نخلة`],
    [`🌵`, `صبار`],
    [`🌸`, `زهرة`],
    [`⭐`, `نجمة`],
    [`🌙`, `قمر`],
    [`☀️`, `شمس`],
    [`☁️`, `سحابة`],
    [`🔥`, `نار`],
    [`🚲`, `دراجة`],
    [`🚗`, `سيارة`],
    [`✈️`, `طائرة`],
    [`🚀`, `صاروخ`],
    [`🚢`, `سفينة`],
    [`🏠`, `منزل`],
    [`⛺`, `خيمة`],
    [`⚽`, `كرة`],
    [`🎈`, `بالون`],
    [`🎸`, `جيتار`],
    [`📚`, `كتب`],
    [`✏️`, `قلم`],
    [`🔑`, `مفتاح`],
    [`⌚`, `ساعة`],
    [`💡`, `مصباح`],
    [`🦋`, `فراشة`],
    [`🐘`, `فيل`],
    [`🐪`, `جمل`],
    [`🐟`, `سمكة`],
    [`🦁`, `أسد`],
    [`🐢`, `سلحفاة`],
    [`🦉`, `بومة`],
    [`🐝`, `نحلة`],
    [`☂️`, `مظلة`],
  ],
  w = [
    `مدرسة`,
    `سيارة`,
    `طائرة`,
    `حديقة`,
    `نافذة`,
    `مكتبة`,
    `برتقال`,
    `مفتاح`,
    `مقصات`,
    `ملابس`,
    `ملعقة`,
    `وسادة`,
    `مدينة`,
    `سفينة`,
    `نظارة`,
    `طاولة`,
    `رسالة`,
    `حقيبة`,
    `جريدة`,
    `فراشة`,
    `طبيعة`,
    `خريطة`,
    `بطاقة`,
  ].filter((e) => [...e].length === 5),
  T = [
    [`المدينة المنورة`, 24.47, 39.61],
    [`مكة المكرمة`, 21.42, 39.83],
    [`الرياض`, 24.71, 46.68],
    [`جدة`, 21.54, 39.17],
    [`تبوك`, 28.38, 36.57],
    [`أبها`, 18.22, 42.51],
    [`الدمام`, 26.42, 50.09],
    [`القاهرة`, 30.04, 31.24],
    [`بغداد`, 33.32, 44.37],
    [`مسقط`, 23.59, 58.4],
    [`لندن`, 51.51, -0.13],
    [`باريس`, 48.86, 2.35],
    [`طوكيو`, 35.68, 139.69],
    [`سيدني`, -33.87, 151.21],
    [`نيويورك`, 40.71, -74.01],
    [`روما`, 41.9, 12.5],
    [`برازيليا`, -15.79, -47.88],
    [`نيروبي`, -1.29, 36.82],
    [`بكين`, 39.9, 116.41],
    [`مدريد`, 40.42, -3.7],
  ],
  E = [
    [`قهوة`, `دلة|بن|فنجان|كافيين|مقهى|مشروب|حليب|ماء|فطور`],
    [`بحر`, `محيط|موج|شاطئ|ملح|سمك|سباحة|سفينة|ماء|رمل`],
    [`مدرسة`, `معلم|طالب|فصل|تعليم|درس|دفتر|قلم|كتاب|مكتبة`],
    [`مطر`, `سحاب|غيم|رعد|برق|قطرة|شتاء|ماء|طقس|برد`],
    [`طائرة`, `مطار|طيار|رحلة|جناح|سفر|سماء|حقيبة|قطار|سيارة`],
    [`شجرة`, `غصن|جذع|ورقة|جذر|غابة|ثمرة|نبات|حديقة|زهرة`],
    [`كرة`, `ملعب|هدف|حارس|فريق|قدم|مباراة|رياضة|حذاء|جمهور`],
    [`مطبخ`, `طبخ|قدر|فرن|طباخ|طعام|سكين|ملعقة|صحن|منزل`],
    [`كتاب`, `قراءة|صفحة|مؤلف|مكتبة|رواية|قصة|ورق|حروف|قلم`],
    [`ساعة`, `وقت|عقرب|دقيقة|ثانية|منبه|موعد|يوم|شمس|تقويم`],
  ],
  D = [
    [`بارد`, `حار`],
    [`صغير`, `كبير`],
    [`هادئ`, `صاخب`],
    [`رخيص`, `غالي`],
    [`خفيف`, `ثقيل`],
    [`بطيء`, `سريع`],
    [`قديم`, `حديث`],
    [`سهل`, `صعب`],
    [`ناعم`, `خشن`],
    [`قريب`, `بعيد`],
  ],
  O = [
    [`☀️`, `🌻`, `دوار الشمس`],
    [`🐴`, `🌊`, `فرس البحر`],
    [`⭐`, `🌊`, `نجم البحر`],
    [`👁️`, `☀️`, `عين الشمس`],
    [`👑`, `🦁`, `ملك الغابة`],
    [`🐔`, `🐓`, `دجاج`],
    [`🏠`, `📚`, `بيت الكتب`],
    [`🌊`, `🧂`, `البحر الميت`],
    [`❄️`, `👨`, `رجل الثلج`],
    [`✉️`, `❤️`, `رسالة حب`],
  ],
  k = [
    {
      q: `أول عشرة أعداد أولية بالترتيب`,
      answers: [`2`, `3`, `5`, `7`, `11`, `13`, `17`, `19`, `23`, `29`],
    },
    {
      q: `أول عشر سور في ترتيب المصحف`,
      answers: [
        `الفاتحة`,
        `البقرة`,
        `آل عمران`,
        `النساء`,
        `المائدة`,
        `الأنعام`,
        `الأعراف`,
        `الأنفال`,
        `التوبة`,
        `يونس`,
      ],
    },
    {
      q: `أول عشرة عناصر في الجدول الدوري بالعدد الذري`,
      answers: [
        `هيدروجين`,
        `هيليوم`,
        `ليثيوم`,
        `بيريليوم`,
        `بورون`,
        `كربون`,
        `نيتروجين`,
        `أكسجين`,
        `فلور`,
        `نيون`,
      ],
    },
  ],
  A = (e, t = 400) => {
    throw Object.assign(Error(e), { status: t });
  },
  j = (e) =>
    String(e)
      .normalize(`NFKC`)
      .replace(/[أإآ]/g, `ا`)
      .replace(/ى/g, `ي`)
      .replace(/ة/g, `ه`)
      .replace(/[\u064B-\u065F\u0670ـ]/g, ``)
      .replace(/[٠-٩]/g, (e) => `٠١٢٣٤٥٦٧٨٩`.indexOf(e))
      .replace(/[^\p{L}\p{N}]/gu, ``)
      .toLowerCase(),
  M = (e) =>
    String(e ?? ``)
      .trim()
      .slice(0, 180),
  N = (e) => crypto.getRandomValues(new Uint32Array(1))[0] % e,
  P = (e) => {
    e = [...e];
    for (let t = e.length - 1; t; t--) {
      let n = N(t + 1);
      [e[t], e[n]] = [e[n], e[t]];
    }
    return e;
  },
  F = (e, t) =>
    j(e) === j(t) || j(e).replace(/^ال/, ``) === j(t).replace(/^ال/, ``),
  I = (e, t) => {
    let n = [...j(t)],
      r = [...j(e)],
      i = r.map((e, t) => (e === n[t] ? `yes` : `no`));
    for (let e = 0; e < n.length; e++) i[e] === `yes` && (n[e] = null);
    for (let e = 0; e < r.length; e++)
      if (i[e] !== `yes`) {
        let t = n.indexOf(r[e]);
        t >= 0 && ((i[e] = `near`), (n[t] = null));
      }
    return i;
  },
  L = (e, t) => {
    let n = (e) => (e * Math.PI) / 180,
      r =
        Math.sin(n(e[0] - t[0]) / 2) ** 2 +
        Math.cos(n(e[0])) *
          Math.cos(n(t[0])) *
          Math.sin(n(e[1] - t[1]) / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, r)));
  };
function R(room,key,pool) {
 if(!pool.length)A('لا توجد أسئلة لهذا التصنيف. اختر تصنيفًا آخر.');
 const hasLevels=pool.some(q=>q&&typeof q==='object'&&q.difficulty);
 if(hasLevels){const filtered=pool.filter(q=>(q.difficulty||'medium')===(room.difficulty||'medium'));if(!filtered.length)A('لا توجد أسئلة لهذا التصنيف والمستوى. اختر تصنيفًا أو مستوى آخر.');pool=filtered;}
 room.used??={};const used=room.used[key]??=[];
 const choices=pool.filter((q,i)=>!used.includes(q.id||JSON.stringify(q)));
 if(!choices.length)A('انتهت الأسئلة غير المكررة لهذا الاختيار. غيّر التصنيف أو ابدأ جلسة جديدة.');
 const q=structuredClone(choices[N(choices.length)]);room.used[key]=[...used,q.id||JSON.stringify(q)];return q;
}
function z(e, t, n, r) {
  return (
    e || A(`اكتب اسم القائد`),
    n === `mafia` &&
      (!Number.isInteger(r) || r < 5 || r > 20) &&
      A(`اختر من ٥ إلى ٢٠ لاعبًا`),
    [`guessSolo`, `guessTeams`, `mafia`].includes(n) && (t = 2),
    (!Number.isInteger(t) || t < 2 || t > 4) && A(`اختر من فريقين إلى أربعة`),
    {
      mode:
        n === `mafia` ? `mafia` : n?.startsWith(`guess`) ? `guess` : `party`,
      guessMode: n === `guessSolo` ? `solo` : `teams`,
      guessCategory: `random`,
      capacity: n === `mafia` ? r : n === `guessSolo` ? 2 : 20,
      roleDraft: {},
      host: crypto.randomUUID(),
      leader: M(e),
      created: Date.now(),
      teams: Array.from({ length: t }, (e, t) => ({
        id: t,
        name: `الفريق ` + (t + 1),
        score: 0,
      })),
      players: [],
      used: {},
      round: null,
      number: 0,
      history: [],
      events: [],
      closed: !1,
    }
  );
}
function B(e, t, n) {
 if(t==='quiz' && (e.quizPlayed||0)>=(e.questionCount||10)*(e.roundCount||1))A('اكتمل عدد الأسئلة والجولات. عدّل الإعدادات لبدء سلسلة جديدة.');

  (S.some((e) => e.id === t) || A(`اللعبة غير موجودة`),
    e.mode === `mafia` &&
      t !== `mafia` &&
      A(`هذه غرفة مافيا؛ أنشئ غرفة أخرى للألعاب الجماعية`),
    e.mode === `guess` && t !== `guess` && A(`هذه غرفة وش صورتي؟`));
  let r = e.players.filter((e) => !e.removed);
  if (t === `guess`) {
    a(e, r, n, P);
    return;
  }
  if (t === `mafia`) {
    m(e, r, n, P);
    return;
  }
  (r.length < 2 && A(`يلزم لاعبان على الأقل`),
    e.teams.some((e) => !r.some((t) => t.team === e.id)) &&
      A(`أضف لاعبًا لكل فريق`),
    [`spy`, `harmony`, `between`, `draw`, `act`, `picture`, `truth`].includes(
      t,
    ) &&
      r.length < 3 &&
      A(`هذه اللعبة تحتاج ثلاثة لاعبين أو أكثر`),
    t === `harmony` &&
      e.teams.some((e) => r.filter((t) => t.team === e.id).length < 2) &&
      A(`التناغم يحتاج لاعبين على الأقل لكل فريق`),
    t === `shot` &&
      e.teams.length !== 2 &&
      A(`المبارزة لفريقين؛ عدل الفرق أولًا`));
  if(t==='quiz')e.quizPlayed=(e.quizPlayed||0)+1;
  let i = e.number % e.teams.length;
  if ([`draw`, `act`, `picture`].includes(t)) {
    let t = e.teams.filter((e) => r.filter((t) => t.team === e.id).length >= 2);
    (t.length || A(`يلزم لاعبان في فريق واحد على الأقل: ممثل ومخمّن`),
      t.some((e) => e.id === i) || (i = t[0].id));
  }
  let o = r.filter((e) => e.team === i),
    s = o[N(o.length)].id,
    c = {
      id: crypto.randomUUID(),
      game: t,
      start: n,
      deadline: n + 9e4,
      stage: `play`,
      turn: i,
      presenter: s,
      participants: r.map((e) => e.id),
      entries: {},
      votes: {},
      attempts: {},
      found: [],
      strikes: {},
      partial: {},
      draw: [],
      log: [],
      awarded: !1,
      point: 100,
    };
  if (
    (e.number++,
    (e.round = c),
    [
      `quiz`,
      `link`,
      `estimate`,
      `proverb`,
      `islamic`,
      `letters`,
      `who`,
      `career`,
    ].includes(t) &&
      (Object.assign(c, R(e, t, t==='quiz'?questions.filter(q=>!e.category||e.category==='all'||q.category===e.category):t==='letters'?questions.filter(q=>q.letter):x[t])),
      t === `letters` &&
        (c.q += ` (الحرف: ` + [...c.a.replace(/^ال/, ``)][0] + `)`)),
    [`draw`, `act`].includes(t) &&
      ((c.a = R(e, `prompts`, x.prompts)),
      (c.q = t === `draw` ? `خمنوا ما يرسمه زميلكم` : `خمنوا ما يمثله زميلكم`)),
    [`bomb`, `repeat`, `auction`, `harmony`].includes(t) &&
      ((c.q = R(e, `categories`, x.categories)),
      (c.words = []),
      t === `bomb` && (c.deadline = n + 25e3 + N(45e3)),
      t === `repeat` && (c.deadline = n + 1e4)),
    t === `spy` &&
      (Object.assign(c, R(e, `spy`, x.spy)),
      (c.spy = r[N(r.length)].id),
      (c.deadline = n + 12e4)),
    [`family`, `top`].includes(t) &&
      Object.assign(c, R(e, t, t === `family` ? x.family : k)),
    t === `wordle` &&
      ((c.a = R(e, `wordle`, w)),
      (c.q = `اكتشف الكلمة من ` + [...c.a].length + ` أحرف`),
      (c.deadline = n + 24e4)),
    [`picture`, `zoom`].includes(t) &&
      ((c.visual = R(e, `icons`, C)),
      (c.a = c.visual[1]),
      (c.q = t === `zoom` ? `ماذا يخفي التكبير؟` : `اسألوا زميلكم: نعم أم لا؟`),
      (c.questions = 0)),
    [`memory`, `change`].includes(t) &&
      ((c.scene = P(C).slice(0, 12)),
      (c.q =
        t === `memory`
          ? `احفظ العناصر قبل أن تختفي`
          : `تذكر الرموز… ما الذي سيتغير؟`),
      (c.change = N(12)),
      (c.replacement = P(
        C.filter((e) => !c.scene.some((t) => t[1] === e[1])),
      )[0])),
    t === `rebus`)
  ) {
    let t = R(e, `rebus`, O);
    ((c.visual = t.slice(0, 2)), (c.q = `ركّب مدلولي الصورتين`), (c.a = t[2]));
  }
  if (t === `location`) {
    let t = R(e, `places`, T);
    ((c.q = `أين تقع ` + t[0] + `؟`), (c.a = [t[1], t[2]]));
  }
  if (t === `photo`) {
    let t = R(e, `landmarks`, [0, 1, 2, 3]),
      n = T[[0, 1, 2, 3][t]];
    ((c.visual = t),
      (c.q = `أين تقع المدينة التي يرمز إليها هذا المعلم؟`),
      (c.a = [n[1], n[2]]),
      (c.place = n[0]));
  }
  if (
    (t === `between` &&
      ((c.q = R(e, `scales`, D).join(` ··· `)), (c.a = N(101))),
    t === `precision` &&
      ((c.q = `أوقف المؤشر في المنتصف`), (c.a = 50), (c.deadline = n + 6e4)),
    t === `invent` &&
      (Object.assign(c, R(e, `invent`, x.link)),
      (c.q = `ما الرابط بين: ` + c.q)),
    t === `truth` &&
      (Object.assign(
        c,
        R(
          e,
          `truth`,
          x.truefalse.filter((e) => e.a === !0),
        ),
      ),
      (c.fact = c.q),
      (c.q = `استمع إلى المتحدث، ثم احكم`),
      (c.claim = null)),
    t === `hot`)
  ) {
    let t = R(e, `semantic`, E);
    ((c.a = t[0]),
      (c.related = t[1].split(`|`)),
      (c.q = `خمن كلمة عربية… الرقم الأصغر أقرب`),
      (c.deadline = n + 18e4));
  }
  (t === `higher` &&
    ((c.q = `أي الرقمين أعلى؟`),
    (c.current = R(e, `higher`, x.estimate)),
    (c.next = R(e, `higher`, x.estimate)),
    (c.bank = 0)),
    t === `shot` &&
      ((c.q = `مبارزة الضوء`),
      (c.health = [2, 2]),
      (c.ammo = P([1, 1, 0, 0, 0])),
      (c.live = 2),
      (c.empty = 3)),
    t === `circle` &&
      ((c.q = `حوّط ` + (c.a = 5 + N(11)) + ` نقاط ضوء`),
      (c.dots = Array.from({ length: 40 }, () => [5 + N(90), 5 + N(90)]))),
    t === `imitate` &&
      ((c.q = `قلّدوا الإيقاع الذي تسمعونه`),
      (c.tune = Array.from({ length: 5 }, () => 220 + N(6) * 110)),
      (c.deadline = n + 12e4)),
    t === `dub` &&
      ((c.q = R(e, `dub`, [
        `صديقان يبحثان عن مفتاح ضائع`,
        `رحلة فضائية ومفاجأة صغيرة`,
        `طباخ يحاول إنقاذ وجبته`,
        `مذيع وضيف لا يسمع السؤال`,
        `بائع يحاول بيع قبعة طائرة`,
        `حارس وباب لا يريد أن يفتح`,
      ])),
      (c.deadline = n + 18e4)));
}
function V(e) {
  return e.players.filter(
    (t) => !t.removed && e.round?.participants.includes(t.id),
  );
}
function H(e, t, n) {
  let r = e.round;
  r.awarded ||
    ((r.stage = `done`),
    (r.reason = n),
    (r.winners = [...new Set(t)]),
    (r.awarded = !0),
    r.winners.forEach((t) => (e.teams[t].score += r.point)),
    e.history.unshift({
      game: r.game,
      winners: r.winners,
      number: e.number,
      reason: n,
    }),
    (e.history = e.history.slice(0, 12)));
}
function U(e, t) {
  let n = e.round,
    r = e.teams.map((r) => {
      let i = V(e).filter(
        (e) =>
          e.team === r.id &&
          n.entries[e.id] !== void 0 &&
          e.id !== ([`between`].includes(n.game) ? n.presenter : null),
      );
      return {
        team: r.id,
        value: i.length
          ? i.reduce((e, r) => e + t(n.entries[r.id], r), 0) / i.length
          : null,
        count: i.length,
      };
    });
  n.results = r;
  let i = r.filter((e) => e.value !== null);
  if (!i.length) return H(e, [], `لم تصل إجابات`);
  let a = Math.min(...i.map((e) => e.value));
  H(
    e,
    i.filter((e) => Math.abs(e.value - a) < 1e-7).map((e) => e.team),
    `الأقل في متوسط الفرق هو الأقرب`,
  );
}
function W(e) {
  let t = e.round;
  if (!t || t.stage === `done`) return;
  let n = V(e);
  if ([`estimate`, `between`, `precision`].includes(t.game))
    return U(e, (e) => Math.abs(Number(e.value) - t.a));
  if ([`location`, `photo`].includes(t.game))
    return U(e, (e) => L(e.value, t.a));
  if (t.game === `circle`) return U(e, (e) => Math.abs(e.value - t.a));
  if (t.game === `memory`)
    t.results = e.teams.map((e) => {
      let r = n
        .filter((t) => t.team === e.id)
        .map((e) => t.entries[e.id]?.points ?? 0);
      return {
        team: e.id,
        value: r.reduce((e, t) => e + t, 0) / Math.max(1, r.length),
      };
    });
  else if (t.game === `harmony`)
    t.results = e.teams.map((e) => {
      let r = n.filter((t) => t.team === e.id),
        i = {};
      return (
        r.forEach((e) => {
          let n = j(t.entries[e.id]?.value ?? ``);
          n && (i[n] = (i[n] ?? 0) + 1);
        }),
        { team: e.id, value: Math.max(0, ...Object.values(i)) / r.length }
      );
    });
  else if (t.game === `spy`)
    t.results = e.teams.map((e) => {
      let r = n.filter((t) => t.team === e.id);
      return {
        team: e.id,
        value: r.filter((e) => t.votes[e.id] === t.spy).length / r.length,
      };
    });
  else if (t.game === `invent`) {
    t.results = e.teams.map((e) => ({ team: e.id, value: 0 }));
    for (let e of n) {
      let n = (t.choices || []).find((n) => n.id === t.votes[e.id]);
      n?.correct
        ? (t.results[e.team].value += 2)
        : n && n.team !== e.team && (t.results[n.team].value += 1);
    }
  } else if ([`family`, `top`].includes(t.game))
    t.results = e.teams.map((e) => ({
      team: e.id,
      value: t.partial[e.id] ?? 0,
    }));
  else if (t.game === `truth`) {
    t.results = e.teams.map((e) => ({
      team: e.id,
      value: n.filter(
        (n) => n.team === e.id && t.entries[n.id]?.value === t.claim,
      ).length,
    }));
    let r = n.find((e) => e.id === t.presenter);
    !t.results.some((e) => e.value > 0) && r && (t.results[r.team].value = 1);
  } else if ([`bomb`, `repeat`].includes(t.game))
    return H(
      e,
      e.teams.filter((e) => e.id !== t.turn).map((e) => e.id),
      `انتهى الوقت عند ` + e.teams[t.turn].name,
    );
  else if (t.game === `hot`) return U(e, (e) => e.rank);
  else if ([`dub`, `imitate`, `auction`].includes(t.game)) {
    ((t.stage = `judge`), (t.reason = `بانتظار تقييم القائد`));
    return;
  } else return H(e, [], `انتهت الجولة`);
  let r = Math.max(...t.results.map((e) => e.value));
  H(
    e,
    r > 0
      ? t.results.filter((e) => Math.abs(e.value - r) < 1e-7).map((e) => e.team)
      : [],
    `اكتمل احتساب النتائج`,
  );
}
// Automatic moderation uses the same role secrecy, vote counting and victory rules.
function automaticMafia(room,now){
 const r=room.round;if(!room.automatic||r.stage==='done')return false;
 const key=r.cycle+':'+r.step+':'+r.phase;
 if(r.autoKey!==key){r.autoKey=key;r.autoDeadline=now+60000;return true}
 const living=f(r),expired=now>=r.autoDeadline;
 if(r.phase==='vote'){
  if(expired){v(room);return true}return false;
 }
 if(r.phase==='discussion'){
  if(!expired)return false;
  y(room,{action:'mafiaNext',step:r.step},null,true);return true;
 }
 const ready=r.phase==='mafia'
  ? living.filter(id=>r.roles[id]==='mafia').every(id=>r.night.mafia?.[id])&&new Set(Object.values(r.night.mafia||{})).size===1
  : !!r.night[r.phase];
 if(ready){y(room,{action:'mafiaNext',step:r.step},null,true);return true}
 if(!expired)return false;
 // Missing night choices abstain. Never fabricate a player's vote or role action.
 if(r.phase==='mafia'){
  r.night.mafia={};r.phase=living.some(id=>r.roles[id]==='detective')?'detective':living.some(id=>r.roles[id]==='doctor')?'doctor':'dawn';
 }else if(r.phase==='detective')r.phase=living.some(id=>r.roles[id]==='doctor')?'doctor':'dawn';
 else if(r.phase==='doctor')r.phase='dawn';
 r.step++;if(r.phase==='dawn')g(room);return true;
}
function G(e, t) {
  let n = e.round;
  return n?.game === `guess`
    ? n.stage === `play` && t >= n.deadline
      ? (o(e, null, `انتهت الدقائق العشر دون تخمين صحيح`), !0)
      : !1
    : n?.game === `mafia`
      ? automaticMafia(e,t)
      : n && [`play`, `vote`, `challenge`].includes(n.stage) && t >= n.deadline
        ? [`spy`, `invent`].includes(n.game) && n.stage === `play`
          ? (K(e, t), !0)
          : (W(e), !0)
        : !1;
}
function K(e, t) {
  let n = e.round;
  if ((n.stage !== `play` && A(`انتقلت الجولة بالفعل`), n.game === `spy`))
    ((n.stage = `vote`), (n.deadline = t + 6e4));
  else if (n.game === `invent`) {
    let r = [{ id: crypto.randomUUID(), text: n.a, correct: !0 }];
    for (let t of e.teams) {
      let i = V(e).find((e) => e.team === t.id && n.entries[e.id]);
      i &&
        !r.some((e) => F(e.text, n.entries[i.id].value)) &&
        r.push({
          id: crypto.randomUUID(),
          text: n.entries[i.id].value,
          team: t.id,
          correct: !1,
        });
    }
    ((n.choices = P(r)), (n.stage = `vote`), (n.deadline = t + 6e4));
  } else if (n.game === `auction`) {
    let r = e.teams
      .map((t) => {
        let r = V(e)
          .filter((e) => e.team === t.id)
          .map((e) => Number(n.entries[e.id]?.value) || 0);
        return { team: t.id, value: Math.max(0, ...r) };
      })
      .sort((e, t) => t.value - e.value);
    (r[0].value || A(`لم تصل مزايدات`),
      (n.turn = r[0].team),
      (n.bid = r[0].value),
      (n.stage = `challenge`),
      (n.deadline = t + 3e4));
  } else A(`لا يوجد تصويت لهذه اللعبة`);
}
function q(e, t) {
  for (let n = 0; n < e.teams.length; n++)
    if (
      ((t.turn = (t.turn + 1) % e.teams.length), (t.strikes[t.turn] ?? 0) < 3)
    )
      return;
  W(e);
}
function J(e, t, n) {
 if(t.action==='settings'){
  if(t.token!==e.host)A('للقائد فقط',403);
  if(e.round&&e.round.stage!=='done')A('أنه الجولة أولًا');
  if(!['easy','medium','hard'].includes(t.difficulty))A('اختر المستوى');
  if(!Number.isInteger(t.questionCount)||t.questionCount<1||t.questionCount>100||!Number.isInteger(t.roundCount)||t.roundCount<1||t.roundCount>10)A('عدد الأسئلة من 1 إلى 100 والجولات من 1 إلى 10');
  e.difficulty=t.difficulty;e.category=String(t.category||'all');e.questionCount=t.questionCount;e.roundCount=t.roundCount;e.quizPlayed=0;return;
 }

  let r = t.token === e.host,
    i = e.players.find((e) => e.token === t.token && !e.removed);
  !r && !i && A(`انتهى دخولك للغرفة`, 403);
  let a = t.action,
    o = e.round;
  if (
    ([
      `start`,
      `end`,
      `phase`,
      `award`,
      `move`,
      `kick`,
      `edit`,
      `close`,
      `reset`,
      `adjustScore`,
    ].includes(a) &&
      !r &&
      A(`هذا الخيار للقائد فقط`, 403),
    a === `guessSetup`)
  ) {
    (r || A(`هذا الخيار للقائد فقط`, 403),
      o && o.stage !== `done` && A(`أنهِ الجولة أولًا`),
      [`random`, `food`, `objects`, `players`, `cities`].includes(t.category) ||
        A(`تصنيف غير صحيح`),
      (e.guessCategory = t.category));
    return;
  }
  if ([`mafiaSetup`, `mafiaDeal`, `mafiaRole`].includes(a)) {
    (r || A(`هذا الخيار للقائد فقط`, 403),
      o && o.stage !== `done` && A(`أنهِ المباراة قبل تعديل الأدوار`));
    let n = e.players.filter((e) => !e.removed);
    if (a === `mafiaSetup`) {
      let r = Number(t.capacity);
      ((!Number.isInteger(r) || r < 5 || r > 20 || r < n.length) &&
        A(`حدد عددًا من ٥ إلى ٢٠ لا يقل عن الحاضرين`),
        (e.mode = `mafia`),
        (e.capacity = r),
        (e.roleDraft = {}),
        (e.round = null));
      return;
    }
    if ((e.mode !== `mafia` && A(`اختر إعداد مافيا أولًا`), a === `mafiaDeal`)) {
      (n.length !== e.capacity && A(`انتظر اكتمال العدد المحدد`),
        (e.roleDraft = p(n, P)));
      return;
    }
    ((!n.some((e) => e.id === t.player) ||
      ![`mafia`, `doctor`, `detective`, `citizen`].includes(t.role)) &&
      A(`اختر اللاعب والدور`),
      (e.roleDraft ??= {}),
      (e.roleDraft[t.player] = t.role));
    return;
  }
  if (a === `adjustScore`) {
    let r = Number(t.team),
      i = Number(t.delta);
    ((!Number.isInteger(r) || !e.teams[r]) && A(`اختر الفريق`),
      (!Number.isSafeInteger(i) || i === 0 || Math.abs(i) > 1e4) &&
        A(`أدخل عدد نقاط صحيحًا من ١ إلى ١٠٠٠٠`));
    let a = e.teams[r].score,
      o = a + i;
    ((o < 0 || o > 1e6) && A(`الرصيد النهائي يجب أن يكون بين صفر ومليون`),
      (e.teams[r].score = o),
      (e.scoreAdjustments ??= []),
      e.scoreAdjustments.unshift({
        team: r,
        name: e.teams[r].name,
        delta: i,
        before: a,
        after: o,
        reason: M(t.reason) || `تعديل القائد`,
        time: n,
      }),
      (e.scoreAdjustments = e.scoreAdjustments.slice(0, 20)));
    return;
  }
  if (a === `close`) {
    e.closed = !0;
    return;
  }
  if (a === `edit`) {
    o && o.stage !== `done` && A(`أنهِ الجولة أولًا`);
    let n = Number(t.count);
    ((!Number.isInteger(n) || n < 2 || n > 4) && A(`عدد الفرق غير صحيح`),
      (e.teams = Array.from({ length: n }, (n, r) => ({
        id: r,
        name: M(t.names?.[r]) || `الفريق ` + (r + 1),
        score: e.teams[r]?.score ?? 0,
      }))),
      e.players.forEach((e) => {
        e.team >= n && (e.team = 0);
      }));
    return;
  }
  if (a === `move` || a === `kick`) {
    o && o.stage !== `done` && A(`أنهِ الجولة قبل تعديل اللاعبين`);
    let n = e.players.find((e) => e.id === t.player && !e.removed);
    (n || A(`اللاعب غير موجود`),
      a === `kick`
        ? (n.removed = !0)
        : (e.teams[t.team] || A(`الفريق غير موجود`),
          (n.team = Number(t.team))));
    return;
  }
  if (
    (a === `leave` &&
      o?.game === `mafia` &&
      o.stage !== `done` &&
      o.participants.includes(i?.id) &&
      A(`انتظر نهاية مباراة مافيا للخروج أو اطلب من القائد إلغاءها`),
    a === `leave`)
  ) {
    i && (i.removed = !0);
    return;
  }
  if (a === `reset`) {
    (e.teams.forEach((e) => (e.score = 0)), (e.history = []), (e.round = null));
    return;
  }
  if (a === `start`) {
    (o && o.stage !== `done` && A(`أنهِ الجولة الحالية أولًا`), B(e, t.game, n));
    return;
  }
  if (
    (o || A(`انتظر بدء الجولة`),
    t.round !== o.id && A(`هذه محاولة لجولة سابقة؛ حدّث الصفحة`),
    o.game === `guess`)
  )
    return s(e, t, i, r, n);
  if (o.game === `mafia`) return y(e, t, i, r);
  if (a === `award`) {
    o.awarded && A(`تم احتساب الجولة`);
    let n = Array.isArray(t.teams) ? t.teams : [];
    (n.some((t) => !e.teams[t]) && A(`فريق غير صحيح`),
      H(e, n, `بتقييم القائد`));
    return;
  }
  if ((o.stage === `done` && A(`انتهت الجولة`), a === `end`)) {
    W(e);
    return;
  }
  if (a === `phase`) {
    K(e, n);
    return;
  }
  if (
    ((!i || !o.participants.includes(i.id)) &&
      A(`تشاهد الجولة الحالية؛ شارك في القادمة`, 403),
    a === `draw`)
  ) {
    ((o.game !== `draw` || i.id !== o.presenter) && A(`الرسم للممثل فقط`, 403),
      (!Array.isArray(t.points) || t.points.length > 2500) && A(`الرسم كبير`),
      (o.draw = t.points.map((e) =>
        Array.isArray(e) && e.length === 2
          ? e.map((e) => Math.max(0, Math.min(1, Number(e) || 0)))
          : null,
      )));
    return;
  }
  if (a === `claim`) {
    ((o.game !== `truth` || i.id !== o.presenter || o.claim !== null) &&
      A(`غير متاح`),
      (o.claim = !!t.value));
    return;
  }
  if (a === `yesno`) {
    ((o.game !== `picture` || i.id !== o.presenter || o.questions >= 8) &&
      A(`غير متاح`),
      o.questions++,
      o.log.push(t.value ? `نعم` : `لا`));
    return;
  }
  if (a === `vote`) {
    if (
      (o.stage !== `vote` && A(`التصويت لم يبدأ`),
      o.votes[i.id] && A(`تم تسجيل صوتك`),
      o.game === `spy`)
    )
      (!o.participants.includes(t.value) || t.value === i.id) &&
        A(`اختر لاعبًا آخر`);
    else if (o.game === `invent`) {
      let e = o.choices.find((e) => e.id === t.value);
      (!e || e.team === i.team) && A(`لا يمكنك اختيار إجابة فريقك`);
    } else A(`لا تصويت هنا`);
    ((o.votes[i.id] = t.value), Y(e, o.votes) && W(e));
    return;
  }
  if (a === `shot`) {
    ((o.game !== `shot` || i.team !== o.turn) && A(`انتظر دور فريقك`),
      [`self`, `other`].includes(t.value) || A(`خيار غير صحيح`));
    let n = t.value === `self` ? o.turn : 1 - o.turn,
      r = o.ammo.shift();
    if (
      (o.log.push({ team: o.turn, target: n, live: r }),
      r ? (o.health[n]--, o.live--) : o.empty--,
      o.health[n] <= 0)
    ) {
      H(e, [1 - n], `بقي فريق واحد في المبارزة`);
      return;
    }
    ((r || t.value !== `self`) && (o.turn = 1 - o.turn),
      o.ammo.length ||
        ((o.ammo = P([1, 1, 0, 0, 0])), (o.live = 2), (o.empty = 3)));
    return;
  }
  if (a === `higher`) {
    if (
      ((o.game !== `higher` || i.team !== o.turn) && A(`انتظر دور فريقك`),
      t.value === `bank`)
    ) {
      ((e.teams[o.turn].score += o.bank),
        H(e, [], `ثبت الفريق ` + o.bank + ` نقطة`));
      return;
    }
    let n =
      (o.next.a > o.current.a && t.value === `up`) ||
      (o.next.a < o.current.a && t.value === `down`) ||
      (o.next.a === o.current.a && t.value === `equal`);
    if ((o.log.push({ q: o.next.q, a: o.next.a, ok: n }), !n)) {
      H(e, [], `إجابة غير صحيحة؛ انتهى رصيد الجولة`);
      return;
    }
    ((o.bank = o.bank ? o.bank * 2 : 50),
      (o.current = o.next),
      (o.next = R(e, `higher`, x.estimate)),
      o.bank >= 1600 &&
        ((e.teams[o.turn].score += o.bank),
        H(e, [], `أكمل الفريق السلسلة: ` + o.bank + ` نقطة`)));
    return;
  }
  (a !== `answer` && A(`إجراء غير معروف`),
    [`play`, `challenge`].includes(o.stage) || A(`انتهى استقبال الأجوبة`));
  let c = M(t.value);
  if (
    (!c &&
      typeof t.value != `number` &&
      !Array.isArray(t.value) &&
      A(`أدخل إجابتك`),
    [
      `estimate`,
      `between`,
      `precision`,
      `auction`,
      `location`,
      `photo`,
      `circle`,
      `memory`,
      `harmony`,
      `spy`,
      `invent`,
      `truth`,
      `change`,
    ].includes(o.game))
  ) {
    (o.entries[i.id] && A(`تم تثبيت إجابتك`),
      [`between`, `truth`].includes(o.game) &&
        i.id === o.presenter &&
        A(`مهمتك إعطاء التلميح`));
    let r = c,
      a;
    if (
      ([`estimate`, `between`, `precision`, `auction`].includes(o.game) &&
        ((r = Number(
          String(c)
            .replace(/[٠-٩]/g, (e) => `٠١٢٣٤٥٦٧٨٩`.indexOf(e))
            .replace(`٫`, `.`),
        )),
        (!Number.isFinite(r) || r < 0) && A(`أدخل رقمًا صحيحًا`),
        [`between`, `precision`].includes(o.game) &&
          r > 100 &&
          A(`القيمة من صفر إلى مئة`),
        o.game === `auction` &&
          (!Number.isInteger(r) || r > 50 || r < 1) &&
          A(`المزايدة من ١ إلى ٥٠`)),
      [`location`, `photo`].includes(o.game) &&
        ((!Array.isArray(t.value) ||
          t.value.length !== 2 ||
          !t.value.every(Number.isFinite) ||
          Math.abs(t.value[0]) > 90 ||
          Math.abs(t.value[1]) > 180) &&
          A(`حدد موقعًا على الخريطة`),
        (r = t.value)),
      o.game === `circle`)
    ) {
      let e = t.value;
      ((!Array.isArray(e) ||
        e.length !== 3 ||
        !e.every(Number.isFinite) ||
        e[2] < 0 ||
        e[2] > 150) &&
        A(`ارسم دائرة`),
        (r = o.dots.filter(
          (t) => Math.hypot(t[0] - e[0], t[1] - e[1]) <= e[2],
        ).length));
    }
    if (
      (o.game === `truth` &&
        (o.claim === null && A(`انتظر المتحدث`),
        (r = t.value === !0 || t.value === `true`)),
      o.game === `memory` &&
        (n - o.start < 15e3 && A(`احفظ الصورة أولًا`),
        (a = o.scene.filter((e) =>
          c.split(/[،,\n]/).some((t) => F(t, e[1])),
        ).length)),
      o.game === `change` &&
        (n - o.start < 1e4 && A(`انتظر التغيير`),
        (r = Number(c)),
        r === o.change))
    ) {
      ((o.entries[i.id] = { value: r, points: 1 }),
        H(e, [i.team], `اكتشف التغيير أولًا`));
      return;
    }
    ((o.entries[i.id] = { value: r, points: a }),
      Y(
        e,
        o.entries,
        [`between`, `truth`].includes(o.game) ? o.presenter : null,
      ) && ([`spy`, `invent`, `auction`].includes(o.game) ? K(e, n) : W(e)));
    return;
  }
  if (o.game === `wordle`) {
    [...j(c)].length !== [...j(o.a)].length &&
      A(`اكتب ` + [...o.a].length + ` أحرف`);
    let t = (o.attempts[i.id] ??= []);
    (t.length >= 6 && A(`انتهت محاولاتك الست`),
      t.push({ word: c, colors: I(c, o.a) }),
      (o.attempts[i.id] = t),
      F(c, o.a) && H(e, [i.team], `اكتشف الكلمة`));
    return;
  }
  if (o.game === `hot`) {
    let t = F(c, o.a) ? 1 : o.related.findIndex((e) => F(e, c)) + 2;
    (t === 1 && !F(c, o.a) && (t = 999),
      (o.entries[i.id] = { value: c, rank: t }),
      (o.attempts[i.id] = [
        ...(o.attempts[i.id] ?? []),
        { word: c, rank: t },
      ].slice(-30)),
      t === 1 && H(e, [i.team], `وصل إلى الكلمة السرية`));
    return;
  }
  if ([`bomb`, `repeat`].includes(o.game)) {
    (i.team !== o.turn && A(`انتظر دور فريقك`),
      o.words.some((e) => F(e, c)) && A(`كلمة مكررة؛ اكتب غيرها`),
      o.words.push(c),
      (o.turn = (o.turn + 1) % e.teams.length),
      o.game === `repeat` && (o.deadline = n + 1e4));
    return;
  }
  if ([`family`, `top`].includes(o.game)) {
    i.team !== o.turn && A(`انتظر دور فريقك`);
    let t = o.answers.findIndex((e) => F(e, c));
    (t >= 0 && !o.found.includes(t)
      ? (o.found.push(t),
        (o.partial[i.team] =
          (o.partial[i.team] ?? 0) + (o.game === `top` ? t + 1 : 1)))
      : (o.strikes[i.team] = (o.strikes[i.team] ?? 0) + 1),
      o.log.push({
        team: i.team,
        value: c,
        correct: t >= 0 && !o.log.some((e) => F(e.value, c)),
      }),
      o.found.length === o.answers.length ? W(e) : q(e, o));
    return;
  }
  if ([`draw`, `act`, `picture`].includes(o.game)) {
    let t = V(e).find((e) => e.id === o.presenter);
    (i.id === o.presenter || i.team !== t?.team) && A(`التخمين لفريق الممثل`);
  }
  ([`who`, `career`, `zoom`].includes(o.game) &&
    ((o.attempts[i.id] = (o.attempts[i.id] ?? 0) + 1),
    o.attempts[i.id] > 3 && A(`انتهت محاولاتك الثلاث`)),
    [`link`, `proverb`, `islamic`, `letters`, `rebus`].includes(o.game) &&
      i.team !== o.turn &&
      A(`انتظر دور فريقك`),
    [o.a, ...(o.aliases || [])].some((e) => F(c, e))
      ? ((o.entries[i.id] = { value: c }), H(e, [i.team], `إجابة صحيحة`))
      : (o.log.push({ team: i.team, value: c, correct: !1 }),
        [`link`, `proverb`, `islamic`, `letters`, `rebus`].includes(o.game) &&
          ((o.strikes[i.team] = (o.strikes[i.team] ?? 0) + 1), q(e, o))));
}
function Y(e, t, n) {
  return V(e)
    .filter((e) => e.id !== n)
    .every((e) => t[e.id] !== void 0);
}
function X(e, t, n, r, i = Date.now()) {
  let a = n === e.host,
    o = e.players.find((e) => e.token === n && !e.removed);
  !a && !o && A(`خرجت من الغرفة`, 403);
  let s = e.round,
    c = null;
  if (s?.game === `guess`) c = l(s, o, a);
  else if (s?.game === `mafia`) c = b(s, o, a);
  else if (s) {
    let e = s.stage === `done`,
      t = o?.id === s.presenter;
    ((c = {
      id: s.id,
      game: s.game,
      start: s.start,
      deadline: s.game === `bomb` && !e ? null : s.deadline,
      stage: s.stage,
      turn: s.turn,
      presenter: s.presenter,
      q:
        s.game === `spy`
          ? s.stage === `play`
            ? o
              ? o.id === s.spy
                ? s.other
                : s.q
              : `اللاعبون يجيبون أسئلتهم الخاصة`
            : `من صاحب السؤال المختلف؟`
          : s.q,
      entriesCount: Object.keys(s.entries).length,
      votesCount: Object.keys(s.votes).length,
      participants: s.participants,
      reason: s.reason,
      winners: s.winners,
      results: s.results,
      point: s.point,
      log: s.log,
      draw: s.draw,
      questions: s.questions,
      health: s.health,
      live: s.live,
      empty: s.empty,
      words: s.words,
      partial: s.partial,
      strikes: s.strikes,
      bid: s.bid,
      tune: s.tune,
      claimReady: s.claim !== null,
    }),
      o &&
        ((c.mine = s.entries[o.id]),
        (c.myVote = s.votes[o.id]),
        (c.attempts = s.attempts[o.id])),
      ((s.stage !== `play` && [`spy`, `invent`].includes(s.game)) ||
        e ||
        (a &&
          [
            `estimate`,
            `precision`,
            `between`,
            `location`,
            `photo`,
            `circle`,
            `memory`,
            `harmony`,
            `auction`,
            `truth`,
          ].includes(s.game))) &&
        (c.entries = s.entries),
      s.choices &&
        (c.choices = s.choices.map((t) => ({
          id: t.id,
          text: t.text,
          own: t.team === o?.team,
          ...(e ? { correct: t.correct, team: t.team } : {}),
        }))),
      e &&
        ((c.answer = s.a ?? s.answers),
        (c.spy = s.spy),
        (c.claim = s.claim),
        (c.entries = s.entries),
        (c.votes = s.votes),
        (c.place = s.place)),
      t &&
        [`draw`, `act`, `picture`, `between`, `truth`].includes(s.game) &&
        ((c.secret = s.game === `truth` ? s.fact : s.a), (c.visual = s.visual)),
      [`zoom`, `rebus`, `photo`].includes(s.game) &&
        (c.visual = s.game === `zoom` && !e ? [s.visual[0]] : s.visual),
      s.scene &&
        (e || s.game !== `memory` || i - s.start < 15e3) &&
        ((c.scene = s.scene.map((e) => [...e])),
        s.game === `change` &&
          i - s.start >= 1e4 &&
          (c.scene[s.change] = s.replacement)),
      s.dots && (c.dots = s.dots),
      s.answers &&
        (c.list = s.answers.map((t, n) => ({
          i: n,
          text: e || s.found.includes(n) ? t : null,
        }))),
      s.clues &&
        (c.clues = s.clues.slice(
          0,
          e
            ? s.clues.length
            : Math.min(s.clues.length, 1 + Math.floor((i - s.start) / 12e3)),
        )),
      s.game === `higher` &&
        ((c.current = s.current),
        (c.nextQuestion = s.next.q),
        (c.bank = s.bank)),
      s.game === `hot` &&
        i - s.start > 6e4 &&
        (c.hint =
          `تلميح: ` +
          s.related[
            Math.min(
              s.related.length - 1,
              Math.floor((i - s.start - 6e4) / 2e4),
            )
          ]));
  }
  return {
    settings:{difficulty:e.difficulty||'medium',category:e.category||'all',questionCount:e.questionCount||10,roundCount:e.roundCount||1,quizPlayed:e.quizPlayed||0},
    guessMode: e.guessMode || `teams`,
    guessCategory: e.guessCategory || `random`,
    mode: e.mode || `party`,
    capacity: e.capacity || 20,
    ...(a ? { roleDraft: e.roleDraft || {} } : {}),
    code: t,
    revision: r,
    serverNow: i,
    host: a,
    leader: e.leader,
    me: o?.id,
    team: o?.team,
    teams: e.teams,
    number: e.number,
    players: e.players
      .filter((e) => !e.removed)
      .map(({ id: e, name: t, team: n }) => ({ id: e, name: t, team: n })),
    round: c,
    history: e.history,
    scoreAdjustments: e.scoreAdjustments || [],
  };
}
var Z = (e, t = 200) =>
  Response.json(e, { status: t, headers: { "Cache-Control": `no-store` } });
async function Q(t) {
  try {
    if (Number(t.headers.get(`content-length`) || 0) > 15e4)
      return Z({ error: `الطلب كبير` }, 413);
    let n = await t.json(),
      r = e.DB,
      i = Date.now(),
      a = String(n.name ?? ``)
        .trim()
        .slice(0, 24);
    if (n.action === `create`) {
      let e = z(a, Number(n.count), n.mode, Number(n.capacity));
      for (let t = 0; t < 8; t++) {
        let t = String(1e5 + N(9e5));
        if (
          (
            await r
              .prepare(
                `INSERT OR IGNORE INTO rooms(code,data,revision) VALUES(?,?,0)`,
              )
              .bind(t, JSON.stringify(e))
              .run()
          ).meta.changes
        )
          return Z({
            session: { code: t, token: e.host },
            view: X(e, t, e.host, 0),
          });
      }
      A(`أعد المحاولة`, 503);
    }
    let o = String(n.code ?? ``);
    /^\d{6}$/.test(o) || A(`اكتب رمز الغرفة المكون من ٦ أرقام`);
    for (let e = 0; e < 16; e++) {
      let e = await r
        .prepare(`SELECT data,revision FROM rooms WHERE code=?`)
        .bind(o)
        .first();
      if (!e) return Z({ error: `الغرفة غير موجودة`, gone: !0 }, 404);
      let t = JSON.parse(e.data);
      if (t.closed || i - t.created > 864e5)
        return Z({ error: `انتهت الغرفة`, gone: !0 }, 410);
      if (n.action === `info`)
        return Z({
          guessMode: t.guessMode || `teams`,
          mode: t.mode || `party`,
          capacity: t.capacity || 20,
          leader: t.leader,
          teams: t.teams.map((e) => ({
            ...e,
            count: t.players.filter((t) => !t.removed && t.team === e.id)
              .length,
          })),
        });
      let s,
        c = !1;
      if (n.action === `join`) {
        (a || A(`اكتب اسم اللاعب`),
          t.mode === `guess` &&
            t.guessMode === `solo` &&
            (n.team =
              t.players.find((e) => e.token === n.joinKey)?.team ??
              [0, 1].find(
                (e) => !t.players.some((t) => !t.removed && t.team === e),
              ) ??
              0),
          t.mode === `mafia` && (n.team = 0),
          t.teams[n.team] || A(`اختر فريقك`),
          (typeof n.joinKey != `string` ||
            !/^[-a-zA-Z0-9]{30,50}$/.test(n.joinKey)) &&
            A(`أعد فتح صفحة الانضمام`));
        let e = t.players.find((e) => e.token === n.joinKey);
        (e?.removed && A(`تم استبعادك من الغرفة`, 403),
          e ||
            (t.players.filter((e) => !e.removed).length >= (t.capacity || 20) &&
              A(`اكتمل عدد اللاعبين المحدد`),
            (e = {
              id: crypto.randomUUID(),
              token: n.joinKey,
              name: a,
              team: Number(n.team),
            }),
            t.players.push(e),
            t.mode === `guess` &&
              t.guessMode === `solo` &&
              (t.teams[e.team].name = e.name),
            (c = !0)),
          (s = { code: o, token: e.token }));
      } else {
        let r = n.token === t.host,
          a = t.players.find((e) => e.token === n.token && !e.removed);
        if (!r && !a)
          return Z(
            { error: `خرجت من الغرفة أو استبعدك القائد`, gone: !0 },
            403,
          );
        if (((c = G(t, i)), n.action !== `state`)) {
          if (
            ((!n.event || typeof n.event != `string`) && A(`أعد المحاولة`),
            t.events.includes(n.event))
          )
            return Z(X(t, o, n.token, e.revision));
          (J(t, n, i),
            t.events.push(n.event),
            (t.events = t.events.slice(-100)),
            (c = !0));
        }
      }
      if (!c)
        return Z(
          s
            ? { session: s, view: X(t, o, s.token, e.revision) }
            : X(t, o, n.token, e.revision),
        );
      if (
        (
          await r
            .prepare(
              `UPDATE rooms SET data=?,revision=revision+1 WHERE code=? AND revision=?`,
            )
            .bind(JSON.stringify(t), o, e.revision)
            .run()
        ).meta.changes
      )
        return [`leave`, `close`].includes(n.action)
          ? Z({ ok: !0 })
          : Z(
              s
                ? { session: s, view: X(t, o, s.token, e.revision + 1) }
                : X(t, o, n.token, e.revision + 1),
            );
    }
    A(`ازدحام مؤقت؛ أعد المحاولة`, 503);
  } catch (e) {
    return e.status
      ? Z({ error: e.message }, e.status)
      : (console.error(e),
        Z({ error: `تعذر الاتصال بالخادم. حاول مجددًا` }, 500));
  }
}
export { Q as POST };
export {x as originalBank,S as catalog,z as createRoom,B as begin,J as apply,G as tick,X as view};

S.unshift({id:'quiz',name:'أسئلة عامة',group:'معرفة',rules:'أسئلة متنوعة حسب المستوى والتصنيف. أول إجابة صحيحة تفوز، ويستطيع القائد تعديل النقاط.'});

// Accessible familiar prompts for visitor sessions; retain the full original pool for other levels.
for(const category of ['link','estimate','proverb','islamic','who','truefalse','family'])
 x[category].slice(0,12).forEach(q=>q.difficulty='easy');
