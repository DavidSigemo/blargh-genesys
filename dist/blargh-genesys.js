var gl = Object.defineProperty;
var ml = (e, t, s) => t in e ? gl(e, t, { enumerable: !0, configurable: !0, writable: !0, value: s }) : e[t] = s;
var tt = (e, t, s) => ml(e, typeof t != "symbol" ? t + "" : t, s);
const Gt = {
  general: [
    { name: "Alchemy", characteristic: "intellect" },
    { name: "Astrocartography", characteristic: "intellect" },
    { name: "Athletics", characteristic: "brawn" },
    { name: "Computers", characteristic: "intellect" },
    { name: "Cool", characteristic: "presence" },
    { name: "Coordination", characteristic: "agility" },
    { name: "Discipline", characteristic: "willpower" },
    { name: "Driving", characteristic: "agility" },
    { name: "Mechanics", characteristic: "intellect" },
    { name: "Medicine", characteristic: "intellect" },
    { name: "Operating", characteristic: "intellect" },
    { name: "Perception", characteristic: "cunning" },
    { name: "Piloting", characteristic: "agility" },
    { name: "Resilience", characteristic: "brawn" },
    { name: "Riding", characteristic: "agility" },
    { name: "Skulduggery", characteristic: "cunning" },
    { name: "Stealth", characteristic: "agility" },
    { name: "Streetwise", characteristic: "cunning" },
    { name: "Survival", characteristic: "cunning" },
    { name: "Vigilance", characteristic: "willpower" }
  ],
  magic: [
    { name: "Arcana", characteristic: "intellect" },
    { name: "Divine", characteristic: "willpower" },
    { name: "Primal", characteristic: "cunning" }
  ],
  combat: [
    { name: "Brawl", characteristic: "brawn" },
    { name: "Gunnery", characteristic: "agility" },
    { name: "Melee", characteristic: "brawn" },
    { name: "Melee (Light)", characteristic: "brawn" },
    { name: "Melee (Heavy)", characteristic: "brawn" },
    { name: "Ranged", characteristic: "agility" },
    { name: "Ranged (Heavy)", characteristic: "agility" },
    { name: "Ranged (Light)", characteristic: "agility" }
  ],
  social: [
    { name: "Charm", characteristic: "presence" },
    { name: "Coercion", characteristic: "willpower" },
    { name: "Deception", characteristic: "cunning" },
    { name: "Leadership", characteristic: "presence" },
    { name: "Negotiation", characteristic: "presence" }
  ]
}, yl = [
  { name: "Knowledge", characteristic: "intellect" }
];
function qt(e) {
  const t = foundry.data.fields, s = {};
  return e.forEach((i) => {
    s[i.name.toLowerCase().replace(/\s+/g, "-")] = new t.SchemaField({
      name: new t.StringField({ initial: i.name }),
      characteristic: new t.StringField({ initial: i.characteristic }),
      rank: new t.NumberField({ initial: 0, min: 0, max: 5 }),
      career: new t.BooleanField({ initial: !1 })
    });
  }), new t.SchemaField(s);
}
function bl() {
  const e = foundry.data.fields;
  return new e.ObjectField({
    initial: {}
  });
}
function vl(e) {
  const t = foundry.data.fields, s = {};
  return e.forEach((i, n) => {
    const l = `custom-knowledge-${n + 1}`;
    s[l] = {
      name: i.name,
      characteristic: i.characteristic,
      rank: 0,
      career: !1
    };
  }), new t.ObjectField({
    initial: s
  });
}
class _l extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const t = foundry.data.fields;
    return {
      // Character Info
      species: new t.StringField({ initial: "" }),
      career: new t.StringField({ initial: "" }),
      // Defense & Health
      soakValue: new t.NumberField({ initial: 0, min: 0 }),
      wounds: new t.SchemaField({
        threshold: new t.NumberField({ initial: 0, min: 0 }),
        current: new t.NumberField({ initial: 0, min: 0 })
      }),
      strain: new t.SchemaField({
        threshold: new t.NumberField({ initial: 0, min: 0 }),
        current: new t.NumberField({ initial: 0, min: 0 })
      }),
      defense: new t.SchemaField({
        ranged: new t.NumberField({ initial: 0, min: 0 }),
        melee: new t.NumberField({ initial: 0, min: 0 })
      }),
      // Characteristics
      characteristics: new t.SchemaField({
        brawn: new t.NumberField({ initial: 2, min: 1, max: 5 }),
        agility: new t.NumberField({ initial: 2, min: 1, max: 5 }),
        intellect: new t.NumberField({ initial: 2, min: 1, max: 5 }),
        cunning: new t.NumberField({ initial: 2, min: 1, max: 5 }),
        willpower: new t.NumberField({ initial: 2, min: 1, max: 5 }),
        presence: new t.NumberField({ initial: 2, min: 1, max: 5 })
      }),
      // Skills
      skills: new t.SchemaField({
        general: qt(Gt.general),
        magic: qt(Gt.magic),
        combat: qt(Gt.combat),
        social: qt(Gt.social),
        customKnowledge: vl(yl),
        custom: bl()
      })
    };
  }
}
/**
* @vue/shared v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Zs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const B = {}, lt = [], Ee = () => {
}, ln = () => !1, gs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ms = (e) => e.startsWith("onUpdate:"), te = Object.assign, ei = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, xl = Object.prototype.hasOwnProperty, P = (e, t) => xl.call(e, t), T = Array.isArray, Ye = (e) => gt(e) === "[object Map]", rs = (e) => gt(e) === "[object Set]", wi = (e) => gt(e) === "[object Date]", E = (e) => typeof e == "function", J = (e) => typeof e == "string", Me = (e) => typeof e == "symbol", $ = (e) => e !== null && typeof e == "object", rn = (e) => ($(e) || E(e)) && E(e.then) && E(e.catch), on = Object.prototype.toString, gt = (e) => on.call(e), Sl = (e) => gt(e).slice(8, -1), cn = (e) => gt(e) === "[object Object]", ti = (e) => J(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, wt = /* @__PURE__ */ Zs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), wl = 1e4, ys = (e) => {
  let t = /* @__PURE__ */ Object.create(null), s = 0;
  return (i) => {
    const n = t[i];
    return n !== void 0 ? n : (++s > wl && (t = /* @__PURE__ */ Object.create(null), s = 1), t[i] = e(i));
  };
}, Cl = /-\w/g, ue = /* @__PURE__ */ ys((e) => e.replace(Cl, (t) => t.slice(1).toUpperCase())), kl = /\B([A-Z])/g, ct = /* @__PURE__ */ ys(
  (e) => e.replace(kl, "-$1").toLowerCase()
), bs = /* @__PURE__ */ ys((e) => e.charAt(0).toUpperCase() + e.slice(1)), Rs = /* @__PURE__ */ ys((e) => e ? `on${bs(e)}` : ""), Ue = (e, t) => !Object.is(e, t), is = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, an = (e, t, s, i = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: i,
    value: s
  });
}, si = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Ci;
const vs = () => Ci || (Ci = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function ii(e) {
  if (T(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const i = e[s], n = J(i) ? Tl(i) : ii(i);
      if (n)
        for (const l in n)
          t[l] = n[l];
    }
    return t;
  } else if (J(e) || $(e))
    return e;
}
const Dl = /;(?![^(]*\))/g, Al = /:([^]+)/, Rl = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Tl(e) {
  const t = {};
  return e.replace(Rl, (s) => s.startsWith("/*") ? "" : s).split(Dl).forEach((s) => {
    if (s) {
      const i = s.split(Al);
      i.length > 1 && (t[i[0].trim()] = i[1].trim());
    }
  }), t;
}
function Ot(e) {
  let t = "";
  if (J(e))
    t = e;
  else if (T(e))
    for (let s = 0; s < e.length; s++) {
      const i = Ot(e[s]);
      i && (t += i + " ");
    }
  else if ($(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const Fl = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Ol = /* @__PURE__ */ Zs(Fl);
function un(e) {
  return !!e || e === "";
}
function El(e, t, s) {
  if (e.length !== t.length) return !1;
  let i = !0;
  for (let n = 0; i && n < e.length; n++)
    i = _s(e[n], t[n], s);
  return i;
}
function ki(e, t, s) {
  if (e.size !== t.size) return !1;
  const i = Array.from(t), n = new Uint8Array(i.length);
  for (const l of e) {
    let r = -1;
    for (let o = 0; o < i.length; o++)
      if (!n[o] && _s(l, i[o], s)) {
        r = o;
        break;
      }
    if (r < 0) return !1;
    n[r] = 1;
  }
  return !0;
}
function Ml(e, t, s) {
  let i = Ye(e), n = Ye(t);
  if (i || n || (i = rs(e), n = rs(t), i || n))
    return i && n ? ki(e, t, s) : !1;
  const l = Object.keys(e).length, r = Object.keys(t).length;
  if (l !== r)
    return !1;
  for (const o in e) {
    const c = P(e, o), d = P(t, o);
    if (c && !d || !c && d || !_s(e[o], t[o], s))
      return !1;
  }
  return Ai(e) === Ai(t);
}
function Di(e, t, s, i) {
  s || (s = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [n, l] = s;
  if (n.has(e) || l.has(t))
    return n.get(e) === t && l.get(t) === e;
  n.set(e, t), l.set(t, e);
  const r = i(e, t, s);
  return n.delete(e), l.delete(t), r;
}
function _s(e, t, s) {
  if (e === t) return !0;
  let i = wi(e), n = wi(t);
  return i || n ? i && n ? e.getTime() === t.getTime() : !1 : (i = Me(e), n = Me(t), i || n ? e === t : (i = T(e), n = T(t), i || n ? i && n ? Di(e, t, s, El) : !1 : (i = $(e), n = $(t), i || n ? !i || !n ? !1 : Di(e, t, s, Ml) : String(e) === String(t))));
}
function Ai(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? gt(e) : String(e);
}
const fn = (e) => !!(e && e.__v_isRef === !0), me = (e) => J(e) ? e : e == null ? "" : T(e) || $(e) && (e.toString === on || !E(e.toString)) ? fn(e) ? me(e.value) : JSON.stringify(e, dn, 2) : String(e), dn = (e, t) => fn(t) ? dn(e, t.value) : Ye(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [i, n], l) => (s[Ts(i, l) + " =>"] = n, s),
    {}
  )
} : rs(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => Ts(s))
} : Me(t) ? Ts(t) : $(t) && !T(t) && !cn(t) ? String(t) : t, Ts = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Me(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
/**
* @vue/reactivity v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ie;
class Pl {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && ie && (ie.active ? (this.parent = ie, this.index = (ie.scopes || (ie.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, s;
      if (this.scopes) {
        const i = this.scopes.slice();
        for (t = 0, s = i.length; t < s; t++)
          i[t].pause();
      }
      for (t = 0, s = this.effects.length; t < s; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, s;
      if (this.scopes) {
        const n = this.scopes.slice();
        for (t = 0, s = n.length; t < s; t++)
          n[t].resume();
      }
      const i = this.effects.slice();
      for (t = 0, s = i.length; t < s; t++)
        i[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const s = ie;
      try {
        return ie = this, t();
      } finally {
        ie = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = ie, ie = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (ie === this)
        ie = this.prevScope;
      else {
        let t = ie;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let s, i;
      for (s = 0, i = this.effects.length; s < i; s++)
        this.effects[s].stop();
      for (this.effects.length = 0, s = 0, i = this.cleanups.length; s < i; s++)
        this.cleanups[s]();
      if (this.cleanups.length = 0, this.scopes) {
        const n = this.scopes.slice();
        for (s = 0, i = n.length; s < i; s++)
          n[s].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const n = this.parent.scopes.pop();
        n && n !== this && (this.parent.scopes[this.index] = n, n.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Il() {
  return ie;
}
let z;
const Fs = /* @__PURE__ */ new WeakSet();
class hn {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, ie && (ie.active ? ie.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Fs.has(this) && (Fs.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || gn(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ri(this), mn(this);
    const t = z, s = _e;
    z = this, _e = !0;
    try {
      return this.fn();
    } finally {
      yn(this), z = t, _e = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ri(t);
      this.deps = this.depsTail = void 0, Ri(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Fs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Vs(this) && this.run();
  }
  get dirty() {
    return Vs(this);
  }
}
let pn = 0, Ct, kt;
function gn(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = kt, kt = e;
    return;
  }
  e.next = Ct, Ct = e;
}
function ni() {
  pn++;
}
function li() {
  if (--pn > 0)
    return;
  if (kt) {
    let t = kt;
    for (kt = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; Ct; ) {
    let t = Ct;
    for (Ct = void 0; t; ) {
      const s = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (i) {
          e || (e = i);
        }
      t = s;
    }
  }
  if (e) throw e;
}
function mn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function yn(e) {
  let t, s = e.depsTail, i = s;
  for (; i; ) {
    const n = i.prevDep;
    i.version === -1 ? (i === s && (s = n), ri(i), Nl(i)) : t = i, i.dep.activeLink = i.prevActiveLink, i.prevActiveLink = void 0, i = n;
  }
  e.deps = t, e.depsTail = s;
}
function Vs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (bn(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function bn(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Et) || (e.globalVersion = Et, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Vs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = z, i = _e;
  z = e, _e = !0;
  try {
    mn(e);
    const n = e.fn(e._value);
    (t.version === 0 || Ue(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
  } catch (n) {
    throw t.version++, n;
  } finally {
    z = s, _e = i, yn(e), e.flags &= -3;
  }
}
function ri(e, t = !1) {
  const { dep: s, prevSub: i, nextSub: n } = e;
  if (i && (i.nextSub = n, e.prevSub = void 0), n && (n.prevSub = i, e.nextSub = void 0), s.subs === e && (s.subs = i, !i && s.computed)) {
    s.computed.flags &= -5;
    for (let l = s.computed.deps; l; l = l.nextDep)
      ri(l, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function Nl(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let _e = !0;
const vn = [];
function Pe() {
  vn.push(_e), _e = !1;
}
function Ie() {
  const e = vn.pop();
  _e = e === void 0 ? !0 : e;
}
function Ri(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = z;
    z = void 0;
    try {
      t();
    } finally {
      z = s;
    }
  }
}
let Et = 0;
class $l {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class _n {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!z || !_e || z === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== z)
      s = this.activeLink = new $l(z, this), z.deps ? (s.prevDep = z.depsTail, z.depsTail.nextDep = s, z.depsTail = s) : z.deps = z.depsTail = s, xn(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const i = s.nextDep;
      i.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = i), s.prevDep = z.depsTail, s.nextDep = void 0, z.depsTail.nextDep = s, z.depsTail = s, z.deps === s && (z.deps = i);
    }
    return s;
  }
  trigger(t) {
    this.version++, Et++, this.notify(t);
  }
  notify(t) {
    ni();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      li();
    }
  }
}
function xn(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let i = t.deps; i; i = i.nextDep)
        xn(i);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const Ks = /* @__PURE__ */ new WeakMap(), rt = /* @__PURE__ */ Symbol(
  ""
), Bs = /* @__PURE__ */ Symbol(
  ""
), Mt = /* @__PURE__ */ Symbol(
  ""
);
function ne(e, t, s) {
  if (_e && z) {
    let i = Ks.get(e);
    i || Ks.set(e, i = /* @__PURE__ */ new Map());
    let n = i.get(s);
    n || (i.set(s, n = new _n()), n.map = i, n.key = s), n.track();
  }
}
function Ve(e, t, s, i, n, l) {
  const r = Ks.get(e);
  if (!r) {
    Et++;
    return;
  }
  const o = (c) => {
    c && c.trigger();
  };
  if (ni(), t === "clear")
    r.forEach(o);
  else {
    const c = T(e), d = c && ti(s);
    if (c && s === "length") {
      const f = Number(i);
      r.forEach((g, b) => {
        (b === "length" || b === Mt || !Me(b) && b >= f) && o(g);
      });
    } else
      switch ((s !== void 0 || r.has(void 0)) && o(r.get(s)), d && o(r.get(Mt)), t) {
        case "add":
          c ? d && o(r.get("length")) : (o(r.get(rt)), Ye(e) && o(r.get(Bs)));
          break;
        case "delete":
          c || (o(r.get(rt)), Ye(e) && o(r.get(Bs)));
          break;
        case "set":
          Ye(e) && o(r.get(rt));
          break;
      }
  }
  li();
}
function at(e) {
  const t = /* @__PURE__ */ V(e);
  return t === e || (ne(t, "iterate", Mt), /* @__PURE__ */ xe(e)) ? t : /* @__PURE__ */ Be(e) ? /* @__PURE__ */ Je(e) ? t.map((s) => Xe(Ne(s))) : t.map(Xe) : t.map(Ne);
}
function xs(e) {
  return ne(e = /* @__PURE__ */ V(e), "iterate", Mt), e;
}
function Te(e, t) {
  return /* @__PURE__ */ Be(e) ? Xe(/* @__PURE__ */ Je(e) ? Ne(t) : t) : Ne(t);
}
const jl = {
  __proto__: null,
  [Symbol.iterator]() {
    return Os(this, Symbol.iterator, (e) => Te(this, e));
  },
  concat(...e) {
    return at(this).concat(
      ...e.map((t) => T(t) ? at(t) : t)
    );
  },
  entries() {
    return Os(this, "entries", (e) => (e[1] = Te(this, e[1]), e));
  },
  every(e, t) {
    return je(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return je(
      this,
      "filter",
      e,
      t,
      (s) => s.map((i) => Te(this, i)),
      arguments
    );
  },
  find(e, t) {
    return je(
      this,
      "find",
      e,
      t,
      (s) => Te(this, s),
      arguments
    );
  },
  findIndex(e, t) {
    return je(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return je(
      this,
      "findLast",
      e,
      t,
      (s) => Te(this, s),
      arguments
    );
  },
  findLastIndex(e, t) {
    return je(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return je(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Es(this, "includes", e);
  },
  indexOf(...e) {
    return Es(this, "indexOf", e);
  },
  join(e) {
    return at(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Es(this, "lastIndexOf", e);
  },
  map(e, t) {
    return je(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return vt(this, "pop");
  },
  push(...e) {
    return vt(this, "push", e);
  },
  reduce(e, ...t) {
    return Fi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Fi(this, "reduceRight", e, t);
  },
  shift() {
    return vt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return je(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return vt(this, "splice", e);
  },
  toReversed() {
    return at(this).toReversed();
  },
  toSorted(e) {
    return at(this).toSorted(e);
  },
  toSpliced(...e) {
    return at(this).toSpliced(...e);
  },
  unshift(...e) {
    return vt(this, "unshift", e);
  },
  values() {
    return Os(this, "values", (e) => Te(this, e));
  }
};
function Os(e, t, s) {
  const i = xs(e), n = i[t], l = n.call(i);
  if (i !== e && !/* @__PURE__ */ xe(e)) {
    if (l[Symbol.toStringTag] === "Array Iterator") {
      const r = Object.create(Object.getPrototypeOf(l));
      return r.next = () => Ti(l.next(), s), n !== Sn[t] && Object.defineProperties(r, {
        return: {
          get() {
            const o = l.return;
            return typeof o == "function" ? o.bind(l) : o;
          }
        },
        throw: {
          get() {
            const o = l.throw;
            return typeof o == "function" ? o.bind(l) : o;
          }
        }
      }), r;
    }
    l._next = l.next, l.next = () => Ti(l._next(), s);
  }
  return l;
}
function Ti(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Sn = Array.prototype;
function je(e, t, s, i, n, l) {
  const r = xs(e), o = r !== e && !/* @__PURE__ */ xe(e), c = r[t];
  if (c !== Sn[t]) {
    const g = c.apply(e, l);
    return o ? Ne(g) : g;
  }
  let d = s;
  r !== e && (o ? d = function(g, b) {
    return s.call(this, Te(e, g), b, e);
  } : s.length > 2 && (d = function(g, b) {
    return s.call(this, g, b, e);
  }));
  const f = c.call(r, d, i);
  return o && n ? n(f) : f;
}
function Fi(e, t, s, i) {
  const n = xs(e), l = n !== e && !/* @__PURE__ */ xe(e);
  let r = s, o = !1;
  n !== e && (l ? (o = i.length === 0, r = function(d, f, g) {
    return o && (o = !1, d = Te(e, d)), s.call(this, d, Te(e, f), g, e);
  }) : s.length > 3 && (r = function(d, f, g) {
    return s.call(this, d, f, g, e);
  }));
  const c = n[t](r, ...i);
  return o ? Te(e, c) : c;
}
function Es(e, t, s) {
  const i = /* @__PURE__ */ V(e);
  ne(i, "iterate", Mt);
  const n = i[t](...s);
  return (n === -1 || n === !1) && /* @__PURE__ */ ui(s[0]) ? (s[0] = /* @__PURE__ */ V(s[0]), i[t](...s)) : n;
}
function vt(e, t, s = []) {
  Pe(), ni();
  const i = (/* @__PURE__ */ V(e))[t].apply(e, s);
  return li(), Ie(), i;
}
const Ll = /* @__PURE__ */ Zs("__proto__,__v_isRef,__isVue"), wn = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Me)
);
function Hl(e) {
  Me(e) || (e = String(e));
  const t = /* @__PURE__ */ V(this);
  return ne(t, "has", e), t.hasOwnProperty(e);
}
class Cn {
  constructor(t = !1, s = !1) {
    this._isReadonly = t, this._isShallow = s;
  }
  get(t, s, i) {
    if (s === "__v_skip") return t.__v_skip;
    const n = this._isReadonly, l = this._isShallow;
    if (s === "__v_isReactive")
      return !n;
    if (s === "__v_isReadonly")
      return n;
    if (s === "__v_isShallow")
      return l;
    if (s === "__v_raw")
      return i === (n ? l ? Jl : Rn : l ? An : Dn).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(i) ? t : void 0;
    const r = T(t);
    if (!n) {
      let c;
      if (r && (c = jl[s]))
        return c;
      if (s === "hasOwnProperty")
        return Hl;
    }
    const o = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ fe(t) ? t : i
    );
    if ((Me(s) ? wn.has(s) : Ll(s)) || (n || ne(t, "get", s), l))
      return o;
    if (/* @__PURE__ */ fe(o)) {
      const c = r && ti(s) ? o : o.value;
      return n && $(c) ? /* @__PURE__ */ zs(c) : c;
    }
    return $(o) ? n ? /* @__PURE__ */ zs(o) : /* @__PURE__ */ ci(o) : o;
  }
}
class kn extends Cn {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, i, n) {
    let l = t[s];
    const r = T(t) && ti(s);
    if (!this._isShallow) {
      const d = /* @__PURE__ */ Be(l);
      if (!/* @__PURE__ */ xe(i) && !/* @__PURE__ */ Be(i) && (l = /* @__PURE__ */ V(l), i = /* @__PURE__ */ V(i)), !r && /* @__PURE__ */ fe(l) && !/* @__PURE__ */ fe(i))
        return d || (l.value = i), !0;
    }
    const o = r ? Number(s) < t.length : P(t, s), c = Reflect.set(
      t,
      s,
      i,
      /* @__PURE__ */ fe(t) ? t : n
    );
    return t === /* @__PURE__ */ V(n) && c && (o ? Ue(i, l) && Ve(t, "set", s, i) : Ve(t, "add", s, i)), c;
  }
  deleteProperty(t, s) {
    const i = P(t, s);
    t[s];
    const n = Reflect.deleteProperty(t, s);
    return n && i && Ve(t, "delete", s, void 0), n;
  }
  has(t, s) {
    const i = Reflect.has(t, s);
    return (!Me(s) || !wn.has(s)) && ne(t, "has", s), i;
  }
  ownKeys(t) {
    return ne(
      t,
      "iterate",
      T(t) ? "length" : rt
    ), Reflect.ownKeys(t);
  }
}
class Ul extends Cn {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, s) {
    return !0;
  }
  deleteProperty(t, s) {
    return !0;
  }
}
const Vl = /* @__PURE__ */ new kn(), Kl = /* @__PURE__ */ new Ul(), Bl = /* @__PURE__ */ new kn(!0);
const Ws = (e) => e, Yt = (e) => Reflect.getPrototypeOf(e);
function Wl(e, t, s) {
  return function(...i) {
    const n = this.__v_raw, l = /* @__PURE__ */ V(n), r = Ye(l), o = e === "entries" || e === Symbol.iterator && r, c = e === "keys" && r, d = n[e](...i), f = s ? Ws : t ? Xe : Ne;
    return !t && ne(
      l,
      "iterate",
      c ? Bs : rt
    ), te(
      // inheriting all iterator properties
      Object.create(d),
      {
        // iterator protocol
        next() {
          const { value: g, done: b } = d.next();
          return b ? { value: g, done: b } : {
            value: o ? [f(g[0]), f(g[1])] : f(g),
            done: b
          };
        }
      }
    );
  };
}
function Jt(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function zl(e, t) {
  const s = {
    get(n) {
      const l = this.__v_raw, r = /* @__PURE__ */ V(l), o = /* @__PURE__ */ V(n);
      e || (Ue(n, o) && ne(r, "get", n), ne(r, "get", o));
      const { has: c } = Yt(r), d = t ? Ws : e ? Xe : Ne;
      if (c.call(r, n))
        return d(l.get(n));
      if (c.call(r, o))
        return d(l.get(o));
      l !== r && l.get(n);
    },
    get size() {
      const n = this.__v_raw;
      return !e && ne(/* @__PURE__ */ V(n), "iterate", rt), n.size;
    },
    has(n) {
      const l = this.__v_raw, r = /* @__PURE__ */ V(l), o = /* @__PURE__ */ V(n);
      return e || (Ue(n, o) && ne(r, "has", n), ne(r, "has", o)), n === o ? l.has(n) : l.has(n) || l.has(o);
    },
    forEach(n, l) {
      const r = this, o = r.__v_raw, c = /* @__PURE__ */ V(o), d = t ? Ws : e ? Xe : Ne;
      return !e && ne(c, "iterate", rt), o.forEach((f, g) => n.call(l, d(f), d(g), r));
    }
  };
  return te(
    s,
    e ? {
      add: Jt("add"),
      set: Jt("set"),
      delete: Jt("delete"),
      clear: Jt("clear")
    } : {
      add(n) {
        const l = /* @__PURE__ */ V(this), r = Yt(l), o = /* @__PURE__ */ V(n), c = !t && !/* @__PURE__ */ xe(n) && !/* @__PURE__ */ Be(n) ? o : n;
        return r.has.call(l, c) || Ue(n, c) && r.has.call(l, n) || Ue(o, c) && r.has.call(l, o) || (l.add(c), Ve(l, "add", c, c)), this;
      },
      set(n, l) {
        !t && !/* @__PURE__ */ xe(l) && !/* @__PURE__ */ Be(l) && (l = /* @__PURE__ */ V(l));
        const r = /* @__PURE__ */ V(this), { has: o, get: c } = Yt(r);
        let d = o.call(r, n);
        d || (n = /* @__PURE__ */ V(n), d = o.call(r, n));
        const f = c.call(r, n);
        return r.set(n, l), d ? Ue(l, f) && Ve(r, "set", n, l) : Ve(r, "add", n, l), this;
      },
      delete(n) {
        const l = /* @__PURE__ */ V(this), { has: r, get: o } = Yt(l);
        let c = r.call(l, n);
        c || (n = /* @__PURE__ */ V(n), c = r.call(l, n)), o && o.call(l, n);
        const d = l.delete(n);
        return c && Ve(l, "delete", n, void 0), d;
      },
      clear() {
        const n = /* @__PURE__ */ V(this), l = n.size !== 0, r = n.clear();
        return l && Ve(
          n,
          "clear",
          void 0,
          void 0
        ), r;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((n) => {
    s[n] = Wl(n, e, t);
  }), s;
}
function oi(e, t) {
  const s = zl(e, t);
  return (i, n, l) => n === "__v_isReactive" ? !e : n === "__v_isReadonly" ? e : n === "__v_isShallow" ? t : n === "__v_raw" ? i : Reflect.get(
    P(s, n) && n in i ? s : i,
    n,
    l
  );
}
const Gl = {
  get: /* @__PURE__ */ oi(!1, !1)
}, ql = {
  get: /* @__PURE__ */ oi(!1, !0)
}, Yl = {
  get: /* @__PURE__ */ oi(!0, !1)
};
const Dn = /* @__PURE__ */ new WeakMap(), An = /* @__PURE__ */ new WeakMap(), Rn = /* @__PURE__ */ new WeakMap(), Jl = /* @__PURE__ */ new WeakMap();
function Xl(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function ci(e) {
  return /* @__PURE__ */ Be(e) ? e : ai(
    e,
    !1,
    Vl,
    Gl,
    Dn
  );
}
// @__NO_SIDE_EFFECTS__
function Ql(e) {
  return ai(
    e,
    !1,
    Bl,
    ql,
    An
  );
}
// @__NO_SIDE_EFFECTS__
function zs(e) {
  return ai(
    e,
    !0,
    Kl,
    Yl,
    Rn
  );
}
function ai(e, t, s, i, n) {
  if (!$(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const l = n.get(e);
  if (l)
    return l;
  const r = Xl(Sl(e));
  if (r === 0)
    return e;
  const o = new Proxy(
    e,
    r === 2 ? i : s
  );
  return n.set(e, o), o;
}
// @__NO_SIDE_EFFECTS__
function Je(e) {
  return /* @__PURE__ */ Be(e) ? /* @__PURE__ */ Je(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Be(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function xe(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function ui(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function V(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ V(t) : e;
}
function Zl(e) {
  return !P(e, "__v_skip") && Object.isExtensible(e) && an(e, "__v_skip", !0), e;
}
const Ne = (e) => $(e) ? /* @__PURE__ */ ci(e) : e, Xe = (e) => $(e) ? /* @__PURE__ */ zs(e) : e;
// @__NO_SIDE_EFFECTS__
function fe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function er(e) {
  return /* @__PURE__ */ fe(e) ? e.value : e;
}
const tr = {
  get: (e, t, s) => t === "__v_raw" ? e : er(Reflect.get(e, t, s)),
  set: (e, t, s, i) => {
    const n = e[t];
    return /* @__PURE__ */ fe(n) && !/* @__PURE__ */ fe(s) ? (n.value = s, !0) : Reflect.set(e, t, s, i);
  }
};
function Tn(e) {
  return /* @__PURE__ */ Je(e) ? e : new Proxy(e, tr);
}
class sr {
  constructor(t, s, i) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new _n(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Et - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = i;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    z !== this)
      return gn(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return bn(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function ir(e, t, s = !1) {
  let i, n;
  return E(e) ? i = e : (i = e.get, n = e.set), new sr(i, n, s);
}
const Xt = {}, os = /* @__PURE__ */ new WeakMap();
let nt;
function nr(e, t = !1, s = nt) {
  if (s) {
    let i = os.get(s);
    i || os.set(s, i = []), i.push(e);
  }
}
function lr(e, t, s = B) {
  const { immediate: i, deep: n, once: l, scheduler: r, augmentJob: o, call: c } = s, d = (R) => n ? R : /* @__PURE__ */ xe(R) || n === !1 || n === 0 ? Ke(R, 1) : Ke(R);
  let f, g, b, k, j = !1, O = !1;
  if (/* @__PURE__ */ fe(e) ? (g = () => e.value, j = /* @__PURE__ */ xe(e)) : /* @__PURE__ */ Je(e) ? (g = () => d(e), j = !0) : T(e) ? (O = !0, j = e.some((R) => /* @__PURE__ */ Je(R) || /* @__PURE__ */ xe(R)), g = () => e.map((R) => {
    if (/* @__PURE__ */ fe(R))
      return R.value;
    if (/* @__PURE__ */ Je(R))
      return d(R);
    if (E(R))
      return c ? c(R, 2) : R();
  })) : E(e) ? t ? g = c ? () => c(e, 2) : e : g = () => {
    if (b) {
      Pe();
      try {
        b();
      } finally {
        Ie();
      }
    }
    const R = nt;
    nt = f;
    try {
      return c ? c(e, 3, [k]) : e(k);
    } finally {
      nt = R;
    }
  } : g = Ee, t && n) {
    const R = g, Z = n === !0 ? 1 / 0 : n;
    g = () => Ke(R(), Z);
  }
  const X = Il(), G = () => {
    f.stop(), X && X.active && ei(X.effects, f);
  };
  if (l && t) {
    const R = t;
    t = (...Z) => {
      try {
        return R(...Z);
      } finally {
        G();
      }
    };
  }
  let I = O ? new Array(e.length).fill(Xt) : Xt;
  const L = (R) => {
    if (!(!(f.flags & 1) || !f.dirty && !R))
      if (t) {
        const Z = f.run();
        if (R || n || j || (O ? Z.some((ze, Ce) => Ue(ze, I[Ce])) : Ue(Z, I))) {
          const ze = nt;
          Pe();
          try {
            b && b(), nt = f;
            const Ce = [
              Z,
              // pass undefined as the old value when it's changed for the first time
              I === Xt ? void 0 : O && I[0] === Xt ? [] : I,
              k
            ];
            I = Z, c ? c(t, 3, Ce) : (
              // @ts-expect-error
              t(...Ce)
            );
          } finally {
            nt = ze, Ie();
          }
        }
      } else
        f.run();
  };
  return o && o(L), f = new hn(g), f.scheduler = r ? () => r(L, !1) : L, k = (R) => nr(R, !1, f), b = f.onStop = () => {
    const R = os.get(f);
    if (R) {
      if (c)
        c(R, 4);
      else
        for (const Z of R) Z();
      os.delete(f);
    }
  }, t ? i ? L(!0) : I = f.run() : r ? r(L.bind(null, !0), !0) : f.run(), G.pause = f.pause.bind(f), G.resume = f.resume.bind(f), G.stop = G, G;
}
function Ke(e, t = 1 / 0, s) {
  if (t <= 0 || !$(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, /* @__PURE__ */ fe(e))
    Ke(e.value, t, s);
  else if (T(e))
    for (let i = 0; i < e.length; i++)
      Ke(e[i], t, s);
  else if (rs(e) || Ye(e))
    e.forEach((i) => {
      Ke(i, t, s);
    });
  else if (cn(e)) {
    for (const i in e)
      Ke(e[i], t, s);
    for (const i of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, i) && Ke(e[i], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Ht(e, t, s, i) {
  try {
    return i ? e(...i) : e();
  } catch (n) {
    Ss(n, t, s);
  }
}
function Se(e, t, s, i) {
  if (E(e)) {
    const n = Ht(e, t, s, i);
    return n && rn(n) && n.catch((l) => {
      Ss(l, t, s, void 0, !0);
    }), n;
  }
  if (T(e)) {
    const n = [];
    for (let l = 0; l < e.length; l++)
      n.push(Se(e[l], t, s, i));
    return n;
  }
}
function Ss(e, t, s, i = !0, n = !1) {
  const l = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: o } = t && t.appContext.config || B;
  if (t) {
    let c = t.parent;
    const d = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; c; ) {
      const g = c.ec;
      if (g && !c.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!n || c.scope.active)) {
        for (let b = 0; b < g.length; b++)
          if (g[b](e, d, f) === !1)
            return;
      }
      c = c.parent;
    }
    if (r) {
      Pe(), Ht(r, null, 10, [
        e,
        d,
        f
      ]), Ie();
      return;
    }
  }
  rr(e, s, l, i, o);
}
function rr(e, t, s, i = !0, n = !1) {
  if (n)
    throw e;
  console.error(e);
}
const ae = [];
let ve = -1;
const Fe = [];
let qe = null, ft = 0;
const Fn = /* @__PURE__ */ Promise.resolve();
let cs = null;
function or(e) {
  const t = cs || Fn;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function cr(e) {
  let t = ve + 1, s = ae.length;
  for (; t < s; ) {
    const i = t + s >>> 1, n = ae[i], l = Pt(n);
    l < e || l === e && n.flags & 2 ? t = i + 1 : s = i;
  }
  return t;
}
function fi(e) {
  if (!(e.flags & 1)) {
    const t = Pt(e), s = ae[ae.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Pt(s) ? ae.push(e) : ae.splice(cr(t), 0, e), e.flags |= 1, On();
  }
}
function On() {
  cs || (cs = Fn.then(Pn));
}
function ar(e) {
  if (!T(e))
    qe && e.id === -1 ? qe.splice(ft + 1, 0, e) : e.flags & 1 || (Fe.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Fe.push(e[t]);
  On();
}
function En(e, t, s, i = ve + 1) {
  for (; i < ae.length; i++) {
    const n = ae[i];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t))
        continue;
      ae.splice(i, 1), i = e ? i - 1 : ve, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function Mn(e, t, s = 0) {
  if (Fe.length) {
    let i = Fe, n = 0;
    if (t) {
      i = [];
      for (let r = 0; r < Fe.length; r++) {
        const o = Fe[r];
        (o.i !== void 0 ? !o.i || o.i.uid < s : t.has(o)) ? Fe[n++] = o : i.push(o);
      }
    }
    const l = [...new Set(i)].sort((r, o) => Pt(r) - Pt(o));
    if (Fe.length = n, qe) {
      for (let r = 0; r < l.length; r++)
        qe.push(l[r]);
      return;
    }
    for (qe = l, ft = 0; ft < qe.length; ft++) {
      const r = qe[ft];
      r.flags & 4 && (r.flags &= -2), r.flags & 8 || r(), r.flags &= -2;
    }
    qe = null, ft = 0;
  }
}
let Ms = !1;
function ur(e, t) {
  if (Ms) {
    e();
    return;
  }
  const s = t === void 0 ? void 0 : new Set(Fe);
  e(), Ms = !0;
  try {
    En(void 0, t), Mn(void 0, s, t);
  } finally {
    Ms = !1;
  }
}
const Pt = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Pn(e) {
  try {
    for (ve = 0; ve < ae.length; ve++) {
      const t = ae[ve];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Ht(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; ve < ae.length; ve++) {
      const t = ae[ve];
      t && (t.flags &= -2);
    }
    ve = -1, ae.length = 0, Mn(), cs = null, (ae.length || Fe.length) && Pn();
  }
}
let he = null, In = null;
function as(e) {
  const t = he;
  return he = e, In = e && e.type.__scopeId || null, t;
}
function fr(e, t = he, s) {
  if (!t || e._n)
    return e;
  const i = (...n) => {
    i._d && ds(-1);
    const l = as(t), r = ot.length;
    let o;
    try {
      o = e(...n);
    } finally {
      for (let c = ot.length; c > r; c--) nl();
      as(l), i._d && ds(1);
    }
    return o;
  };
  return i._n = !0, i._c = !0, i._d = !0, i;
}
function Qt(e, t) {
  if (he === null)
    return e;
  const s = Ds(he), i = e.dirs || (e.dirs = []);
  for (let n = 0; n < t.length; n++) {
    let [l, r, o, c = B] = t[n];
    l && (E(l) && (l = {
      mounted: l,
      updated: l
    }), l.deep && Ke(r), i.push({
      dir: l,
      instance: s,
      value: r,
      oldValue: void 0,
      arg: o,
      modifiers: c
    }));
  }
  return e;
}
function st(e, t, s, i) {
  let n = e;
  if (i === "beforeMount")
    e._mount = e;
  else if (i === "beforeUpdate") {
    const o = t && t._mount;
    o && (o._latest = e, e._mount = o);
  } else if (i === "mounted") {
    const o = e._latest;
    e._mount = e._latest = void 0, o && (n = o, o._mount = void 0);
  }
  const l = n.dirs, r = t && t.dirs;
  for (let o = 0; o < l.length; o++) {
    let c = l[o];
    r ? c.oldValue = r[o].value : i === "mounted" && c.oldValue !== void 0 && (c = te({}, c, { oldValue: void 0 }));
    let d = c.dir[i];
    d && (Pe(), Se(d, s, 8, [
      e.el,
      c,
      n,
      t
    ]), Ie());
  }
}
function dr(e, t) {
  if (le) {
    let s = le.provides;
    const i = le.parent && le.parent.provides;
    i === s && (s = le.provides = Object.create(i)), s[e] = t;
  }
}
function ns(e, t, s = !1) {
  const i = bo();
  if (i || ht) {
    let n = ht ? ht._context.provides : i ? i.parent == null || i.ce ? i.vnode.appContext && i.vnode.appContext.provides : i.parent.provides : void 0;
    if (n && e in n)
      return n[e];
    if (arguments.length > 1)
      return s && E(t) ? t.call(i && i.proxy) : t;
  }
}
const hr = /* @__PURE__ */ Symbol.for("v-scx"), pr = () => ns(hr);
function Ps(e, t, s) {
  return Nn(e, t, s);
}
function Nn(e, t, s = B) {
  const { immediate: i, deep: n, flush: l, once: r } = s, o = te({}, s), c = t && i || !t && l !== "post";
  let d;
  if (Lt) {
    if (l === "sync") {
      const k = pr();
      d = k.__watcherHandles || (k.__watcherHandles = []);
    } else if (!c) {
      const k = () => {
      };
      return k.stop = Ee, k.resume = Ee, k.pause = Ee, k;
    }
  }
  const f = le;
  o.call = (k, j, O) => Se(k, f, j, O);
  let g = !1;
  l === "post" ? o.scheduler = (k) => {
    k.i = f, ce(k, f && f.suspense);
  } : l !== "sync" && (g = !0, o.scheduler = (k, j) => {
    j ? k() : fi(k);
  }), o.augmentJob = (k) => {
    t && (k.flags |= 4), g && (k.flags |= 2, f && (k.id = f.uid, k.i = f));
  };
  const b = lr(e, t, o);
  return Lt && (d ? d.push(b) : c && b()), b;
}
function gr(e, t, s) {
  const i = this.proxy, n = J(e) ? e.includes(".") ? $n(i, e) : () => i[e] : e.bind(i, i);
  let l;
  E(t) ? l = t : (l = t.handler, s = t);
  const r = Ut(this), o = Nn(n, l.bind(i), s);
  return r(), o;
}
function $n(e, t) {
  const s = t.split(".");
  return () => {
    let i = e;
    for (let n = 0; n < s.length && i; n++)
      i = i[s[n]];
    return i;
  };
}
const mr = /* @__PURE__ */ Symbol("_vte"), ws = (e) => e.__isTeleport, Is = /* @__PURE__ */ Symbol("_leaveCb");
function yr(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const s of e)
      if (s.type !== we) {
        t = s;
        break;
      }
  }
  return t;
}
function jn(e) {
  if (!di(e))
    return ws(e.type) && e.children ? yr(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: s } = e;
  if (s) {
    if (t & 16)
      return s[0];
    if (t & 32 && E(s.default))
      return s.default();
  }
}
function Dt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const s = e.component.subTree;
    Dt(
      ws(s.type) && jn(s) || s,
      t
    );
  } else if (e.shapeFlag & 128) {
    const s = e.suspense;
    if (s) {
      const i = s.isHydrating ? s.pendingBranch : s.activeBranch;
      i && Dt(i, t.clone(i));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === Y && T(e.children)) {
    const s = Wn(e.children, !1);
    s && Dt(s, t);
  }
}
function Gs(e) {
  if (e.component)
    return Gs(e.component.subTree);
  if (e.type === Y) {
    const t = T(e.children) && Wn(e.children, !1);
    return t ? Gs(t) : void 0;
  }
  if (e.type !== we)
    return e;
}
function Ln(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Oi(e, t) {
  let s;
  return !!((s = Object.getOwnPropertyDescriptor(e, t)) && !s.configurable);
}
const us = /* @__PURE__ */ new WeakMap();
function At(e, t, s, i, n = !1) {
  if (T(e)) {
    e.forEach(
      (O, X) => At(
        O,
        t && (T(t) ? t[X] : t),
        s,
        i,
        n
      )
    );
    return;
  }
  if (Rt(i) && !n) {
    i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && At(e, t, s, i.component.subTree);
    return;
  }
  const l = i.shapeFlag & 4 ? Ds(i.component) : i.el, r = n ? null : l, { i: o, r: c } = e, d = t && t.r, f = o.refs === B ? o.refs = {} : o.refs, g = o.setupState, b = /* @__PURE__ */ V(g), k = g === B ? ln : (O) => Oi(f, O) ? !1 : P(b, O), j = (O, X) => !(X && Oi(f, X));
  if (d != null && d !== c) {
    if (Ei(t), J(d))
      f[d] = null, k(d) && (g[d] = null);
    else if (/* @__PURE__ */ fe(d)) {
      const O = t;
      j(d, O.k) && (d.value = null), O.k && (f[O.k] = null);
    }
  }
  if (E(c))
    Ht(c, o, 12, [r, f]);
  else {
    const O = J(c), X = /* @__PURE__ */ fe(c);
    if (O || X) {
      const G = () => {
        if (e.f) {
          const I = O ? k(c) ? g[c] : f[c] : j() || !e.k ? c.value : f[e.k];
          if (n)
            T(I) && ei(I, l);
          else if (T(I))
            I.includes(l) || I.push(l);
          else if (O)
            f[c] = [l], k(c) && (g[c] = f[c]);
          else {
            const L = [l];
            j(c, e.k) && (c.value = L), e.k && (f[e.k] = L);
          }
        } else O ? (f[c] = r, k(c) && (g[c] = r)) : X && (j(c, e.k) && (c.value = r), e.k && (f[e.k] = r));
      };
      if (r) {
        const I = () => {
          G(), us.delete(e);
        };
        I.id = -1, us.set(e, I), ce(I, s);
      } else
        Ei(e), G();
    }
  }
}
function Ei(e) {
  const t = us.get(e);
  t && (t.flags |= 8, us.delete(e));
}
vs().requestIdleCallback;
vs().cancelIdleCallback;
const Rt = (e) => !!e.type.__asyncLoader, di = (e) => e.type.__isKeepAlive;
function br(e, t) {
  Hn(e, "a", t);
}
function vr(e, t) {
  Hn(e, "da", t);
}
function Hn(e, t, s = le) {
  const i = e.__wdc || (e.__wdc = () => {
    let n = s;
    for (; n; ) {
      if (n.isDeactivated)
        return;
      n = n.parent;
    }
    return e();
  });
  if (It(t, i, s), s) {
    let n = s.parent;
    for (; n && n.parent; )
      di(n.parent.vnode) && _r(i, t, s, n), n = n.parent;
  }
}
function _r(e, t, s, i) {
  const n = It(
    t,
    e,
    i,
    !0
    /* prepend */
  ), l = It(
    "um",
    () => ei(i[t], n),
    s
  );
  l.flags = 16;
}
function It(e, t, s = le, i = !1) {
  if (s) {
    const n = s[e] || (s[e] = []), l = t.__weh || (t.__weh = (...r) => {
      Pe();
      const o = Ut(s), c = Se(t, s, e, r);
      return o(), Ie(), c;
    });
    return i ? n.unshift(l) : n.push(l), l;
  }
}
const We = (e) => (t, s = le) => {
  (!Lt || e === "sp") && It(e, (...i) => t(...i), s);
}, xr = We("bm"), Sr = We("m"), wr = We(
  "bu"
), Cr = We("u"), kr = We(
  "bum"
), Dr = We("um"), Ar = We(
  "sp"
), Rr = We("rtg"), Tr = We("rtc");
function Fr(e, t = le) {
  It("ec", e, t);
}
const Or = "components";
function Er(e, t) {
  return Pr(Or, e, !0, t) || e;
}
const Mr = /* @__PURE__ */ Symbol.for("v-ndc");
function Pr(e, t, s = !0, i = !1) {
  const n = he || le;
  if (n) {
    const l = n.type;
    {
      const o = wo(
        l,
        !1
      );
      if (o && (o === t || o === ue(t) || o === bs(ue(t))))
        return l;
    }
    const r = (
      // local registration
      // check instance[type] first which is resolved for options API
      Mi(n[e] || l[e], t) || // global registration
      Mi(n.appContext[e], t)
    );
    return !r && i ? l : r;
  }
}
function Mi(e, t) {
  return e && (e[t] || e[ue(t)] || e[bs(ue(t))]);
}
function ge(e, t, s, i) {
  let n;
  const l = s, r = T(e);
  if (r || J(e)) {
    const o = r && /* @__PURE__ */ Je(e);
    let c = !1, d = !1;
    o && (c = !/* @__PURE__ */ xe(e), d = /* @__PURE__ */ Be(e), e = xs(e)), n = new Array(e.length);
    for (let f = 0, g = e.length; f < g; f++)
      n[f] = t(
        c ? d ? Xe(Ne(e[f])) : Ne(e[f]) : e[f],
        f,
        void 0,
        l
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      n = [];
    else {
      n = new Array(e);
      for (let o = 0; o < e; o++)
        n[o] = t(o + 1, o, void 0, l);
    }
  else if ($(e))
    if (e[Symbol.iterator])
      n = Array.from(
        e,
        (o, c) => t(o, c, void 0, l)
      );
    else {
      const o = Object.keys(e);
      n = new Array(o.length);
      for (let c = 0, d = o.length; c < d; c++) {
        const f = o[c];
        n[c] = t(e[f], f, c, l);
      }
    }
  else
    n = [];
  return n;
}
const qs = (e) => e ? cl(e) ? Ds(e) : qs(e.parent) : null, Tt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ te(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => qs(e.parent),
    $root: (e) => qs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Vn(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      fi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = or.bind(e.proxy)),
    $watch: (e) => gr.bind(e)
  })
), Ns = (e, t) => e !== B && !e.__isScriptSetup && P(e, t), Ir = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: i, data: n, props: l, accessCache: r, type: o, appContext: c } = e;
    if (t[0] !== "$") {
      const b = r[t];
      if (b !== void 0)
        switch (b) {
          case 1:
            return i[t];
          case 2:
            return n[t];
          case 4:
            return s[t];
          case 3:
            return l[t];
        }
      else {
        if (Ns(i, t))
          return r[t] = 1, i[t];
        if (n !== B && P(n, t))
          return r[t] = 2, n[t];
        if (P(l, t))
          return r[t] = 3, l[t];
        if (s !== B && P(s, t))
          return r[t] = 4, s[t];
        Ys && (r[t] = 0);
      }
    }
    const d = Tt[t];
    let f, g;
    if (d)
      return t === "$attrs" && ne(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (f = o.__cssModules) && (f = f[t])
    )
      return f;
    if (s !== B && P(s, t))
      return r[t] = 4, s[t];
    if (
      // global properties
      g = c.config.globalProperties, P(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, s) {
    const { data: i, setupState: n, ctx: l } = e;
    return Ns(n, t) ? (n[t] = s, !0) : i !== B && P(i, t) ? (i[t] = s, !0) : P(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (l[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: i, appContext: n, props: l, type: r }
  }, o) {
    let c;
    return !!(s[o] || e !== B && o[0] !== "$" && P(e, o) || Ns(t, o) || P(l, o) || P(i, o) || P(Tt, o) || P(n.config.globalProperties, o) || (c = r.__cssModules) && c[o]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : P(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function Pi(e) {
  return T(e) ? e.reduce(
    (t, s) => (t[s] = null, t),
    {}
  ) : e;
}
let Ys = !0;
function Nr(e) {
  const t = Vn(e), s = e.proxy, i = e.ctx;
  Ys = !1, t.beforeCreate && Ii(t.beforeCreate, e, "bc");
  const {
    // state
    data: n,
    computed: l,
    methods: r,
    watch: o,
    provide: c,
    inject: d,
    // lifecycle
    created: f,
    beforeMount: g,
    mounted: b,
    beforeUpdate: k,
    updated: j,
    activated: O,
    deactivated: X,
    beforeDestroy: G,
    beforeUnmount: I,
    destroyed: L,
    unmounted: R,
    render: Z,
    renderTracked: ze,
    renderTriggered: Ce,
    errorCaptured: Ge,
    serverPrefetch: Vt,
    // public API
    expose: Qe,
    inheritAttrs: mt,
    // assets
    components: Kt,
    directives: Bt,
    filters: As
  } = t;
  if (d && $r(d, i, null), r)
    for (const q in r) {
      const W = r[q];
      E(W) && (i[q] = W.bind(s));
    }
  if (n) {
    const q = n.call(s, s);
    $(q) && (e.data = /* @__PURE__ */ ci(q));
  }
  if (Ys = !0, l)
    for (const q in l) {
      const W = l[q], Ze = E(W) ? W.bind(s, s) : E(W.get) ? W.get.bind(s, s) : Ee, Wt = !E(W) && E(W.set) ? W.set.bind(s) : Ee, et = ko({
        get: Ze,
        set: Wt
      });
      Object.defineProperty(i, q, {
        enumerable: !0,
        configurable: !0,
        get: () => et.value,
        set: (ye) => et.value = ye
      });
    }
  if (o)
    for (const q in o)
      Un(o[q], i, s, q);
  if (c) {
    const q = E(c) ? c.call(s) : c;
    Reflect.ownKeys(q).forEach((W) => {
      dr(W, q[W]);
    });
  }
  f && Ii(f, e, "c");
  function re(q, W) {
    T(W) ? W.forEach((Ze) => q(Ze.bind(s))) : W && q(W.bind(s));
  }
  if (re(xr, g), re(Sr, b), re(wr, k), re(Cr, j), re(br, O), re(vr, X), re(Fr, Ge), re(Tr, ze), re(Rr, Ce), re(kr, I), re(Dr, R), re(Ar, Vt), T(Qe))
    if (Qe.length) {
      const q = e.exposed || (e.exposed = {});
      Qe.forEach((W) => {
        Object.defineProperty(q, W, {
          get: () => s[W],
          set: (Ze) => s[W] = Ze,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  Z && e.render === Ee && (e.render = Z), mt != null && (e.inheritAttrs = mt), Kt && (e.components = Kt), Bt && (e.directives = Bt), Vt && Ln(e);
}
function $r(e, t, s = Ee) {
  T(e) && (e = Js(e));
  for (const i in e) {
    const n = e[i];
    let l;
    $(n) ? "default" in n ? l = ns(
      n.from || i,
      n.default,
      !0
    ) : l = ns(n.from || i) : l = ns(n), /* @__PURE__ */ fe(l) ? Object.defineProperty(t, i, {
      enumerable: !0,
      configurable: !0,
      get: () => l.value,
      set: (r) => l.value = r
    }) : t[i] = l;
  }
}
function Ii(e, t, s) {
  Se(
    T(e) ? e.map((i) => i.bind(t.proxy)) : e.bind(t.proxy),
    t,
    s
  );
}
function Un(e, t, s, i) {
  let n = i.includes(".") ? $n(s, i) : () => s[i];
  if (J(e)) {
    const l = t[e];
    E(l) && Ps(n, l);
  } else if (E(e))
    Ps(n, e.bind(s));
  else if ($(e))
    if (T(e))
      e.forEach((l) => Un(l, t, s, i));
    else {
      const l = E(e.handler) ? e.handler.bind(s) : t[e.handler];
      E(l) && Ps(n, l, e);
    }
}
function Vn(e) {
  const t = e.type, { mixins: s, extends: i } = t, {
    mixins: n,
    optionsCache: l,
    config: { optionMergeStrategies: r }
  } = e.appContext, o = l.get(t);
  let c;
  return o ? c = o : !n.length && !s && !i ? c = t : (c = {}, n.length && n.forEach(
    (d) => fs(c, d, r, !0)
  ), fs(c, t, r)), $(t) && l.set(t, c), c;
}
function fs(e, t, s, i = !1) {
  const { mixins: n, extends: l } = t;
  l && fs(e, l, s, !0), n && n.forEach(
    (r) => fs(e, r, s, !0)
  );
  for (const r in t)
    if (!(i && r === "expose")) {
      const o = jr[r] || s && s[r];
      e[r] = o ? o(e[r], t[r]) : t[r];
    }
  return e;
}
const jr = {
  data: Ni,
  props: $i,
  emits: $i,
  // objects
  methods: xt,
  computed: xt,
  // lifecycle
  beforeCreate: oe,
  created: oe,
  beforeMount: oe,
  mounted: oe,
  beforeUpdate: oe,
  updated: oe,
  beforeDestroy: oe,
  beforeUnmount: oe,
  destroyed: oe,
  unmounted: oe,
  activated: oe,
  deactivated: oe,
  errorCaptured: oe,
  serverPrefetch: oe,
  // assets
  components: xt,
  directives: xt,
  // watch
  watch: Hr,
  // provide / inject
  provide: Ni,
  inject: Lr
};
function Ni(e, t) {
  return t ? e ? function() {
    return te(
      E(e) ? e.call(this, this) : e,
      E(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Lr(e, t) {
  return xt(Js(e), Js(t));
}
function Js(e) {
  if (T(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++)
      t[e[s]] = e[s];
    return t;
  }
  return e;
}
function oe(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function xt(e, t) {
  return e ? te(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function $i(e, t) {
  return e ? T(e) && T(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : te(
    /* @__PURE__ */ Object.create(null),
    Pi(e),
    Pi(t ?? {})
  ) : t;
}
function Hr(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = te(/* @__PURE__ */ Object.create(null), e);
  for (const i in t)
    s[i] = oe(e[i], t[i]);
  return s;
}
function Kn() {
  return {
    app: null,
    config: {
      isNativeTag: ln,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let Ur = 0;
function Vr(e, t) {
  return function(i, n = null) {
    E(i) || (i = te({}, i)), n != null && !$(n) && (n = null);
    const l = Kn(), r = /* @__PURE__ */ new WeakSet(), o = [];
    let c = !1;
    const d = l.app = {
      _uid: Ur++,
      _component: i,
      _props: n,
      _container: null,
      _context: l,
      _instance: null,
      version: Do,
      get config() {
        return l.config;
      },
      set config(f) {
      },
      use(f, ...g) {
        return r.has(f) || (f && E(f.install) ? (r.add(f), f.install(d, ...g)) : E(f) && (r.add(f), f(d, ...g))), d;
      },
      mixin(f) {
        return l.mixins.includes(f) || l.mixins.push(f), d;
      },
      component(f, g) {
        return g ? (l.components[f] = g, d) : l.components[f];
      },
      directive(f, g) {
        return g ? (l.directives[f] = g, d) : l.directives[f];
      },
      mount(f, g, b) {
        if (!c) {
          const k = d._ceVNode || ee(i, n);
          return k.appContext = l, b === !0 ? b = "svg" : b === !1 && (b = void 0), e(k, f, b), c = !0, d._container = f, f.__vue_app__ = d, Ds(k.component);
        }
      },
      onUnmount(f) {
        o.push(f);
      },
      unmount() {
        c && (Se(
          o,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(f, g) {
        return l.provides[f] = g, d;
      },
      runWithContext(f) {
        const g = ht;
        ht = d;
        try {
          return f();
        } finally {
          ht = g;
        }
      }
    };
    return d;
  };
}
let ht = null;
const Kr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ue(t)}Modifiers`] || e[`${ct(t)}Modifiers`];
function Br(e, t, ...s) {
  if (e.isUnmounted) return;
  const i = e.vnode.props || B;
  let n = s;
  const l = t.startsWith("update:"), r = l && Kr(i, t.slice(7));
  r && (r.trim && (n = s.map((f) => J(f) ? f.trim() : f)), r.number && (n = n.map(si)));
  let o, c = i[o = Rs(t)] || // also try camelCase event handler (#2249)
  i[o = Rs(ue(t))];
  !c && l && (c = i[o = Rs(ct(t))]), c && Se(
    c,
    e,
    6,
    n
  );
  const d = i[o + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, Se(
      d,
      e,
      6,
      n
    );
  }
}
const Wr = /* @__PURE__ */ new WeakMap();
function Bn(e, t, s = !1) {
  const i = s ? Wr : t.emitsCache, n = i.get(e);
  if (n !== void 0)
    return n;
  const l = e.emits;
  let r = {}, o = !1;
  if (!E(e)) {
    const c = (d) => {
      const f = Bn(d, t, !0);
      f && (o = !0, te(r, f));
    };
    !s && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !l && !o ? ($(e) && i.set(e, null), null) : (T(l) ? l.forEach((c) => r[c] = null) : te(r, l), $(e) && i.set(e, r), r);
}
function Cs(e, t) {
  return !e || !gs(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), P(e, t[0].toLowerCase() + t.slice(1)) || P(e, ct(t)) || P(e, t));
}
function ji(e) {
  const {
    type: t,
    vnode: s,
    proxy: i,
    withProxy: n,
    propsOptions: [l],
    slots: r,
    attrs: o,
    emit: c,
    render: d,
    renderCache: f,
    props: g,
    data: b,
    setupState: k,
    ctx: j,
    inheritAttrs: O
  } = e, X = as(e);
  let G, I;
  try {
    if (s.shapeFlag & 4) {
      const R = n || i, Z = R;
      G = Oe(
        d.call(
          Z,
          R,
          f,
          g,
          k,
          b,
          j
        )
      ), I = o;
    } else {
      const R = t;
      G = Oe(
        R.length > 1 ? R(
          g,
          { attrs: o, slots: r, emit: c }
        ) : R(
          g,
          null
        )
      ), I = t.props ? o : zr(o);
    }
  } catch (R) {
    ot.length = 0, Ss(R, e, 1), G = ee(we);
  }
  let L = G;
  if (I && O !== !1) {
    const R = Object.keys(I), { shapeFlag: Z } = L;
    R.length && Z & 7 && (l && R.some(ms) && (I = Gr(
      I,
      l
    )), L = pt(L, I, !1, !0));
  }
  if (s.dirs && (L = pt(L, null, !1, !0), L.dirs = L.dirs ? L.dirs.concat(s.dirs) : s.dirs), s.transition) {
    const R = ws(L.type) && jn(L) || L;
    Dt(R, s.transition);
  }
  return G = L, as(X), G;
}
function Wn(e, t = !0) {
  let s;
  for (let i = 0; i < e.length; i++) {
    const n = e[i];
    if ($t(n)) {
      if (n.type !== we || n.children === "v-if") {
        if (s)
          return;
        s = n;
      }
    } else
      return;
  }
  return s;
}
const zr = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || gs(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, Gr = (e, t) => {
  const s = {};
  for (const i in e)
    (!ms(i) || !(i.slice(9) in t)) && (s[i] = e[i]);
  return s;
};
function qr(e, t, s) {
  const { props: i, children: n, component: l } = e, { props: r, children: o, patchFlag: c } = t, d = l.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return i ? Li(i, r, d) : !!r;
    if (c & 8) {
      const f = t.dynamicProps;
      for (let g = 0; g < f.length; g++) {
        const b = f[g];
        if (zn(r, i, b) && !Cs(d, b))
          return !0;
      }
    }
  } else
    return (n || o) && (!o || !o.$stable) ? !0 : i === r ? !1 : i ? r ? Li(i, r, d) : !0 : !!r;
  return !1;
}
function Li(e, t, s) {
  const i = Object.keys(t);
  if (i.length !== Object.keys(e).length)
    return !0;
  for (let n = 0; n < i.length; n++) {
    const l = i[n];
    if (!P(e, l) || zn(t, e, l) && !Cs(s, l))
      return !0;
  }
  return !1;
}
function zn(e, t, s) {
  const i = e[s], n = t[s];
  return s === "style" && $(i) && $(n) ? !_s(i, n) : i !== n;
}
function Yr({ vnode: e, parent: t, suspense: s }, i) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = i, e = n), n === e)
      (e = t.vnode).el = i, t = t.parent;
    else
      break;
  }
  s && s.activeBranch === e && (s.vnode.el = i);
}
const Gn = {}, qn = () => Object.create(Gn), Yn = (e) => Object.getPrototypeOf(e) === Gn;
function Jr(e, t, s, i = !1) {
  const n = {}, l = qn();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Jn(e, t, n, l);
  for (const r in e.propsOptions[0])
    r in n || (n[r] = void 0);
  s ? e.props = i ? n : /* @__PURE__ */ Ql(n) : e.type.props ? e.props = n : e.props = l, e.attrs = l;
}
function Xr(e, t, s, i) {
  const {
    props: n,
    attrs: l,
    vnode: { patchFlag: r }
  } = e, o = /* @__PURE__ */ V(n), [c] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (i || r > 0) && !(r & 16)
  ) {
    if (r & 8) {
      const f = e.vnode.dynamicProps;
      for (let g = 0; g < f.length; g++) {
        let b = f[g];
        if (Cs(e.emitsOptions, b))
          continue;
        const k = t[b];
        if (c)
          if (P(l, b))
            k !== l[b] && (l[b] = k, d = !0);
          else {
            const j = ue(b);
            n[j] = Xs(
              c,
              o,
              j,
              k,
              e,
              !1
            );
          }
        else
          k !== l[b] && (l[b] = k, d = !0);
      }
    }
  } else {
    Jn(e, t, n, l) && (d = !0);
    let f;
    for (const g in o)
      (!t || // for camelCase
      !P(t, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = ct(g)) === g || !P(t, f))) && (c ? s && // for camelCase
      (s[g] !== void 0 || // for kebab-case
      s[f] !== void 0) && (n[g] = Xs(
        c,
        o,
        g,
        void 0,
        e,
        !0
      )) : delete n[g]);
    if (l !== o)
      for (const g in l)
        (!t || !P(t, g)) && (delete l[g], d = !0);
  }
  d && Ve(e.attrs, "set", "");
}
function Jn(e, t, s, i) {
  const [n, l] = e.propsOptions;
  let r = !1, o;
  if (t)
    for (let c in t) {
      if (wt(c))
        continue;
      const d = t[c];
      let f;
      n && P(n, f = ue(c)) ? !l || !l.includes(f) ? s[f] = d : (o || (o = {}))[f] = d : Cs(e.emitsOptions, c) || (!(c in i) || d !== i[c]) && (i[c] = d, r = !0);
    }
  if (l) {
    const c = /* @__PURE__ */ V(s), d = o || B;
    for (let f = 0; f < l.length; f++) {
      const g = l[f];
      s[g] = Xs(
        n,
        c,
        g,
        d[g],
        e,
        !P(d, g)
      );
    }
  }
  return r;
}
function Xs(e, t, s, i, n, l) {
  const r = e[s];
  if (r != null) {
    const o = P(r, "default");
    if (o && i === void 0) {
      const c = r.default;
      if (r.type !== Function && !r.skipFactory && E(c)) {
        const { propsDefaults: d } = n;
        if (s in d)
          i = d[s];
        else {
          const f = Ut(n);
          i = d[s] = c.call(
            null,
            t
          ), f();
        }
      } else
        i = c;
      n.ce && n.ce._setProp(s, i);
    }
    r[
      0
      /* shouldCast */
    ] && (l && !o ? i = !1 : r[
      1
      /* shouldCastTrue */
    ] && (i === "" || i === ct(s)) && (i = !0));
  }
  return i;
}
const Qr = /* @__PURE__ */ new WeakMap();
function Xn(e, t, s = !1) {
  const i = s ? Qr : t.propsCache, n = i.get(e);
  if (n)
    return n;
  const l = e.props, r = {}, o = [];
  let c = !1;
  if (!E(e)) {
    const f = (g) => {
      c = !0;
      const [b, k] = Xn(g, t, !0);
      te(r, b), k && o.push(...k);
    };
    !s && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!l && !c)
    return $(e) && i.set(e, lt), lt;
  if (T(l))
    for (let f = 0; f < l.length; f++) {
      const g = ue(l[f]);
      Hi(g) && (r[g] = B);
    }
  else if (l)
    for (const f in l) {
      const g = ue(f);
      if (Hi(g)) {
        const b = l[f], k = r[g] = T(b) || E(b) ? { type: b } : te({}, b), j = k.type;
        let O = !1, X = !0;
        if (T(j))
          for (let G = 0; G < j.length; ++G) {
            const I = j[G], L = E(I) && I.name;
            if (L === "Boolean") {
              O = !0;
              break;
            } else L === "String" && (X = !1);
          }
        else
          O = E(j) && j.name === "Boolean";
        k[
          0
          /* shouldCast */
        ] = O, k[
          1
          /* shouldCastTrue */
        ] = X, (O || P(k, "default")) && o.push(g);
      }
    }
  const d = [r, o];
  return $(e) && i.set(e, d), d;
}
function Hi(e) {
  return e[0] !== "$" && !wt(e);
}
const hi = (e) => e === "_" || e === "_ctx" || e === "$stable", pi = (e) => T(e) ? e.map(Oe) : [Oe(e)], Zr = (e, t, s) => {
  if (t._n)
    return t;
  const i = fr((...n) => pi(t(...n)), s);
  return i._c = !1, i;
}, Qn = (e, t, s) => {
  const i = e._ctx;
  for (const n in e) {
    if (hi(n)) continue;
    const l = e[n];
    if (E(l))
      t[n] = Zr(n, l, i);
    else if (l != null) {
      const r = pi(l);
      t[n] = () => r;
    }
  }
}, Zn = (e, t) => {
  const s = pi(t);
  e.slots.default = () => s;
}, el = (e, t, s) => {
  for (const i in t)
    (s || !hi(i)) && (e[i] = t[i]);
}, eo = (e, t, s) => {
  const i = e.slots = qn();
  if (e.vnode.shapeFlag & 32) {
    const n = t._;
    n ? (el(i, t, s), s && an(i, "_", n, !0)) : Qn(t, i);
  } else t && Zn(e, t);
}, to = (e, t, s) => {
  const { vnode: i, slots: n } = e;
  let l = !0, r = B;
  if (i.shapeFlag & 32) {
    const o = t._;
    o ? s && o === 1 ? l = !1 : el(n, t, s) : (l = !t.$stable, Qn(t, n)), r = t;
  } else t && (Zn(e, t), r = { default: 1 });
  if (l)
    for (const o in n)
      !hi(o) && r[o] == null && delete n[o];
}, ce = oo;
function so(e) {
  return io(e);
}
function io(e, t) {
  const s = vs();
  s.__VUE__ = !0;
  const {
    insert: i,
    remove: n,
    patchProp: l,
    createElement: r,
    createText: o,
    createComment: c,
    setText: d,
    setElementText: f,
    parentNode: g,
    nextSibling: b,
    setScopeId: k = Ee,
    insertStaticContent: j
  } = e, O = (a, u, p, _ = null, m = null, v = null, w = void 0, S = null, x = !!u.dynamicChildren) => {
    if (a === u)
      return;
    a && !_t(a, u) && (_ = zt(a), ye(a, m, v, !0), a = null), u.patchFlag === -2 && (x = !1, u.dynamicChildren = null), u.dynamicChildren && a && a.dynamicChildren && a.dynamicChildren.hasOnce && (u.dynamicChildren === lt && (u.dynamicChildren = []), u.dynamicChildren.hasOnce = !0);
    const { type: y, ref: D, shapeFlag: C } = u;
    switch (y) {
      case ks:
        X(a, u, p, _);
        break;
      case we:
        G(a, u, p, _);
        break;
      case js:
        a == null && I(u, p, _, w);
        break;
      case Y:
        Kt(
          a,
          u,
          p,
          _,
          m,
          v,
          w,
          S,
          x
        );
        break;
      default:
        C & 1 ? Z(
          a,
          u,
          p,
          _,
          m,
          v,
          w,
          S,
          x
        ) : C & 6 ? Bt(
          a,
          u,
          p,
          _,
          m,
          v,
          w,
          S,
          x
        ) : (C & 64 || C & 128) && y.process(
          a,
          u,
          p,
          _,
          m,
          v,
          w,
          S,
          x,
          bt
        );
    }
    D != null && m ? At(D, a && a.ref, v, u || a, !u) : D == null && a && a.ref != null && At(a.ref, null, v, a, !0);
  }, X = (a, u, p, _) => {
    if (a == null)
      i(
        u.el = o(u.children),
        p,
        _
      );
    else {
      const m = u.el = a.el;
      u.children !== a.children && d(m, u.children);
    }
  }, G = (a, u, p, _) => {
    a == null ? i(
      u.el = c(u.children || ""),
      p,
      _
    ) : u.el = a.el;
  }, I = (a, u, p, _) => {
    [a.el, a.anchor] = j(
      a.children,
      u,
      p,
      _,
      a.el,
      a.anchor
    );
  }, L = ({ el: a, anchor: u }, p, _) => {
    let m;
    for (; a && a !== u; )
      m = b(a), i(a, p, _), a = m;
    i(u, p, _);
  }, R = ({ el: a, anchor: u }) => {
    let p;
    for (; a && a !== u; )
      p = b(a), n(a), a = p;
    n(u);
  }, Z = (a, u, p, _, m, v, w, S, x) => {
    if (u.type === "svg" ? w = "svg" : u.type === "math" && (w = "mathml"), a == null)
      ze(
        u,
        p,
        _,
        m,
        v,
        w,
        S,
        x
      );
    else {
      const y = a.el && a.el._isVueCE ? a.el : null;
      try {
        y && y._beginPatch(), Vt(
          a,
          u,
          m,
          v,
          w,
          S,
          x
        );
      } finally {
        y && y._endPatch();
      }
    }
  }, ze = (a, u, p, _, m, v, w, S) => {
    let x, y;
    const { props: D, shapeFlag: C, transition: A, dirs: F } = a;
    if (x = a.el = r(
      a.type,
      v,
      D && D.is,
      D
    ), C & 8 ? f(x, a.children) : C & 16 && Ge(
      a.children,
      x,
      null,
      _,
      m,
      $s(a, v),
      w,
      S
    ), F && st(a, null, _, "created"), Ce(x, a, a.scopeId, w, _), D) {
      for (const K in D)
        K !== "value" && !wt(K) && l(x, K, null, D[K], v, _);
      "value" in D && l(x, "value", null, D.value, v), (y = D.onVnodeBeforeMount) && Ae(y, _, a);
    }
    F && st(a, null, _, "beforeMount");
    const M = no(m, A);
    M ? A.beforeEnter(x) : A && !A.persisted && (x[ro] = !0), i(x, u, p), ((y = D && D.onVnodeMounted) || M || F) && ce(() => {
      try {
        y && Ae(y, _, a), M && A.enter(x), F && st(a, null, _, "mounted");
      } finally {
      }
    }, m);
  }, Ce = (a, u, p, _, m) => {
    if (p && k(a, p), _)
      for (let v = 0; v < _.length; v++)
        k(a, _[v]);
    if (m) {
      let v = m.subTree;
      if (u === v || il(v.type) && (v.ssContent === u || v.ssFallback === u)) {
        const w = m.vnode;
        Ce(
          a,
          w,
          w.scopeId,
          w.slotScopeIds,
          m.parent
        );
      }
    }
  }, Ge = (a, u, p, _, m, v, w, S, x = 0) => {
    for (let y = x; y < a.length; y++) {
      const D = a[y] = S ? He(a[y]) : Oe(a[y]);
      O(
        null,
        D,
        u,
        p,
        _,
        m,
        v,
        w,
        S
      );
    }
  }, Vt = (a, u, p, _, m, v, w) => {
    const S = u.el = a.el;
    let { patchFlag: x, dynamicChildren: y, dirs: D } = u;
    x |= a.patchFlag & 16;
    const C = a.props || B, A = u.props || B;
    let F;
    if (p && it(p, !1), (F = A.onVnodeBeforeUpdate) && Ae(F, p, u, a), D && st(u, a, p, "beforeUpdate"), p && it(p, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    y && (!a.dynamicChildren || a.dynamicChildren.length !== y.length) && (x = 0, w = !1, y = null), (C.innerHTML && A.innerHTML == null || C.textContent && A.textContent == null) && f(S, ""), y ? Qe(
      a.dynamicChildren,
      y,
      S,
      p,
      _,
      $s(u, m),
      v
    ) : w || W(
      a,
      u,
      S,
      null,
      p,
      _,
      $s(u, m),
      v,
      !1
    ), x > 0) {
      if (x & 16)
        mt(S, C, A, p, m);
      else if (x & 2 && C.class !== A.class && l(S, "class", null, A.class, m), x & 4 && l(S, "style", C.style, A.style, m), x & 8) {
        const M = u.dynamicProps;
        for (let K = 0; K < M.length; K++) {
          const H = M[K], Q = C[H], se = A[H];
          (se !== Q || H === "value") && l(S, H, Q, se, m, p);
        }
      }
      x & 1 && a.children !== u.children && f(S, u.children);
    } else !w && y == null && mt(S, C, A, p, m);
    ((F = A.onVnodeUpdated) || D) && ce(() => {
      F && Ae(F, p, u, a), D && st(u, a, p, "updated");
    }, _);
  }, Qe = (a, u, p, _, m, v, w) => {
    for (let S = 0; S < u.length; S++) {
      const x = a[S], y = u[S], D = x.el || Ft(x), C = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        D && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (x.type === Y || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !_t(x, y) || // - In the case of a component, it could contain anything.
        x.shapeFlag & 198) ? g(D) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          p
        )
      );
      O(
        x,
        y,
        C,
        null,
        _,
        m,
        v,
        w,
        !0
      );
    }
  }, mt = (a, u, p, _, m) => {
    if (u !== p) {
      if (u !== B)
        for (const v in u)
          !wt(v) && !(v in p) && l(
            a,
            v,
            u[v],
            null,
            m,
            _
          );
      for (const v in p) {
        if (wt(v)) continue;
        const w = p[v], S = u[v];
        w !== S && v !== "value" && l(a, v, S, w, m, _);
      }
      "value" in p && l(a, "value", u.value, p.value, m);
    }
  }, Kt = (a, u, p, _, m, v, w, S, x) => {
    const y = u.el = a ? a.el : o(""), D = u.anchor = a ? a.anchor : o("");
    let { patchFlag: C, dynamicChildren: A, slotScopeIds: F } = u;
    F && (S = S ? S.concat(F) : F), a == null ? (i(y, p, _), i(D, p, _), Ge(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      p,
      D,
      m,
      v,
      w,
      S,
      x
    )) : C > 0 && C & 64 && A && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    a.dynamicChildren && a.dynamicChildren.length === A.length ? (Qe(
      a.dynamicChildren,
      A,
      p,
      m,
      v,
      w,
      S
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || m && u === m.subTree) && tl(
      a,
      u,
      !0
      /* shallow */
    )) : W(
      a,
      u,
      p,
      D,
      m,
      v,
      w,
      S,
      x
    );
  }, Bt = (a, u, p, _, m, v, w, S, x) => {
    u.slotScopeIds = S, a == null ? u.shapeFlag & 512 ? m.ctx.activate(
      u,
      p,
      _,
      w,
      x
    ) : As(
      u,
      p,
      _,
      m,
      v,
      w,
      x
    ) : mi(a, u, x);
  }, As = (a, u, p, _, m, v, w) => {
    const S = a.component = yo(
      a,
      _,
      m
    );
    if (di(a) && (S.ctx.renderer = bt), vo(S, !1, w), S.asyncDep) {
      if (m && m.registerDep(
        S,
        re,
        w,
        v
      ), !a.el) {
        const x = S.subTree = ee(we);
        G(null, x, u, p), a.placeholder = x.el;
      }
    } else
      re(
        S,
        a,
        u,
        p,
        m,
        v,
        w
      );
  }, mi = (a, u, p) => {
    const _ = u.component = a.component;
    if (qr(a, u, p))
      if (_.asyncDep && !_.asyncResolved) {
        u.el = a.el, u.placeholder = a.placeholder, q(_, u, p);
        return;
      } else
        _.next = u, _.update();
    else
      u.el = a.el, u.placeholder = a.placeholder, _.vnode = u;
  }, re = (a, u, p, _, m, v, w) => {
    const S = () => {
      if (a.isMounted) {
        let { next: C, bu: A, u: F, parent: M, vnode: K } = a;
        {
          const ke = sl(a);
          if (ke) {
            C && (C.el = K.el, q(a, C, w)), ke.asyncDep.then(() => {
              const $e = () => {
                a.job.flags & 8 || (m && m.pendingBranch ? ce($e, m) : y());
              };
              $e.flags = 48, ce($e, m);
            });
            return;
          }
        }
        let H = C, Q;
        it(a, !1), C ? (C.el = K.el, q(a, C, w)) : C = K, A && is(A), (Q = C.props && C.props.onVnodeBeforeUpdate) && Ae(Q, M, C, K), it(a, !0);
        const se = ji(a), be = a.subTree;
        a.subTree = se, O(
          be,
          se,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          g(
            be.el || Ft(be)
          ),
          // anchor may have changed if it's in a fragment
          zt(be),
          a,
          m,
          v
        ), C.el = se.el, H === null && Yr(a, se.el), F && ce(F, m), (Q = C.props && C.props.onVnodeUpdated) && ce(
          () => Ae(Q, M, C, K),
          m
        );
      } else {
        let C;
        const { el: A, props: F } = u, { bm: M, m: K, parent: H, root: Q, type: se } = a, be = Rt(u);
        it(a, !1), M && is(M), !be && (C = F && F.onVnodeBeforeMount) && Ae(C, H, u), it(a, !0);
        {
          Q.ce && Q.ce._hasShadowRoot() && Q.ce._injectChildStyle(
            se,
            a.parent ? a.parent.type : void 0
          );
          const ke = a.subTree = ji(a);
          O(
            null,
            ke,
            p,
            _,
            a,
            m,
            v
          ), u.el = ke.el;
        }
        if (K && ce(K, m), !be && (C = F && F.onVnodeMounted)) {
          const ke = u;
          ce(
            () => Ae(C, H, ke),
            m
          );
        }
        (u.shapeFlag & 256 || H && Rt(H.vnode) && H.vnode.shapeFlag & 256) && a.a && ce(a.a, m), a.isMounted = !0, u = p = _ = null;
      }
    };
    a.scope.on();
    const x = a.effect = new hn(S);
    a.scope.off();
    const y = a.update = x.run.bind(x), D = a.job = x.runIfDirty.bind(x);
    D.i = a, D.id = a.uid, x.scheduler = () => fi(D), it(a, !0), y();
  }, q = (a, u, p) => {
    u.component = a;
    const _ = a.vnode.props;
    a.vnode = u, a.next = null, Xr(a, u.props, _, p), to(a, u.children, p), Pe(), En(a), Ie();
  }, W = (a, u, p, _, m, v, w, S, x = !1) => {
    const y = a && a.children, D = a ? a.shapeFlag : 0, C = u.children, { patchFlag: A, shapeFlag: F } = u;
    if (A > 0) {
      if (A & 128) {
        Wt(
          y,
          C,
          p,
          _,
          m,
          v,
          w,
          S,
          x
        );
        return;
      } else if (A & 256) {
        Ze(
          y,
          C,
          p,
          _,
          m,
          v,
          w,
          S,
          x
        );
        return;
      }
    }
    F & 8 ? (D & 16 && yt(y, m, v), C !== y && f(p, C)) : D & 16 ? F & 16 ? Wt(
      y,
      C,
      p,
      _,
      m,
      v,
      w,
      S,
      x
    ) : yt(y, m, v, !0) : (D & 8 && f(p, ""), F & 16 && Ge(
      C,
      p,
      _,
      m,
      v,
      w,
      S,
      x
    ));
  }, Ze = (a, u, p, _, m, v, w, S, x) => {
    a = a || lt, u = u || lt;
    const y = a.length, D = u.length, C = Math.min(y, D);
    let A;
    for (A = 0; A < C; A++) {
      const F = u[A] = x ? He(u[A]) : Oe(u[A]);
      O(
        a[A],
        F,
        p,
        null,
        m,
        v,
        w,
        S,
        x
      );
    }
    y > D ? yt(
      a,
      m,
      v,
      !0,
      !1,
      C
    ) : Ge(
      u,
      p,
      _,
      m,
      v,
      w,
      S,
      x,
      C
    );
  }, Wt = (a, u, p, _, m, v, w, S, x) => {
    let y = 0;
    const D = u.length;
    let C = a.length - 1, A = D - 1;
    for (; y <= C && y <= A; ) {
      const F = a[y], M = u[y] = x ? He(u[y]) : Oe(u[y]);
      if (_t(F, M))
        O(
          F,
          M,
          p,
          null,
          m,
          v,
          w,
          S,
          x
        );
      else
        break;
      y++;
    }
    for (; y <= C && y <= A; ) {
      const F = a[C], M = u[A] = x ? He(u[A]) : Oe(u[A]);
      if (_t(F, M))
        O(
          F,
          M,
          p,
          null,
          m,
          v,
          w,
          S,
          x
        );
      else
        break;
      C--, A--;
    }
    if (y > C) {
      if (y <= A) {
        const F = A + 1, M = F < D ? u[F].el : _;
        for (; y <= A; )
          O(
            null,
            u[y] = x ? He(u[y]) : Oe(u[y]),
            p,
            M,
            m,
            v,
            w,
            S,
            x
          ), y++;
      }
    } else if (y > A)
      for (; y <= C; )
        ye(a[y], m, v, !0), y++;
    else {
      const F = y, M = y, K = /* @__PURE__ */ new Map();
      for (y = M; y <= A; y++) {
        const de = u[y] = x ? He(u[y]) : Oe(u[y]);
        de.key != null && K.set(de.key, y);
      }
      let H, Q = 0;
      const se = A - M + 1;
      let be = !1, ke = 0;
      const $e = new Array(se);
      for (y = 0; y < se; y++) $e[y] = 0;
      for (y = F; y <= C; y++) {
        const de = a[y];
        if (Q >= se) {
          ye(de, m, v, !0);
          continue;
        }
        let De;
        if (de.key != null)
          De = K.get(de.key);
        else
          for (H = M; H <= A; H++)
            if ($e[H - M] === 0 && _t(de, u[H])) {
              De = H;
              break;
            }
        De === void 0 ? ye(de, m, v, !0) : ($e[De - M] = y + 1, De >= ke ? ke = De : be = !0, O(
          de,
          u[De],
          p,
          null,
          m,
          v,
          w,
          S,
          x
        ), Q++);
      }
      const _i = be ? lo($e) : lt;
      for (H = _i.length - 1, y = se - 1; y >= 0; y--) {
        const de = M + y, De = u[de], xi = u[de + 1], Si = de + 1 < D ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          xi.el || Ft(xi)
        ) : _;
        $e[y] === 0 ? O(
          null,
          De,
          p,
          Si,
          m,
          v,
          w,
          S,
          x
        ) : be && (H < 0 || y !== _i[H] ? et(De, p, Si, 2) : H--);
      }
    }
  }, et = (a, u, p, _, m = null) => {
    const { el: v, type: w, transition: S, children: x, shapeFlag: y } = a;
    if (y & 6) {
      et(a.component.subTree, u, p, _);
      return;
    }
    if (y & 128) {
      a.suspense.move(u, p, _);
      return;
    }
    if (y & 64) {
      w.move(a, u, p, bt);
      return;
    }
    if (w === Y) {
      i(v, u, p);
      for (let C = 0; C < x.length; C++)
        et(x[C], u, p, _);
      i(a.anchor, u, p);
      return;
    }
    if (w === js) {
      L(a, u, p);
      return;
    }
    if (_ !== 2 && y & 1 && S)
      if (_ === 0)
        S.persisted && !v[Is] ? i(v, u, p) : (S.beforeEnter(v), i(v, u, p), ce(() => S.enter(v), m));
      else {
        const { leave: C, delayLeave: A, afterLeave: F } = S, M = () => {
          a.ctx.isUnmounted ? n(v) : i(v, u, p);
        }, K = () => {
          const H = v._isLeaving || !!v[Is];
          v._isLeaving && v[Is](
            !0
            /* cancelled */
          ), S.persisted && !H ? M() : C(v, () => {
            M(), F && F();
          });
        };
        A ? A(v, M, K) : K();
      }
    else
      i(v, u, p);
  }, ye = (a, u, p, _ = !1, m = !1) => {
    const {
      type: v,
      props: w,
      ref: S,
      children: x,
      dynamicChildren: y,
      shapeFlag: D,
      patchFlag: C,
      dirs: A,
      cacheIndex: F,
      memo: M
    } = a;
    if ((C === -2 || y && y.hasOnce) && (m = !1), S != null && (Pe(), At(S, null, p, a, !0), Ie()), F != null && (!a.ctx || a.ctx === u) && (u.renderCache[F] = void 0), D & 256 && u.ctx.deactivate(a))
      return;
    const K = D & 1 && A, H = !Rt(a);
    let Q;
    if (H && (Q = w && w.onVnodeBeforeUnmount) && Ae(Q, u, a), D & 6)
      pl(a.component, p, _);
    else {
      if (D & 128) {
        a.suspense.unmount(p, _);
        return;
      }
      K && st(a, null, u, "beforeUnmount"), D & 64 ? a.type.remove(
        a,
        u,
        p,
        bt,
        _
      ) : y && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !y.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (v !== Y || C > 0 && C & 64) ? yt(
        y,
        u,
        p,
        !1,
        !0
      ) : (v === Y && C & 384 || !m && D & 16) && yt(x, u, p), _ && yi(a);
    }
    const se = M != null && F == null;
    (H && (Q = w && w.onVnodeUnmounted) || K || se) && ce(() => {
      Q && Ae(Q, u, a), K && st(a, null, u, "unmounted"), se && (a.el = null);
    }, p);
  }, yi = (a) => {
    const { type: u, el: p, anchor: _, transition: m } = a, v = u === Y;
    if (v && !m) {
      bi(p, _);
      return;
    }
    if (u === js) {
      R(a), m && !m.persisted && m.afterLeave && m.afterLeave();
      return;
    }
    const w = v ? Gs(a) : a, S = () => {
      v ? g(p) && bi(p, _) : n(p), m && !m.persisted && m.afterLeave && m.afterLeave();
    };
    if (w && w.shapeFlag & 1 && m && !m.persisted) {
      const { leave: x, delayLeave: y } = m, D = w.el, C = () => x(D, S);
      y ? y(D, S, C) : C();
    } else
      S();
  }, bi = (a, u) => {
    let p;
    for (; a !== u; )
      p = b(a), n(a), a = p;
    n(u);
  }, pl = (a, u, p) => {
    const { bum: _, scope: m, job: v, subTree: w, um: S, m: x, a: y } = a;
    Ui(x), Ui(y), _ && is(_), m.stop(), v ? (v.flags |= 8, ye(w, a, u, p)) : w && (w.transition = a.vnode.transition, ye(w, a, u, p)), S && ce(S, u);
    const D = () => {
      a.isUnmounted = !0;
    };
    D.flags = 16, ce(D, u);
  }, yt = (a, u, p, _ = !1, m = !1, v = 0) => {
    for (let w = v; w < a.length; w++)
      ye(a[w], u, p, _, m);
  }, zt = (a) => {
    if (a.shapeFlag & 6)
      return zt(a.component.subTree);
    if (a.shapeFlag & 128)
      return a.suspense.next();
    const u = b(a.anchor || a.el), p = u && u[mr];
    return p ? b(p) : u;
  }, vi = (a, u, p) => {
    const _ = a && u._vnode ? void 0 : a && a.component ? a.component.uid : mo();
    ur(() => {
      a == null ? u._vnode && ye(u._vnode, null, null, !0) : O(
        u._vnode || null,
        a,
        u,
        null,
        null,
        null,
        p
      ), u._vnode = a;
    }, _);
  }, bt = {
    p: O,
    um: ye,
    m: et,
    r: yi,
    mt: As,
    mc: Ge,
    pc: W,
    pbc: Qe,
    n: zt,
    o: e
  };
  return {
    render: vi,
    hydrate: void 0,
    createApp: Vr(vi)
  };
}
function $s({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function it({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function no(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function tl(e, t, s = !1) {
  const i = e.children, n = t.children;
  if (T(i) && T(n))
    for (let l = 0; l < i.length; l++) {
      const r = i[l];
      let o = n[l];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = n[l] = He(n[l]), o.el = r.el), !s && o.patchFlag !== -2 && tl(r, o)), o.type === ks && (o.patchFlag === -1 && (o = n[l] = He(o)), o.el = r.el), o.type === we && !o.el && (o.el = r.el);
    }
}
function lo(e) {
  const t = e.slice(), s = [0];
  let i, n, l, r, o;
  const c = e.length;
  for (i = 0; i < c; i++) {
    const d = e[i];
    if (d !== 0) {
      if (n = s[s.length - 1], e[n] < d) {
        t[i] = n, s.push(i);
        continue;
      }
      for (l = 0, r = s.length - 1; l < r; )
        o = l + r >> 1, e[s[o]] < d ? l = o + 1 : r = o;
      d < e[s[l]] && (l > 0 && (t[i] = s[l - 1]), s[l] = i);
    }
  }
  for (l = s.length, r = s[l - 1]; l-- > 0; )
    s[l] = r, r = t[r];
  return s;
}
function sl(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : sl(t);
}
function Ui(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Ft(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Ft(t.subTree);
  const s = e.suspense;
  return s && s.activeBranch ? Ft(s.activeBranch) : null;
}
const il = (e) => e.__isSuspense, ro = /* @__PURE__ */ Symbol("_deferredEnter");
function oo(e, t) {
  t && t.pendingBranch ? T(e) ? t.effects.push(...e) : t.effects.push(e) : ar(e);
}
const Y = /* @__PURE__ */ Symbol.for("v-fgt"), ks = /* @__PURE__ */ Symbol.for("v-txt"), we = /* @__PURE__ */ Symbol.for("v-cmt"), js = /* @__PURE__ */ Symbol.for("v-stc"), ot = [];
let pe = null;
function N(e = !1) {
  ot.push(pe = e ? null : []);
}
function nl() {
  ot.pop(), pe = ot[ot.length - 1] || null;
}
let Nt = 1;
function ds(e, t = !1) {
  Nt += e, e < 0 && pe && t && (pe.hasOnce = !0);
}
function ll(e) {
  return e.dynamicChildren = Nt > 0 ? pe || lt : null, nl(), Nt > 0 && pe && pe.push(e), e;
}
function U(e, t, s, i, n, l) {
  return ll(
    h(
      e,
      t,
      s,
      i,
      n,
      l,
      !0
    )
  );
}
function co(e, t, s, i, n) {
  return ll(
    ee(
      e,
      t,
      s,
      i,
      n,
      !0
    )
  );
}
function $t(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function _t(e, t) {
  return e.type === t.type && e.key === t.key;
}
const rl = ({ key: e }) => e ?? null, ls = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? J(e) || /* @__PURE__ */ fe(e) || E(e) ? { i: he, r: e, k: t, f: !!s } : e : null);
function h(e, t = null, s = null, i = 0, n = null, l = e === Y ? 0 : 1, r = !1, o = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && rl(t),
    ref: t && ls(t),
    scopeId: In,
    slotScopeIds: null,
    children: s,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: l,
    patchFlag: i,
    dynamicProps: n,
    dynamicChildren: null,
    appContext: null,
    ctx: he
  };
  return o ? (hs(c, s), l & 128 && e.normalize(c)) : s && (c.shapeFlag |= J(s) ? 8 : 16), Nt > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  pe && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || l & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && pe.push(c), c;
}
const ee = ao;
function ao(e, t = null, s = null, i = 0, n = null, l = !1) {
  if ((!e || e === Mr) && (e = we), $t(e)) {
    const o = pt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && hs(o, s), Nt > 0 && !l && pe && (o.shapeFlag & 6 ? pe[pe.indexOf(e)] = o : pe.push(o)), o.patchFlag = -2, o;
  }
  if (Co(e) && (e = e.__vccOpts), t) {
    t = uo(t);
    let { class: o, style: c } = t;
    o && !J(o) && (t.class = Ot(o)), $(c) && (/* @__PURE__ */ ui(c) && !T(c) && (c = te({}, c)), t.style = ii(c));
  }
  const r = J(e) ? 1 : il(e) ? 128 : ws(e) ? 64 : $(e) ? 4 : E(e) ? 2 : 0;
  return h(
    e,
    t,
    s,
    i,
    n,
    r,
    l,
    !0
  );
}
function uo(e) {
  return e ? /* @__PURE__ */ ui(e) ? te({}, e) : Yn(e) ? te({}, e[ul] || e) : e : null;
}
function pt(e, t, s = !1, i = !1) {
  const { props: n, ref: l, patchFlag: r, children: o, transition: c } = e, d = t ? po(n || {}, t) : n, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && rl(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && l ? T(l) ? l.concat(ls(t)) : [l, ls(t)] : ls(t)
    ) : l,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: o,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== Y ? r === -1 ? 16 : r | 16 : r,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: c,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && pt(e.ssContent),
    ssFallback: e.ssFallback && pt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return c && i && Dt(
    f,
    c.clone(f)
  ), f;
}
function fo(e = " ", t = 0) {
  return ee(ks, null, e, t);
}
function ho(e = "", t = !1) {
  return t ? (N(), co(we, null, e)) : ee(we, null, e);
}
function Oe(e) {
  return e == null || typeof e == "boolean" ? ee(we) : T(e) ? ee(
    Y,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : $t(e) ? He(e) : ee(ks, null, String(e));
}
function He(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : pt(e);
}
function hs(e, t) {
  let s = 0;
  const { shapeFlag: i } = e;
  if (t == null)
    t = null;
  else if (T(t))
    s = 16;
  else if (typeof t == "object")
    if (i & 65) {
      const n = t.default;
      n && (n._c && (n._d = !1), hs(e, n()), n._c && (n._d = !0));
      return;
    } else {
      s = 32;
      const n = t._;
      !n && !Yn(t) ? t._ctx = he : n === 3 && he && (he.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (E(t)) {
    if (i & 65) {
      hs(e, { default: t });
      return;
    }
    t = { default: t, _ctx: he }, s = 32;
  } else
    t = String(t), i & 64 ? (s = 16, t = [fo(t)]) : s = 8;
  e.children = t, e.shapeFlag |= s;
}
function po(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    for (const n in i)
      if (n === "class")
        t.class !== i.class && (t.class = Ot([t.class, i.class]));
      else if (n === "style")
        t.style = ii([t.style, i.style]);
      else if (gs(n)) {
        const l = t[n], r = i[n];
        r && l !== r && !(T(l) && l.includes(r)) ? t[n] = l ? [].concat(l, r) : r : r == null && l == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !ms(n) && (t[n] = r);
      } else n !== "" && (t[n] = i[n]);
  }
  return t;
}
function Ae(e, t, s, i = null) {
  Se(e, t, 7, [
    s,
    i
  ]);
}
const go = /* @__PURE__ */ Kn();
let ol = 0;
function mo() {
  return ol;
}
function yo(e, t, s) {
  const i = e.type, n = (t ? t.appContext : e.appContext) || go, l = {
    uid: ol++,
    vnode: e,
    type: i,
    parent: t,
    appContext: n,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Pl(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(n.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Xn(i, n),
    emitsOptions: Bn(i, n),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: B,
    // inheritAttrs
    inheritAttrs: i.inheritAttrs,
    // state
    ctx: B,
    data: B,
    props: B,
    attrs: B,
    slots: B,
    refs: B,
    setupState: B,
    setupContext: null,
    // suspense related
    suspense: s,
    suspenseId: s ? s.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return l.ctx = { _: l }, l.root = t ? t.root : l, l.emit = Br.bind(null, l), e.ce && e.ce(l), l;
}
let le = null;
const bo = () => le || he;
let ps, jt;
{
  const e = vs(), t = (s, i) => {
    let n;
    return (n = e[s]) || (n = e[s] = []), n.push(i), (l) => {
      n.length > 1 ? n.forEach((r) => r(l)) : n[0](l);
    };
  };
  ps = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => le = s
  ), jt = t(
    "__VUE_SSR_SETTERS__",
    (s) => Lt = s
  );
}
const Ut = (e) => {
  const t = le;
  return ps(e), e.scope.on(), () => {
    e.scope.off(), ps(t);
  };
}, Vi = () => {
  le && le.scope.off(), ps(null);
};
function cl(e) {
  return e.vnode.shapeFlag & 4;
}
let Lt = !1;
function vo(e, t = !1, s = !1) {
  t && jt(t);
  const { props: i, children: n } = e.vnode, l = cl(e);
  Jr(e, i, l, t), eo(e, n, s || t);
  const r = l ? _o(e, t) : void 0;
  return t && jt(!1), r;
}
function _o(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ir);
  const { setup: i } = s;
  if (i) {
    Pe();
    const n = e.setupContext = i.length > 1 ? So(e) : null, l = Ut(e), r = Ht(
      i,
      e,
      0,
      [
        e.props,
        n
      ]
    ), o = rn(r);
    if (Ie(), l(), (o || e.sp) && !Rt(e) && Ln(e), o) {
      if (r.then(Vi, Vi), t)
        return r.then((c) => {
          jt(!0);
          try {
            Ki(e, c, t);
          } finally {
            jt(!1);
          }
        }).catch((c) => {
          Ss(c, e, 0, void 0, !0), e.ssrRender = (d, f) => f("<!---->");
        });
      e.asyncDep = r;
    } else
      Ki(e, r);
  } else
    al(e);
}
function Ki(e, t, s) {
  E(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : $(t) && (e.setupState = Tn(t)), al(e);
}
function al(e, t, s) {
  const i = e.type;
  e.render || (e.render = i.render || Ee);
  {
    const n = Ut(e);
    Pe();
    try {
      Nr(e);
    } finally {
      Ie(), n();
    }
  }
}
const ul = /* @__PURE__ */ Symbol(), xo = {
  get(e, t) {
    return ne(e, "get", ""), t === ul ? e : e[t];
  }
};
function So(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, xo),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ds(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Tn(Zl(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in Tt)
        return Tt[s](e);
    },
    has(t, s) {
      return s in t || s in Tt;
    }
  })) : e.proxy;
}
function wo(e, t = !0) {
  return E(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Co(e) {
  return E(e) && "__vccOpts" in e;
}
const ko = (e, t) => /* @__PURE__ */ ir(e, t, Lt);
function fl(e, t, s) {
  try {
    ds(-1);
    const i = arguments.length;
    return i === 2 ? $(t) && !T(t) ? $t(t) ? ee(e, null, [t]) : ee(e, t) : ee(e, null, t) : (i > 3 ? s = Array.prototype.slice.call(arguments, 2) : i === 3 && $t(s) && (s = [s]), ee(e, t, s));
  } finally {
    ds(1);
  }
}
const Do = "3.5.46";
/**
* @vue/runtime-dom v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Qs;
const Bi = typeof window < "u" && window.trustedTypes;
if (Bi)
  try {
    Qs = /* @__PURE__ */ Bi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const dl = Qs ? (e) => Qs.createHTML(e) : (e) => e, Ao = "http://www.w3.org/2000/svg", Ro = "http://www.w3.org/1998/Math/MathML", Le = typeof document < "u" ? document : null, Wi = Le && /* @__PURE__ */ Le.createElement("template"), To = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, i) => {
    const n = t === "svg" ? Le.createElementNS(Ao, e) : t === "mathml" ? Le.createElementNS(Ro, e) : s ? Le.createElement(e, { is: s }) : Le.createElement(e);
    return e === "select" && i && i.multiple != null && n.setAttribute("multiple", i.multiple), n;
  },
  createText: (e) => Le.createTextNode(e),
  createComment: (e) => Le.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Le.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, s, i, n, l) {
    const r = s ? s.previousSibling : t.lastChild;
    if (n && (n === l || n.nextSibling))
      for (; t.insertBefore(n.cloneNode(!0), s), !(n === l || !(n = n.nextSibling)); )
        ;
    else {
      Wi.innerHTML = dl(
        i === "svg" ? `<svg>${e}</svg>` : i === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Wi.content;
      if (i === "svg" || i === "mathml") {
        const c = o.firstChild;
        for (; c.firstChild; )
          o.appendChild(c.firstChild);
        o.removeChild(c);
      }
      t.insertBefore(o, s);
    }
    return [
      // first
      r ? r.nextSibling : t.firstChild,
      // last
      s ? s.previousSibling : t.lastChild
    ];
  }
}, Fo = /* @__PURE__ */ Symbol("_vtc");
function Oo(e, t, s) {
  const i = e[Fo];
  i && (t = (t ? [t, ...i] : [...i]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const zi = /* @__PURE__ */ Symbol("_vod"), Eo = /* @__PURE__ */ Symbol("_vsh"), Mo = /* @__PURE__ */ Symbol(""), Po = /(?:^|;)\s*display\s*:/;
function Io(e, t, s) {
  const i = e.style, n = J(s);
  let l = !1;
  if (s && !n) {
    if (t)
      if (J(t))
        for (const r of t.split(";")) {
          const o = r.slice(0, r.indexOf(":")).trim();
          s[o] == null && St(i, o, "");
        }
      else
        for (const r in t)
          s[r] == null && St(i, r, "");
    for (const r in s) {
      r === "display" && (l = !0);
      const o = s[r];
      o != null ? $o(
        e,
        r,
        !J(t) && t ? t[r] : void 0,
        o
      ) || St(i, r, o) : St(i, r, "");
    }
  } else if (n) {
    if (t !== s) {
      const r = i[Mo];
      r && (s += ";" + r), i.cssText = s, l = Po.test(s);
    }
  } else t && e.removeAttribute("style");
  zi in e && ((!n || t !== s) && (e[zi] = l ? i.display : ""), e[Eo] && (i.display = "none"));
}
const Zt = /\s*!important$/;
function St(e, t, s) {
  if (T(s))
    s.forEach((i) => St(e, t, i));
  else if (s == null && (s = ""), t.startsWith("--"))
    Zt.test(s) ? e.setProperty(t, s.replace(Zt, ""), "important") : e.setProperty(t, s);
  else {
    const i = No(e, t);
    Zt.test(s) ? e.setProperty(
      ct(i),
      s.replace(Zt, ""),
      "important"
    ) : e[i] = s;
  }
}
const Gi = ["Webkit", "Moz", "ms"], Ls = {};
function No(e, t) {
  const s = Ls[t];
  if (s)
    return s;
  let i = ue(t);
  if (i !== "filter" && i in e)
    return Ls[t] = i;
  i = bs(i);
  for (let n = 0; n < Gi.length; n++) {
    const l = Gi[n] + i;
    if (l in e)
      return Ls[t] = l;
  }
  return t;
}
function $o(e, t, s, i) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && J(i) && s === i;
}
const qi = "http://www.w3.org/1999/xlink";
function Yi(e, t, s, i, n, l = Ol(t)) {
  i && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(qi, t.slice(6, t.length)) : e.setAttributeNS(qi, t, s) : s == null || l && !un(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    l ? "" : Me(s) ? String(s) : s
  );
}
function Ji(e, t, s, i, n) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? dl(s) : s);
    return;
  }
  const l = e.tagName;
  if (t === "value" && l !== "PROGRESS" && // custom elements may use _value internally
  !l.includes("-")) {
    const o = l === "OPTION" ? e.getAttribute("value") || "" : e.value, c = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(s);
    (o !== c || !("_value" in e)) && (e.value = c), s == null && e.removeAttribute(t), e._value = s;
    return;
  }
  let r = !1;
  if (s === "" || s == null) {
    const o = typeof e[t];
    o === "boolean" ? s = un(s) : s == null && o === "string" ? (s = "", r = !0) : o === "number" && (s = 0, r = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  r && e.removeAttribute(n || t);
}
function dt(e, t, s, i) {
  e.addEventListener(t, s, i);
}
function jo(e, t, s, i) {
  e.removeEventListener(t, s, i);
}
const Xi = /* @__PURE__ */ Symbol("_vei");
function Lo(e, t, s, i, n = null) {
  const l = e[Xi] || (e[Xi] = {}), r = l[t];
  if (i && r)
    r.value = i;
  else {
    const [o, c] = Vo(t);
    if (i) {
      const d = l[t] = Wo(
        i,
        n
      );
      dt(e, o, d, c);
    } else r && (jo(e, o, r, c), l[t] = void 0);
  }
}
const Ho = /(Once|Passive|Capture)$/, Uo = /^on:?(?:Once|Passive|Capture)$/;
function Vo(e) {
  let t, s;
  for (; (s = e.match(Ho)) && !Uo.test(e); )
    t || (t = {}), e = e.slice(0, e.length - s[1].length), t[s[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : ct(e.slice(2)), t];
}
let Hs = 0;
const Ko = /* @__PURE__ */ Promise.resolve(), Bo = () => Hs || (Ko.then(() => Hs = 0), Hs = Date.now());
function Wo(e, t) {
  const s = (i) => {
    if (!i._vts)
      i._vts = Date.now();
    else if (i._vts <= s.attached)
      return;
    const n = s.value;
    if (T(n)) {
      const l = i.stopImmediatePropagation;
      i.stopImmediatePropagation = () => {
        l.call(i), i._stopped = !0;
      };
      const r = n.slice(), o = [i];
      for (let c = 0; c < r.length && !i._stopped; c++) {
        const d = r[c];
        d && Se(
          d,
          t,
          5,
          o
        );
      }
    } else
      Se(
        n,
        t,
        5,
        [i]
      );
  };
  return s.value = e, s.attached = Bo(), s;
}
const Qi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, zo = (e, t, s, i, n, l) => {
  const r = n === "svg";
  t === "class" ? Oo(e, i, r) : t === "style" ? Io(e, s, i) : gs(t) ? ms(t) || Lo(e, t, s, i, l) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Go(e, t, i, r)) ? (Ji(e, t, i), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Yi(e, t, i, r, l, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (qo(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !J(i))) ? Ji(e, ue(t), i, l, t) : (t === "true-value" ? e._trueValue = i : t === "false-value" && (e._falseValue = i), Yi(e, t, i, r));
};
function Go(e, t, s, i) {
  if (i)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Qi(t) && E(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const n = e.tagName;
    if (n === "IMG" || n === "VIDEO" || n === "CANVAS" || n === "SOURCE")
      return !1;
  }
  return Qi(t) && J(s) ? !1 : t in e;
}
function qo(e, t) {
  const s = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!s)
    return !1;
  const i = ue(t);
  return Array.isArray(s) ? s.some((n) => ue(n) === i) : Object.keys(s).some((n) => ue(n) === i);
}
const Zi = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return T(t) ? (s) => is(t, s) : t;
};
function Yo(e) {
  e.target.composing = !0;
}
function en(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const es = /* @__PURE__ */ Symbol("_assign"), ts = /* @__PURE__ */ Symbol("_initialValue");
function Us(e, t, s) {
  return t && (e = e.trim()), s && (e = si(e)), e;
}
const ss = {
  created(e, { modifiers: { lazy: t, trim: s, number: i } }, n) {
    e.parentNode && (e.type === "text" ? e[ts] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[ts] = e.defaultValue.replace(/\r\n?/g, `
`))), e[es] = Zi(n);
    const l = i || n.props && n.props.type === "number";
    dt(e, t ? "change" : "input", (r) => {
      r.target.composing || e[es](Us(e.value, s, l));
    }), (s || l) && dt(e, "change", () => {
      e.value = Us(e.value, s, l);
    }), t || (dt(e, "compositionstart", Yo), dt(e, "compositionend", en), dt(e, "change", en));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: s, number: i } }) {
    const n = t ?? "", l = e[ts];
    delete e[ts], l !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== l ? e[es](Us(e.value, s, i)) : e.value = n;
  },
  beforeUpdate(e, { value: t, oldValue: s, modifiers: { lazy: i, trim: n, number: l } }, r) {
    if (e[es] = Zi(r), e.composing) return;
    const o = (l || e.type === "number") && !/^0\d/.test(e.value) ? si(e.value) : e.value, c = t ?? "";
    if (o === c)
      return;
    const d = e.getRootNode();
    (d instanceof Document || d instanceof ShadowRoot) && d.activeElement === e && e.type !== "range" && (i && t === s || n && e.value.trim() === c) || (e.value = c);
  }
}, Jo = ["ctrl", "shift", "alt", "meta"], Xo = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => Jo.some((s) => e[`${s}Key`] && !t.includes(s))
}, Re = (e, t) => {
  if (!e) return e;
  const s = e._withMods || (e._withMods = {}), i = t.join(".");
  return s[i] || (s[i] = (n, ...l) => {
    for (let r = 0; r < t.length; r++) {
      const o = Xo[t[r]];
      if (o && o(n, t)) return;
    }
    return e(n, ...l);
  });
}, Qo = /* @__PURE__ */ te({ patchProp: zo }, To);
let tn;
function Zo() {
  return tn || (tn = so(Qo));
}
const hl = (...e) => {
  const t = Zo().createApp(...e), { mount: s } = t;
  return t.mount = (i) => {
    const n = tc(i);
    if (!n) return;
    const l = t._component;
    !E(l) && !l.render && !l.template && (l.template = n.innerHTML), n.nodeType === 1 && (n.textContent = "");
    const r = s(n, !1, ec(n));
    return n instanceof Element && (n.removeAttribute("v-cloak"), n.setAttribute("data-v-app", "")), r;
  }, t;
};
function ec(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function tc(e) {
  return J(e) ? document.querySelector(e) : e;
}
const ut = {
  BOOST: "boost",
  SETBACK: "setback",
  ABILITY: "ability",
  DIFFICULTY: "difficulty",
  PROFICIENCY: "proficiency",
  CHALLENGE: "challenge"
}, sc = {
  boost: [
    { blank: !0 },
    { blank: !0 },
    { success: 1 },
    { success: 1, advantage: 1 },
    { advantage: 2 },
    { advantage: 1 }
  ],
  setback: [
    { blank: !0 },
    { blank: !0 },
    { failure: 1 },
    { failure: 1 },
    { threat: 1 },
    { threat: 1 }
  ],
  ability: [
    { blank: !0 },
    { success: 1 },
    { success: 1 },
    { success: 2 },
    { advantage: 1 },
    { advantage: 1 },
    { success: 1, advantage: 1 },
    { advantage: 2 }
  ],
  difficulty: [
    { blank: !0 },
    { failure: 1 },
    { failure: 2 },
    { threat: 1 },
    { threat: 1 },
    { threat: 1 },
    { threat: 2 },
    { failure: 1, threat: 1 }
  ],
  proficiency: [
    { blank: !0 },
    { success: 1 },
    { success: 1 },
    { success: 2 },
    { success: 2 },
    { advantage: 1 },
    { success: 1, advantage: 1 },
    { success: 1, advantage: 1 },
    { success: 1, advantage: 1 },
    { advantage: 2 },
    { advantage: 2 },
    { triumph: 1 }
  ],
  challenge: [
    { blank: !0 },
    { failure: 1 },
    { failure: 1 },
    { failure: 2 },
    { failure: 2 },
    { threat: 1 },
    { threat: 1 },
    { failure: 1, threat: 1 },
    { failure: 1, threat: 1 },
    { threat: 2 },
    { threat: 2 },
    { despair: 1 }
  ]
};
class sn {
  constructor(t, s, i) {
    tt(this, "skillName");
    tt(this, "baseDice");
    tt(this, "additionalDice");
    this.skillName = t, this.baseDice = {
      ability: s,
      proficiency: i
    }, this.additionalDice = {
      boost: 0,
      setback: 0,
      difficulty: 0,
      challenge: 0
    };
  }
  rollDice() {
    const t = {
      boost: this._rollDiceType(ut.BOOST, this.additionalDice.boost),
      setback: this._rollDiceType(ut.SETBACK, this.additionalDice.setback),
      ability: this._rollDiceType(ut.ABILITY, this.baseDice.ability),
      difficulty: this._rollDiceType(ut.DIFFICULTY, this.additionalDice.difficulty),
      proficiency: this._rollDiceType(ut.PROFICIENCY, this.baseDice.proficiency),
      challenge: this._rollDiceType(ut.CHALLENGE, this.additionalDice.challenge)
    };
    return this._processResults(t);
  }
  _rollDiceType(t, s) {
    const i = [], n = sc[t];
    for (let l = 0; l < s; l++) {
      const r = Math.floor(Math.random() * n.length);
      i.push({ ...n[r], faceIndex: r + 1 });
    }
    return i;
  }
  _processResults(t) {
    let s = 0, i = 0, n = 0, l = 0, r = 0, o = 0;
    for (const b of t.boost)
      s += b.success || 0, n += b.advantage || 0, r += b.triumph || 0;
    for (const b of t.ability)
      s += b.success || 0, n += b.advantage || 0;
    for (const b of t.proficiency)
      s += b.success || 0, n += b.advantage || 0, r += b.triumph || 0;
    for (const b of t.setback)
      i += b.failure || 0, l += b.threat || 0;
    for (const b of t.difficulty)
      i += b.failure || 0, l += b.threat || 0;
    for (const b of t.challenge)
      i += b.failure || 0, l += b.threat || 0, o += b.despair || 0;
    const c = Math.max(0, s - i), d = Math.max(0, n - l), f = Math.max(0, l - n), g = Math.max(0, i - s);
    return {
      rolls: t,
      summary: {
        success: c,
        failure: g,
        advantage: d,
        threat: f,
        triumph: r,
        despair: o
      }
    };
  }
  static getDiceVisuals() {
    return {
      boost: { symbol: "j", color: "#72cedd", label: "Boost" },
      setback: { symbol: "j", color: "#000000", label: "Setback" },
      ability: { symbol: "k", color: "#41ad48", label: "Ability" },
      difficulty: { symbol: "k", color: "#522381", label: "Difficulty" },
      proficiency: { symbol: "l", color: "#ffff00", label: "Proficiency" },
      challenge: { symbol: "l", color: "#761214", label: "Challenge" }
    };
  }
  static getSymbolMap() {
    return {
      success: "s",
      failure: "f",
      advantage: "a",
      threat: "h",
      triumph: "t",
      despair: "d"
    };
  }
}
const gi = (e, t) => {
  const s = e.__vccOpts || e;
  for (const [i, n] of t)
    s[i] = n;
  return s;
}, ic = {
  name: "DiceRollerDialog",
  props: {
    skillName: {
      type: String,
      required: !0
    },
    proficiencyDice: {
      type: Number,
      required: !0
    },
    abilityDice: {
      type: Number,
      required: !0
    }
  },
  data() {
    return {
      additionalDice: {
        boost: 0,
        setback: 0,
        difficulty: 0,
        challenge: 0
      }
    };
  },
  methods: {
    incrementDice(e) {
      this.additionalDice[e] += 1;
    },
    decrementDice(e) {
      this.additionalDice[e] > 0 && (this.additionalDice[e] -= 1);
    },
    rollDice() {
      this.$emit("roll", {
        additionalDice: this.additionalDice
      });
    }
  }
}, nc = { class: "dice-roller-dialog" }, lc = { class: "dice-configuration" }, rc = { class: "base-dice" }, oc = { class: "dice-row" }, cc = { class: "dice-group" }, ac = { class: "dice-display proficiency-display" }, uc = { class: "dice-count" }, fc = { class: "dice-group" }, dc = { class: "dice-display ability-display" }, hc = { class: "dice-count" }, pc = { class: "additional-dice" }, gc = { class: "dice-row" }, mc = { class: "dice-modifier" }, yc = { class: "dice-input-group" }, bc = { class: "dice-modifier" }, vc = { class: "dice-input-group" }, _c = { class: "dice-row" }, xc = { class: "dice-modifier" }, Sc = { class: "dice-input-group" }, wc = { class: "dice-modifier" }, Cc = { class: "dice-input-group" }, kc = { class: "dice-actions" };
function Dc(e, t, s, i, n, l) {
  return N(), U("div", nc, [
    h("h2", null, me(s.skillName), 1),
    h("div", lc, [
      h("div", rc, [
        t[15] || (t[15] = h("h3", null, "Base Dice Pool", -1)),
        h("div", oc, [
          h("div", cc, [
            t[13] || (t[13] = h("label", null, "Proficiency Dice", -1)),
            h("div", ac, [
              (N(!0), U(Y, null, ge(s.proficiencyDice, (r) => (N(), U("div", {
                key: `prof-${r}`,
                class: "die-icon",
                style: { color: "#ffff00" }
              }, " l "))), 128))
            ]),
            h("span", uc, me(s.proficiencyDice) + "d12", 1)
          ]),
          h("div", fc, [
            t[14] || (t[14] = h("label", null, "Ability Dice", -1)),
            h("div", dc, [
              (N(!0), U(Y, null, ge(s.abilityDice, (r) => (N(), U("div", {
                key: `abil-${r}`,
                class: "die-icon",
                style: { color: "#41ad48" }
              }, " k "))), 128))
            ]),
            h("span", hc, me(s.abilityDice) + "d8", 1)
          ])
        ])
      ]),
      h("div", pc, [
        t[24] || (t[24] = h("h3", null, "Additional Dice", -1)),
        h("div", gc, [
          h("div", mc, [
            t[16] || (t[16] = h("label", null, "Boost Dice", -1)),
            h("div", yc, [
              h("button", {
                class: "dice-btn minus",
                onClick: t[0] || (t[0] = Re((r) => l.decrementDice("boost"), ["prevent"]))
              }, "−"),
              Qt(h("input", {
                "onUpdate:modelValue": t[1] || (t[1] = (r) => n.additionalDice.boost = r),
                type: "number",
                class: "dice-input",
                min: "0"
              }, null, 512), [
                [
                  ss,
                  n.additionalDice.boost,
                  void 0,
                  { number: !0 }
                ]
              ]),
              h("button", {
                class: "dice-btn plus",
                onClick: t[2] || (t[2] = Re((r) => l.incrementDice("boost"), ["prevent"]))
              }, "+")
            ]),
            t[17] || (t[17] = h("span", { class: "dice-info" }, "d6 (Blue)", -1))
          ]),
          h("div", bc, [
            t[18] || (t[18] = h("label", null, "Setback Dice", -1)),
            h("div", vc, [
              h("button", {
                class: "dice-btn minus",
                onClick: t[3] || (t[3] = Re((r) => l.decrementDice("setback"), ["prevent"]))
              }, "−"),
              Qt(h("input", {
                "onUpdate:modelValue": t[4] || (t[4] = (r) => n.additionalDice.setback = r),
                type: "number",
                class: "dice-input",
                min: "0"
              }, null, 512), [
                [
                  ss,
                  n.additionalDice.setback,
                  void 0,
                  { number: !0 }
                ]
              ]),
              h("button", {
                class: "dice-btn plus",
                onClick: t[5] || (t[5] = Re((r) => l.incrementDice("setback"), ["prevent"]))
              }, "+")
            ]),
            t[19] || (t[19] = h("span", { class: "dice-info" }, "d6 (Black)", -1))
          ])
        ]),
        h("div", _c, [
          h("div", xc, [
            t[20] || (t[20] = h("label", null, "Difficulty Dice", -1)),
            h("div", Sc, [
              h("button", {
                class: "dice-btn minus",
                onClick: t[6] || (t[6] = Re((r) => l.decrementDice("difficulty"), ["prevent"]))
              }, "−"),
              Qt(h("input", {
                "onUpdate:modelValue": t[7] || (t[7] = (r) => n.additionalDice.difficulty = r),
                type: "number",
                class: "dice-input",
                min: "0"
              }, null, 512), [
                [
                  ss,
                  n.additionalDice.difficulty,
                  void 0,
                  { number: !0 }
                ]
              ]),
              h("button", {
                class: "dice-btn plus",
                onClick: t[8] || (t[8] = Re((r) => l.incrementDice("difficulty"), ["prevent"]))
              }, "+")
            ]),
            t[21] || (t[21] = h("span", { class: "dice-info" }, "d8 (Purple)", -1))
          ]),
          h("div", wc, [
            t[22] || (t[22] = h("label", null, "Challenge Dice", -1)),
            h("div", Cc, [
              h("button", {
                class: "dice-btn minus",
                onClick: t[9] || (t[9] = Re((r) => l.decrementDice("challenge"), ["prevent"]))
              }, "−"),
              Qt(h("input", {
                "onUpdate:modelValue": t[10] || (t[10] = (r) => n.additionalDice.challenge = r),
                type: "number",
                class: "dice-input",
                min: "0"
              }, null, 512), [
                [
                  ss,
                  n.additionalDice.challenge,
                  void 0,
                  { number: !0 }
                ]
              ]),
              h("button", {
                class: "dice-btn plus",
                onClick: t[11] || (t[11] = Re((r) => l.incrementDice("challenge"), ["prevent"]))
              }, "+")
            ]),
            t[23] || (t[23] = h("span", { class: "dice-info" }, "d12 (Dark Red)", -1))
          ])
        ])
      ])
    ]),
    h("div", kc, [
      h("button", {
        class: "btn btn-primary",
        onClick: t[12] || (t[12] = (...r) => l.rollDice && l.rollDice(...r))
      }, "Roll Dice")
    ])
  ]);
}
const nn = /* @__PURE__ */ gi(ic, [["render", Dc], ["__scopeId", "data-v-1a49c3a1"]]);
class Ac extends Dialog {
  constructor(s, i, n) {
    const l = new sn(s, i, n), r = {
      close: {
        icon: '<i class="fas fa-times"></i>',
        label: "Close",
        callback: () => {
        }
      }
    };
    super(
      {
        title: `Roll ${s}`,
        content: '<div id="dice-roller-mount"></div>',
        buttons: r,
        default: "close"
      },
      {
        width: 500,
        height: "auto",
        classes: ["genesys", "dice-roller-dialog"]
      }
    );
    tt(this, "diceRoller");
    tt(this, "vueApp", null);
    this.diceRoller = l;
  }
  activateListeners(s) {
    super.activateListeners(s);
    const n = (s[0] || s).querySelector("#dice-roller-mount");
    if (!n) return;
    const l = this.diceRoller, r = this._onRollDice.bind(this);
    this.vueApp = hl({
      components: { DiceRollerDialogComponent: nn },
      render: () => fl(nn, {
        skillName: l.skillName,
        proficiencyDice: l.baseDice.proficiency,
        abilityDice: l.baseDice.ability,
        onRoll: r
      })
    }), this.vueApp.mount(n);
  }
  close(s = {}) {
    return this.vueApp && (this.vueApp.unmount(), this.vueApp = null), super.close(s);
  }
  _onRollDice(s) {
    const { additionalDice: i } = s;
    this.diceRoller.additionalDice = i;
    const n = this.diceRoller.rollDice();
    this._postResultsToChat(n), this.close();
  }
  _postResultsToChat(s) {
    const i = s.summary, n = s.rolls;
    let l = `<div class="genesys-roll-result">
      <h3>${this.diceRoller.skillName} Roll</h3>

      <div class="dice-rolls-summary">`;
    const r = ["proficiency", "ability", "boost", "challenge", "difficulty", "setback"];
    for (const o of r) {
      const c = n[o];
      if (c.length === 0) continue;
      const f = sn.getDiceVisuals()[o];
      let g = "";
      for (let b = 0; b < c.length; b++)
        g += `<span style="font-family: Genesys; font-size: 16px; color: ${f.color}; margin-right: 4px;">${f.symbol}</span>`;
      l += `<div class="dice-type-group" style="margin: 8px 0;">
        <div style="color: #000000; margin-bottom: 4px;">
          <strong>${f.label}:</strong> ${g}
        </div>
        <div style="font-family: Genesys; font-size: 16px; color: #000000; letter-spacing: 2px;">`;
      for (const b of c) {
        if (b.blank)
          l += "−";
        else {
          if (b.success)
            for (let k = 0; k < b.success; k++)
              l += '<span style="color: #41ad48;">s</span>';
          if (b.failure)
            for (let k = 0; k < b.failure; k++)
              l += '<span style="color: #ef4444;">f</span>';
          if (b.advantage)
            for (let k = 0; k < b.advantage; k++)
              l += '<span style="color: #3b82f6;">a</span>';
          if (b.threat)
            for (let k = 0; k < b.threat; k++)
              l += '<span style="color: #f97316;">h</span>';
          b.triumph && (l += '<span style="color: #d4af37;">t</span>'), b.despair && (l += '<span style="color: #991b1b;">d</span>');
        }
        l += " ";
      }
      l += "</div></div>";
    }
    l += `</div>

    <div class="roll-summary" style="margin-top: 12px; padding: 12px; background: #3a3a3a; border-radius: 3px; border: 1px solid #505050; display: grid; grid-template-columns: 1fr auto; gap: 12px;">`, i.success > 0 ? l += `<div style="font-size: 14px;"><strong style="color: #41ad48;">(${i.success}) Success${i.success !== 1 ? "es" : ""}!</strong></div>` : i.failure > 0 ? l += `<div style="font-size: 14px;"><strong style="color: #ef4444;">(${i.failure}) Failure${i.failure !== 1 ? "s" : ""}!</strong></div>` : l += '<div style="font-size: 14px;"><strong style="color: #ef4444;">(0) Failure!</strong></div>', l += '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">', i.success > 0 ? l += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
        <div style="font-family: Genesys; font-size: 16px; color: #41ad48;">s</div>
        <div style="color: #41ad48; font-weight: bold; font-size: 11px;">${i.success}</div>
      </div>` : i.failure > 0 && (l += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
        <div style="font-family: Genesys; font-size: 16px; color: #ef4444;">f</div>
        <div style="color: #ef4444; font-weight: bold; font-size: 11px;">${i.failure}</div>
      </div>`), l += "</div>", (i.advantage > 0 || i.threat > 0) && (i.advantage > 0 ? l += `<div style="font-size: 14px;"><strong style="color: #3b82f6;">(${i.advantage}) Advantage${i.advantage !== 1 ? "s" : ""}!</strong></div>` : i.threat > 0 && (l += `<div style="font-size: 14px;"><strong style="color: #f97316;">(${i.threat}) Threat${i.threat !== 1 ? "s" : ""}!</strong></div>`), l += '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">', i.advantage > 0 && (l += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #3b82f6;">a</div>
          <div style="color: #3b82f6; font-weight: bold; font-size: 11px;">${i.advantage}</div>
        </div>`), i.threat > 0 && i.advantage === 0 && (l += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #f97316;">h</div>
          <div style="color: #f97316; font-weight: bold; font-size: 11px;">${i.threat}</div>
        </div>`), l += "</div>"), i.triumph > 0 && (l += `<div style="font-size: 14px;"><strong style="color: #d4af37;">▲ (${i.triumph}) Triumph${i.triumph !== 1 ? "s" : ""}!</strong></div>`, l += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">
        <div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #d4af37;">t</div>
          <div style="color: #d4af37; font-weight: bold; font-size: 11px;">${i.triumph}</div>
        </div>
      </div>`), i.despair > 0 && (l += `<div style="font-size: 14px;"><strong style="color: #991b1b;">▼ (${i.despair}) Despair!</strong></div>`, l += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">
        <div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #991b1b;">d</div>
          <div style="color: #991b1b; font-weight: bold; font-size: 11px;">${i.despair}</div>
        </div>
      </div>`), l += "</div></div>", ChatMessage.create({
      content: l,
      speaker: ChatMessage.getSpeaker({ actor: game.user.character })
    });
  }
}
const Rc = {
  name: "SkillTable",
  props: {
    title: {
      type: String,
      required: !0
    },
    skills: {
      type: Object,
      required: !0
    },
    customSkills: {
      type: Object,
      default: () => ({})
    },
    category: {
      type: String,
      required: !0
    },
    customCategory: {
      type: String,
      default: null
    },
    isCustom: {
      type: Boolean,
      default: !1
    },
    isCustomKnowledge: {
      type: Boolean,
      default: !1
    },
    characteristics: {
      type: Array,
      required: !0
    }
  },
  mounted() {
  },
  methods: {
    openDiceRoller(e, t) {
      this.$emit("open-roller", {
        skillName: e.name,
        skillPath: `${this.category}.${t}`,
        proficiencyDice: e.proficiencyDice,
        abilityDice: e.abilityDice
      });
    },
    openDiceRollerCustom(e, t) {
      this.$emit("open-roller", {
        skillName: e.name,
        skillPath: `${this.customCategory}.${t}`,
        proficiencyDice: e.proficiencyDice,
        abilityDice: e.abilityDice
      });
    },
    emitUpdateField(e, t) {
      const s = t.target.type === "checkbox" ? t.target.checked : t.target.type === "number" ? parseInt(t.target.value, 10) || 0 : t.target.value;
      this.$emit("update-field", { fieldPath: e, value: s });
    },
    toggleRank(e, t, s = null) {
      const n = `system.skills.${s || this.category}.${e}.rank`;
      this.$emit("update-field", { fieldPath: n, value: t + 1, isRankToggle: !0 });
    },
    substring(e, t, s) {
      return e.substring(t, s);
    },
    addSkill() {
      const e = this.customCategory || this.category, t = `custom_${Date.now()}`;
      this.$emit("add-skill", {
        category: e,
        skillKey: t,
        skillData: {
          name: "New Skill",
          characteristic: this.characteristics[0],
          rank: 0,
          career: !1
        }
      });
    },
    removeSkill() {
      if (!this.isCustom && !this.isCustomKnowledge)
        return;
      const e = this.customCategory || this.category, t = this.isCustomKnowledge ? this.customSkills : this.skills, s = Object.entries(t).filter(([l, r]) => r);
      if (s.length === 0)
        return;
      if (s.length === 1) {
        const [l, r] = s[0];
        confirm(`Remove skill "${r.name || "Unnamed"}"?`) && this.$emit("remove-skill", { category: e, skillKey: l });
        return;
      }
      const i = s.map(
        ([l, r]) => `<option value="${l}">${r.name || "Unnamed"}</option>`
      ).join("");
      new Dialog(
        {
          title: "Remove Skill",
          content: `
            <div>
              <label style="font-weight: bold;">Select skill to remove:</label>
              <select id="skill-to-remove" style="width: 100%; padding: 5px; margin-top: 5px;">
                ${i}
              </select>
            </div>
          `,
          buttons: {
            remove: {
              icon: '<i class="fas fa-trash"></i>',
              label: "Remove",
              callback: (l) => {
                var c;
                const o = (c = (l instanceof jQuery ? l[0] : l).querySelector("#skill-to-remove")) == null ? void 0 : c.value;
                o && this.$emit("remove-skill", { category: e, skillKey: o });
              }
            },
            cancel: {
              icon: '<i class="fas fa-times"></i>',
              label: "Cancel"
            }
          },
          default: "remove"
        },
        { width: 400 }
      ).render(!0);
    }
  }
}, Tc = { class: "skills-table" }, Fc = { style: { display: "flex", "justify-content": "space-between", "align-items": "center", "margin-bottom": "10px" } }, Oc = {
  key: 0,
  style: { display: "flex", gap: "5px" }
}, Ec = ["disabled"], Mc = { class: "skill-table" }, Pc = { class: "skill-name" }, Ic = { class: "skill-name" }, Nc = ["onClick"], $c = { class: "skill-char" }, jc = ["onChange"], Lc = ["value", "selected"], Hc = ["title"], Uc = { class: "skill-dice" }, Vc = { class: "dice-pool" }, Kc = { class: "skill-career" }, Bc = ["checked", "onChange"], Wc = { class: "skill-rank" }, zc = ["onClick"], Gc = { class: "skill-name" }, qc = ["onClick"], Yc = { class: "skill-char" }, Jc = ["title"], Xc = { class: "skill-dice" }, Qc = { class: "dice-pool" }, Zc = { class: "skill-career" }, ea = ["checked", "onChange"], ta = { class: "skill-rank" }, sa = ["onClick"];
function ia(e, t, s, i, n, l) {
  return N(), U("div", Tc, [
    h("div", Fc, [
      h("h3", null, me(s.title), 1),
      s.isCustom || s.isCustomKnowledge ? (N(), U("div", Oc, [
        h("button", {
          type: "button",
          class: "skill-btn-add",
          onClick: t[0] || (t[0] = Re((...r) => l.addSkill && l.addSkill(...r), ["prevent"])),
          title: "Add skill"
        }, "+"),
        h("button", {
          type: "button",
          class: "skill-btn-remove",
          onClick: t[1] || (t[1] = Re((...r) => l.removeSkill && l.removeSkill(...r), ["prevent"])),
          title: "Remove last skill",
          disabled: s.isCustom || s.isCustomKnowledge ? Object.keys(s.customSkills).length === 0 : Object.keys(s.skills).length === 0
        }, "−", 8, Ec)
      ])) : ho("", !0)
    ]),
    h("table", Mc, [
      h("thead", null, [
        h("tr", null, [
          h("th", Pc, me(s.isCustomKnowledge ? "Skill Name" : "Skill"), 1),
          t[2] || (t[2] = h("th", { class: "skill-char" }, "Char", -1)),
          t[3] || (t[3] = h("th", { class: "skill-dice" }, "Dice Pool", -1)),
          t[4] || (t[4] = h("th", { class: "skill-career" }, "Career?", -1)),
          t[5] || (t[5] = h("th", { class: "skill-rank" }, "Rank", -1))
        ])
      ]),
      h("tbody", null, [
        (N(!0), U(Y, null, ge(s.skills, (r, o) => (N(), U("tr", {
          key: o,
          class: "skill-row"
        }, [
          h("td", Ic, [
            h("span", {
              class: "skill-name-clickable",
              onClick: (c) => l.openDiceRoller(r, o)
            }, me(r.name), 9, Nc)
          ]),
          h("td", $c, [
            s.isCustom || s.isCustomKnowledge ? (N(), U("select", {
              key: 0,
              class: "skill-characteristic-select",
              onChange: (c) => l.emitUpdateField(`system.skills.${s.category}.${o}.characteristic`, c)
            }, [
              (N(!0), U(Y, null, ge(s.characteristics, (c) => (N(), U("option", {
                key: c,
                value: c,
                selected: r.characteristic === c
              }, me(l.substring(c, 0, 3)), 9, Lc))), 128))
            ], 40, jc)) : (N(), U("span", {
              key: 1,
              title: r.characteristic
            }, me(l.substring(r.characteristic, 0, 3)), 9, Hc))
          ]),
          h("td", Uc, [
            h("div", Vc, [
              (N(!0), U(Y, null, ge(r.proficiencyDice, (c) => (N(), U("div", {
                key: `prof-${c}`,
                class: "die proficiency-die",
                title: "Proficiency"
              }, " ⬢ "))), 128)),
              (N(!0), U(Y, null, ge(r.abilityDice, (c) => (N(), U("div", {
                key: `abil-${c}`,
                class: "die ability-die",
                title: "Ability"
              }, " ◆ "))), 128))
            ])
          ]),
          h("td", Kc, [
            h("input", {
              type: "checkbox",
              class: "skill-career-checkbox",
              checked: r.career,
              onChange: (c) => l.emitUpdateField(`system.skills.${s.category}.${o}.career`, c)
            }, null, 40, Bc)
          ]),
          h("td", Wc, [
            (N(), U(Y, null, ge(5, (c) => h("div", {
              key: c,
              class: Ot(["skill-rank-box", { marked: c <= r.rank }]),
              onClick: (d) => l.toggleRank(o, c - 1)
            }, null, 10, zc)), 64))
          ])
        ]))), 128)),
        (N(!0), U(Y, null, ge(s.customSkills, (r, o) => (N(), U("tr", {
          key: `custom-${o}`,
          class: "skill-row"
        }, [
          h("td", Gc, [
            h("span", {
              class: "skill-name-clickable",
              onClick: (c) => l.openDiceRollerCustom(r, o)
            }, me(r.name), 9, qc)
          ]),
          h("td", Yc, [
            h("span", {
              title: r.characteristic
            }, me(l.substring(r.characteristic, 0, 3)), 9, Jc)
          ]),
          h("td", Xc, [
            h("div", Qc, [
              (N(!0), U(Y, null, ge(r.proficiencyDice, (c) => (N(), U("div", {
                key: `prof-${c}`,
                class: "die proficiency-die",
                title: "Proficiency"
              }, " ⬢ "))), 128)),
              (N(!0), U(Y, null, ge(r.abilityDice, (c) => (N(), U("div", {
                key: `abil-${c}`,
                class: "die ability-die",
                title: "Ability"
              }, " ◆ "))), 128))
            ])
          ]),
          h("td", Zc, [
            h("input", {
              type: "checkbox",
              class: "skill-career-checkbox",
              checked: r.career,
              onChange: (c) => l.emitUpdateField(`system.skills.${s.customCategory}.${o}.career`, c)
            }, null, 40, ea)
          ]),
          h("td", ta, [
            (N(), U(Y, null, ge(5, (c) => h("div", {
              key: c,
              class: Ot(["skill-rank-box", { marked: c <= r.rank }]),
              onClick: (d) => l.toggleRank(o, c - 1, s.customCategory)
            }, null, 10, sa)), 64))
          ])
        ]))), 128))
      ])
    ])
  ]);
}
const na = /* @__PURE__ */ gi(Rc, [["render", ia], ["__scopeId", "data-v-bc8f9b5b"]]), la = {
  name: "CharacterSheet",
  components: {
    SkillTable: na
  },
  props: {
    actor: {
      type: Object,
      required: !0
    }
  },
  data() {
    return {
      characteristics: ["brawn", "agility", "intellect", "cunning", "willpower", "presence"]
    };
  },
  mounted() {
  },
  watch: {
    "actor.system.skills": {
      handler() {
        this.$forceUpdate();
      },
      deep: !0
    }
  },
  computed: {
    system() {
      return this.actor.system || {};
    },
    skillsWithDice() {
      return this.calculateAllDicePools();
    }
  },
  methods: {
    updateField(e, t) {
      let s, i, n;
      t ? (s = e, i = t.target.type === "number" ? parseInt(t.target.value, 10) || 0 : t.target.value) : (s = e.fieldPath, i = e.value, n = e.isRankToggle), this.$emit("update-field", { fieldPath: s, value: i, isRankToggle: n });
    },
    capitalizeFirst(e) {
      return e.charAt(0).toUpperCase() + e.slice(1);
    },
    calculateAllDicePools() {
      const e = {}, t = this.system;
      return Object.entries(t.skills || {}).forEach(([s, i]) => {
        e[s] = {}, Object.entries(i).forEach(([n, l]) => {
          if (!l) return;
          const r = t.characteristics[l.characteristic] || 0, o = l.rank || 0, c = Math.max(r, o), d = Math.min(r, o), f = c - d;
          e[s][n] = {
            ...l,
            charValue: r,
            totalDice: c,
            proficiencyDice: d,
            abilityDice: f
          };
        });
      }), e;
    },
    openDiceRoller(e) {
      this.$emit("open-roller", e);
    },
    addSkill(e) {
      const { category: t, skillKey: s, skillData: i } = e, l = `
        <div style="display: flex; flex-direction: column; gap: 15px;">
          <div>
            <label style="font-weight: bold;">Skill Name:</label>
            <input type="text" id="skill-name" placeholder="Enter skill name" style="width: 100%; padding: 5px; margin-top: 5px; box-sizing: border-box;" />
          </div>
          <div>
            <label style="font-weight: bold;">Characteristic:</label>
            <select id="skill-char" style="width: 100%; padding: 5px; margin-top: 5px; box-sizing: border-box;">
              ${["brawn", "agility", "intellect", "cunning", "willpower", "presence"].map((o) => `<option value="${o}">${o}</option>`).join("")}
            </select>
          </div>
        </div>
      `;
      new Dialog(
        {
          title: "Add Custom Skill",
          content: l,
          buttons: {
            add: {
              icon: '<i class="fas fa-check"></i>',
              label: "Add",
              callback: (o) => {
                var g, b;
                const c = o instanceof jQuery ? o[0] : o, d = ((g = c.querySelector("#skill-name")) == null ? void 0 : g.value) || "", f = ((b = c.querySelector("#skill-char")) == null ? void 0 : b.value) || "intellect";
                d.trim() && this.$emit("add-skill", {
                  category: t,
                  skillKey: s,
                  skillData: {
                    name: d,
                    characteristic: f,
                    rank: 0,
                    career: !1
                  }
                });
              }
            },
            cancel: {
              icon: '<i class="fas fa-times"></i>',
              label: "Cancel"
            }
          },
          default: "add"
        },
        { width: 400 }
      ).render(!0);
    },
    removeSkill(e) {
      const { category: t, skillKey: s } = e, i = `system.skills.${t}.${s}`;
      this.$emit("remove-skill", { fieldPath: i });
    }
  }
}, ra = {
  class: "genesys-character-sheet",
  autocomplete: "off"
}, oa = { class: "sheet-header" }, ca = { class: "header-row" }, aa = { class: "form-group" }, ua = ["value"], fa = { class: "form-group" }, da = ["value"], ha = { class: "form-group" }, pa = ["value"], ga = { class: "form-group" }, ma = ["value"], ya = { class: "sheet-body" }, ba = { class: "stats-row" }, va = { class: "stat-box" }, _a = ["value"], xa = { class: "stat-box" }, Sa = { class: "stat-pair" }, wa = { class: "stat-input" }, Ca = ["value"], ka = { class: "stat-input" }, Da = ["value"], Aa = { class: "stat-box" }, Ra = { class: "stat-pair" }, Ta = { class: "stat-input" }, Fa = ["value"], Oa = { class: "stat-input" }, Ea = ["value"], Ma = { class: "stat-box" }, Pa = { class: "stat-pair" }, Ia = { class: "stat-input" }, Na = ["value"], $a = { class: "stat-input" }, ja = ["value"], La = { class: "characteristics-section" }, Ha = { class: "characteristics-grid" }, Ua = ["for"], Va = ["id", "name", "value", "onChange"], Ka = { class: "skills-section" }, Ba = { class: "skills-columns" }, Wa = { class: "skills-column" }, za = { class: "skills-column" };
function Ga(e, t, s, i, n, l) {
  const r = Er("SkillTable");
  return N(), U("form", ra, [
    h("div", oa, [
      h("div", ca, [
        h("div", aa, [
          t[11] || (t[11] = h("label", { for: "name" }, "Character Name", -1)),
          h("input", {
            type: "text",
            id: "name",
            name: "name",
            value: s.actor.name,
            onChange: t[0] || (t[0] = (o) => l.updateField("name", o))
          }, null, 40, ua)
        ]),
        h("div", fa, [
          t[12] || (t[12] = h("label", { for: "species" }, "Species/Archetype", -1)),
          h("input", {
            type: "text",
            id: "species",
            name: "system.species",
            value: l.system.species,
            onChange: t[1] || (t[1] = (o) => l.updateField("system.species", o))
          }, null, 40, da)
        ]),
        h("div", ha, [
          t[13] || (t[13] = h("label", { for: "career" }, "Career", -1)),
          h("input", {
            type: "text",
            id: "career",
            name: "system.career",
            value: l.system.career,
            onChange: t[2] || (t[2] = (o) => l.updateField("system.career", o))
          }, null, 40, pa)
        ]),
        h("div", ga, [
          t[14] || (t[14] = h("label", { for: "player" }, "Player", -1)),
          h("input", {
            type: "text",
            id: "player",
            name: "system.player",
            value: l.system.player,
            onChange: t[3] || (t[3] = (o) => l.updateField("system.player", o))
          }, null, 40, ma)
        ])
      ])
    ]),
    h("div", ya, [
      h("div", ba, [
        h("div", va, [
          t[15] || (t[15] = h("h3", null, "Soak Value", -1)),
          h("input", {
            type: "number",
            name: "system.soakValue",
            value: l.system.soakValue,
            onChange: t[4] || (t[4] = (o) => l.updateField("system.soakValue", o)),
            min: "0"
          }, null, 40, _a)
        ]),
        h("div", xa, [
          t[18] || (t[18] = h("h3", null, "Wounds", -1)),
          h("div", Sa, [
            h("div", wa, [
              t[16] || (t[16] = h("label", { for: "wounds-threshold" }, "Threshold", -1)),
              h("input", {
                type: "number",
                id: "wounds-threshold",
                name: "system.wounds.threshold",
                value: l.system.wounds.threshold,
                onChange: t[5] || (t[5] = (o) => l.updateField("system.wounds.threshold", o)),
                min: "0"
              }, null, 40, Ca)
            ]),
            h("div", ka, [
              t[17] || (t[17] = h("label", { for: "wounds-current" }, "Current", -1)),
              h("input", {
                type: "number",
                id: "wounds-current",
                name: "system.wounds.current",
                value: l.system.wounds.current,
                onChange: t[6] || (t[6] = (o) => l.updateField("system.wounds.current", o)),
                min: "0"
              }, null, 40, Da)
            ])
          ])
        ]),
        h("div", Aa, [
          t[21] || (t[21] = h("h3", null, "Strain", -1)),
          h("div", Ra, [
            h("div", Ta, [
              t[19] || (t[19] = h("label", { for: "strain-threshold" }, "Threshold", -1)),
              h("input", {
                type: "number",
                id: "strain-threshold",
                name: "system.strain.threshold",
                value: l.system.strain.threshold,
                onChange: t[7] || (t[7] = (o) => l.updateField("system.strain.threshold", o)),
                min: "0"
              }, null, 40, Fa)
            ]),
            h("div", Oa, [
              t[20] || (t[20] = h("label", { for: "strain-current" }, "Current", -1)),
              h("input", {
                type: "number",
                id: "strain-current",
                name: "system.strain.current",
                value: l.system.strain.current,
                onChange: t[8] || (t[8] = (o) => l.updateField("system.strain.current", o)),
                min: "0"
              }, null, 40, Ea)
            ])
          ])
        ]),
        h("div", Ma, [
          t[24] || (t[24] = h("h3", null, "Defense", -1)),
          h("div", Pa, [
            h("div", Ia, [
              t[22] || (t[22] = h("label", { for: "defense-ranged" }, "Ranged", -1)),
              h("input", {
                type: "number",
                id: "defense-ranged",
                name: "system.defense.ranged",
                value: l.system.defense.ranged,
                onChange: t[9] || (t[9] = (o) => l.updateField("system.defense.ranged", o)),
                min: "0"
              }, null, 40, Na)
            ]),
            h("div", $a, [
              t[23] || (t[23] = h("label", { for: "defense-melee" }, "Melee", -1)),
              h("input", {
                type: "number",
                id: "defense-melee",
                name: "system.defense.melee",
                value: l.system.defense.melee,
                onChange: t[10] || (t[10] = (o) => l.updateField("system.defense.melee", o)),
                min: "0"
              }, null, 40, ja)
            ])
          ])
        ])
      ]),
      h("div", La, [
        t[25] || (t[25] = h("h2", null, "Characteristics", -1)),
        h("div", Ha, [
          (N(!0), U(Y, null, ge(n.characteristics, (o) => (N(), U("div", {
            key: o,
            class: "characteristic"
          }, [
            h("label", { for: o }, me(l.capitalizeFirst(o)), 9, Ua),
            h("input", {
              type: "number",
              id: o,
              name: `system.characteristics.${o}`,
              value: l.system.characteristics[o],
              onChange: (c) => l.updateField(`system.characteristics.${o}`, c),
              min: "1",
              max: "5"
            }, null, 40, Va)
          ]))), 128))
        ])
      ]),
      h("div", Ka, [
        t[26] || (t[26] = h("h2", null, "Skills", -1)),
        h("div", Ba, [
          h("div", Wa, [
            ee(r, {
              title: "General Skills",
              skills: l.skillsWithDice.general,
              category: "general",
              characteristics: n.characteristics,
              onOpenRoller: l.openDiceRoller,
              onUpdateField: l.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"]),
            ee(r, {
              title: "Magic Skills",
              skills: l.skillsWithDice.magic,
              category: "magic",
              characteristics: n.characteristics,
              onOpenRoller: l.openDiceRoller,
              onUpdateField: l.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"])
          ]),
          h("div", za, [
            ee(r, {
              title: "Combat Skills",
              skills: l.skillsWithDice.combat,
              category: "combat",
              characteristics: n.characteristics,
              onOpenRoller: l.openDiceRoller,
              onUpdateField: l.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"]),
            ee(r, {
              title: "Social Skills",
              skills: l.skillsWithDice.social,
              category: "social",
              characteristics: n.characteristics,
              onOpenRoller: l.openDiceRoller,
              onUpdateField: l.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"]),
            ee(r, {
              title: "Knowledge Skills",
              skills: {},
              "custom-skills": l.skillsWithDice.customKnowledge,
              category: "knowledge",
              "custom-category": "customKnowledge",
              "is-custom-knowledge": "",
              characteristics: n.characteristics,
              onOpenRoller: l.openDiceRoller,
              onUpdateField: l.updateField,
              onAddSkill: l.addSkill,
              onRemoveSkill: l.removeSkill
            }, null, 8, ["custom-skills", "characteristics", "onOpenRoller", "onUpdateField", "onAddSkill", "onRemoveSkill"]),
            ee(r, {
              title: "Custom Skills",
              skills: l.skillsWithDice.custom,
              category: "custom",
              "is-custom": "",
              characteristics: n.characteristics,
              onOpenRoller: l.openDiceRoller,
              onUpdateField: l.updateField,
              onAddSkill: l.addSkill,
              onRemoveSkill: l.removeSkill
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField", "onAddSkill", "onRemoveSkill"])
          ])
        ])
      ])
    ])
  ]);
}
const qa = /* @__PURE__ */ gi(la, [["render", Ga], ["__scopeId", "data-v-79a34618"]]);
class Ya extends ActorSheet {
  constructor() {
    super(...arguments);
    tt(this, "vueApp", null);
  }
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["genesys", "sheet", "actor", "player"],
      template: "systems/blargh-genesys/templates/sheets/character-sheet.html",
      width: 1200,
      height: 1200,
      scrollY: [".sheet-body"]
    });
  }
  get title() {
    return `${this.actor.name} - Character`;
  }
  async getData(s) {
    const i = await super.getData(s);
    return i.system = this.actor.system, i.actor = this.actor, i;
  }
  async render(s = !1, i = {}) {
    return this.vueApp && (this.vueApp.unmount(), this.vueApp = null), super.render(s, i);
  }
  activateListeners(s) {
    super.activateListeners(s);
    const i = s[0] || s;
    let n = i.querySelector("form");
    if (!n && i.tagName === "FORM" && (n = i), !n) {
      console.error("Character Sheet | No form found");
      return;
    }
    console.log("Character Sheet | Mounting Vue app");
    const l = this.actor, r = this.handleUpdateField.bind(this), o = this.handleOpenRoller.bind(this), c = this.handleAddSkill.bind(this), d = this.handleRemoveSkill.bind(this), f = document.createElement("div");
    f.id = "vue-app-container", n.appendChild(f), this.vueApp = hl({
      render: () => fl(qa, {
        actor: l,
        onUpdateField: r,
        onOpenRoller: o,
        onAddSkill: c,
        onRemoveSkill: d
      }),
      data() {
        return { actor: l };
      }
    }), this.vueApp.config.errorHandler = (g) => {
      console.error("Vue error:", g);
    }, this.vueApp.mount(f);
  }
  handleUpdateField(s) {
    const { fieldPath: i, value: n, isRankToggle: l } = s;
    if (l) {
      const r = i.split(".");
      let o = 0;
      if (r.length === 5) {
        const [, , d, f] = r;
        o = this.actor.system.skills[d][f].rank || 0;
      }
      const c = o === n ? Math.max(0, n - 1) : n;
      this.actor.update({ [i]: c });
    } else
      this.actor.update({ [i]: n });
  }
  handleOpenRoller(s) {
    new Ac(
      s.skillName,
      s.abilityDice,
      s.proficiencyDice
    ).render(!0);
  }
  handleAddSkill(s) {
    const { category: i, skillKey: n, skillData: l } = s, r = `system.skills.${i}.${n}`;
    this.actor.update({ [r]: l });
  }
  handleRemoveSkill(s) {
    const { fieldPath: i } = s, n = {};
    n[i] = null, this.actor.update(n).catch((l) => {
      console.error("Character Sheet | skill removal update failed:", l);
    });
  }
}
console.log("Genesys | Loading system");
Hooks.once("init", () => {
  console.log("Genesys | Initializing"), CONFIG.Actor.dataModels.player = _l, CONFIG.Actor.typeLabels = {
    player: "Character",
    vehicle: "Vehicle"
  }, Actors.unregisterSheet("core", ActorSheet), Actors.registerSheet("blargh-genesys", Ya, {
    types: ["player"],
    makeDefault: !0
  }), Handlebars.registerHelper("substring", function(e, t, s) {
    return e.substring(t, s);
  }), Handlebars.registerHelper("times", function(e, t) {
    let s = "";
    for (let i = 0; i < e; i++)
      s += t.fn(i);
    return s;
  }), Handlebars.registerHelper("range", function(e) {
    return Array.from({ length: e }, (t, s) => s);
  }), Handlebars.registerHelper("add", function(e, t) {
    return e + t;
  }), Handlebars.registerHelper("lte", function(e, t) {
    return e <= t;
  });
});
Hooks.once("ready", () => {
  console.log("Genesys | System Ready");
});
//# sourceMappingURL=blargh-genesys.js.map
