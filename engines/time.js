let e;
export function setDatabase(db) {
  e = { DB: db };
}
var t = (e, t = 409) => {
    throw Object.assign(Error(e), { status: t });
  },
  n = (e = 1e4) => ({
    limit: e,
    total: 0,
    active: null,
    start: 0,
    turn: null,
    lastTurn: null,
    ended: !1,
    alert: null,
  });
function r(e, r, i) {
  let a = r.token === e.host,
    o = e.players.find((e) => e.token === r.token),
    s = () => {
      let e = Number(r.elapsed);
      return (
        (!Number.isFinite(e) || e < 0 || e > 864e5) && t(`وقت غير صالح`, 400),
        Math.round(e)
      );
    };
  if (
    [
      `target`,
      `reset`,
      `kick`,
      `close`,
      `stage`,
      `hostStart`,
      `hostStop`,
    ].includes(r.action)
  ) {
    if ((a || t(`هذا الإجراء للقائد فقط`, 403), r.action === `target`)) {
      e.stage !== 1 && t(`هذا الخيار لتحدي الوقت`);
      let n = r.target === null ? null : Number(r.target);
      (n !== null &&
        (!Number.isFinite(n) || n < 0.1 || n > 3600) &&
        t(`الوقت من 0.1 إلى 3600 ثانية`, 400),
        (e.target = n === null ? null : Math.round(n * 1e3)));
      return;
    }
    if (r.action === `close`) {
      e.closed = !0;
      return;
    }
    if (r.action === `kick`) {
      for (let t of e.players)
        Array.isArray(r.ids) &&
          r.ids.includes(t.id) &&
          ((t.removed = !0),
          e.sword.active === t.id &&
            ((e.sword.active = null), (e.sword.turn = null)));
      return;
    }
    if (r.action === `reset` || r.action === `stage`) {
      if (r.action === `stage`) {
        let n = Number(r.stage);
        ([1, 2, 3].includes(n) || t(`اختر المرحلة`, 400), (e.stage = n));
        for (let t of e.players) t.out = !1;
      }
      let i = r.limit === void 0 ? e.sword.limit : Number(r.limit) * 1e3;
      ((!Number.isFinite(i) || i < 100 || i > 36e5) &&
        t(`الحد من 0.1 إلى 3600 ثانية`, 400),
        e.round++,
        (e.sword = n(Math.round(i))),
        (e.guess = { state: `ready`, start: 0, time: 0, turn: null }));
      for (let t of e.players)
        ((t.out = !1),
          (t.state = `ready`),
          (t.start = 0),
          (t.time = 0),
          (t.turn = null));
      return;
    }
    (r.round !== e.round && t(`بدأت جولة جديدة`),
      e.stage !== 3 && t(`هذه الأزرار لمرحلة التخمين`));
    let o = e.guess;
    if (r.action === `hostStart`) {
      if (o.turn === r.turn) return;
      (o.state !== `ready` && t(`المؤقت بدأ بالفعل`),
        (o.state = `running`),
        (o.start = i),
        (o.turn = r.turn));
    }
    if (r.action === `hostStop`) {
      if ((o.turn !== r.turn && t(`تغيرت المحاولة`), o.state === `done`))
        return;
      ((o.time = s()), (o.state = `done`));
    }
    return;
  }
  if (
    ((!o || o.removed) && t(`تم استبعادك أو خرجت من الغرفة`, 403),
    r.action === `leave`)
  ) {
    ((o.removed = !0),
      e.sword.active === o.id &&
        ((e.sword.active = null), (e.sword.turn = null)));
    return;
  }
  if (
    (r.round !== e.round && t(`بدأت جولة جديدة. حاول الآن.`),
    [`start`, `stop`].includes(r.action) || t(`إجراء غير معروف`, 400),
    (typeof r.turn != `string` || r.turn.length > 100) &&
      t(`محاولة غير صالحة`, 400),
    e.stage === 3 && t(`التخمين في هذه المرحلة شفهيًا`),
    e.stage === 1)
  ) {
    if (r.action === `start`) {
      if (o.turn === r.turn) return;
      (o.state !== `ready` && t(`انتهت محاولتك`),
        (o.state = `running`),
        (o.start = i),
        (o.turn = r.turn));
    } else {
      if ((o.turn !== r.turn && t(`تغيرت المحاولة`), o.state === `done`))
        return;
      ((o.time = s()), (o.state = `done`));
    }
    return;
  }
  let c = e.sword;
  if (!(r.action === `stop` && c.lastTurn === r.turn))
    if (
      (o.out && t(`تجاوزت الحد. انتظر قرار القائد`),
      c.ended && t(`انتهت الجولة. انتظر القائد`),
      r.action === `start`)
    ) {
      if (c.active === o.id && c.turn === r.turn) return;
      (c.active && t(`لاعب آخر يمسك المؤقت الآن`),
        (c.active = o.id),
        (c.start = i),
        (c.turn = r.turn),
        (o.state = `running`),
        (o.start = i));
    } else
      ((c.active !== o.id || c.turn !== r.turn) && t(`المؤقت لدى لاعب آخر`),
        (c.total += s()),
        (c.lastTurn = r.turn),
        (c.active = null),
        (c.turn = null),
        (o.time = c.total),
        (o.state = `ready`),
        c.total > c.limit &&
          ((o.out = !0),
          (c.ended = !0),
          (c.alert = { id: o.id, name: o.name, time: c.total })));
}
function i(e, t, n, r) {
  let i = n === e.host,
    o = ({ token: e, ...t }) => t,
    s = e.sword;
  return {
    code: t,
    leader: e.leader,
    round: e.round,
    stage: e.stage,
    revision: r,
    now: Date.now(),
    role: i ? `host` : `player`,
    target: i ? (e.target ?? null) : void 0,
    players: i ? a(e).map(o) : void 0,
    player: i ? void 0 : o(e.players.find((e) => e.token === n)),
    sword: i
      ? s
      : {
          active: s.active,
          activeName: e.players.find((e) => e.id === s.active)?.name || ``,
          start:
            s.active === e.players.find((e) => e.token === n)?.id
              ? s.start
              : void 0,
          turn:
            s.active === e.players.find((e) => e.token === n)?.id
              ? s.turn
              : void 0,
          ended: s.ended,
        },
    guess: i ? e.guess : { state: e.guess.state },
  };
}
function a(e) {
  let t = e.players.filter((e) => !e.removed).map((e) => ({ ...e }));
  if (e.stage !== 1 || !Number.isFinite(e.target)) return t;
  let n = t.filter((e) => e.state === `done`);
  for (let t of n)
    t.difference =
      Math.abs(Math.floor(t.time / 10) - Math.round(e.target / 10)) * 10;
  let r = [...new Set(n.map((e) => e.difference))].sort((e, t) => e - t);
  for (let e of n)
    ((e.rank = r.indexOf(e.difference) + 1),
      (e.rankColor =
        e.rank === 1
          ? `first`
          : e.rank === r.length
            ? `last`
            : e.rank === 2
              ? `second`
              : `middle`));
  return t.sort((e, t) => (e.rank ?? 1 / 0) - (t.rank ?? 1 / 0));
}
var o = (e, t = 200) =>
  Response.json(e, { status: t, headers: { "Cache-Control": `no-store` } });
async function s(t) {
  try {
    let a = await t.json(),
      s = e.DB,
      c = Date.now(),
      l = String(a.name || ``)
        .trim()
        .slice(0, 24);
    if (a.action === `create`) {
      if (!l) return o({ error: `اكتب اسم القائد` }, 400);
      let e = Number(a.stage ?? 1);
      if (![1, 2, 3].includes(e)) return o({ error: `اختر نوع اللعبة` }, 400);
      let t = crypto.randomUUID();
      for (let r = 0; r < 8; r++) {
        let r = String(
            1e5 + (crypto.getRandomValues(new Uint32Array(1))[0] % 9e5),
          ),
          a = {
            host: t,
            leader: l,
            round: 1,
            stage: e,
            created: c,
            closed: !1,
            players: [],
            sword: n(),
            guess: { state: `ready`, start: 0, time: 0, turn: null },
          };
        if (
          (
            await s
              .prepare(
                `INSERT OR IGNORE INTO rooms(code,data,revision) VALUES(?,?,0)`,
              )
              .bind(r, JSON.stringify(a))
              .run()
          ).meta.changes
        )
          return o({ code: r, token: t, role: `host`, view: i(a, r, t, 0) });
      }
      return o({ error: `حاول إنشاء الغرفة مرة أخرى` }, 503);
    }
    let u = String(a.code || ``);
    for (let e = 0; e < 12; e++) {
      let e = await s
        .prepare(`SELECT data,revision FROM rooms WHERE code=?`)
        .bind(u)
        .first();
      if (!e)
        return o({ error: `الغرفة غير موجودة. تأكد من الرمز.`, gone: !0 }, 404);
      let t = JSON.parse(e.data),
        n = a.token === t.host,
        d = t.players.find((e) => e.token === a.token);
      if (t.closed || c - t.created > 864e5)
        return o({ error: `انتهت الغرفة. أنشئ غرفة جديدة.`, gone: !0 }, 410);
      if (a.action === `state`)
        return !n && (!d || d.removed)
          ? o({ error: `لست ضمن اللاعبين في هذه الغرفة.`, gone: !0 }, 403)
          : o(i(t, u, a.token, e.revision));
      let f;
      if (a.action === `join`) {
        if (!l) return o({ error: `اكتب اسم اللاعب` }, 400);
        if (t.players.filter((e) => !e.removed).length >= 20)
          return o({ error: `اكتمل العدد: 20 لاعبًا` }, 409);
        if (t.players.some((e) => !e.removed && e.name === l))
          return o({ error: `الاسم مستخدم، أضف لقبًا لاسمك` }, 409);
        let e = crypto.randomUUID();
        (t.players.push({
          id: crypto.randomUUID(),
          token: e,
          name: l,
          state: `ready`,
          start: 0,
          time: 0,
          removed: !1,
          out: !1,
          turn: null,
        }),
          (f = { code: u, token: e, role: `player` }));
      } else r(t, a, c);
      if (
        (
          await s
            .prepare(
              `UPDATE rooms SET data=?,revision=revision+1 WHERE code=? AND revision=?`,
            )
            .bind(JSON.stringify(t), u, e.revision)
            .run()
        ).meta.changes
      )
        return o(
          f
            ? { ...f, view: i(t, u, f.token, e.revision + 1) }
            : [`close`, `leave`].includes(a.action)
              ? { ok: !0 }
              : i(t, u, a.token, e.revision + 1),
        );
    }
    return o({ error: `الغرفة مشغولة، أعد المحاولة` }, 503);
  } catch (e) {
    return e.status
      ? o({ error: e.message }, e.status)
      : (console.error(e),
        o({ error: `تعذر الاتصال بالغرفة، حاول مرة أخرى` }, 500));
  }
}
export { s as POST };
