let e;
export function setDatabase(db) {
  e = { DB: db };
}
function t(e, t = 409) {
  throw Object.assign(Error(e), { status: t });
}
function n(e, n, r) {
  return (
    [`teams`, `solo`].includes(e) || t(`اختر فرقًا أو أفرادًا`, 400),
    (!Number.isInteger(n) || n < 2 || n > (e === `teams` ? 4 : 8)) &&
      t(`اختر العدد الصحيح`, 400),
    e === `teams`
      ? ((r ??= Array(n).fill(1)),
        (!Array.isArray(r) ||
          r.length !== n ||
          r.some((e) => !Number.isInteger(e) || e < 1 || e > 20) ||
          r.reduce((e, t) => e + t, 0) > 20) &&
          t(`حدد عدد لاعبي كل فريق، بإجمالي لا يتجاوز 20`, 400),
        {
          mode: e,
          count: n,
          teams: r.map((e, t) => ({
            id: t,
            name: `الفريق ` + (t + 1),
            color: t,
            capacity: e,
          })),
        })
      : { mode: e, count: n }
  );
}
function r(e) {
  if (
    (e.mode === `teams` &&
      !e.teams &&
      ((e.teams = Array.from({ length: e.count }, (e, t) => ({
        id: t,
        name: `الفريق ` + (t + 1),
        color: t,
        capacity: 1,
      }))),
      e.players.forEach((t, n) => {
        ((t.team = n % e.count), (t.color = t.team));
      })),
    e.mode === `teams` && !e.individualColors)
  ) {
    let t = new Set();
    for (let n of e.players.filter((e) => !e.removed))
      (t.has(n.color) &&
        (n.color = Array.from({ length: 20 }, (e, t) => t).find(
          (e) => !t.has(e),
        )),
        t.add(n.color));
    e.individualColors = !0;
  }
}
function i(e, n, i, a) {
  r(e);
  let o = e.players.filter((e) => !e.removed);
  o.some((e) => e.name === i) && t(`الاسم مستخدم، اختر اسمًا آخر`);
  let s = n.color,
    c;
  if (e.mode === `teams`) {
    let r = e.teams.find((e) => e.id === n.team);
    (r || t(`اختر الفريق`, 400),
      (o.length >= 20 ||
        o.filter((e) => e.team === r.id).length >= r.capacity) &&
        t(`اكتمل عدد لاعبي هذا الفريق`),
      (c = r.id));
  } else
    (o.length >= e.count && t(`اكتمل العدد في الغرفة`),
      (!Number.isInteger(s) || s < 0 || s > 19) && t(`اختر لونًا`, 400),
      o.some((e) => e.color === s) && t(`اللون محجوز`));
  ((!Number.isInteger(s) || s < 0 || s > 19) && t(`اختر لونًا`, 400),
    o.some((e) => e.color === s) && t(`اللون محجوز، اختر لونًا آخر`),
    e.players.push({
      id: a,
      token: n.joinKey,
      name: i,
      color: s,
      team: c,
      removed: !1,
    }));
}
function a(e, i, a) {
  r(e);
  let o = i.token === e.host,
    s = e.players.find((e) => e.token === i.token);
  if (
    [
      `configure`,
      `start`,
      `reset`,
      `close`,
      `kick`,
      `move`,
      `timerStart`,
      `timerStop`,
      `timerReset`,
      `timerMode`,
    ].includes(i.action)
  ) {
    if ((o || t(`هذا الإجراء للقائد فقط`, 403), i.action === `configure`)) {
      let r = n(e.mode, Number(i.count), i.teamSizes),
        a = e.players.filter((e) => !e.removed);
      if (e.mode === `solo`) {
        (r.count < a.length &&
          t(`العدد أقل من اللاعبين الموجودين. استبعد اللاعب أولًا أو زد العدد`),
          (e.count = r.count));
        return;
      }
      r.teams.reduce((e, t) => e + t.capacity, 0) < a.length &&
        t(`المقاعد أقل من اللاعبين الموجودين. زد عدد المقاعد`);
      let o = new Map(),
        s = Array(r.count).fill(0),
        c = [];
      for (let e of a)
        e.team < r.count && s[e.team] < r.teams[e.team].capacity
          ? (o.set(e.id, e.team), s[e.team]++)
          : c.push(e);
      for (let e of c) {
        let t = s.findIndex((e, t) => e < r.teams[t].capacity);
        (o.set(e.id, t), s[t]++);
      }
      ((e.count = r.count), (e.teams = r.teams));
      for (let e of a) e.team = o.get(e.id);
      return;
    }
    if (i.action.startsWith(`timer`)) {
      i.round !== e.round && t(`تم تحديث الجولة. حاول مجددًا`);
      let n = (e.timer ??= { mode: `auto`, elapsed: 0, started: null });
      i.action === `timerMode`
        ? ([`auto`, `manual`].includes(i.mode) || t(`اختر طريقة التشغيل`, 400),
          (n.mode = i.mode))
        : i.action === `timerStart`
          ? n.started === null && (n.started = a)
          : i.action === `timerStop`
            ? n.started !== null &&
              ((n.elapsed += Math.max(0, a - n.started)), (n.started = null))
            : ((n.elapsed = 0), (n.started = null));
      return;
    }
    if (i.action === `move`) {
      e.mode !== `teams` && t(`الغرفة للأفراد`, 400);
      let n = e.players.find((e) => e.id === i.id && !e.removed),
        r = e.teams.find((e) => e.id === i.team);
      if (((!n || !r) && t(`لاعب أو فريق غير موجود`, 400), n.team === r.id))
        return;
      let a = e.teams.find((e) => e.id === n.team);
      (e.players.filter((e) => !e.removed && e.team === r.id).length >=
        r.capacity && (r.capacity++, a.capacity > 1 && a.capacity--),
        (n.team = r.id));
      return;
    }
    if (i.action === `close`) {
      e.closed = !0;
      return;
    }
    if (i.action === `kick`) {
      let t = e.players.find((e) => e.id === i.id);
      t && (t.removed = !0);
      return;
    }
    if (
      (i.round !== e.round && t(`تم تحديث الجولة. حاول مجددًا`),
      i.action === `start` && e.open)
    )
      return;
    (e.players.filter((e) => !e.removed).length < 2 &&
      t(`انتظر انضمام مشاركين على الأقل`),
      i.action === `reset` && e.round++,
      (e.open = !0),
      (e.order = []),
      (e.started = a),
      (e.timer = { mode: e.timer?.mode || `auto`, elapsed: 0, started: null }));
    return;
  }
  if (
    ((!s || s.removed) && t(`لست ضمن المشاركين في الغرفة`, 403),
    i.action === `leave`)
  ) {
    s.removed = !0;
    return;
  }
  if (
    (i.action !== `press` && t(`إجراء غير معروف`, 400),
    i.round !== e.round && t(`بدأت جولة جديدة. اضغط مجددًا`),
    e.open || t(`انتظر بدء الجولة من القائد`),
    !e.order.some((e) => e.id === s.id))
  ) {
    if (!e.order.length) {
      let t = (e.timer ??= { mode: `auto`, elapsed: 0, started: null });
      t.mode === `auto` && t.started === null && (t.started = a);
    }
    e.order.push({
      id: s.id,
      name: s.name,
      color: s.color,
      team: s.team,
      rank: e.order.length + 1,
    });
  }
}
function o(e, t, n, i) {
  r(e);
  let a = n === e.host,
    o = e.players.find((e) => e.token === n);
  return {
    code: t,
    revision: i,
    timer: a ? e.timer || { mode: `auto`, elapsed: 0, started: null } : void 0,
    serverNow: Date.now(),
    role: a ? `host` : `player`,
    leader: e.leader,
    mode: e.mode,
    count: e.count,
    teams: e.teams,
    round: e.round,
    open: e.open,
    players: e.players
      .filter((e) => !e.removed)
      .map(({ id: e, name: t, color: n, team: r }) => ({
        id: e,
        name: t,
        color: n,
        team: r,
      })),
    order: e.order,
    me: a ? null : o?.id,
  };
}
var s = (e, t = 200) =>
  Response.json(e, { status: t, headers: { "Cache-Control": `no-store` } });
async function c(c) {
  try {
    let l = await c.json(),
      u = e.DB,
      d = Date.now(),
      f = String(l.name || ``)
        .trim()
        .slice(0, 24);
    if (l.action === `create`) {
      f || t(`اكتب اسم القائد`, 400);
      let e = n(l.mode, Number(l.count), l.teamSizes),
        r = crypto.randomUUID();
      for (let t = 0; t < 8; t++) {
        let t = String(
            1e5 + (crypto.getRandomValues(new Uint32Array(1))[0] % 9e5),
          ),
          n = {
            ...e,
            host: r,
            leader: f,
            created: d,
            closed: !1,
            round: 1,
            open: !1,
            players: [],
            order: [],
          };
        if (
          (
            await u
              .prepare(
                `INSERT OR IGNORE INTO rooms(code,data,revision) VALUES(?,?,0)`,
              )
              .bind(t, JSON.stringify(n))
              .run()
          ).meta.changes
        )
          return s({ session: { code: t, token: r }, view: o(n, t, r, 0) });
      }
      t(`حاول مرة أخرى`, 503);
    }
    let p = String(l.code || ``);
    /^\d{6}$/.test(p) || t(`رمز الغرفة من 6 أرقام`, 400);
    for (let e = 0; e < 16; e++) {
      let e = await u
        .prepare(`SELECT data,revision FROM rooms WHERE code=?`)
        .bind(p)
        .first();
      if (!e)
        return s({ error: `الغرفة غير موجودة. تحقق من الرمز.`, gone: !0 }, 404);
      let n = JSON.parse(e.data);
      if ((r(n), n.closed || d - n.created > 864e5))
        return s({ error: `انتهت الغرفة`, gone: !0 }, 410);
      if (l.action === `info`)
        return s({
          mode: n.mode,
          count: n.count,
          teams: n.teams?.map((e) => ({
            ...e,
            joined: n.players.filter((t) => !t.removed && t.team === e.id)
              .length,
          })),
          leader: n.leader,
          used: n.players.filter((e) => !e.removed).map((e) => e.color),
        });
      let c = l.token === n.host,
        m = n.players.find((e) => e.token === l.token);
      if (l.action === `state`)
        return !c && (!m || m.removed)
          ? s({ error: `خرجت من الغرفة أو استبعدك القائد`, gone: !0 }, 403)
          : s(o(n, p, l.token, e.revision));
      let h;
      if (l.action === `join`) {
        (f || t(`اكتب اسمك أو اسم الفريق`, 400),
          (typeof l.joinKey != `string` ||
            !/^[-a-zA-Z0-9]{30,50}$/.test(l.joinKey)) &&
            t(`أعد فتح الصفحة`, 400));
        let r = n.players.find((e) => e.token === l.joinKey);
        if (r && !r.removed)
          return s({
            session: { code: p, token: r.token },
            view: o(n, p, r.token, e.revision),
          });
        (r?.removed && t(`أعد فتح صفحة الدخول`, 403),
          i(n, l, f, crypto.randomUUID()),
          (h = { code: p, token: l.joinKey }));
      } else a(n, l, d);
      if (
        (
          await u
            .prepare(
              `UPDATE rooms SET data=?,revision=revision+1 WHERE code=? AND revision=?`,
            )
            .bind(JSON.stringify(n), p, e.revision)
            .run()
        ).meta.changes
      )
        return s(
          h
            ? { session: h, view: o(n, p, h.token, e.revision + 1) }
            : [`close`, `leave`].includes(l.action)
              ? { ok: !0 }
              : o(n, p, l.token, e.revision + 1),
        );
    }
    t(`الغرفة مشغولة؛ أعد المحاولة`, 503);
  } catch (e) {
    return e.status
      ? s({ error: e.message }, e.status)
      : (console.error(e), s({ error: `تعذر الاتصال. حاول مجددًا` }, 500));
  }
}
export { c as POST };
