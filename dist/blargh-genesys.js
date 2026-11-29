var pr = Object.defineProperty;
var gr = (e, t, s) => t in e ? pr(e, t, { enumerable: !0, configurable: !0, writable: !0, value: s }) : e[t] = s;
var tt = (e, t, s) => gr(e, typeof t != "symbol" ? t + "" : t, s);
const _t = {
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
  ],
  knowledge: [{ name: "Knowledge", characteristic: "intellect" }]
}, mr = [
  { name: "", characteristic: "brawn" },
  { name: "", characteristic: "agility" },
  { name: "", characteristic: "intellect" },
  { name: "", characteristic: "cunning" }
], yr = [
  { name: "", characteristic: "intellect" },
  { name: "", characteristic: "intellect" },
  { name: "", characteristic: "intellect" }
];
function vt(e) {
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
function br(e) {
  const t = foundry.data.fields, s = {};
  return e.forEach((i, n) => {
    const r = `custom-${n + 1}`;
    s[r] = new t.SchemaField({
      name: new t.StringField({ initial: i.name }),
      characteristic: new t.StringField({ initial: i.characteristic }),
      rank: new t.NumberField({ initial: 0, min: 0, max: 5 }),
      career: new t.BooleanField({ initial: !1 })
    });
  }), new t.SchemaField(s);
}
function _r(e) {
  const t = foundry.data.fields, s = {};
  return e.forEach((i, n) => {
    const r = `custom-knowledge-${n + 1}`;
    s[r] = new t.SchemaField({
      name: new t.StringField({ initial: i.name }),
      characteristic: new t.StringField({ initial: i.characteristic }),
      rank: new t.NumberField({ initial: 0, min: 0, max: 5 }),
      career: new t.BooleanField({ initial: !1 })
    });
  }), new t.SchemaField(s);
}
class vr extends foundry.abstract.TypeDataModel {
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
        general: vt(_t.general),
        magic: vt(_t.magic),
        combat: vt(_t.combat),
        social: vt(_t.social),
        knowledge: vt(_t.knowledge),
        customKnowledge: _r(yr),
        custom: br(mr)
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
function Qs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const B = {}, rt = [], Re = () => {
}, rn = () => !1, gs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ms = (e) => e.startsWith("onUpdate:"), ee = Object.assign, ei = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, xr = Object.prototype.hasOwnProperty, P = (e, t) => xr.call(e, t), A = Array.isArray, Ye = (e) => gt(e) === "[object Map]", ls = (e) => gt(e) === "[object Set]", Ci = (e) => gt(e) === "[object Date]", E = (e) => typeof e == "function", J = (e) => typeof e == "string", Oe = (e) => typeof e == "symbol", L = (e) => e !== null && typeof e == "object", ln = (e) => (L(e) || E(e)) && E(e.then) && E(e.catch), on = Object.prototype.toString, gt = (e) => on.call(e), wr = (e) => gt(e).slice(8, -1), cn = (e) => gt(e) === "[object Object]", ti = (e) => J(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Dt = /* @__PURE__ */ Qs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Cr = 1e4, ys = (e) => {
  let t = /* @__PURE__ */ Object.create(null), s = 0;
  return (i) => {
    const n = t[i];
    return n !== void 0 ? n : (++s > Cr && (t = /* @__PURE__ */ Object.create(null), s = 1), t[i] = e(i));
  };
}, Sr = /-\w/g, ue = /* @__PURE__ */ ys((e) => e.replace(Sr, (t) => t.slice(1).toUpperCase())), Dr = /\B([A-Z])/g, ct = /* @__PURE__ */ ys(
  (e) => e.replace(Dr, "-$1").toLowerCase()
), bs = /* @__PURE__ */ ys((e) => e.charAt(0).toUpperCase() + e.slice(1)), ks = /* @__PURE__ */ ys((e) => e ? `on${bs(e)}` : ""), He = (e, t) => !Object.is(e, t), is = (e, ...t) => {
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
let Si;
const _s = () => Si || (Si = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function ii(e) {
  if (A(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const i = e[s], n = J(i) ? Ar(i) : ii(i);
      if (n)
        for (const r in n)
          t[r] = n[r];
    }
    return t;
  } else if (J(e) || L(e))
    return e;
}
const Fr = /;(?![^(]*\))/g, Tr = /:([^]+)/, kr = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Ar(e) {
  const t = {};
  return e.replace(kr, (s) => s.startsWith("/*") ? "" : s).split(Fr).forEach((s) => {
    if (s) {
      const i = s.split(Tr);
      i.length > 1 && (t[i[0].trim()] = i[1].trim());
    }
  }), t;
}
function Mt(e) {
  let t = "";
  if (J(e))
    t = e;
  else if (A(e))
    for (let s = 0; s < e.length; s++) {
      const i = Mt(e[s]);
      i && (t += i + " ");
    }
  else if (L(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const Rr = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Or = /* @__PURE__ */ Qs(Rr);
function un(e) {
  return !!e || e === "";
}
function Er(e, t, s) {
  if (e.length !== t.length) return !1;
  let i = !0;
  for (let n = 0; i && n < e.length; n++)
    i = vs(e[n], t[n], s);
  return i;
}
function Di(e, t, s) {
  if (e.size !== t.size) return !1;
  const i = Array.from(t), n = new Uint8Array(i.length);
  for (const r of e) {
    let l = -1;
    for (let o = 0; o < i.length; o++)
      if (!n[o] && vs(r, i[o], s)) {
        l = o;
        break;
      }
    if (l < 0) return !1;
    n[l] = 1;
  }
  return !0;
}
function Mr(e, t, s) {
  let i = Ye(e), n = Ye(t);
  if (i || n || (i = ls(e), n = ls(t), i || n))
    return i && n ? Di(e, t, s) : !1;
  const r = Object.keys(e).length, l = Object.keys(t).length;
  if (r !== l)
    return !1;
  for (const o in e) {
    const c = P(e, o), d = P(t, o);
    if (c && !d || !c && d || !vs(e[o], t[o], s))
      return !1;
  }
  return Ti(e) === Ti(t);
}
function Fi(e, t, s, i) {
  s || (s = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [n, r] = s;
  if (n.has(e) || r.has(t))
    return n.get(e) === t && r.get(t) === e;
  n.set(e, t), r.set(t, e);
  const l = i(e, t, s);
  return n.delete(e), r.delete(t), l;
}
function vs(e, t, s) {
  if (e === t) return !0;
  let i = Ci(e), n = Ci(t);
  return i || n ? i && n ? e.getTime() === t.getTime() : !1 : (i = Oe(e), n = Oe(t), i || n ? e === t : (i = A(e), n = A(t), i || n ? i && n ? Fi(e, t, s, Er) : !1 : (i = L(e), n = L(t), i || n ? !i || !n ? !1 : Fi(e, t, s, Mr) : String(e) === String(t))));
}
function Ti(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? gt(e) : String(e);
}
const fn = (e) => !!(e && e.__v_isRef === !0), _e = (e) => J(e) ? e : e == null ? "" : A(e) || L(e) && (e.toString === on || !E(e.toString)) ? fn(e) ? _e(e.value) : JSON.stringify(e, dn, 2) : String(e), dn = (e, t) => fn(t) ? dn(e, t.value) : Ye(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [i, n], r) => (s[As(i, r) + " =>"] = n, s),
    {}
  )
} : ls(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => As(s))
} : Oe(t) ? As(t) : L(t) && !A(t) && !cn(t) ? String(t) : t, As = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Oe(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
/**
* @vue/reactivity v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let se;
class Pr {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && se && (se.active ? (this.parent = se, this.index = (se.scopes || (se.scopes = [])).push(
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
      const s = se;
      try {
        return se = this, t();
      } finally {
        se = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = se, se = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (se === this)
        se = this.prevScope;
      else {
        let t = se;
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
function Ir() {
  return se;
}
let G;
const Rs = /* @__PURE__ */ new WeakSet();
class hn {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, se && (se.active ? se.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Rs.has(this) && (Rs.delete(this), this.trigger()));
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
    this.flags |= 2, ki(this), mn(this);
    const t = G, s = ve;
    G = this, ve = !0;
    try {
      return this.fn();
    } finally {
      yn(this), G = t, ve = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        li(t);
      this.deps = this.depsTail = void 0, ki(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Rs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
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
let pn = 0, Ft, Tt;
function gn(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Tt, Tt = e;
    return;
  }
  e.next = Ft, Ft = e;
}
function ni() {
  pn++;
}
function ri() {
  if (--pn > 0)
    return;
  if (Tt) {
    let t = Tt;
    for (Tt = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; Ft; ) {
    let t = Ft;
    for (Ft = void 0; t; ) {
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
    i.version === -1 ? (i === s && (s = n), li(i), Nr(i)) : t = i, i.dep.activeLink = i.prevActiveLink, i.prevActiveLink = void 0, i = n;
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
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Pt) || (e.globalVersion = Pt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Vs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = G, i = ve;
  G = e, ve = !0;
  try {
    mn(e);
    const n = e.fn(e._value);
    (t.version === 0 || He(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
  } catch (n) {
    throw t.version++, n;
  } finally {
    G = s, ve = i, yn(e), e.flags &= -3;
  }
}
function li(e, t = !1) {
  const { dep: s, prevSub: i, nextSub: n } = e;
  if (i && (i.nextSub = n, e.prevSub = void 0), n && (n.prevSub = i, e.nextSub = void 0), s.subs === e && (s.subs = i, !i && s.computed)) {
    s.computed.flags &= -5;
    for (let r = s.computed.deps; r; r = r.nextDep)
      li(r, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function Nr(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let ve = !0;
const _n = [];
function Ee() {
  _n.push(ve), ve = !1;
}
function Me() {
  const e = _n.pop();
  ve = e === void 0 ? !0 : e;
}
function ki(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = G;
    G = void 0;
    try {
      t();
    } finally {
      G = s;
    }
  }
}
let Pt = 0;
class $r {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class vn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!G || !ve || G === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== G)
      s = this.activeLink = new $r(G, this), G.deps ? (s.prevDep = G.depsTail, G.depsTail.nextDep = s, G.depsTail = s) : G.deps = G.depsTail = s, xn(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const i = s.nextDep;
      i.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = i), s.prevDep = G.depsTail, s.nextDep = void 0, G.depsTail.nextDep = s, G.depsTail = s, G.deps === s && (G.deps = i);
    }
    return s;
  }
  trigger(t) {
    this.version++, Pt++, this.notify(t);
  }
  notify(t) {
    ni();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      ri();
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
const Ks = /* @__PURE__ */ new WeakMap(), lt = /* @__PURE__ */ Symbol(
  ""
), Bs = /* @__PURE__ */ Symbol(
  ""
), It = /* @__PURE__ */ Symbol(
  ""
);
function ne(e, t, s) {
  if (ve && G) {
    let i = Ks.get(e);
    i || Ks.set(e, i = /* @__PURE__ */ new Map());
    let n = i.get(s);
    n || (i.set(s, n = new vn()), n.map = i, n.key = s), n.track();
  }
}
function je(e, t, s, i, n, r) {
  const l = Ks.get(e);
  if (!l) {
    Pt++;
    return;
  }
  const o = (c) => {
    c && c.trigger();
  };
  if (ni(), t === "clear")
    l.forEach(o);
  else {
    const c = A(e), d = c && ti(s);
    if (c && s === "length") {
      const f = Number(i);
      l.forEach((g, _) => {
        (_ === "length" || _ === It || !Oe(_) && _ >= f) && o(g);
      });
    } else
      switch ((s !== void 0 || l.has(void 0)) && o(l.get(s)), d && o(l.get(It)), t) {
        case "add":
          c ? d && o(l.get("length")) : (o(l.get(lt)), Ye(e) && o(l.get(Bs)));
          break;
        case "delete":
          c || (o(l.get(lt)), Ye(e) && o(l.get(Bs)));
          break;
        case "set":
          Ye(e) && o(l.get(lt));
          break;
      }
  }
  ri();
}
function at(e) {
  const t = /* @__PURE__ */ V(e);
  return t === e || (ne(t, "iterate", It), /* @__PURE__ */ xe(e)) ? t : /* @__PURE__ */ Ve(e) ? /* @__PURE__ */ Je(e) ? t.map((s) => Xe(Pe(s))) : t.map(Xe) : t.map(Pe);
}
function xs(e) {
  return ne(e = /* @__PURE__ */ V(e), "iterate", It), e;
}
function Te(e, t) {
  return /* @__PURE__ */ Ve(e) ? Xe(/* @__PURE__ */ Je(e) ? Pe(t) : t) : Pe(t);
}
const Lr = {
  __proto__: null,
  [Symbol.iterator]() {
    return Os(this, Symbol.iterator, (e) => Te(this, e));
  },
  concat(...e) {
    return at(this).concat(
      ...e.map((t) => A(t) ? at(t) : t)
    );
  },
  entries() {
    return Os(this, "entries", (e) => (e[1] = Te(this, e[1]), e));
  },
  every(e, t) {
    return Ne(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Ne(
      this,
      "filter",
      e,
      t,
      (s) => s.map((i) => Te(this, i)),
      arguments
    );
  },
  find(e, t) {
    return Ne(
      this,
      "find",
      e,
      t,
      (s) => Te(this, s),
      arguments
    );
  },
  findIndex(e, t) {
    return Ne(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Ne(
      this,
      "findLast",
      e,
      t,
      (s) => Te(this, s),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Ne(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Ne(this, "forEach", e, t, void 0, arguments);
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
    return Ne(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return xt(this, "pop");
  },
  push(...e) {
    return xt(this, "push", e);
  },
  reduce(e, ...t) {
    return Ri(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ri(this, "reduceRight", e, t);
  },
  shift() {
    return xt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Ne(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return xt(this, "splice", e);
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
    return xt(this, "unshift", e);
  },
  values() {
    return Os(this, "values", (e) => Te(this, e));
  }
};
function Os(e, t, s) {
  const i = xs(e), n = i[t], r = n.call(i);
  if (i !== e && !/* @__PURE__ */ xe(e)) {
    if (r[Symbol.toStringTag] === "Array Iterator") {
      const l = Object.create(Object.getPrototypeOf(r));
      return l.next = () => Ai(r.next(), s), n !== wn[t] && Object.defineProperties(l, {
        return: {
          get() {
            const o = r.return;
            return typeof o == "function" ? o.bind(r) : o;
          }
        },
        throw: {
          get() {
            const o = r.throw;
            return typeof o == "function" ? o.bind(r) : o;
          }
        }
      }), l;
    }
    r._next = r.next, r.next = () => Ai(r._next(), s);
  }
  return r;
}
function Ai(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const wn = Array.prototype;
function Ne(e, t, s, i, n, r) {
  const l = xs(e), o = l !== e && !/* @__PURE__ */ xe(e), c = l[t];
  if (c !== wn[t]) {
    const g = c.apply(e, r);
    return o ? Pe(g) : g;
  }
  let d = s;
  l !== e && (o ? d = function(g, _) {
    return s.call(this, Te(e, g), _, e);
  } : s.length > 2 && (d = function(g, _) {
    return s.call(this, g, _, e);
  }));
  const f = c.call(l, d, i);
  return o && n ? n(f) : f;
}
function Ri(e, t, s, i) {
  const n = xs(e), r = n !== e && !/* @__PURE__ */ xe(e);
  let l = s, o = !1;
  n !== e && (r ? (o = i.length === 0, l = function(d, f, g) {
    return o && (o = !1, d = Te(e, d)), s.call(this, d, Te(e, f), g, e);
  }) : s.length > 3 && (l = function(d, f, g) {
    return s.call(this, d, f, g, e);
  }));
  const c = n[t](l, ...i);
  return o ? Te(e, c) : c;
}
function Es(e, t, s) {
  const i = /* @__PURE__ */ V(e);
  ne(i, "iterate", It);
  const n = i[t](...s);
  return (n === -1 || n === !1) && /* @__PURE__ */ ui(s[0]) ? (s[0] = /* @__PURE__ */ V(s[0]), i[t](...s)) : n;
}
function xt(e, t, s = []) {
  Ee(), ni();
  const i = (/* @__PURE__ */ V(e))[t].apply(e, s);
  return ri(), Me(), i;
}
const Hr = /* @__PURE__ */ Qs("__proto__,__v_isRef,__isVue"), Cn = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Oe)
);
function jr(e) {
  Oe(e) || (e = String(e));
  const t = /* @__PURE__ */ V(this);
  return ne(t, "has", e), t.hasOwnProperty(e);
}
class Sn {
  constructor(t = !1, s = !1) {
    this._isReadonly = t, this._isShallow = s;
  }
  get(t, s, i) {
    if (s === "__v_skip") return t.__v_skip;
    const n = this._isReadonly, r = this._isShallow;
    if (s === "__v_isReactive")
      return !n;
    if (s === "__v_isReadonly")
      return n;
    if (s === "__v_isShallow")
      return r;
    if (s === "__v_raw")
      return i === (n ? r ? Jr : kn : r ? Tn : Fn).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(i) ? t : void 0;
    const l = A(t);
    if (!n) {
      let c;
      if (l && (c = Lr[s]))
        return c;
      if (s === "hasOwnProperty")
        return jr;
    }
    const o = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ fe(t) ? t : i
    );
    if ((Oe(s) ? Cn.has(s) : Hr(s)) || (n || ne(t, "get", s), r))
      return o;
    if (/* @__PURE__ */ fe(o)) {
      const c = l && ti(s) ? o : o.value;
      return n && L(c) ? /* @__PURE__ */ Gs(c) : c;
    }
    return L(o) ? n ? /* @__PURE__ */ Gs(o) : /* @__PURE__ */ ci(o) : o;
  }
}
class Dn extends Sn {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, i, n) {
    let r = t[s];
    const l = A(t) && ti(s);
    if (!this._isShallow) {
      const d = /* @__PURE__ */ Ve(r);
      if (!/* @__PURE__ */ xe(i) && !/* @__PURE__ */ Ve(i) && (r = /* @__PURE__ */ V(r), i = /* @__PURE__ */ V(i)), !l && /* @__PURE__ */ fe(r) && !/* @__PURE__ */ fe(i))
        return d || (r.value = i), !0;
    }
    const o = l ? Number(s) < t.length : P(t, s), c = Reflect.set(
      t,
      s,
      i,
      /* @__PURE__ */ fe(t) ? t : n
    );
    return t === /* @__PURE__ */ V(n) && c && (o ? He(i, r) && je(t, "set", s, i) : je(t, "add", s, i)), c;
  }
  deleteProperty(t, s) {
    const i = P(t, s);
    t[s];
    const n = Reflect.deleteProperty(t, s);
    return n && i && je(t, "delete", s, void 0), n;
  }
  has(t, s) {
    const i = Reflect.has(t, s);
    return (!Oe(s) || !Cn.has(s)) && ne(t, "has", s), i;
  }
  ownKeys(t) {
    return ne(
      t,
      "iterate",
      A(t) ? "length" : lt
    ), Reflect.ownKeys(t);
  }
}
class Ur extends Sn {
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
const Vr = /* @__PURE__ */ new Dn(), Kr = /* @__PURE__ */ new Ur(), Br = /* @__PURE__ */ new Dn(!0);
const Ws = (e) => e, Yt = (e) => Reflect.getPrototypeOf(e);
function Wr(e, t, s) {
  return function(...i) {
    const n = this.__v_raw, r = /* @__PURE__ */ V(n), l = Ye(r), o = e === "entries" || e === Symbol.iterator && l, c = e === "keys" && l, d = n[e](...i), f = s ? Ws : t ? Xe : Pe;
    return !t && ne(
      r,
      "iterate",
      c ? Bs : lt
    ), ee(
      // inheriting all iterator properties
      Object.create(d),
      {
        // iterator protocol
        next() {
          const { value: g, done: _ } = d.next();
          return _ ? { value: g, done: _ } : {
            value: o ? [f(g[0]), f(g[1])] : f(g),
            done: _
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
function Gr(e, t) {
  const s = {
    get(n) {
      const r = this.__v_raw, l = /* @__PURE__ */ V(r), o = /* @__PURE__ */ V(n);
      e || (He(n, o) && ne(l, "get", n), ne(l, "get", o));
      const { has: c } = Yt(l), d = t ? Ws : e ? Xe : Pe;
      if (c.call(l, n))
        return d(r.get(n));
      if (c.call(l, o))
        return d(r.get(o));
      r !== l && r.get(n);
    },
    get size() {
      const n = this.__v_raw;
      return !e && ne(/* @__PURE__ */ V(n), "iterate", lt), n.size;
    },
    has(n) {
      const r = this.__v_raw, l = /* @__PURE__ */ V(r), o = /* @__PURE__ */ V(n);
      return e || (He(n, o) && ne(l, "has", n), ne(l, "has", o)), n === o ? r.has(n) : r.has(n) || r.has(o);
    },
    forEach(n, r) {
      const l = this, o = l.__v_raw, c = /* @__PURE__ */ V(o), d = t ? Ws : e ? Xe : Pe;
      return !e && ne(c, "iterate", lt), o.forEach((f, g) => n.call(r, d(f), d(g), l));
    }
  };
  return ee(
    s,
    e ? {
      add: Jt("add"),
      set: Jt("set"),
      delete: Jt("delete"),
      clear: Jt("clear")
    } : {
      add(n) {
        const r = /* @__PURE__ */ V(this), l = Yt(r), o = /* @__PURE__ */ V(n), c = !t && !/* @__PURE__ */ xe(n) && !/* @__PURE__ */ Ve(n) ? o : n;
        return l.has.call(r, c) || He(n, c) && l.has.call(r, n) || He(o, c) && l.has.call(r, o) || (r.add(c), je(r, "add", c, c)), this;
      },
      set(n, r) {
        !t && !/* @__PURE__ */ xe(r) && !/* @__PURE__ */ Ve(r) && (r = /* @__PURE__ */ V(r));
        const l = /* @__PURE__ */ V(this), { has: o, get: c } = Yt(l);
        let d = o.call(l, n);
        d || (n = /* @__PURE__ */ V(n), d = o.call(l, n));
        const f = c.call(l, n);
        return l.set(n, r), d ? He(r, f) && je(l, "set", n, r) : je(l, "add", n, r), this;
      },
      delete(n) {
        const r = /* @__PURE__ */ V(this), { has: l, get: o } = Yt(r);
        let c = l.call(r, n);
        c || (n = /* @__PURE__ */ V(n), c = l.call(r, n)), o && o.call(r, n);
        const d = r.delete(n);
        return c && je(r, "delete", n, void 0), d;
      },
      clear() {
        const n = /* @__PURE__ */ V(this), r = n.size !== 0, l = n.clear();
        return r && je(
          n,
          "clear",
          void 0,
          void 0
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((n) => {
    s[n] = Wr(n, e, t);
  }), s;
}
function oi(e, t) {
  const s = Gr(e, t);
  return (i, n, r) => n === "__v_isReactive" ? !e : n === "__v_isReadonly" ? e : n === "__v_isShallow" ? t : n === "__v_raw" ? i : Reflect.get(
    P(s, n) && n in i ? s : i,
    n,
    r
  );
}
const zr = {
  get: /* @__PURE__ */ oi(!1, !1)
}, qr = {
  get: /* @__PURE__ */ oi(!1, !0)
}, Yr = {
  get: /* @__PURE__ */ oi(!0, !1)
};
const Fn = /* @__PURE__ */ new WeakMap(), Tn = /* @__PURE__ */ new WeakMap(), kn = /* @__PURE__ */ new WeakMap(), Jr = /* @__PURE__ */ new WeakMap();
function Xr(e) {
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
  return /* @__PURE__ */ Ve(e) ? e : ai(
    e,
    !1,
    Vr,
    zr,
    Fn
  );
}
// @__NO_SIDE_EFFECTS__
function Zr(e) {
  return ai(
    e,
    !1,
    Br,
    qr,
    Tn
  );
}
// @__NO_SIDE_EFFECTS__
function Gs(e) {
  return ai(
    e,
    !0,
    Kr,
    Yr,
    kn
  );
}
function ai(e, t, s, i, n) {
  if (!L(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const r = n.get(e);
  if (r)
    return r;
  const l = Xr(wr(e));
  if (l === 0)
    return e;
  const o = new Proxy(
    e,
    l === 2 ? i : s
  );
  return n.set(e, o), o;
}
// @__NO_SIDE_EFFECTS__
function Je(e) {
  return /* @__PURE__ */ Ve(e) ? /* @__PURE__ */ Je(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Ve(e) {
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
function Qr(e) {
  return !P(e, "__v_skip") && Object.isExtensible(e) && an(e, "__v_skip", !0), e;
}
const Pe = (e) => L(e) ? /* @__PURE__ */ ci(e) : e, Xe = (e) => L(e) ? /* @__PURE__ */ Gs(e) : e;
// @__NO_SIDE_EFFECTS__
function fe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function el(e) {
  return /* @__PURE__ */ fe(e) ? e.value : e;
}
const tl = {
  get: (e, t, s) => t === "__v_raw" ? e : el(Reflect.get(e, t, s)),
  set: (e, t, s, i) => {
    const n = e[t];
    return /* @__PURE__ */ fe(n) && !/* @__PURE__ */ fe(s) ? (n.value = s, !0) : Reflect.set(e, t, s, i);
  }
};
function An(e) {
  return /* @__PURE__ */ Je(e) ? e : new Proxy(e, tl);
}
class sl {
  constructor(t, s, i) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new vn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Pt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = i;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    G !== this)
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
function il(e, t, s = !1) {
  let i, n;
  return E(e) ? i = e : (i = e.get, n = e.set), new sl(i, n, s);
}
const Xt = {}, os = /* @__PURE__ */ new WeakMap();
let nt;
function nl(e, t = !1, s = nt) {
  if (s) {
    let i = os.get(s);
    i || os.set(s, i = []), i.push(e);
  }
}
function rl(e, t, s = B) {
  const { immediate: i, deep: n, once: r, scheduler: l, augmentJob: o, call: c } = s, d = (k) => n ? k : /* @__PURE__ */ xe(k) || n === !1 || n === 0 ? Ue(k, 1) : Ue(k);
  let f, g, _, D, H = !1, O = !1;
  if (/* @__PURE__ */ fe(e) ? (g = () => e.value, H = /* @__PURE__ */ xe(e)) : /* @__PURE__ */ Je(e) ? (g = () => d(e), H = !0) : A(e) ? (O = !0, H = e.some((k) => /* @__PURE__ */ Je(k) || /* @__PURE__ */ xe(k)), g = () => e.map((k) => {
    if (/* @__PURE__ */ fe(k))
      return k.value;
    if (/* @__PURE__ */ Je(k))
      return d(k);
    if (E(k))
      return c ? c(k, 2) : k();
  })) : E(e) ? t ? g = c ? () => c(e, 2) : e : g = () => {
    if (_) {
      Ee();
      try {
        _();
      } finally {
        Me();
      }
    }
    const k = nt;
    nt = f;
    try {
      return c ? c(e, 3, [D]) : e(D);
    } finally {
      nt = k;
    }
  } : g = Re, t && n) {
    const k = g, Q = n === !0 ? 1 / 0 : n;
    g = () => Ue(k(), Q);
  }
  const X = Ir(), z = () => {
    f.stop(), X && X.active && ei(X.effects, f);
  };
  if (r && t) {
    const k = t;
    t = (...Q) => {
      try {
        return k(...Q);
      } finally {
        z();
      }
    };
  }
  let I = O ? new Array(e.length).fill(Xt) : Xt;
  const j = (k) => {
    if (!(!(f.flags & 1) || !f.dirty && !k))
      if (t) {
        const Q = f.run();
        if (k || n || H || (O ? Q.some((We, Ce) => He(We, I[Ce])) : He(Q, I))) {
          const We = nt;
          Ee();
          try {
            _ && _(), nt = f;
            const Ce = [
              Q,
              // pass undefined as the old value when it's changed for the first time
              I === Xt ? void 0 : O && I[0] === Xt ? [] : I,
              D
            ];
            I = Q, c ? c(t, 3, Ce) : (
              // @ts-expect-error
              t(...Ce)
            );
          } finally {
            nt = We, Me();
          }
        }
      } else
        f.run();
  };
  return o && o(j), f = new hn(g), f.scheduler = l ? () => l(j, !1) : j, D = (k) => nl(k, !1, f), _ = f.onStop = () => {
    const k = os.get(f);
    if (k) {
      if (c)
        c(k, 4);
      else
        for (const Q of k) Q();
      os.delete(f);
    }
  }, t ? i ? j(!0) : I = f.run() : l ? l(j.bind(null, !0), !0) : f.run(), z.pause = f.pause.bind(f), z.resume = f.resume.bind(f), z.stop = z, z;
}
function Ue(e, t = 1 / 0, s) {
  if (t <= 0 || !L(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, /* @__PURE__ */ fe(e))
    Ue(e.value, t, s);
  else if (A(e))
    for (let i = 0; i < e.length; i++)
      Ue(e[i], t, s);
  else if (ls(e) || Ye(e))
    e.forEach((i) => {
      Ue(i, t, s);
    });
  else if (cn(e)) {
    for (const i in e)
      Ue(e[i], t, s);
    for (const i of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, i) && Ue(e[i], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Vt(e, t, s, i) {
  try {
    return i ? e(...i) : e();
  } catch (n) {
    ws(n, t, s);
  }
}
function we(e, t, s, i) {
  if (E(e)) {
    const n = Vt(e, t, s, i);
    return n && ln(n) && n.catch((r) => {
      ws(r, t, s, void 0, !0);
    }), n;
  }
  if (A(e)) {
    const n = [];
    for (let r = 0; r < e.length; r++)
      n.push(we(e[r], t, s, i));
    return n;
  }
}
function ws(e, t, s, i = !0, n = !1) {
  const r = t ? t.vnode : null, { errorHandler: l, throwUnhandledErrorInProduction: o } = t && t.appContext.config || B;
  if (t) {
    let c = t.parent;
    const d = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; c; ) {
      const g = c.ec;
      if (g && !c.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!n || c.scope.active)) {
        for (let _ = 0; _ < g.length; _++)
          if (g[_](e, d, f) === !1)
            return;
      }
      c = c.parent;
    }
    if (l) {
      Ee(), Vt(l, null, 10, [
        e,
        d,
        f
      ]), Me();
      return;
    }
  }
  ll(e, s, r, i, o);
}
function ll(e, t, s, i = !0, n = !1) {
  if (n)
    throw e;
  console.error(e);
}
const ae = [];
let be = -1;
const ke = [];
let qe = null, ft = 0;
const Rn = /* @__PURE__ */ Promise.resolve();
let cs = null;
function ol(e) {
  const t = cs || Rn;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function cl(e) {
  let t = be + 1, s = ae.length;
  for (; t < s; ) {
    const i = t + s >>> 1, n = ae[i], r = Nt(n);
    r < e || r === e && n.flags & 2 ? t = i + 1 : s = i;
  }
  return t;
}
function fi(e) {
  if (!(e.flags & 1)) {
    const t = Nt(e), s = ae[ae.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Nt(s) ? ae.push(e) : ae.splice(cl(t), 0, e), e.flags |= 1, On();
  }
}
function On() {
  cs || (cs = Rn.then(Pn));
}
function al(e) {
  if (!A(e))
    qe && e.id === -1 ? qe.splice(ft + 1, 0, e) : e.flags & 1 || (ke.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      ke.push(e[t]);
  On();
}
function En(e, t, s, i = be + 1) {
  for (; i < ae.length; i++) {
    const n = ae[i];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t))
        continue;
      ae.splice(i, 1), i = e ? i - 1 : be, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function Mn(e, t, s = 0) {
  if (ke.length) {
    let i = ke, n = 0;
    if (t) {
      i = [];
      for (let l = 0; l < ke.length; l++) {
        const o = ke[l];
        (o.i !== void 0 ? !o.i || o.i.uid < s : t.has(o)) ? ke[n++] = o : i.push(o);
      }
    }
    const r = [...new Set(i)].sort((l, o) => Nt(l) - Nt(o));
    if (ke.length = n, qe) {
      for (let l = 0; l < r.length; l++)
        qe.push(r[l]);
      return;
    }
    for (qe = r, ft = 0; ft < qe.length; ft++) {
      const l = qe[ft];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    qe = null, ft = 0;
  }
}
let Ms = !1;
function ul(e, t) {
  if (Ms) {
    e();
    return;
  }
  const s = t === void 0 ? void 0 : new Set(ke);
  e(), Ms = !0;
  try {
    En(void 0, t), Mn(void 0, s, t);
  } finally {
    Ms = !1;
  }
}
const Nt = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Pn(e) {
  try {
    for (be = 0; be < ae.length; be++) {
      const t = ae[be];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Vt(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; be < ae.length; be++) {
      const t = ae[be];
      t && (t.flags &= -2);
    }
    be = -1, ae.length = 0, Mn(), cs = null, (ae.length || ke.length) && Pn();
  }
}
let pe = null, In = null;
function as(e) {
  const t = pe;
  return pe = e, In = e && e.type.__scopeId || null, t;
}
function fl(e, t = pe, s) {
  if (!t || e._n)
    return e;
  const i = (...n) => {
    i._d && ds(-1);
    const r = as(t), l = ot.length;
    let o;
    try {
      o = e(...n);
    } finally {
      for (let c = ot.length; c > l; c--) nr();
      as(r), i._d && ds(1);
    }
    return o;
  };
  return i._n = !0, i._c = !0, i._d = !0, i;
}
function Zt(e, t) {
  if (pe === null)
    return e;
  const s = Fs(pe), i = e.dirs || (e.dirs = []);
  for (let n = 0; n < t.length; n++) {
    let [r, l, o, c = B] = t[n];
    r && (E(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && Ue(l), i.push({
      dir: r,
      instance: s,
      value: l,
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
  const r = n.dirs, l = t && t.dirs;
  for (let o = 0; o < r.length; o++) {
    let c = r[o];
    l ? c.oldValue = l[o].value : i === "mounted" && c.oldValue !== void 0 && (c = ee({}, c, { oldValue: void 0 }));
    let d = c.dir[i];
    d && (Ee(), we(d, s, 8, [
      e.el,
      c,
      n,
      t
    ]), Me());
  }
}
function dl(e, t) {
  if (re) {
    let s = re.provides;
    const i = re.parent && re.parent.provides;
    i === s && (s = re.provides = Object.create(i)), s[e] = t;
  }
}
function ns(e, t, s = !1) {
  const i = yo();
  if (i || ht) {
    let n = ht ? ht._context.provides : i ? i.parent == null || i.ce ? i.vnode.appContext && i.vnode.appContext.provides : i.parent.provides : void 0;
    if (n && e in n)
      return n[e];
    if (arguments.length > 1)
      return s && E(t) ? t.call(i && i.proxy) : t;
  }
}
const hl = /* @__PURE__ */ Symbol.for("v-scx"), pl = () => ns(hl);
function Ps(e, t, s) {
  return Nn(e, t, s);
}
function Nn(e, t, s = B) {
  const { immediate: i, deep: n, flush: r, once: l } = s, o = ee({}, s), c = t && i || !t && r !== "post";
  let d;
  if (Ut) {
    if (r === "sync") {
      const D = pl();
      d = D.__watcherHandles || (D.__watcherHandles = []);
    } else if (!c) {
      const D = () => {
      };
      return D.stop = Re, D.resume = Re, D.pause = Re, D;
    }
  }
  const f = re;
  o.call = (D, H, O) => we(D, f, H, O);
  let g = !1;
  r === "post" ? o.scheduler = (D) => {
    D.i = f, ce(D, f && f.suspense);
  } : r !== "sync" && (g = !0, o.scheduler = (D, H) => {
    H ? D() : fi(D);
  }), o.augmentJob = (D) => {
    t && (D.flags |= 4), g && (D.flags |= 2, f && (D.id = f.uid, D.i = f));
  };
  const _ = rl(e, t, o);
  return Ut && (d ? d.push(_) : c && _()), _;
}
function gl(e, t, s) {
  const i = this.proxy, n = J(e) ? e.includes(".") ? $n(i, e) : () => i[e] : e.bind(i, i);
  let r;
  E(t) ? r = t : (r = t.handler, s = t);
  const l = Kt(this), o = Nn(n, r.bind(i), s);
  return l(), o;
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
const ml = /* @__PURE__ */ Symbol("_vte"), Cs = (e) => e.__isTeleport, Is = /* @__PURE__ */ Symbol("_leaveCb");
function yl(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const s of e)
      if (s.type !== Ke) {
        t = s;
        break;
      }
  }
  return t;
}
function Ln(e) {
  if (!di(e))
    return Cs(e.type) && e.children ? yl(e.children) : e;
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
function kt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const s = e.component.subTree;
    kt(
      Cs(s.type) && Ln(s) || s,
      t
    );
  } else if (e.shapeFlag & 128) {
    const s = e.suspense;
    if (s) {
      const i = s.isHydrating ? s.pendingBranch : s.activeBranch;
      i && kt(i, t.clone(i));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === q && A(e.children)) {
    const s = Wn(e.children, !1);
    s && kt(s, t);
  }
}
function zs(e) {
  if (e.component)
    return zs(e.component.subTree);
  if (e.type === q) {
    const t = A(e.children) && Wn(e.children, !1);
    return t ? zs(t) : void 0;
  }
  if (e.type !== Ke)
    return e;
}
function Hn(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Oi(e, t) {
  let s;
  return !!((s = Object.getOwnPropertyDescriptor(e, t)) && !s.configurable);
}
const us = /* @__PURE__ */ new WeakMap();
function At(e, t, s, i, n = !1) {
  if (A(e)) {
    e.forEach(
      (O, X) => At(
        O,
        t && (A(t) ? t[X] : t),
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
  const r = i.shapeFlag & 4 ? Fs(i.component) : i.el, l = n ? null : r, { i: o, r: c } = e, d = t && t.r, f = o.refs === B ? o.refs = {} : o.refs, g = o.setupState, _ = /* @__PURE__ */ V(g), D = g === B ? rn : (O) => Oi(f, O) ? !1 : P(_, O), H = (O, X) => !(X && Oi(f, X));
  if (d != null && d !== c) {
    if (Ei(t), J(d))
      f[d] = null, D(d) && (g[d] = null);
    else if (/* @__PURE__ */ fe(d)) {
      const O = t;
      H(d, O.k) && (d.value = null), O.k && (f[O.k] = null);
    }
  }
  if (E(c))
    Vt(c, o, 12, [l, f]);
  else {
    const O = J(c), X = /* @__PURE__ */ fe(c);
    if (O || X) {
      const z = () => {
        if (e.f) {
          const I = O ? D(c) ? g[c] : f[c] : H() || !e.k ? c.value : f[e.k];
          if (n)
            A(I) && ei(I, r);
          else if (A(I))
            I.includes(r) || I.push(r);
          else if (O)
            f[c] = [r], D(c) && (g[c] = f[c]);
          else {
            const j = [r];
            H(c, e.k) && (c.value = j), e.k && (f[e.k] = j);
          }
        } else O ? (f[c] = l, D(c) && (g[c] = l)) : X && (H(c, e.k) && (c.value = l), e.k && (f[e.k] = l));
      };
      if (l) {
        const I = () => {
          z(), us.delete(e);
        };
        I.id = -1, us.set(e, I), ce(I, s);
      } else
        Ei(e), z();
    }
  }
}
function Ei(e) {
  const t = us.get(e);
  t && (t.flags |= 8, us.delete(e));
}
_s().requestIdleCallback;
_s().cancelIdleCallback;
const Rt = (e) => !!e.type.__asyncLoader, di = (e) => e.type.__isKeepAlive;
function bl(e, t) {
  jn(e, "a", t);
}
function _l(e, t) {
  jn(e, "da", t);
}
function jn(e, t, s = re) {
  const i = e.__wdc || (e.__wdc = () => {
    let n = s;
    for (; n; ) {
      if (n.isDeactivated)
        return;
      n = n.parent;
    }
    return e();
  });
  if ($t(t, i, s), s) {
    let n = s.parent;
    for (; n && n.parent; )
      di(n.parent.vnode) && vl(i, t, s, n), n = n.parent;
  }
}
function vl(e, t, s, i) {
  const n = $t(
    t,
    e,
    i,
    !0
    /* prepend */
  ), r = $t(
    "um",
    () => ei(i[t], n),
    s
  );
  r.flags = 16;
}
function $t(e, t, s = re, i = !1) {
  if (s) {
    const n = s[e] || (s[e] = []), r = t.__weh || (t.__weh = (...l) => {
      Ee();
      const o = Kt(s), c = we(t, s, e, l);
      return o(), Me(), c;
    });
    return i ? n.unshift(r) : n.push(r), r;
  }
}
const Be = (e) => (t, s = re) => {
  (!Ut || e === "sp") && $t(e, (...i) => t(...i), s);
}, xl = Be("bm"), wl = Be("m"), Cl = Be(
  "bu"
), Sl = Be("u"), Dl = Be(
  "bum"
), Fl = Be("um"), Tl = Be(
  "sp"
), kl = Be("rtg"), Al = Be("rtc");
function Rl(e, t = re) {
  $t("ec", e, t);
}
const Ol = "components";
function El(e, t) {
  return Pl(Ol, e, !0, t) || e;
}
const Ml = /* @__PURE__ */ Symbol.for("v-ndc");
function Pl(e, t, s = !0, i = !1) {
  const n = pe || re;
  if (n) {
    const r = n.type;
    {
      const o = wo(
        r,
        !1
      );
      if (o && (o === t || o === ue(t) || o === bs(ue(t))))
        return r;
    }
    const l = (
      // local registration
      // check instance[type] first which is resolved for options API
      Mi(n[e] || r[e], t) || // global registration
      Mi(n.appContext[e], t)
    );
    return !l && i ? r : l;
  }
}
function Mi(e, t) {
  return e && (e[t] || e[ue(t)] || e[bs(ue(t))]);
}
function he(e, t, s, i) {
  let n;
  const r = s, l = A(e);
  if (l || J(e)) {
    const o = l && /* @__PURE__ */ Je(e);
    let c = !1, d = !1;
    o && (c = !/* @__PURE__ */ xe(e), d = /* @__PURE__ */ Ve(e), e = xs(e)), n = new Array(e.length);
    for (let f = 0, g = e.length; f < g; f++)
      n[f] = t(
        c ? d ? Xe(Pe(e[f])) : Pe(e[f]) : e[f],
        f,
        void 0,
        r
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      n = [];
    else {
      n = new Array(e);
      for (let o = 0; o < e; o++)
        n[o] = t(o + 1, o, void 0, r);
    }
  else if (L(e))
    if (e[Symbol.iterator])
      n = Array.from(
        e,
        (o, c) => t(o, c, void 0, r)
      );
    else {
      const o = Object.keys(e);
      n = new Array(o.length);
      for (let c = 0, d = o.length; c < d; c++) {
        const f = o[c];
        n[c] = t(e[f], f, c, r);
      }
    }
  else
    n = [];
  return n;
}
const qs = (e) => e ? or(e) ? Fs(e) : qs(e.parent) : null, Ot = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ee(/* @__PURE__ */ Object.create(null), {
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
    $nextTick: (e) => e.n || (e.n = ol.bind(e.proxy)),
    $watch: (e) => gl.bind(e)
  })
), Ns = (e, t) => e !== B && !e.__isScriptSetup && P(e, t), Il = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: i, data: n, props: r, accessCache: l, type: o, appContext: c } = e;
    if (t[0] !== "$") {
      const _ = l[t];
      if (_ !== void 0)
        switch (_) {
          case 1:
            return i[t];
          case 2:
            return n[t];
          case 4:
            return s[t];
          case 3:
            return r[t];
        }
      else {
        if (Ns(i, t))
          return l[t] = 1, i[t];
        if (n !== B && P(n, t))
          return l[t] = 2, n[t];
        if (P(r, t))
          return l[t] = 3, r[t];
        if (s !== B && P(s, t))
          return l[t] = 4, s[t];
        Ys && (l[t] = 0);
      }
    }
    const d = Ot[t];
    let f, g;
    if (d)
      return t === "$attrs" && ne(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (f = o.__cssModules) && (f = f[t])
    )
      return f;
    if (s !== B && P(s, t))
      return l[t] = 4, s[t];
    if (
      // global properties
      g = c.config.globalProperties, P(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, s) {
    const { data: i, setupState: n, ctx: r } = e;
    return Ns(n, t) ? (n[t] = s, !0) : i !== B && P(i, t) ? (i[t] = s, !0) : P(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: i, appContext: n, props: r, type: l }
  }, o) {
    let c;
    return !!(s[o] || e !== B && o[0] !== "$" && P(e, o) || Ns(t, o) || P(r, o) || P(i, o) || P(Ot, o) || P(n.config.globalProperties, o) || (c = l.__cssModules) && c[o]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : P(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function Pi(e) {
  return A(e) ? e.reduce(
    (t, s) => (t[s] = null, t),
    {}
  ) : e;
}
let Ys = !0;
function Nl(e) {
  const t = Vn(e), s = e.proxy, i = e.ctx;
  Ys = !1, t.beforeCreate && Ii(t.beforeCreate, e, "bc");
  const {
    // state
    data: n,
    computed: r,
    methods: l,
    watch: o,
    provide: c,
    inject: d,
    // lifecycle
    created: f,
    beforeMount: g,
    mounted: _,
    beforeUpdate: D,
    updated: H,
    activated: O,
    deactivated: X,
    beforeDestroy: z,
    beforeUnmount: I,
    destroyed: j,
    unmounted: k,
    render: Q,
    renderTracked: We,
    renderTriggered: Ce,
    errorCaptured: Ge,
    serverPrefetch: Bt,
    // public API
    expose: Ze,
    inheritAttrs: mt,
    // assets
    components: Wt,
    directives: Gt,
    filters: Ts
  } = t;
  if (d && $l(d, i, null), l)
    for (const Y in l) {
      const W = l[Y];
      E(W) && (i[Y] = W.bind(s));
    }
  if (n) {
    const Y = n.call(s, s);
    L(Y) && (e.data = /* @__PURE__ */ ci(Y));
  }
  if (Ys = !0, r)
    for (const Y in r) {
      const W = r[Y], Qe = E(W) ? W.bind(s, s) : E(W.get) ? W.get.bind(s, s) : Re, zt = !E(W) && E(W.set) ? W.set.bind(s) : Re, et = So({
        get: Qe,
        set: zt
      });
      Object.defineProperty(i, Y, {
        enumerable: !0,
        configurable: !0,
        get: () => et.value,
        set: (me) => et.value = me
      });
    }
  if (o)
    for (const Y in o)
      Un(o[Y], i, s, Y);
  if (c) {
    const Y = E(c) ? c.call(s) : c;
    Reflect.ownKeys(Y).forEach((W) => {
      dl(W, Y[W]);
    });
  }
  f && Ii(f, e, "c");
  function le(Y, W) {
    A(W) ? W.forEach((Qe) => Y(Qe.bind(s))) : W && Y(W.bind(s));
  }
  if (le(xl, g), le(wl, _), le(Cl, D), le(Sl, H), le(bl, O), le(_l, X), le(Rl, Ge), le(Al, We), le(kl, Ce), le(Dl, I), le(Fl, k), le(Tl, Bt), A(Ze))
    if (Ze.length) {
      const Y = e.exposed || (e.exposed = {});
      Ze.forEach((W) => {
        Object.defineProperty(Y, W, {
          get: () => s[W],
          set: (Qe) => s[W] = Qe,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  Q && e.render === Re && (e.render = Q), mt != null && (e.inheritAttrs = mt), Wt && (e.components = Wt), Gt && (e.directives = Gt), Bt && Hn(e);
}
function $l(e, t, s = Re) {
  A(e) && (e = Js(e));
  for (const i in e) {
    const n = e[i];
    let r;
    L(n) ? "default" in n ? r = ns(
      n.from || i,
      n.default,
      !0
    ) : r = ns(n.from || i) : r = ns(n), /* @__PURE__ */ fe(r) ? Object.defineProperty(t, i, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (l) => r.value = l
    }) : t[i] = r;
  }
}
function Ii(e, t, s) {
  we(
    A(e) ? e.map((i) => i.bind(t.proxy)) : e.bind(t.proxy),
    t,
    s
  );
}
function Un(e, t, s, i) {
  let n = i.includes(".") ? $n(s, i) : () => s[i];
  if (J(e)) {
    const r = t[e];
    E(r) && Ps(n, r);
  } else if (E(e))
    Ps(n, e.bind(s));
  else if (L(e))
    if (A(e))
      e.forEach((r) => Un(r, t, s, i));
    else {
      const r = E(e.handler) ? e.handler.bind(s) : t[e.handler];
      E(r) && Ps(n, r, e);
    }
}
function Vn(e) {
  const t = e.type, { mixins: s, extends: i } = t, {
    mixins: n,
    optionsCache: r,
    config: { optionMergeStrategies: l }
  } = e.appContext, o = r.get(t);
  let c;
  return o ? c = o : !n.length && !s && !i ? c = t : (c = {}, n.length && n.forEach(
    (d) => fs(c, d, l, !0)
  ), fs(c, t, l)), L(t) && r.set(t, c), c;
}
function fs(e, t, s, i = !1) {
  const { mixins: n, extends: r } = t;
  r && fs(e, r, s, !0), n && n.forEach(
    (l) => fs(e, l, s, !0)
  );
  for (const l in t)
    if (!(i && l === "expose")) {
      const o = Ll[l] || s && s[l];
      e[l] = o ? o(e[l], t[l]) : t[l];
    }
  return e;
}
const Ll = {
  data: Ni,
  props: $i,
  emits: $i,
  // objects
  methods: Ct,
  computed: Ct,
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
  components: Ct,
  directives: Ct,
  // watch
  watch: jl,
  // provide / inject
  provide: Ni,
  inject: Hl
};
function Ni(e, t) {
  return t ? e ? function() {
    return ee(
      E(e) ? e.call(this, this) : e,
      E(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Hl(e, t) {
  return Ct(Js(e), Js(t));
}
function Js(e) {
  if (A(e)) {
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
function Ct(e, t) {
  return e ? ee(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function $i(e, t) {
  return e ? A(e) && A(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ee(
    /* @__PURE__ */ Object.create(null),
    Pi(e),
    Pi(t ?? {})
  ) : t;
}
function jl(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = ee(/* @__PURE__ */ Object.create(null), e);
  for (const i in t)
    s[i] = oe(e[i], t[i]);
  return s;
}
function Kn() {
  return {
    app: null,
    config: {
      isNativeTag: rn,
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
let Ul = 0;
function Vl(e, t) {
  return function(i, n = null) {
    E(i) || (i = ee({}, i)), n != null && !L(n) && (n = null);
    const r = Kn(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let c = !1;
    const d = r.app = {
      _uid: Ul++,
      _component: i,
      _props: n,
      _container: null,
      _context: r,
      _instance: null,
      version: Do,
      get config() {
        return r.config;
      },
      set config(f) {
      },
      use(f, ...g) {
        return l.has(f) || (f && E(f.install) ? (l.add(f), f.install(d, ...g)) : E(f) && (l.add(f), f(d, ...g))), d;
      },
      mixin(f) {
        return r.mixins.includes(f) || r.mixins.push(f), d;
      },
      component(f, g) {
        return g ? (r.components[f] = g, d) : r.components[f];
      },
      directive(f, g) {
        return g ? (r.directives[f] = g, d) : r.directives[f];
      },
      mount(f, g, _) {
        if (!c) {
          const D = d._ceVNode || ie(i, n);
          return D.appContext = r, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(D, f, _), c = !0, d._container = f, f.__vue_app__ = d, Fs(D.component);
        }
      },
      onUnmount(f) {
        o.push(f);
      },
      unmount() {
        c && (we(
          o,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(f, g) {
        return r.provides[f] = g, d;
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
const Kl = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ue(t)}Modifiers`] || e[`${ct(t)}Modifiers`];
function Bl(e, t, ...s) {
  if (e.isUnmounted) return;
  const i = e.vnode.props || B;
  let n = s;
  const r = t.startsWith("update:"), l = r && Kl(i, t.slice(7));
  l && (l.trim && (n = s.map((f) => J(f) ? f.trim() : f)), l.number && (n = n.map(si)));
  let o, c = i[o = ks(t)] || // also try camelCase event handler (#2249)
  i[o = ks(ue(t))];
  !c && r && (c = i[o = ks(ct(t))]), c && we(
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
    e.emitted[o] = !0, we(
      d,
      e,
      6,
      n
    );
  }
}
const Wl = /* @__PURE__ */ new WeakMap();
function Bn(e, t, s = !1) {
  const i = s ? Wl : t.emitsCache, n = i.get(e);
  if (n !== void 0)
    return n;
  const r = e.emits;
  let l = {}, o = !1;
  if (!E(e)) {
    const c = (d) => {
      const f = Bn(d, t, !0);
      f && (o = !0, ee(l, f));
    };
    !s && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !r && !o ? (L(e) && i.set(e, null), null) : (A(r) ? r.forEach((c) => l[c] = null) : ee(l, r), L(e) && i.set(e, l), l);
}
function Ss(e, t) {
  return !e || !gs(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), P(e, t[0].toLowerCase() + t.slice(1)) || P(e, ct(t)) || P(e, t));
}
function Li(e) {
  const {
    type: t,
    vnode: s,
    proxy: i,
    withProxy: n,
    propsOptions: [r],
    slots: l,
    attrs: o,
    emit: c,
    render: d,
    renderCache: f,
    props: g,
    data: _,
    setupState: D,
    ctx: H,
    inheritAttrs: O
  } = e, X = as(e);
  let z, I;
  try {
    if (s.shapeFlag & 4) {
      const k = n || i, Q = k;
      z = Ae(
        d.call(
          Q,
          k,
          f,
          g,
          D,
          _,
          H
        )
      ), I = o;
    } else {
      const k = t;
      z = Ae(
        k.length > 1 ? k(
          g,
          { attrs: o, slots: l, emit: c }
        ) : k(
          g,
          null
        )
      ), I = t.props ? o : Gl(o);
    }
  } catch (k) {
    ot.length = 0, ws(k, e, 1), z = ie(Ke);
  }
  let j = z;
  if (I && O !== !1) {
    const k = Object.keys(I), { shapeFlag: Q } = j;
    k.length && Q & 7 && (r && k.some(ms) && (I = zl(
      I,
      r
    )), j = pt(j, I, !1, !0));
  }
  if (s.dirs && (j = pt(j, null, !1, !0), j.dirs = j.dirs ? j.dirs.concat(s.dirs) : s.dirs), s.transition) {
    const k = Cs(j.type) && Ln(j) || j;
    kt(k, s.transition);
  }
  return z = j, as(X), z;
}
function Wn(e, t = !0) {
  let s;
  for (let i = 0; i < e.length; i++) {
    const n = e[i];
    if (Ht(n)) {
      if (n.type !== Ke || n.children === "v-if") {
        if (s)
          return;
        s = n;
      }
    } else
      return;
  }
  return s;
}
const Gl = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || gs(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, zl = (e, t) => {
  const s = {};
  for (const i in e)
    (!ms(i) || !(i.slice(9) in t)) && (s[i] = e[i]);
  return s;
};
function ql(e, t, s) {
  const { props: i, children: n, component: r } = e, { props: l, children: o, patchFlag: c } = t, d = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return i ? Hi(i, l, d) : !!l;
    if (c & 8) {
      const f = t.dynamicProps;
      for (let g = 0; g < f.length; g++) {
        const _ = f[g];
        if (Gn(l, i, _) && !Ss(d, _))
          return !0;
      }
    }
  } else
    return (n || o) && (!o || !o.$stable) ? !0 : i === l ? !1 : i ? l ? Hi(i, l, d) : !0 : !!l;
  return !1;
}
function Hi(e, t, s) {
  const i = Object.keys(t);
  if (i.length !== Object.keys(e).length)
    return !0;
  for (let n = 0; n < i.length; n++) {
    const r = i[n];
    if (!P(e, r) || Gn(t, e, r) && !Ss(s, r))
      return !0;
  }
  return !1;
}
function Gn(e, t, s) {
  const i = e[s], n = t[s];
  return s === "style" && L(i) && L(n) ? !vs(i, n) : i !== n;
}
function Yl({ vnode: e, parent: t, suspense: s }, i) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = i, e = n), n === e)
      (e = t.vnode).el = i, t = t.parent;
    else
      break;
  }
  s && s.activeBranch === e && (s.vnode.el = i);
}
const zn = {}, qn = () => Object.create(zn), Yn = (e) => Object.getPrototypeOf(e) === zn;
function Jl(e, t, s, i = !1) {
  const n = {}, r = qn();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Jn(e, t, n, r);
  for (const l in e.propsOptions[0])
    l in n || (n[l] = void 0);
  s ? e.props = i ? n : /* @__PURE__ */ Zr(n) : e.type.props ? e.props = n : e.props = r, e.attrs = r;
}
function Xl(e, t, s, i) {
  const {
    props: n,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, o = /* @__PURE__ */ V(n), [c] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (i || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const f = e.vnode.dynamicProps;
      for (let g = 0; g < f.length; g++) {
        let _ = f[g];
        if (Ss(e.emitsOptions, _))
          continue;
        const D = t[_];
        if (c)
          if (P(r, _))
            D !== r[_] && (r[_] = D, d = !0);
          else {
            const H = ue(_);
            n[H] = Xs(
              c,
              o,
              H,
              D,
              e,
              !1
            );
          }
        else
          D !== r[_] && (r[_] = D, d = !0);
      }
    }
  } else {
    Jn(e, t, n, r) && (d = !0);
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
    if (r !== o)
      for (const g in r)
        (!t || !P(t, g)) && (delete r[g], d = !0);
  }
  d && je(e.attrs, "set", "");
}
function Jn(e, t, s, i) {
  const [n, r] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let c in t) {
      if (Dt(c))
        continue;
      const d = t[c];
      let f;
      n && P(n, f = ue(c)) ? !r || !r.includes(f) ? s[f] = d : (o || (o = {}))[f] = d : Ss(e.emitsOptions, c) || (!(c in i) || d !== i[c]) && (i[c] = d, l = !0);
    }
  if (r) {
    const c = /* @__PURE__ */ V(s), d = o || B;
    for (let f = 0; f < r.length; f++) {
      const g = r[f];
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
  return l;
}
function Xs(e, t, s, i, n, r) {
  const l = e[s];
  if (l != null) {
    const o = P(l, "default");
    if (o && i === void 0) {
      const c = l.default;
      if (l.type !== Function && !l.skipFactory && E(c)) {
        const { propsDefaults: d } = n;
        if (s in d)
          i = d[s];
        else {
          const f = Kt(n);
          i = d[s] = c.call(
            null,
            t
          ), f();
        }
      } else
        i = c;
      n.ce && n.ce._setProp(s, i);
    }
    l[
      0
      /* shouldCast */
    ] && (r && !o ? i = !1 : l[
      1
      /* shouldCastTrue */
    ] && (i === "" || i === ct(s)) && (i = !0));
  }
  return i;
}
const Zl = /* @__PURE__ */ new WeakMap();
function Xn(e, t, s = !1) {
  const i = s ? Zl : t.propsCache, n = i.get(e);
  if (n)
    return n;
  const r = e.props, l = {}, o = [];
  let c = !1;
  if (!E(e)) {
    const f = (g) => {
      c = !0;
      const [_, D] = Xn(g, t, !0);
      ee(l, _), D && o.push(...D);
    };
    !s && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!r && !c)
    return L(e) && i.set(e, rt), rt;
  if (A(r))
    for (let f = 0; f < r.length; f++) {
      const g = ue(r[f]);
      ji(g) && (l[g] = B);
    }
  else if (r)
    for (const f in r) {
      const g = ue(f);
      if (ji(g)) {
        const _ = r[f], D = l[g] = A(_) || E(_) ? { type: _ } : ee({}, _), H = D.type;
        let O = !1, X = !0;
        if (A(H))
          for (let z = 0; z < H.length; ++z) {
            const I = H[z], j = E(I) && I.name;
            if (j === "Boolean") {
              O = !0;
              break;
            } else j === "String" && (X = !1);
          }
        else
          O = E(H) && H.name === "Boolean";
        D[
          0
          /* shouldCast */
        ] = O, D[
          1
          /* shouldCastTrue */
        ] = X, (O || P(D, "default")) && o.push(g);
      }
    }
  const d = [l, o];
  return L(e) && i.set(e, d), d;
}
function ji(e) {
  return e[0] !== "$" && !Dt(e);
}
const hi = (e) => e === "_" || e === "_ctx" || e === "$stable", pi = (e) => A(e) ? e.map(Ae) : [Ae(e)], Ql = (e, t, s) => {
  if (t._n)
    return t;
  const i = fl((...n) => pi(t(...n)), s);
  return i._c = !1, i;
}, Zn = (e, t, s) => {
  const i = e._ctx;
  for (const n in e) {
    if (hi(n)) continue;
    const r = e[n];
    if (E(r))
      t[n] = Ql(n, r, i);
    else if (r != null) {
      const l = pi(r);
      t[n] = () => l;
    }
  }
}, Qn = (e, t) => {
  const s = pi(t);
  e.slots.default = () => s;
}, er = (e, t, s) => {
  for (const i in t)
    (s || !hi(i)) && (e[i] = t[i]);
}, eo = (e, t, s) => {
  const i = e.slots = qn();
  if (e.vnode.shapeFlag & 32) {
    const n = t._;
    n ? (er(i, t, s), s && an(i, "_", n, !0)) : Zn(t, i);
  } else t && Qn(e, t);
}, to = (e, t, s) => {
  const { vnode: i, slots: n } = e;
  let r = !0, l = B;
  if (i.shapeFlag & 32) {
    const o = t._;
    o ? s && o === 1 ? r = !1 : er(n, t, s) : (r = !t.$stable, Zn(t, n)), l = t;
  } else t && (Qn(e, t), l = { default: 1 });
  if (r)
    for (const o in n)
      !hi(o) && l[o] == null && delete n[o];
}, ce = oo;
function so(e) {
  return io(e);
}
function io(e, t) {
  const s = _s();
  s.__VUE__ = !0;
  const {
    insert: i,
    remove: n,
    patchProp: r,
    createElement: l,
    createText: o,
    createComment: c,
    setText: d,
    setElementText: f,
    parentNode: g,
    nextSibling: _,
    setScopeId: D = Re,
    insertStaticContent: H
  } = e, O = (a, u, p, v = null, m = null, b = null, C = void 0, w = null, x = !!u.dynamicChildren) => {
    if (a === u)
      return;
    a && !wt(a, u) && (v = qt(a), me(a, m, b, !0), a = null), u.patchFlag === -2 && (x = !1, u.dynamicChildren = null), u.dynamicChildren && a && a.dynamicChildren && a.dynamicChildren.hasOnce && (u.dynamicChildren === rt && (u.dynamicChildren = []), u.dynamicChildren.hasOnce = !0);
    const { type: y, ref: F, shapeFlag: S } = u;
    switch (y) {
      case Ds:
        X(a, u, p, v);
        break;
      case Ke:
        z(a, u, p, v);
        break;
      case Ls:
        a == null && I(u, p, v, C);
        break;
      case q:
        Wt(
          a,
          u,
          p,
          v,
          m,
          b,
          C,
          w,
          x
        );
        break;
      default:
        S & 1 ? Q(
          a,
          u,
          p,
          v,
          m,
          b,
          C,
          w,
          x
        ) : S & 6 ? Gt(
          a,
          u,
          p,
          v,
          m,
          b,
          C,
          w,
          x
        ) : (S & 64 || S & 128) && y.process(
          a,
          u,
          p,
          v,
          m,
          b,
          C,
          w,
          x,
          bt
        );
    }
    F != null && m ? At(F, a && a.ref, b, u || a, !u) : F == null && a && a.ref != null && At(a.ref, null, b, a, !0);
  }, X = (a, u, p, v) => {
    if (a == null)
      i(
        u.el = o(u.children),
        p,
        v
      );
    else {
      const m = u.el = a.el;
      u.children !== a.children && d(m, u.children);
    }
  }, z = (a, u, p, v) => {
    a == null ? i(
      u.el = c(u.children || ""),
      p,
      v
    ) : u.el = a.el;
  }, I = (a, u, p, v) => {
    [a.el, a.anchor] = H(
      a.children,
      u,
      p,
      v,
      a.el,
      a.anchor
    );
  }, j = ({ el: a, anchor: u }, p, v) => {
    let m;
    for (; a && a !== u; )
      m = _(a), i(a, p, v), a = m;
    i(u, p, v);
  }, k = ({ el: a, anchor: u }) => {
    let p;
    for (; a && a !== u; )
      p = _(a), n(a), a = p;
    n(u);
  }, Q = (a, u, p, v, m, b, C, w, x) => {
    if (u.type === "svg" ? C = "svg" : u.type === "math" && (C = "mathml"), a == null)
      We(
        u,
        p,
        v,
        m,
        b,
        C,
        w,
        x
      );
    else {
      const y = a.el && a.el._isVueCE ? a.el : null;
      try {
        y && y._beginPatch(), Bt(
          a,
          u,
          m,
          b,
          C,
          w,
          x
        );
      } finally {
        y && y._endPatch();
      }
    }
  }, We = (a, u, p, v, m, b, C, w) => {
    let x, y;
    const { props: F, shapeFlag: S, transition: T, dirs: R } = a;
    if (x = a.el = l(
      a.type,
      b,
      F && F.is,
      F
    ), S & 8 ? f(x, a.children) : S & 16 && Ge(
      a.children,
      x,
      null,
      v,
      m,
      $s(a, b),
      C,
      w
    ), R && st(a, null, v, "created"), Ce(x, a, a.scopeId, C, v), F) {
      for (const K in F)
        K !== "value" && !Dt(K) && r(x, K, null, F[K], b, v);
      "value" in F && r(x, "value", null, F.value, b), (y = F.onVnodeBeforeMount) && Fe(y, v, a);
    }
    R && st(a, null, v, "beforeMount");
    const M = no(m, T);
    M ? T.beforeEnter(x) : T && !T.persisted && (x[lo] = !0), i(x, u, p), ((y = F && F.onVnodeMounted) || M || R) && ce(() => {
      try {
        y && Fe(y, v, a), M && T.enter(x), R && st(a, null, v, "mounted");
      } finally {
      }
    }, m);
  }, Ce = (a, u, p, v, m) => {
    if (p && D(a, p), v)
      for (let b = 0; b < v.length; b++)
        D(a, v[b]);
    if (m) {
      let b = m.subTree;
      if (u === b || ir(b.type) && (b.ssContent === u || b.ssFallback === u)) {
        const C = m.vnode;
        Ce(
          a,
          C,
          C.scopeId,
          C.slotScopeIds,
          m.parent
        );
      }
    }
  }, Ge = (a, u, p, v, m, b, C, w, x = 0) => {
    for (let y = x; y < a.length; y++) {
      const F = a[y] = w ? Le(a[y]) : Ae(a[y]);
      O(
        null,
        F,
        u,
        p,
        v,
        m,
        b,
        C,
        w
      );
    }
  }, Bt = (a, u, p, v, m, b, C) => {
    const w = u.el = a.el;
    let { patchFlag: x, dynamicChildren: y, dirs: F } = u;
    x |= a.patchFlag & 16;
    const S = a.props || B, T = u.props || B;
    let R;
    if (p && it(p, !1), (R = T.onVnodeBeforeUpdate) && Fe(R, p, u, a), F && st(u, a, p, "beforeUpdate"), p && it(p, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    y && (!a.dynamicChildren || a.dynamicChildren.length !== y.length) && (x = 0, C = !1, y = null), (S.innerHTML && T.innerHTML == null || S.textContent && T.textContent == null) && f(w, ""), y ? Ze(
      a.dynamicChildren,
      y,
      w,
      p,
      v,
      $s(u, m),
      b
    ) : C || W(
      a,
      u,
      w,
      null,
      p,
      v,
      $s(u, m),
      b,
      !1
    ), x > 0) {
      if (x & 16)
        mt(w, S, T, p, m);
      else if (x & 2 && S.class !== T.class && r(w, "class", null, T.class, m), x & 4 && r(w, "style", S.style, T.style, m), x & 8) {
        const M = u.dynamicProps;
        for (let K = 0; K < M.length; K++) {
          const U = M[K], Z = S[U], te = T[U];
          (te !== Z || U === "value") && r(w, U, Z, te, m, p);
        }
      }
      x & 1 && a.children !== u.children && f(w, u.children);
    } else !C && y == null && mt(w, S, T, p, m);
    ((R = T.onVnodeUpdated) || F) && ce(() => {
      R && Fe(R, p, u, a), F && st(u, a, p, "updated");
    }, v);
  }, Ze = (a, u, p, v, m, b, C) => {
    for (let w = 0; w < u.length; w++) {
      const x = a[w], y = u[w], F = x.el || Et(x), S = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        F && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (x.type === q || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !wt(x, y) || // - In the case of a component, it could contain anything.
        x.shapeFlag & 198) ? g(F) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          p
        )
      );
      O(
        x,
        y,
        S,
        null,
        v,
        m,
        b,
        C,
        !0
      );
    }
  }, mt = (a, u, p, v, m) => {
    if (u !== p) {
      if (u !== B)
        for (const b in u)
          !Dt(b) && !(b in p) && r(
            a,
            b,
            u[b],
            null,
            m,
            v
          );
      for (const b in p) {
        if (Dt(b)) continue;
        const C = p[b], w = u[b];
        C !== w && b !== "value" && r(a, b, w, C, m, v);
      }
      "value" in p && r(a, "value", u.value, p.value, m);
    }
  }, Wt = (a, u, p, v, m, b, C, w, x) => {
    const y = u.el = a ? a.el : o(""), F = u.anchor = a ? a.anchor : o("");
    let { patchFlag: S, dynamicChildren: T, slotScopeIds: R } = u;
    R && (w = w ? w.concat(R) : R), a == null ? (i(y, p, v), i(F, p, v), Ge(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      p,
      F,
      m,
      b,
      C,
      w,
      x
    )) : S > 0 && S & 64 && T && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    a.dynamicChildren && a.dynamicChildren.length === T.length ? (Ze(
      a.dynamicChildren,
      T,
      p,
      m,
      b,
      C,
      w
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || m && u === m.subTree) && tr(
      a,
      u,
      !0
      /* shallow */
    )) : W(
      a,
      u,
      p,
      F,
      m,
      b,
      C,
      w,
      x
    );
  }, Gt = (a, u, p, v, m, b, C, w, x) => {
    u.slotScopeIds = w, a == null ? u.shapeFlag & 512 ? m.ctx.activate(
      u,
      p,
      v,
      C,
      x
    ) : Ts(
      u,
      p,
      v,
      m,
      b,
      C,
      x
    ) : mi(a, u, x);
  }, Ts = (a, u, p, v, m, b, C) => {
    const w = a.component = mo(
      a,
      v,
      m
    );
    if (di(a) && (w.ctx.renderer = bt), bo(w, !1, C), w.asyncDep) {
      if (m && m.registerDep(
        w,
        le,
        C,
        b
      ), !a.el) {
        const x = w.subTree = ie(Ke);
        z(null, x, u, p), a.placeholder = x.el;
      }
    } else
      le(
        w,
        a,
        u,
        p,
        m,
        b,
        C
      );
  }, mi = (a, u, p) => {
    const v = u.component = a.component;
    if (ql(a, u, p))
      if (v.asyncDep && !v.asyncResolved) {
        u.el = a.el, u.placeholder = a.placeholder, Y(v, u, p);
        return;
      } else
        v.next = u, v.update();
    else
      u.el = a.el, u.placeholder = a.placeholder, v.vnode = u;
  }, le = (a, u, p, v, m, b, C) => {
    const w = () => {
      if (a.isMounted) {
        let { next: S, bu: T, u: R, parent: M, vnode: K } = a;
        {
          const Se = sr(a);
          if (Se) {
            S && (S.el = K.el, Y(a, S, C)), Se.asyncDep.then(() => {
              const Ie = () => {
                a.job.flags & 8 || (m && m.pendingBranch ? ce(Ie, m) : y());
              };
              Ie.flags = 48, ce(Ie, m);
            });
            return;
          }
        }
        let U = S, Z;
        it(a, !1), S ? (S.el = K.el, Y(a, S, C)) : S = K, T && is(T), (Z = S.props && S.props.onVnodeBeforeUpdate) && Fe(Z, M, S, K), it(a, !0);
        const te = Li(a), ye = a.subTree;
        a.subTree = te, O(
          ye,
          te,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          g(
            ye.el || Et(ye)
          ),
          // anchor may have changed if it's in a fragment
          qt(ye),
          a,
          m,
          b
        ), S.el = te.el, U === null && Yl(a, te.el), R && ce(R, m), (Z = S.props && S.props.onVnodeUpdated) && ce(
          () => Fe(Z, M, S, K),
          m
        );
      } else {
        let S;
        const { el: T, props: R } = u, { bm: M, m: K, parent: U, root: Z, type: te } = a, ye = Rt(u);
        it(a, !1), M && is(M), !ye && (S = R && R.onVnodeBeforeMount) && Fe(S, U, u), it(a, !0);
        {
          Z.ce && Z.ce._hasShadowRoot() && Z.ce._injectChildStyle(
            te,
            a.parent ? a.parent.type : void 0
          );
          const Se = a.subTree = Li(a);
          O(
            null,
            Se,
            p,
            v,
            a,
            m,
            b
          ), u.el = Se.el;
        }
        if (K && ce(K, m), !ye && (S = R && R.onVnodeMounted)) {
          const Se = u;
          ce(
            () => Fe(S, U, Se),
            m
          );
        }
        (u.shapeFlag & 256 || U && Rt(U.vnode) && U.vnode.shapeFlag & 256) && a.a && ce(a.a, m), a.isMounted = !0, u = p = v = null;
      }
    };
    a.scope.on();
    const x = a.effect = new hn(w);
    a.scope.off();
    const y = a.update = x.run.bind(x), F = a.job = x.runIfDirty.bind(x);
    F.i = a, F.id = a.uid, x.scheduler = () => fi(F), it(a, !0), y();
  }, Y = (a, u, p) => {
    u.component = a;
    const v = a.vnode.props;
    a.vnode = u, a.next = null, Xl(a, u.props, v, p), to(a, u.children, p), Ee(), En(a), Me();
  }, W = (a, u, p, v, m, b, C, w, x = !1) => {
    const y = a && a.children, F = a ? a.shapeFlag : 0, S = u.children, { patchFlag: T, shapeFlag: R } = u;
    if (T > 0) {
      if (T & 128) {
        zt(
          y,
          S,
          p,
          v,
          m,
          b,
          C,
          w,
          x
        );
        return;
      } else if (T & 256) {
        Qe(
          y,
          S,
          p,
          v,
          m,
          b,
          C,
          w,
          x
        );
        return;
      }
    }
    R & 8 ? (F & 16 && yt(y, m, b), S !== y && f(p, S)) : F & 16 ? R & 16 ? zt(
      y,
      S,
      p,
      v,
      m,
      b,
      C,
      w,
      x
    ) : yt(y, m, b, !0) : (F & 8 && f(p, ""), R & 16 && Ge(
      S,
      p,
      v,
      m,
      b,
      C,
      w,
      x
    ));
  }, Qe = (a, u, p, v, m, b, C, w, x) => {
    a = a || rt, u = u || rt;
    const y = a.length, F = u.length, S = Math.min(y, F);
    let T;
    for (T = 0; T < S; T++) {
      const R = u[T] = x ? Le(u[T]) : Ae(u[T]);
      O(
        a[T],
        R,
        p,
        null,
        m,
        b,
        C,
        w,
        x
      );
    }
    y > F ? yt(
      a,
      m,
      b,
      !0,
      !1,
      S
    ) : Ge(
      u,
      p,
      v,
      m,
      b,
      C,
      w,
      x,
      S
    );
  }, zt = (a, u, p, v, m, b, C, w, x) => {
    let y = 0;
    const F = u.length;
    let S = a.length - 1, T = F - 1;
    for (; y <= S && y <= T; ) {
      const R = a[y], M = u[y] = x ? Le(u[y]) : Ae(u[y]);
      if (wt(R, M))
        O(
          R,
          M,
          p,
          null,
          m,
          b,
          C,
          w,
          x
        );
      else
        break;
      y++;
    }
    for (; y <= S && y <= T; ) {
      const R = a[S], M = u[T] = x ? Le(u[T]) : Ae(u[T]);
      if (wt(R, M))
        O(
          R,
          M,
          p,
          null,
          m,
          b,
          C,
          w,
          x
        );
      else
        break;
      S--, T--;
    }
    if (y > S) {
      if (y <= T) {
        const R = T + 1, M = R < F ? u[R].el : v;
        for (; y <= T; )
          O(
            null,
            u[y] = x ? Le(u[y]) : Ae(u[y]),
            p,
            M,
            m,
            b,
            C,
            w,
            x
          ), y++;
      }
    } else if (y > T)
      for (; y <= S; )
        me(a[y], m, b, !0), y++;
    else {
      const R = y, M = y, K = /* @__PURE__ */ new Map();
      for (y = M; y <= T; y++) {
        const de = u[y] = x ? Le(u[y]) : Ae(u[y]);
        de.key != null && K.set(de.key, y);
      }
      let U, Z = 0;
      const te = T - M + 1;
      let ye = !1, Se = 0;
      const Ie = new Array(te);
      for (y = 0; y < te; y++) Ie[y] = 0;
      for (y = R; y <= S; y++) {
        const de = a[y];
        if (Z >= te) {
          me(de, m, b, !0);
          continue;
        }
        let De;
        if (de.key != null)
          De = K.get(de.key);
        else
          for (U = M; U <= T; U++)
            if (Ie[U - M] === 0 && wt(de, u[U])) {
              De = U;
              break;
            }
        De === void 0 ? me(de, m, b, !0) : (Ie[De - M] = y + 1, De >= Se ? Se = De : ye = !0, O(
          de,
          u[De],
          p,
          null,
          m,
          b,
          C,
          w,
          x
        ), Z++);
      }
      const vi = ye ? ro(Ie) : rt;
      for (U = vi.length - 1, y = te - 1; y >= 0; y--) {
        const de = M + y, De = u[de], xi = u[de + 1], wi = de + 1 < F ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          xi.el || Et(xi)
        ) : v;
        Ie[y] === 0 ? O(
          null,
          De,
          p,
          wi,
          m,
          b,
          C,
          w,
          x
        ) : ye && (U < 0 || y !== vi[U] ? et(De, p, wi, 2) : U--);
      }
    }
  }, et = (a, u, p, v, m = null) => {
    const { el: b, type: C, transition: w, children: x, shapeFlag: y } = a;
    if (y & 6) {
      et(a.component.subTree, u, p, v);
      return;
    }
    if (y & 128) {
      a.suspense.move(u, p, v);
      return;
    }
    if (y & 64) {
      C.move(a, u, p, bt);
      return;
    }
    if (C === q) {
      i(b, u, p);
      for (let S = 0; S < x.length; S++)
        et(x[S], u, p, v);
      i(a.anchor, u, p);
      return;
    }
    if (C === Ls) {
      j(a, u, p);
      return;
    }
    if (v !== 2 && y & 1 && w)
      if (v === 0)
        w.persisted && !b[Is] ? i(b, u, p) : (w.beforeEnter(b), i(b, u, p), ce(() => w.enter(b), m));
      else {
        const { leave: S, delayLeave: T, afterLeave: R } = w, M = () => {
          a.ctx.isUnmounted ? n(b) : i(b, u, p);
        }, K = () => {
          const U = b._isLeaving || !!b[Is];
          b._isLeaving && b[Is](
            !0
            /* cancelled */
          ), w.persisted && !U ? M() : S(b, () => {
            M(), R && R();
          });
        };
        T ? T(b, M, K) : K();
      }
    else
      i(b, u, p);
  }, me = (a, u, p, v = !1, m = !1) => {
    const {
      type: b,
      props: C,
      ref: w,
      children: x,
      dynamicChildren: y,
      shapeFlag: F,
      patchFlag: S,
      dirs: T,
      cacheIndex: R,
      memo: M
    } = a;
    if ((S === -2 || y && y.hasOnce) && (m = !1), w != null && (Ee(), At(w, null, p, a, !0), Me()), R != null && (!a.ctx || a.ctx === u) && (u.renderCache[R] = void 0), F & 256 && u.ctx.deactivate(a))
      return;
    const K = F & 1 && T, U = !Rt(a);
    let Z;
    if (U && (Z = C && C.onVnodeBeforeUnmount) && Fe(Z, u, a), F & 6)
      hr(a.component, p, v);
    else {
      if (F & 128) {
        a.suspense.unmount(p, v);
        return;
      }
      K && st(a, null, u, "beforeUnmount"), F & 64 ? a.type.remove(
        a,
        u,
        p,
        bt,
        v
      ) : y && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !y.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (b !== q || S > 0 && S & 64) ? yt(
        y,
        u,
        p,
        !1,
        !0
      ) : (b === q && S & 384 || !m && F & 16) && yt(x, u, p), v && yi(a);
    }
    const te = M != null && R == null;
    (U && (Z = C && C.onVnodeUnmounted) || K || te) && ce(() => {
      Z && Fe(Z, u, a), K && st(a, null, u, "unmounted"), te && (a.el = null);
    }, p);
  }, yi = (a) => {
    const { type: u, el: p, anchor: v, transition: m } = a, b = u === q;
    if (b && !m) {
      bi(p, v);
      return;
    }
    if (u === Ls) {
      k(a), m && !m.persisted && m.afterLeave && m.afterLeave();
      return;
    }
    const C = b ? zs(a) : a, w = () => {
      b ? g(p) && bi(p, v) : n(p), m && !m.persisted && m.afterLeave && m.afterLeave();
    };
    if (C && C.shapeFlag & 1 && m && !m.persisted) {
      const { leave: x, delayLeave: y } = m, F = C.el, S = () => x(F, w);
      y ? y(F, w, S) : S();
    } else
      w();
  }, bi = (a, u) => {
    let p;
    for (; a !== u; )
      p = _(a), n(a), a = p;
    n(u);
  }, hr = (a, u, p) => {
    const { bum: v, scope: m, job: b, subTree: C, um: w, m: x, a: y } = a;
    Ui(x), Ui(y), v && is(v), m.stop(), b ? (b.flags |= 8, me(C, a, u, p)) : C && (C.transition = a.vnode.transition, me(C, a, u, p)), w && ce(w, u);
    const F = () => {
      a.isUnmounted = !0;
    };
    F.flags = 16, ce(F, u);
  }, yt = (a, u, p, v = !1, m = !1, b = 0) => {
    for (let C = b; C < a.length; C++)
      me(a[C], u, p, v, m);
  }, qt = (a) => {
    if (a.shapeFlag & 6)
      return qt(a.component.subTree);
    if (a.shapeFlag & 128)
      return a.suspense.next();
    const u = _(a.anchor || a.el), p = u && u[ml];
    return p ? _(p) : u;
  }, _i = (a, u, p) => {
    const v = a && u._vnode ? void 0 : a && a.component ? a.component.uid : go();
    ul(() => {
      a == null ? u._vnode && me(u._vnode, null, null, !0) : O(
        u._vnode || null,
        a,
        u,
        null,
        null,
        null,
        p
      ), u._vnode = a;
    }, v);
  }, bt = {
    p: O,
    um: me,
    m: et,
    r: yi,
    mt: Ts,
    mc: Ge,
    pc: W,
    pbc: Ze,
    n: qt,
    o: e
  };
  return {
    render: _i,
    hydrate: void 0,
    createApp: Vl(_i)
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
function tr(e, t, s = !1) {
  const i = e.children, n = t.children;
  if (A(i) && A(n))
    for (let r = 0; r < i.length; r++) {
      const l = i[r];
      let o = n[r];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = n[r] = Le(n[r]), o.el = l.el), !s && o.patchFlag !== -2 && tr(l, o)), o.type === Ds && (o.patchFlag === -1 && (o = n[r] = Le(o)), o.el = l.el), o.type === Ke && !o.el && (o.el = l.el);
    }
}
function ro(e) {
  const t = e.slice(), s = [0];
  let i, n, r, l, o;
  const c = e.length;
  for (i = 0; i < c; i++) {
    const d = e[i];
    if (d !== 0) {
      if (n = s[s.length - 1], e[n] < d) {
        t[i] = n, s.push(i);
        continue;
      }
      for (r = 0, l = s.length - 1; r < l; )
        o = r + l >> 1, e[s[o]] < d ? r = o + 1 : l = o;
      d < e[s[r]] && (r > 0 && (t[i] = s[r - 1]), s[r] = i);
    }
  }
  for (r = s.length, l = s[r - 1]; r-- > 0; )
    s[r] = l, l = t[l];
  return s;
}
function sr(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : sr(t);
}
function Ui(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Et(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Et(t.subTree);
  const s = e.suspense;
  return s && s.activeBranch ? Et(s.activeBranch) : null;
}
const ir = (e) => e.__isSuspense, lo = /* @__PURE__ */ Symbol("_deferredEnter");
function oo(e, t) {
  t && t.pendingBranch ? A(e) ? t.effects.push(...e) : t.effects.push(e) : al(e);
}
const q = /* @__PURE__ */ Symbol.for("v-fgt"), Ds = /* @__PURE__ */ Symbol.for("v-txt"), Ke = /* @__PURE__ */ Symbol.for("v-cmt"), Ls = /* @__PURE__ */ Symbol.for("v-stc"), ot = [];
let ge = null;
function N(e = !1) {
  ot.push(ge = e ? null : []);
}
function nr() {
  ot.pop(), ge = ot[ot.length - 1] || null;
}
let Lt = 1;
function ds(e, t = !1) {
  Lt += e, e < 0 && ge && t && (ge.hasOnce = !0);
}
function co(e) {
  return e.dynamicChildren = Lt > 0 ? ge || rt : null, nr(), Lt > 0 && ge && ge.push(e), e;
}
function $(e, t, s, i, n, r) {
  return co(
    h(
      e,
      t,
      s,
      i,
      n,
      r,
      !0
    )
  );
}
function Ht(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function wt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const rr = ({ key: e }) => e ?? null, rs = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? J(e) || /* @__PURE__ */ fe(e) || E(e) ? { i: pe, r: e, k: t, f: !!s } : e : null);
function h(e, t = null, s = null, i = 0, n = null, r = e === q ? 0 : 1, l = !1, o = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && rr(t),
    ref: t && rs(t),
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
    shapeFlag: r,
    patchFlag: i,
    dynamicProps: n,
    dynamicChildren: null,
    appContext: null,
    ctx: pe
  };
  return o ? (hs(c, s), r & 128 && e.normalize(c)) : s && (c.shapeFlag |= J(s) ? 8 : 16), Lt > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  ge && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && ge.push(c), c;
}
const ie = ao;
function ao(e, t = null, s = null, i = 0, n = null, r = !1) {
  if ((!e || e === Ml) && (e = Ke), Ht(e)) {
    const o = pt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && hs(o, s), Lt > 0 && !r && ge && (o.shapeFlag & 6 ? ge[ge.indexOf(e)] = o : ge.push(o)), o.patchFlag = -2, o;
  }
  if (Co(e) && (e = e.__vccOpts), t) {
    t = uo(t);
    let { class: o, style: c } = t;
    o && !J(o) && (t.class = Mt(o)), L(c) && (/* @__PURE__ */ ui(c) && !A(c) && (c = ee({}, c)), t.style = ii(c));
  }
  const l = J(e) ? 1 : ir(e) ? 128 : Cs(e) ? 64 : L(e) ? 4 : E(e) ? 2 : 0;
  return h(
    e,
    t,
    s,
    i,
    n,
    l,
    r,
    !0
  );
}
function uo(e) {
  return e ? /* @__PURE__ */ ui(e) ? ee({}, e) : Yn(e) ? ee({}, e[ar] || e) : e : null;
}
function pt(e, t, s = !1, i = !1) {
  const { props: n, ref: r, patchFlag: l, children: o, transition: c } = e, d = t ? ho(n || {}, t) : n, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && rr(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && r ? A(r) ? r.concat(rs(t)) : [r, rs(t)] : rs(t)
    ) : r,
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
    patchFlag: t && e.type !== q ? l === -1 ? 16 : l | 16 : l,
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
  return c && i && kt(
    f,
    c.clone(f)
  ), f;
}
function fo(e = " ", t = 0) {
  return ie(Ds, null, e, t);
}
function Ae(e) {
  return e == null || typeof e == "boolean" ? ie(Ke) : A(e) ? ie(
    q,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Ht(e) ? Le(e) : ie(Ds, null, String(e));
}
function Le(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : pt(e);
}
function hs(e, t) {
  let s = 0;
  const { shapeFlag: i } = e;
  if (t == null)
    t = null;
  else if (A(t))
    s = 16;
  else if (typeof t == "object")
    if (i & 65) {
      const n = t.default;
      n && (n._c && (n._d = !1), hs(e, n()), n._c && (n._d = !0));
      return;
    } else {
      s = 32;
      const n = t._;
      !n && !Yn(t) ? t._ctx = pe : n === 3 && pe && (pe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (E(t)) {
    if (i & 65) {
      hs(e, { default: t });
      return;
    }
    t = { default: t, _ctx: pe }, s = 32;
  } else
    t = String(t), i & 64 ? (s = 16, t = [fo(t)]) : s = 8;
  e.children = t, e.shapeFlag |= s;
}
function ho(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    for (const n in i)
      if (n === "class")
        t.class !== i.class && (t.class = Mt([t.class, i.class]));
      else if (n === "style")
        t.style = ii([t.style, i.style]);
      else if (gs(n)) {
        const r = t[n], l = i[n];
        l && r !== l && !(A(r) && r.includes(l)) ? t[n] = r ? [].concat(r, l) : l : l == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !ms(n) && (t[n] = l);
      } else n !== "" && (t[n] = i[n]);
  }
  return t;
}
function Fe(e, t, s, i = null) {
  we(e, t, 7, [
    s,
    i
  ]);
}
const po = /* @__PURE__ */ Kn();
let lr = 0;
function go() {
  return lr;
}
function mo(e, t, s) {
  const i = e.type, n = (t ? t.appContext : e.appContext) || po, r = {
    uid: lr++,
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
    scope: new Pr(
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Bl.bind(null, r), e.ce && e.ce(r), r;
}
let re = null;
const yo = () => re || pe;
let ps, jt;
{
  const e = _s(), t = (s, i) => {
    let n;
    return (n = e[s]) || (n = e[s] = []), n.push(i), (r) => {
      n.length > 1 ? n.forEach((l) => l(r)) : n[0](r);
    };
  };
  ps = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => re = s
  ), jt = t(
    "__VUE_SSR_SETTERS__",
    (s) => Ut = s
  );
}
const Kt = (e) => {
  const t = re;
  return ps(e), e.scope.on(), () => {
    e.scope.off(), ps(t);
  };
}, Vi = () => {
  re && re.scope.off(), ps(null);
};
function or(e) {
  return e.vnode.shapeFlag & 4;
}
let Ut = !1;
function bo(e, t = !1, s = !1) {
  t && jt(t);
  const { props: i, children: n } = e.vnode, r = or(e);
  Jl(e, i, r, t), eo(e, n, s || t);
  const l = r ? _o(e, t) : void 0;
  return t && jt(!1), l;
}
function _o(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Il);
  const { setup: i } = s;
  if (i) {
    Ee();
    const n = e.setupContext = i.length > 1 ? xo(e) : null, r = Kt(e), l = Vt(
      i,
      e,
      0,
      [
        e.props,
        n
      ]
    ), o = ln(l);
    if (Me(), r(), (o || e.sp) && !Rt(e) && Hn(e), o) {
      if (l.then(Vi, Vi), t)
        return l.then((c) => {
          jt(!0);
          try {
            Ki(e, c, t);
          } finally {
            jt(!1);
          }
        }).catch((c) => {
          ws(c, e, 0, void 0, !0), e.ssrRender = (d, f) => f("<!---->");
        });
      e.asyncDep = l;
    } else
      Ki(e, l);
  } else
    cr(e);
}
function Ki(e, t, s) {
  E(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : L(t) && (e.setupState = An(t)), cr(e);
}
function cr(e, t, s) {
  const i = e.type;
  e.render || (e.render = i.render || Re);
  {
    const n = Kt(e);
    Ee();
    try {
      Nl(e);
    } finally {
      Me(), n();
    }
  }
}
const ar = /* @__PURE__ */ Symbol(), vo = {
  get(e, t) {
    return ne(e, "get", ""), t === ar ? e : e[t];
  }
};
function xo(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, vo),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Fs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(An(Qr(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in Ot)
        return Ot[s](e);
    },
    has(t, s) {
      return s in t || s in Ot;
    }
  })) : e.proxy;
}
function wo(e, t = !0) {
  return E(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Co(e) {
  return E(e) && "__vccOpts" in e;
}
const So = (e, t) => /* @__PURE__ */ il(e, t, Ut);
function ur(e, t, s) {
  try {
    ds(-1);
    const i = arguments.length;
    return i === 2 ? L(t) && !A(t) ? Ht(t) ? ie(e, null, [t]) : ie(e, t) : ie(e, null, t) : (i > 3 ? s = Array.prototype.slice.call(arguments, 2) : i === 3 && Ht(s) && (s = [s]), ie(e, t, s));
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
let Zs;
const Bi = typeof window < "u" && window.trustedTypes;
if (Bi)
  try {
    Zs = /* @__PURE__ */ Bi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const fr = Zs ? (e) => Zs.createHTML(e) : (e) => e, Fo = "http://www.w3.org/2000/svg", To = "http://www.w3.org/1998/Math/MathML", $e = typeof document < "u" ? document : null, Wi = $e && /* @__PURE__ */ $e.createElement("template"), ko = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, i) => {
    const n = t === "svg" ? $e.createElementNS(Fo, e) : t === "mathml" ? $e.createElementNS(To, e) : s ? $e.createElement(e, { is: s }) : $e.createElement(e);
    return e === "select" && i && i.multiple != null && n.setAttribute("multiple", i.multiple), n;
  },
  createText: (e) => $e.createTextNode(e),
  createComment: (e) => $e.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => $e.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, s, i, n, r) {
    const l = s ? s.previousSibling : t.lastChild;
    if (n && (n === r || n.nextSibling))
      for (; t.insertBefore(n.cloneNode(!0), s), !(n === r || !(n = n.nextSibling)); )
        ;
    else {
      Wi.innerHTML = fr(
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
      l ? l.nextSibling : t.firstChild,
      // last
      s ? s.previousSibling : t.lastChild
    ];
  }
}, Ao = /* @__PURE__ */ Symbol("_vtc");
function Ro(e, t, s) {
  const i = e[Ao];
  i && (t = (t ? [t, ...i] : [...i]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const Gi = /* @__PURE__ */ Symbol("_vod"), Oo = /* @__PURE__ */ Symbol("_vsh"), Eo = /* @__PURE__ */ Symbol(""), Mo = /(?:^|;)\s*display\s*:/;
function Po(e, t, s) {
  const i = e.style, n = J(s);
  let r = !1;
  if (s && !n) {
    if (t)
      if (J(t))
        for (const l of t.split(";")) {
          const o = l.slice(0, l.indexOf(":")).trim();
          s[o] == null && St(i, o, "");
        }
      else
        for (const l in t)
          s[l] == null && St(i, l, "");
    for (const l in s) {
      l === "display" && (r = !0);
      const o = s[l];
      o != null ? No(
        e,
        l,
        !J(t) && t ? t[l] : void 0,
        o
      ) || St(i, l, o) : St(i, l, "");
    }
  } else if (n) {
    if (t !== s) {
      const l = i[Eo];
      l && (s += ";" + l), i.cssText = s, r = Mo.test(s);
    }
  } else t && e.removeAttribute("style");
  Gi in e && ((!n || t !== s) && (e[Gi] = r ? i.display : ""), e[Oo] && (i.display = "none"));
}
const Qt = /\s*!important$/;
function St(e, t, s) {
  if (A(s))
    s.forEach((i) => St(e, t, i));
  else if (s == null && (s = ""), t.startsWith("--"))
    Qt.test(s) ? e.setProperty(t, s.replace(Qt, ""), "important") : e.setProperty(t, s);
  else {
    const i = Io(e, t);
    Qt.test(s) ? e.setProperty(
      ct(i),
      s.replace(Qt, ""),
      "important"
    ) : e[i] = s;
  }
}
const zi = ["Webkit", "Moz", "ms"], Hs = {};
function Io(e, t) {
  const s = Hs[t];
  if (s)
    return s;
  let i = ue(t);
  if (i !== "filter" && i in e)
    return Hs[t] = i;
  i = bs(i);
  for (let n = 0; n < zi.length; n++) {
    const r = zi[n] + i;
    if (r in e)
      return Hs[t] = r;
  }
  return t;
}
function No(e, t, s, i) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && J(i) && s === i;
}
const qi = "http://www.w3.org/1999/xlink";
function Yi(e, t, s, i, n, r = Or(t)) {
  i && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(qi, t.slice(6, t.length)) : e.setAttributeNS(qi, t, s) : s == null || r && !un(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Oe(s) ? String(s) : s
  );
}
function Ji(e, t, s, i, n) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? fr(s) : s);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const o = r === "OPTION" ? e.getAttribute("value") || "" : e.value, c = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(s);
    (o !== c || !("_value" in e)) && (e.value = c), s == null && e.removeAttribute(t), e._value = s;
    return;
  }
  let l = !1;
  if (s === "" || s == null) {
    const o = typeof e[t];
    o === "boolean" ? s = un(s) : s == null && o === "string" ? (s = "", l = !0) : o === "number" && (s = 0, l = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  l && e.removeAttribute(n || t);
}
function dt(e, t, s, i) {
  e.addEventListener(t, s, i);
}
function $o(e, t, s, i) {
  e.removeEventListener(t, s, i);
}
const Xi = /* @__PURE__ */ Symbol("_vei");
function Lo(e, t, s, i, n = null) {
  const r = e[Xi] || (e[Xi] = {}), l = r[t];
  if (i && l)
    l.value = i;
  else {
    const [o, c] = Uo(t);
    if (i) {
      const d = r[t] = Bo(
        i,
        n
      );
      dt(e, o, d, c);
    } else l && ($o(e, o, l, c), r[t] = void 0);
  }
}
const Ho = /(Once|Passive|Capture)$/, jo = /^on:?(?:Once|Passive|Capture)$/;
function Uo(e) {
  let t, s;
  for (; (s = e.match(Ho)) && !jo.test(e); )
    t || (t = {}), e = e.slice(0, e.length - s[1].length), t[s[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : ct(e.slice(2)), t];
}
let js = 0;
const Vo = /* @__PURE__ */ Promise.resolve(), Ko = () => js || (Vo.then(() => js = 0), js = Date.now());
function Bo(e, t) {
  const s = (i) => {
    if (!i._vts)
      i._vts = Date.now();
    else if (i._vts <= s.attached)
      return;
    const n = s.value;
    if (A(n)) {
      const r = i.stopImmediatePropagation;
      i.stopImmediatePropagation = () => {
        r.call(i), i._stopped = !0;
      };
      const l = n.slice(), o = [i];
      for (let c = 0; c < l.length && !i._stopped; c++) {
        const d = l[c];
        d && we(
          d,
          t,
          5,
          o
        );
      }
    } else
      we(
        n,
        t,
        5,
        [i]
      );
  };
  return s.value = e, s.attached = Ko(), s;
}
const Zi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Wo = (e, t, s, i, n, r) => {
  const l = n === "svg";
  t === "class" ? Ro(e, i, l) : t === "style" ? Po(e, s, i) : gs(t) ? ms(t) || Lo(e, t, s, i, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Go(e, t, i, l)) ? (Ji(e, t, i), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Yi(e, t, i, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (zo(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !J(i))) ? Ji(e, ue(t), i, r, t) : (t === "true-value" ? e._trueValue = i : t === "false-value" && (e._falseValue = i), Yi(e, t, i, l));
};
function Go(e, t, s, i) {
  if (i)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Zi(t) && E(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const n = e.tagName;
    if (n === "IMG" || n === "VIDEO" || n === "CANVAS" || n === "SOURCE")
      return !1;
  }
  return Zi(t) && J(s) ? !1 : t in e;
}
function zo(e, t) {
  const s = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!s)
    return !1;
  const i = ue(t);
  return Array.isArray(s) ? s.some((n) => ue(n) === i) : Object.keys(s).some((n) => ue(n) === i);
}
const Qi = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return A(t) ? (s) => is(t, s) : t;
};
function qo(e) {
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
`))), e[es] = Qi(n);
    const r = i || n.props && n.props.type === "number";
    dt(e, t ? "change" : "input", (l) => {
      l.target.composing || e[es](Us(e.value, s, r));
    }), (s || r) && dt(e, "change", () => {
      e.value = Us(e.value, s, r);
    }), t || (dt(e, "compositionstart", qo), dt(e, "compositionend", en), dt(e, "change", en));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: s, number: i } }) {
    const n = t ?? "", r = e[ts];
    delete e[ts], r !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== r ? e[es](Us(e.value, s, i)) : e.value = n;
  },
  beforeUpdate(e, { value: t, oldValue: s, modifiers: { lazy: i, trim: n, number: r } }, l) {
    if (e[es] = Qi(l), e.composing) return;
    const o = (r || e.type === "number") && !/^0\d/.test(e.value) ? si(e.value) : e.value, c = t ?? "";
    if (o === c)
      return;
    const d = e.getRootNode();
    (d instanceof Document || d instanceof ShadowRoot) && d.activeElement === e && e.type !== "range" && (i && t === s || n && e.value.trim() === c) || (e.value = c);
  }
}, Yo = ["ctrl", "shift", "alt", "meta"], Jo = {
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
  exact: (e, t) => Yo.some((s) => e[`${s}Key`] && !t.includes(s))
}, ze = (e, t) => {
  if (!e) return e;
  const s = e._withMods || (e._withMods = {}), i = t.join(".");
  return s[i] || (s[i] = (n, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const o = Jo[t[l]];
      if (o && o(n, t)) return;
    }
    return e(n, ...r);
  });
}, Xo = /* @__PURE__ */ ee({ patchProp: Wo }, ko);
let tn;
function Zo() {
  return tn || (tn = so(Xo));
}
const dr = (...e) => {
  const t = Zo().createApp(...e), { mount: s } = t;
  return t.mount = (i) => {
    const n = ec(i);
    if (!n) return;
    const r = t._component;
    !E(r) && !r.render && !r.template && (r.template = n.innerHTML), n.nodeType === 1 && (n.textContent = "");
    const l = s(n, !1, Qo(n));
    return n instanceof Element && (n.removeAttribute("v-cloak"), n.setAttribute("data-v-app", "")), l;
  }, t;
};
function Qo(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function ec(e) {
  return J(e) ? document.querySelector(e) : e;
}
const ut = {
  BOOST: "boost",
  SETBACK: "setback",
  ABILITY: "ability",
  DIFFICULTY: "difficulty",
  PROFICIENCY: "proficiency",
  CHALLENGE: "challenge"
}, tc = {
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
    const i = [], n = tc[t];
    for (let r = 0; r < s; r++) {
      const l = Math.floor(Math.random() * n.length);
      i.push({ ...n[l], faceIndex: l + 1 });
    }
    return i;
  }
  _processResults(t) {
    let s = 0, i = 0, n = 0, r = 0, l = 0, o = 0;
    for (const _ of t.boost)
      s += _.success || 0, n += _.advantage || 0, l += _.triumph || 0;
    for (const _ of t.ability)
      s += _.success || 0, n += _.advantage || 0;
    for (const _ of t.proficiency)
      s += _.success || 0, n += _.advantage || 0, l += _.triumph || 0;
    for (const _ of t.setback)
      i += _.failure || 0, r += _.threat || 0;
    for (const _ of t.difficulty)
      i += _.failure || 0, r += _.threat || 0;
    for (const _ of t.challenge)
      i += _.failure || 0, r += _.threat || 0, o += _.despair || 0;
    const c = Math.max(0, s - i), d = Math.max(0, n - r), f = Math.max(0, r - n), g = Math.max(0, i - s);
    return {
      rolls: t,
      summary: {
        success: c,
        failure: g,
        advantage: d,
        threat: f,
        triumph: l,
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
}, sc = {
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
}, ic = { class: "dice-roller-dialog" }, nc = { class: "dice-configuration" }, rc = { class: "base-dice" }, lc = { class: "dice-row" }, oc = { class: "dice-group" }, cc = { class: "dice-display proficiency-display" }, ac = { class: "dice-count" }, uc = { class: "dice-group" }, fc = { class: "dice-display ability-display" }, dc = { class: "dice-count" }, hc = { class: "additional-dice" }, pc = { class: "dice-row" }, gc = { class: "dice-modifier" }, mc = { class: "dice-input-group" }, yc = { class: "dice-modifier" }, bc = { class: "dice-input-group" }, _c = { class: "dice-row" }, vc = { class: "dice-modifier" }, xc = { class: "dice-input-group" }, wc = { class: "dice-modifier" }, Cc = { class: "dice-input-group" }, Sc = { class: "dice-actions" };
function Dc(e, t, s, i, n, r) {
  return N(), $("div", ic, [
    h("h2", null, _e(s.skillName), 1),
    h("div", nc, [
      h("div", rc, [
        t[15] || (t[15] = h("h3", null, "Base Dice Pool", -1)),
        h("div", lc, [
          h("div", oc, [
            t[13] || (t[13] = h("label", null, "Proficiency Dice", -1)),
            h("div", cc, [
              (N(!0), $(q, null, he(s.proficiencyDice, (l) => (N(), $("div", {
                key: `prof-${l}`,
                class: "die-icon",
                style: { color: "#ffff00" }
              }, " l "))), 128))
            ]),
            h("span", ac, _e(s.proficiencyDice) + "d12", 1)
          ]),
          h("div", uc, [
            t[14] || (t[14] = h("label", null, "Ability Dice", -1)),
            h("div", fc, [
              (N(!0), $(q, null, he(s.abilityDice, (l) => (N(), $("div", {
                key: `abil-${l}`,
                class: "die-icon",
                style: { color: "#41ad48" }
              }, " k "))), 128))
            ]),
            h("span", dc, _e(s.abilityDice) + "d8", 1)
          ])
        ])
      ]),
      h("div", hc, [
        t[24] || (t[24] = h("h3", null, "Additional Dice", -1)),
        h("div", pc, [
          h("div", gc, [
            t[16] || (t[16] = h("label", null, "Boost Dice", -1)),
            h("div", mc, [
              h("button", {
                class: "dice-btn minus",
                onClick: t[0] || (t[0] = ze((l) => r.decrementDice("boost"), ["prevent"]))
              }, "−"),
              Zt(h("input", {
                "onUpdate:modelValue": t[1] || (t[1] = (l) => n.additionalDice.boost = l),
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
                onClick: t[2] || (t[2] = ze((l) => r.incrementDice("boost"), ["prevent"]))
              }, "+")
            ]),
            t[17] || (t[17] = h("span", { class: "dice-info" }, "d6 (Blue)", -1))
          ]),
          h("div", yc, [
            t[18] || (t[18] = h("label", null, "Setback Dice", -1)),
            h("div", bc, [
              h("button", {
                class: "dice-btn minus",
                onClick: t[3] || (t[3] = ze((l) => r.decrementDice("setback"), ["prevent"]))
              }, "−"),
              Zt(h("input", {
                "onUpdate:modelValue": t[4] || (t[4] = (l) => n.additionalDice.setback = l),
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
                onClick: t[5] || (t[5] = ze((l) => r.incrementDice("setback"), ["prevent"]))
              }, "+")
            ]),
            t[19] || (t[19] = h("span", { class: "dice-info" }, "d6 (Black)", -1))
          ])
        ]),
        h("div", _c, [
          h("div", vc, [
            t[20] || (t[20] = h("label", null, "Difficulty Dice", -1)),
            h("div", xc, [
              h("button", {
                class: "dice-btn minus",
                onClick: t[6] || (t[6] = ze((l) => r.decrementDice("difficulty"), ["prevent"]))
              }, "−"),
              Zt(h("input", {
                "onUpdate:modelValue": t[7] || (t[7] = (l) => n.additionalDice.difficulty = l),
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
                onClick: t[8] || (t[8] = ze((l) => r.incrementDice("difficulty"), ["prevent"]))
              }, "+")
            ]),
            t[21] || (t[21] = h("span", { class: "dice-info" }, "d8 (Purple)", -1))
          ]),
          h("div", wc, [
            t[22] || (t[22] = h("label", null, "Challenge Dice", -1)),
            h("div", Cc, [
              h("button", {
                class: "dice-btn minus",
                onClick: t[9] || (t[9] = ze((l) => r.decrementDice("challenge"), ["prevent"]))
              }, "−"),
              Zt(h("input", {
                "onUpdate:modelValue": t[10] || (t[10] = (l) => n.additionalDice.challenge = l),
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
                onClick: t[11] || (t[11] = ze((l) => r.incrementDice("challenge"), ["prevent"]))
              }, "+")
            ]),
            t[23] || (t[23] = h("span", { class: "dice-info" }, "d12 (Dark Red)", -1))
          ])
        ])
      ])
    ]),
    h("div", Sc, [
      h("button", {
        class: "btn btn-primary",
        onClick: t[12] || (t[12] = (...l) => r.rollDice && r.rollDice(...l))
      }, "Roll Dice")
    ])
  ]);
}
const nn = /* @__PURE__ */ gi(sc, [["render", Dc], ["__scopeId", "data-v-1a49c3a1"]]);
class Fc extends Dialog {
  constructor(s, i, n) {
    const r = new sn(s, i, n), l = {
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
        buttons: l,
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
    this.diceRoller = r;
  }
  activateListeners(s) {
    super.activateListeners(s);
    const n = (s[0] || s).querySelector("#dice-roller-mount");
    if (!n) return;
    const r = this.diceRoller, l = this._onRollDice.bind(this);
    this.vueApp = dr({
      components: { DiceRollerDialogComponent: nn },
      render: () => ur(nn, {
        skillName: r.skillName,
        proficiencyDice: r.baseDice.proficiency,
        abilityDice: r.baseDice.ability,
        onRoll: l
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
    let r = `<div class="genesys-roll-result">
      <h3>${this.diceRoller.skillName} Roll</h3>

      <div class="dice-rolls-summary">`;
    const l = ["proficiency", "ability", "boost", "challenge", "difficulty", "setback"];
    for (const o of l) {
      const c = n[o];
      if (c.length === 0) continue;
      const f = sn.getDiceVisuals()[o];
      let g = "";
      for (let _ = 0; _ < c.length; _++)
        g += `<span style="font-family: Genesys; font-size: 16px; color: ${f.color}; margin-right: 4px;">${f.symbol}</span>`;
      r += `<div class="dice-type-group" style="margin: 8px 0;">
        <div style="color: #000000; margin-bottom: 4px;">
          <strong>${f.label}:</strong> ${g}
        </div>
        <div style="font-family: Genesys; font-size: 16px; color: #000000; letter-spacing: 2px;">`;
      for (const _ of c) {
        if (_.blank)
          r += "−";
        else {
          if (_.success)
            for (let D = 0; D < _.success; D++)
              r += '<span style="color: #41ad48;">s</span>';
          if (_.failure)
            for (let D = 0; D < _.failure; D++)
              r += '<span style="color: #ef4444;">f</span>';
          if (_.advantage)
            for (let D = 0; D < _.advantage; D++)
              r += '<span style="color: #3b82f6;">a</span>';
          if (_.threat)
            for (let D = 0; D < _.threat; D++)
              r += '<span style="color: #f97316;">h</span>';
          _.triumph && (r += '<span style="color: #d4af37;">t</span>'), _.despair && (r += '<span style="color: #991b1b;">d</span>');
        }
        r += " ";
      }
      r += "</div></div>";
    }
    r += `</div>

    <div class="roll-summary" style="margin-top: 12px; padding: 12px; background: #3a3a3a; border-radius: 3px; border: 1px solid #505050; display: grid; grid-template-columns: 1fr auto; gap: 12px;">`, i.success > 0 ? r += `<div style="font-size: 14px;"><strong style="color: #41ad48;">(${i.success}) Success${i.success !== 1 ? "es" : ""}!</strong></div>` : i.failure > 0 ? r += `<div style="font-size: 14px;"><strong style="color: #ef4444;">(${i.failure}) Failure${i.failure !== 1 ? "s" : ""}!</strong></div>` : r += '<div style="font-size: 14px;"><strong style="color: #ef4444;">(0) Failure!</strong></div>', r += '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">', i.success > 0 ? r += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
        <div style="font-family: Genesys; font-size: 16px; color: #41ad48;">s</div>
        <div style="color: #41ad48; font-weight: bold; font-size: 11px;">${i.success}</div>
      </div>` : i.failure > 0 && (r += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
        <div style="font-family: Genesys; font-size: 16px; color: #ef4444;">f</div>
        <div style="color: #ef4444; font-weight: bold; font-size: 11px;">${i.failure}</div>
      </div>`), r += "</div>", (i.advantage > 0 || i.threat > 0) && (i.advantage > 0 ? r += `<div style="font-size: 14px;"><strong style="color: #3b82f6;">(${i.advantage}) Advantage${i.advantage !== 1 ? "s" : ""}!</strong></div>` : i.threat > 0 && (r += `<div style="font-size: 14px;"><strong style="color: #f97316;">(${i.threat}) Threat${i.threat !== 1 ? "s" : ""}!</strong></div>`), r += '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">', i.advantage > 0 && (r += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #3b82f6;">a</div>
          <div style="color: #3b82f6; font-weight: bold; font-size: 11px;">${i.advantage}</div>
        </div>`), i.threat > 0 && i.advantage === 0 && (r += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #f97316;">h</div>
          <div style="color: #f97316; font-weight: bold; font-size: 11px;">${i.threat}</div>
        </div>`), r += "</div>"), i.triumph > 0 && (r += `<div style="font-size: 14px;"><strong style="color: #d4af37;">▲ (${i.triumph}) Triumph${i.triumph !== 1 ? "s" : ""}!</strong></div>`, r += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">
        <div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #d4af37;">t</div>
          <div style="color: #d4af37; font-weight: bold; font-size: 11px;">${i.triumph}</div>
        </div>
      </div>`), i.despair > 0 && (r += `<div style="font-size: 14px;"><strong style="color: #991b1b;">▼ (${i.despair}) Despair!</strong></div>`, r += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">
        <div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #991b1b;">d</div>
          <div style="color: #991b1b; font-weight: bold; font-size: 11px;">${i.despair}</div>
        </div>
      </div>`), r += "</div></div>", ChatMessage.create({
      content: r,
      speaker: ChatMessage.getSpeaker({ actor: game.user.character })
    });
  }
}
const Tc = {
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
  methods: {
    openDiceRoller(e, t) {
      this.$emit("open-roller", {
        skillName: e.name,
        skillPath: `${this.category}.${t}`,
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
    }
  }
}, kc = { class: "skills-table" }, Ac = { class: "skill-table" }, Rc = { class: "skill-name" }, Oc = { class: "skill-name" }, Ec = ["onClick"], Mc = ["value", "data-skill-path", "onChange"], Pc = { class: "skill-char" }, Ic = ["onChange"], Nc = ["value", "selected"], $c = ["title"], Lc = { class: "skill-dice" }, Hc = { class: "dice-pool" }, jc = { class: "skill-career" }, Uc = ["checked", "onChange"], Vc = { class: "skill-rank" }, Kc = ["onClick"], Bc = { class: "skill-name" }, Wc = ["value", "onChange"], Gc = { class: "skill-char" }, zc = ["onChange"], qc = ["value", "selected"], Yc = { class: "skill-dice" }, Jc = { class: "dice-pool" }, Xc = { class: "skill-career" }, Zc = ["checked", "onChange"], Qc = { class: "skill-rank" }, ea = ["onClick"];
function ta(e, t, s, i, n, r) {
  return N(), $("div", kc, [
    h("h3", null, _e(s.title), 1),
    h("table", Ac, [
      h("thead", null, [
        h("tr", null, [
          h("th", Rc, _e(s.isCustomKnowledge ? "Skill Name" : "Skill"), 1),
          t[0] || (t[0] = h("th", { class: "skill-char" }, "Char", -1)),
          t[1] || (t[1] = h("th", { class: "skill-dice" }, "Dice Pool", -1)),
          t[2] || (t[2] = h("th", { class: "skill-career" }, "Career?", -1)),
          t[3] || (t[3] = h("th", { class: "skill-rank" }, "Rank", -1))
        ])
      ]),
      h("tbody", null, [
        (N(!0), $(q, null, he(s.skills, (l, o) => (N(), $("tr", {
          key: o,
          class: "skill-row"
        }, [
          h("td", Oc, [
            !s.isCustom && !s.isCustomKnowledge ? (N(), $("span", {
              key: 0,
              class: "skill-name-clickable",
              onClick: (c) => r.openDiceRoller(l, o)
            }, _e(l.name), 9, Ec)) : (N(), $("input", {
              key: 1,
              type: "text",
              class: "skill-name-input",
              value: l.name,
              "data-skill-path": `system.skills.${s.category}.${o}.name`,
              onChange: (c) => r.emitUpdateField(`system.skills.${s.category}.${o}.name`, c),
              placeholder: "Enter skill name..."
            }, null, 40, Mc))
          ]),
          h("td", Pc, [
            s.isCustom || s.isCustomKnowledge ? (N(), $("select", {
              key: 0,
              class: "skill-characteristic-select",
              onChange: (c) => r.emitUpdateField(`system.skills.${s.category}.${o}.characteristic`, c)
            }, [
              (N(!0), $(q, null, he(s.characteristics, (c) => (N(), $("option", {
                key: c,
                value: c,
                selected: l.characteristic === c
              }, _e(r.substring(c, 0, 3)), 9, Nc))), 128))
            ], 40, Ic)) : (N(), $("span", {
              key: 1,
              title: l.characteristic
            }, _e(r.substring(l.characteristic, 0, 3)), 9, $c))
          ]),
          h("td", Lc, [
            h("div", Hc, [
              (N(!0), $(q, null, he(l.proficiencyDice, (c) => (N(), $("div", {
                key: `prof-${c}`,
                class: "die proficiency-die",
                title: "Proficiency"
              }, " ⬢ "))), 128)),
              (N(!0), $(q, null, he(l.abilityDice, (c) => (N(), $("div", {
                key: `abil-${c}`,
                class: "die ability-die",
                title: "Ability"
              }, " ◆ "))), 128))
            ])
          ]),
          h("td", jc, [
            h("input", {
              type: "checkbox",
              class: "skill-career-checkbox",
              checked: l.career,
              onChange: (c) => r.emitUpdateField(`system.skills.${s.category}.${o}.career`, c)
            }, null, 40, Uc)
          ]),
          h("td", Vc, [
            (N(), $(q, null, he(5, (c) => h("div", {
              key: c,
              class: Mt(["skill-rank-box", { marked: c <= l.rank }]),
              onClick: (d) => r.toggleRank(o, c - 1)
            }, null, 10, Kc)), 64))
          ])
        ]))), 128)),
        (N(!0), $(q, null, he(s.customSkills, (l, o) => (N(), $("tr", {
          key: `custom-${o}`,
          class: "skill-row"
        }, [
          h("td", Bc, [
            h("input", {
              type: "text",
              class: "skill-name-input",
              value: l.name,
              onChange: (c) => r.emitUpdateField(`system.skills.${s.customCategory}.${o}.name`, c),
              placeholder: "Enter skill name..."
            }, null, 40, Wc)
          ]),
          h("td", Gc, [
            h("select", {
              class: "skill-characteristic-select",
              onChange: (c) => r.emitUpdateField(
                `system.skills.${s.customCategory}.${o}.characteristic`,
                c
              )
            }, [
              (N(!0), $(q, null, he(s.characteristics, (c) => (N(), $("option", {
                key: c,
                value: c,
                selected: l.characteristic === c
              }, _e(r.substring(c, 0, 3)), 9, qc))), 128))
            ], 40, zc)
          ]),
          h("td", Yc, [
            h("div", Jc, [
              (N(!0), $(q, null, he(l.proficiencyDice, (c) => (N(), $("div", {
                key: `prof-${c}`,
                class: "die proficiency-die",
                title: "Proficiency"
              }, " ⬢ "))), 128)),
              (N(!0), $(q, null, he(l.abilityDice, (c) => (N(), $("div", {
                key: `abil-${c}`,
                class: "die ability-die",
                title: "Ability"
              }, " ◆ "))), 128))
            ])
          ]),
          h("td", Xc, [
            h("input", {
              type: "checkbox",
              class: "skill-career-checkbox",
              checked: l.career,
              onChange: (c) => r.emitUpdateField(`system.skills.${s.customCategory}.${o}.career`, c)
            }, null, 40, Zc)
          ]),
          h("td", Qc, [
            (N(), $(q, null, he(5, (c) => h("div", {
              key: c,
              class: Mt(["skill-rank-box", { marked: c <= l.rank }]),
              onClick: (d) => r.toggleRank(o, c - 1, s.customCategory)
            }, null, 10, ea)), 64))
          ])
        ]))), 128))
      ])
    ])
  ]);
}
const sa = /* @__PURE__ */ gi(Tc, [["render", ta], ["__scopeId", "data-v-f888b907"]]), ia = {
  name: "CharacterSheet",
  components: {
    SkillTable: sa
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
    var e;
    console.log("CharacterSheet | Component mounted", {
      actor: this.actor,
      actorName: (e = this.actor) == null ? void 0 : e.name,
      system: this.system
    });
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
        e[s] = {}, Object.entries(i).forEach(([n, r]) => {
          const l = t.characteristics[r.characteristic] || 0, o = r.rank || 0, c = Math.max(l, o), d = Math.min(l, o), f = c - d;
          e[s][n] = {
            ...r,
            charValue: l,
            totalDice: c,
            proficiencyDice: d,
            abilityDice: f
          };
        });
      }), e;
    },
    openDiceRoller(e) {
      this.$emit("open-roller", e);
    }
  }
}, na = {
  class: "genesys-character-sheet",
  autocomplete: "off"
}, ra = { class: "sheet-header" }, la = { class: "header-row" }, oa = { class: "form-group" }, ca = ["value"], aa = { class: "form-group" }, ua = ["value"], fa = { class: "form-group" }, da = ["value"], ha = { class: "form-group" }, pa = ["value"], ga = { class: "sheet-body" }, ma = { class: "stats-row" }, ya = { class: "stat-box" }, ba = ["value"], _a = { class: "stat-box" }, va = { class: "stat-pair" }, xa = { class: "stat-input" }, wa = ["value"], Ca = { class: "stat-input" }, Sa = ["value"], Da = { class: "stat-box" }, Fa = { class: "stat-pair" }, Ta = { class: "stat-input" }, ka = ["value"], Aa = { class: "stat-input" }, Ra = ["value"], Oa = { class: "stat-box" }, Ea = { class: "stat-pair" }, Ma = { class: "stat-input" }, Pa = ["value"], Ia = { class: "stat-input" }, Na = ["value"], $a = { class: "characteristics-section" }, La = { class: "characteristics-grid" }, Ha = ["for"], ja = ["id", "name", "value", "onChange"], Ua = { class: "skills-section" }, Va = { class: "skills-columns" }, Ka = { class: "skills-column" }, Ba = { class: "skills-column" };
function Wa(e, t, s, i, n, r) {
  const l = El("SkillTable");
  return N(), $("form", na, [
    h("div", ra, [
      h("div", la, [
        h("div", oa, [
          t[11] || (t[11] = h("label", { for: "name" }, "Character Name", -1)),
          h("input", {
            type: "text",
            id: "name",
            name: "name",
            value: s.actor.name,
            onChange: t[0] || (t[0] = (o) => r.updateField("name", o))
          }, null, 40, ca)
        ]),
        h("div", aa, [
          t[12] || (t[12] = h("label", { for: "species" }, "Species/Archetype", -1)),
          h("input", {
            type: "text",
            id: "species",
            name: "system.species",
            value: r.system.species,
            onChange: t[1] || (t[1] = (o) => r.updateField("system.species", o))
          }, null, 40, ua)
        ]),
        h("div", fa, [
          t[13] || (t[13] = h("label", { for: "career" }, "Career", -1)),
          h("input", {
            type: "text",
            id: "career",
            name: "system.career",
            value: r.system.career,
            onChange: t[2] || (t[2] = (o) => r.updateField("system.career", o))
          }, null, 40, da)
        ]),
        h("div", ha, [
          t[14] || (t[14] = h("label", { for: "player" }, "Player", -1)),
          h("input", {
            type: "text",
            id: "player",
            name: "system.player",
            value: r.system.player,
            onChange: t[3] || (t[3] = (o) => r.updateField("system.player", o))
          }, null, 40, pa)
        ])
      ])
    ]),
    h("div", ga, [
      h("div", ma, [
        h("div", ya, [
          t[15] || (t[15] = h("h3", null, "Soak Value", -1)),
          h("input", {
            type: "number",
            name: "system.soakValue",
            value: r.system.soakValue,
            onChange: t[4] || (t[4] = (o) => r.updateField("system.soakValue", o)),
            min: "0"
          }, null, 40, ba)
        ]),
        h("div", _a, [
          t[18] || (t[18] = h("h3", null, "Wounds", -1)),
          h("div", va, [
            h("div", xa, [
              t[16] || (t[16] = h("label", { for: "wounds-threshold" }, "Threshold", -1)),
              h("input", {
                type: "number",
                id: "wounds-threshold",
                name: "system.wounds.threshold",
                value: r.system.wounds.threshold,
                onChange: t[5] || (t[5] = (o) => r.updateField("system.wounds.threshold", o)),
                min: "0"
              }, null, 40, wa)
            ]),
            h("div", Ca, [
              t[17] || (t[17] = h("label", { for: "wounds-current" }, "Current", -1)),
              h("input", {
                type: "number",
                id: "wounds-current",
                name: "system.wounds.current",
                value: r.system.wounds.current,
                onChange: t[6] || (t[6] = (o) => r.updateField("system.wounds.current", o)),
                min: "0"
              }, null, 40, Sa)
            ])
          ])
        ]),
        h("div", Da, [
          t[21] || (t[21] = h("h3", null, "Strain", -1)),
          h("div", Fa, [
            h("div", Ta, [
              t[19] || (t[19] = h("label", { for: "strain-threshold" }, "Threshold", -1)),
              h("input", {
                type: "number",
                id: "strain-threshold",
                name: "system.strain.threshold",
                value: r.system.strain.threshold,
                onChange: t[7] || (t[7] = (o) => r.updateField("system.strain.threshold", o)),
                min: "0"
              }, null, 40, ka)
            ]),
            h("div", Aa, [
              t[20] || (t[20] = h("label", { for: "strain-current" }, "Current", -1)),
              h("input", {
                type: "number",
                id: "strain-current",
                name: "system.strain.current",
                value: r.system.strain.current,
                onChange: t[8] || (t[8] = (o) => r.updateField("system.strain.current", o)),
                min: "0"
              }, null, 40, Ra)
            ])
          ])
        ]),
        h("div", Oa, [
          t[24] || (t[24] = h("h3", null, "Defense", -1)),
          h("div", Ea, [
            h("div", Ma, [
              t[22] || (t[22] = h("label", { for: "defense-ranged" }, "Ranged", -1)),
              h("input", {
                type: "number",
                id: "defense-ranged",
                name: "system.defense.ranged",
                value: r.system.defense.ranged,
                onChange: t[9] || (t[9] = (o) => r.updateField("system.defense.ranged", o)),
                min: "0"
              }, null, 40, Pa)
            ]),
            h("div", Ia, [
              t[23] || (t[23] = h("label", { for: "defense-melee" }, "Melee", -1)),
              h("input", {
                type: "number",
                id: "defense-melee",
                name: "system.defense.melee",
                value: r.system.defense.melee,
                onChange: t[10] || (t[10] = (o) => r.updateField("system.defense.melee", o)),
                min: "0"
              }, null, 40, Na)
            ])
          ])
        ])
      ]),
      h("div", $a, [
        t[25] || (t[25] = h("h2", null, "Characteristics", -1)),
        h("div", La, [
          (N(!0), $(q, null, he(n.characteristics, (o) => (N(), $("div", {
            key: o,
            class: "characteristic"
          }, [
            h("label", { for: o }, _e(r.capitalizeFirst(o)), 9, Ha),
            h("input", {
              type: "number",
              id: o,
              name: `system.characteristics.${o}`,
              value: r.system.characteristics[o],
              onChange: (c) => r.updateField(`system.characteristics.${o}`, c),
              min: "1",
              max: "5"
            }, null, 40, ja)
          ]))), 128))
        ])
      ]),
      h("div", Ua, [
        t[26] || (t[26] = h("h2", null, "Skills", -1)),
        h("div", Va, [
          h("div", Ka, [
            ie(l, {
              title: "General Skills",
              skills: r.skillsWithDice.general,
              category: "general",
              characteristics: n.characteristics,
              onOpenRoller: r.openDiceRoller,
              onUpdateField: r.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"]),
            ie(l, {
              title: "Magic Skills",
              skills: r.skillsWithDice.magic,
              category: "magic",
              characteristics: n.characteristics,
              onOpenRoller: r.openDiceRoller,
              onUpdateField: r.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"])
          ]),
          h("div", Ba, [
            ie(l, {
              title: "Combat Skills",
              skills: r.skillsWithDice.combat,
              category: "combat",
              characteristics: n.characteristics,
              onOpenRoller: r.openDiceRoller,
              onUpdateField: r.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"]),
            ie(l, {
              title: "Social Skills",
              skills: r.skillsWithDice.social,
              category: "social",
              characteristics: n.characteristics,
              onOpenRoller: r.openDiceRoller,
              onUpdateField: r.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"]),
            ie(l, {
              title: "Knowledge Skills",
              skills: r.skillsWithDice.knowledge,
              "custom-skills": r.skillsWithDice.customKnowledge,
              category: "knowledge",
              "custom-category": "customKnowledge",
              "is-custom-knowledge": "",
              characteristics: n.characteristics,
              onOpenRoller: r.openDiceRoller,
              onUpdateField: r.updateField
            }, null, 8, ["skills", "custom-skills", "characteristics", "onOpenRoller", "onUpdateField"]),
            ie(l, {
              title: "Custom Skills",
              skills: r.skillsWithDice.custom,
              category: "custom",
              "is-custom": "",
              characteristics: n.characteristics,
              onOpenRoller: r.openDiceRoller,
              onUpdateField: r.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"])
          ])
        ])
      ])
    ])
  ]);
}
const Ga = /* @__PURE__ */ gi(ia, [["render", Wa], ["__scopeId", "data-v-64af2db0"]]);
class za extends ActorSheet {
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
    const r = this.actor, l = this.handleUpdateField.bind(this), o = this.handleOpenRoller.bind(this), c = document.createElement("div");
    c.id = "vue-app-container", n.appendChild(c), console.log("Creating Vue app"), this.vueApp = dr({
      render: () => ur(Ga, {
        actor: r,
        onUpdateField: l,
        onOpenRoller: o
      }),
      data() {
        return { actor: r };
      }
    }), this.vueApp.config.errorHandler = (d) => {
      console.error("Vue error:", d);
    }, console.log("Mounting Vue app to wrapper"), this.vueApp.mount(c), console.log("Character Sheet | Vue app mounted successfully");
  }
  handleUpdateField(s) {
    const { fieldPath: i, value: n, isRankToggle: r } = s;
    if (r) {
      const l = i.split(".");
      let o = 0;
      if (l.length === 5) {
        const [, , d, f] = l;
        o = this.actor.system.skills[d][f].rank || 0;
      }
      const c = o === n ? Math.max(0, n - 1) : n;
      this.actor.update({ [i]: c });
    } else
      this.actor.update({ [i]: n });
  }
  handleOpenRoller(s) {
    new Fc(
      s.skillName,
      s.abilityDice,
      s.proficiencyDice
    ).render(!0);
  }
}
console.log("Genesys | Loading system");
Hooks.once("init", () => {
  console.log("Genesys | Initializing"), CONFIG.Actor.dataModels.player = vr, CONFIG.Actor.typeLabels = {
    player: "Character",
    vehicle: "Vehicle"
  }, Actors.unregisterSheet("core", ActorSheet), Actors.registerSheet("blargh-genesys", za, {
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
