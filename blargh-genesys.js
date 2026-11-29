var yo = Object.defineProperty;
var bo = (e, t, n) => t in e ? yo(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var ht = (e, t, n) => bo(e, typeof t != "symbol" ? t + "" : t, n);
const Ut = {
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
}, _o = [
  { name: "", characteristic: "brawn" },
  { name: "", characteristic: "agility" },
  { name: "", characteristic: "intellect" },
  { name: "", characteristic: "cunning" }
], Eo = [
  { name: "", characteristic: "intellect" },
  { name: "", characteristic: "intellect" },
  { name: "", characteristic: "intellect" }
];
function Bt(e) {
  const t = foundry.data.fields, n = {};
  return e.forEach((i) => {
    n[i.name.toLowerCase().replace(/\s+/g, "-")] = new t.SchemaField({
      name: new t.StringField({ initial: i.name }),
      characteristic: new t.StringField({ initial: i.characteristic }),
      rank: new t.NumberField({ initial: 0, min: 0, max: 5 }),
      career: new t.BooleanField({ initial: !1 })
    });
  }), new t.SchemaField(n);
}
function No(e) {
  const t = foundry.data.fields, n = {};
  return e.forEach((i, s) => {
    const r = `custom-${s + 1}`;
    n[r] = new t.SchemaField({
      name: new t.StringField({ initial: i.name }),
      characteristic: new t.StringField({ initial: i.characteristic }),
      rank: new t.NumberField({ initial: 0, min: 0, max: 5 }),
      career: new t.BooleanField({ initial: !1 })
    });
  }), new t.SchemaField(n);
}
function Oo(e) {
  const t = foundry.data.fields, n = {};
  return e.forEach((i, s) => {
    const r = `custom-knowledge-${s + 1}`;
    n[r] = new t.SchemaField({
      name: new t.StringField({ initial: i.name }),
      characteristic: new t.StringField({ initial: i.characteristic }),
      rank: new t.NumberField({ initial: 0, min: 0, max: 5 }),
      career: new t.BooleanField({ initial: !1 })
    });
  }), new t.SchemaField(n);
}
class Do extends foundry.abstract.TypeDataModel {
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
        general: Bt(Ut.general),
        magic: Bt(Ut.magic),
        combat: Bt(Ut.combat),
        social: Bt(Ut.social),
        knowledge: Bt(Ut.knowledge),
        customKnowledge: Oo(Eo),
        custom: No(_o)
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
function rt(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const q = process.env.NODE_ENV !== "production" ? Object.freeze({}) : {}, _t = process.env.NODE_ENV !== "production" ? Object.freeze([]) : [], ne = () => {
}, nr = () => !1, hn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), sn = (e) => e.startsWith("onUpdate:"), Z = Object.assign, Ii = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, wo = Object.prototype.hasOwnProperty, M = (e, t) => wo.call(e, t), T = Array.isArray, nt = (e) => Mt(e) === "[object Map]", Pn = (e) => Mt(e) === "[object Set]", fs = (e) => Mt(e) === "[object Date]", F = (e) => typeof e == "function", Y = (e) => typeof e == "string", Re = (e) => typeof e == "symbol", H = (e) => e !== null && typeof e == "object", ji = (e) => (H(e) || F(e)) && F(e.then) && F(e.catch), ir = Object.prototype.toString, Mt = (e) => ir.call(e), Li = (e) => Mt(e).slice(8, -1), sr = (e) => Mt(e) === "[object Object]", Hi = (e) => Y(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Jt = /* @__PURE__ */ rt(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), xo = /* @__PURE__ */ rt(
  "bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"
), Co = 1e4, Jn = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return (i) => {
    const s = t[i];
    return s !== void 0 ? s : (++n > Co && (t = /* @__PURE__ */ Object.create(null), n = 1), t[i] = e(i));
  };
}, So = /-\w/g, oe = /* @__PURE__ */ Jn((e) => e.replace(So, (t) => t.slice(1).toUpperCase())), Vo = /\B([A-Z])/g, ft = /* @__PURE__ */ Jn(
  (e) => e.replace(Vo, "-$1").toLowerCase()
), wt = /* @__PURE__ */ Jn((e) => e.charAt(0).toUpperCase() + e.slice(1)), vt = /* @__PURE__ */ Jn((e) => e ? `on${wt(e)}` : ""), et = (e, t) => !Object.is(e, t), Ft = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, In = (e, t, n, i = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: i,
    value: n
  });
}, Ui = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let ds;
const mn = () => ds || (ds = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Bi(e) {
  if (T(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const i = e[n], s = Y(i) ? Ao(i) : Bi(i);
      if (s)
        for (const r in s)
          t[r] = s[r];
    }
    return t;
  } else if (Y(e) || H(e))
    return e;
}
const To = /;(?![^(]*\))/g, ko = /:([^]+)/, Fo = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Ao(e) {
  const t = {};
  return e.replace(Fo, (n) => n.startsWith("/*") ? "" : n).split(To).forEach((n) => {
    if (n) {
      const i = n.split(ko);
      i.length > 1 && (t[i[0].trim()] = i[1].trim());
    }
  }), t;
}
function rn(e) {
  let t = "";
  if (Y(e))
    t = e;
  else if (T(e))
    for (let n = 0; n < e.length; n++) {
      const i = rn(e[n]);
      i && (t += i + " ");
    }
  else if (H(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Ro = "html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot", $o = "svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view", Mo = "annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics", Po = /* @__PURE__ */ rt(Ro), Io = /* @__PURE__ */ rt($o), jo = /* @__PURE__ */ rt(Mo), Lo = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Ho = /* @__PURE__ */ rt(Lo);
function rr(e) {
  return !!e || e === "";
}
function Uo(e, t, n) {
  if (e.length !== t.length) return !1;
  let i = !0;
  for (let s = 0; i && s < e.length; s++)
    i = Xn(e[s], t[s], n);
  return i;
}
function ps(e, t, n) {
  if (e.size !== t.size) return !1;
  const i = Array.from(t), s = new Uint8Array(i.length);
  for (const r of e) {
    let o = -1;
    for (let l = 0; l < i.length; l++)
      if (!s[l] && Xn(r, i[l], n)) {
        o = l;
        break;
      }
    if (o < 0) return !1;
    s[o] = 1;
  }
  return !0;
}
function Bo(e, t, n) {
  let i = nt(e), s = nt(t);
  if (i || s || (i = Pn(e), s = Pn(t), i || s))
    return i && s ? ps(e, t, n) : !1;
  const r = Object.keys(e).length, o = Object.keys(t).length;
  if (r !== o)
    return !1;
  for (const l in e) {
    const c = M(e, l), p = M(t, l);
    if (c && !p || !c && p || !Xn(e[l], t[l], n))
      return !1;
  }
  return ms(e) === ms(t);
}
function hs(e, t, n, i) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [s, r] = n;
  if (s.has(e) || r.has(t))
    return s.get(e) === t && r.get(t) === e;
  s.set(e, t), r.set(t, e);
  const o = i(e, t, n);
  return s.delete(e), r.delete(t), o;
}
function Xn(e, t, n) {
  if (e === t) return !0;
  let i = fs(e), s = fs(t);
  return i || s ? i && s ? e.getTime() === t.getTime() : !1 : (i = Re(e), s = Re(t), i || s ? e === t : (i = T(e), s = T(t), i || s ? i && s ? hs(e, t, n, Uo) : !1 : (i = H(e), s = H(t), i || s ? !i || !s ? !1 : hs(e, t, n, Bo) : String(e) === String(t))));
}
function ms(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? Mt(e) : String(e);
}
const or = (e) => !!(e && e.__v_isRef === !0), Te = (e) => Y(e) ? e : e == null ? "" : T(e) || H(e) && (e.toString === ir || !F(e.toString)) ? or(e) ? Te(e.value) : JSON.stringify(e, lr, 2) : String(e), lr = (e, t) => or(t) ? lr(e, t.value) : nt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [i, s], r) => (n[li(i, r) + " =>"] = s, n),
    {}
  )
} : Pn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => li(n))
} : Re(t) ? li(t) : H(t) && !T(t) && !sr(t) ? String(t) : t, li = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Re(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function $e(e, ...t) {
  console.warn(`[Vue warn] ${e}`, ...t);
}
let ce;
class Ko {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && ce && (ce.active ? (this.parent = ce, this.index = (ce.scopes || (ce.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const i = this.scopes.slice();
        for (t = 0, n = i.length; t < n; t++)
          i[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].resume();
      }
      const i = this.effects.slice();
      for (t = 0, n = i.length; t < n; t++)
        i[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = ce;
      try {
        return ce = this, t();
      } finally {
        ce = n;
      }
    } else process.env.NODE_ENV !== "production" && this._warnOnRun && $e("cannot run an inactive effect scope.");
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = ce, ce = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (ce === this)
        ce = this.prevScope;
      else {
        let t = ce;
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
      let n, i;
      for (n = 0, i = this.effects.length; n < i; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, i = this.cleanups.length; n < i; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const s = this.scopes.slice();
        for (n = 0, i = s.length; n < i; n++)
          s[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Wo() {
  return ce;
}
let z;
const ci = /* @__PURE__ */ new WeakSet();
class cr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, ce && (ce.active ? ce.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ci.has(this) && (ci.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ur(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, gs(this), fr(this);
    const t = z, n = Ae;
    z = this, Ae = !0;
    try {
      return this.fn();
    } finally {
      process.env.NODE_ENV !== "production" && z !== this && $e(
        "Active effect was not restored correctly - this is likely a Vue internal bug."
      ), dr(this), z = t, Ae = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Gi(t);
      this.deps = this.depsTail = void 0, gs(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ci.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ei(this) && this.run();
  }
  get dirty() {
    return Ei(this);
  }
}
let ar = 0, Xt, Zt;
function ur(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Zt, Zt = e;
    return;
  }
  e.next = Xt, Xt = e;
}
function Ki() {
  ar++;
}
function Wi() {
  if (--ar > 0)
    return;
  if (Zt) {
    let t = Zt;
    for (Zt = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Xt; ) {
    let t = Xt;
    for (Xt = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (i) {
          e || (e = i);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function fr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function dr(e) {
  let t, n = e.depsTail, i = n;
  for (; i; ) {
    const s = i.prevDep;
    i.version === -1 ? (i === n && (n = s), Gi(i), Go(i)) : t = i, i.dep.activeLink = i.prevActiveLink, i.prevActiveLink = void 0, i = s;
  }
  e.deps = t, e.depsTail = n;
}
function Ei(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (pr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function pr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === on) || (e.globalVersion = on, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ei(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = z, i = Ae;
  z = e, Ae = !0;
  try {
    fr(e);
    const s = e.fn(e._value);
    (t.version === 0 || et(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    z = n, Ae = i, dr(e), e.flags &= -3;
  }
}
function Gi(e, t = !1) {
  const { dep: n, prevSub: i, nextSub: s } = e;
  if (i && (i.nextSub = s, e.prevSub = void 0), s && (s.prevSub = i, e.nextSub = void 0), process.env.NODE_ENV !== "production" && n.subsHead === e && (n.subsHead = s), n.subs === e && (n.subs = i, !i && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      Gi(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Go(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ae = !0;
const hr = [];
function De() {
  hr.push(Ae), Ae = !1;
}
function we() {
  const e = hr.pop();
  Ae = e === void 0 ? !0 : e;
}
function gs(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = z;
    z = void 0;
    try {
      t();
    } finally {
      z = n;
    }
  }
}
let on = 0;
class zo {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class mr {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0, process.env.NODE_ENV !== "production" && (this.subsHead = void 0);
  }
  track(t) {
    if (!z || !Ae || z === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== z)
      n = this.activeLink = new zo(z, this), z.deps ? (n.prevDep = z.depsTail, z.depsTail.nextDep = n, z.depsTail = n) : z.deps = z.depsTail = n, gr(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const i = n.nextDep;
      i.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = i), n.prevDep = z.depsTail, n.nextDep = void 0, z.depsTail.nextDep = n, z.depsTail = n, z.deps === n && (z.deps = i);
    }
    return process.env.NODE_ENV !== "production" && z.onTrack && z.onTrack(
      Z(
        {
          effect: z
        },
        t
      )
    ), n;
  }
  trigger(t) {
    this.version++, on++, this.notify(t);
  }
  notify(t) {
    Ki();
    try {
      if (process.env.NODE_ENV !== "production")
        for (let n = this.subsHead; n; n = n.nextSub)
          n.sub.onTrigger && !(n.sub.flags & 8) && n.sub.onTrigger(
            Z(
              {
                effect: n.sub
              },
              t
            )
          );
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Wi();
    }
  }
}
function gr(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let i = t.deps; i; i = i.nextDep)
        gr(i);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), process.env.NODE_ENV !== "production" && e.dep.subsHead === void 0 && (e.dep.subsHead = e), e.dep.subs = e;
  }
}
const Ni = /* @__PURE__ */ new WeakMap(), Et = /* @__PURE__ */ Symbol(
  process.env.NODE_ENV !== "production" ? "Object iterate" : ""
), Oi = /* @__PURE__ */ Symbol(
  process.env.NODE_ENV !== "production" ? "Map keys iterate" : ""
), ln = /* @__PURE__ */ Symbol(
  process.env.NODE_ENV !== "production" ? "Array iterate" : ""
);
function ie(e, t, n) {
  if (Ae && z) {
    let i = Ni.get(e);
    i || Ni.set(e, i = /* @__PURE__ */ new Map());
    let s = i.get(n);
    s || (i.set(n, s = new mr()), s.map = i, s.key = n), process.env.NODE_ENV !== "production" ? s.track({
      target: e,
      type: t,
      key: n
    }) : s.track();
  }
}
function Ke(e, t, n, i, s, r) {
  const o = Ni.get(e);
  if (!o) {
    on++;
    return;
  }
  const l = (c) => {
    c && (process.env.NODE_ENV !== "production" ? c.trigger({
      target: e,
      type: t,
      key: n,
      newValue: i,
      oldValue: s,
      oldTarget: r
    }) : c.trigger());
  };
  if (Ki(), t === "clear")
    o.forEach(l);
  else {
    const c = T(e), p = c && Hi(n);
    if (c && n === "length") {
      const d = Number(i);
      o.forEach((f, h) => {
        (h === "length" || h === ln || !Re(h) && h >= d) && l(f);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && l(o.get(n)), p && l(o.get(ln)), t) {
        case "add":
          c ? p && l(o.get("length")) : (l(o.get(Et)), nt(e) && l(o.get(Oi)));
          break;
        case "delete":
          c || (l(o.get(Et)), nt(e) && l(o.get(Oi)));
          break;
        case "set":
          nt(e) && l(o.get(Et));
          break;
      }
  }
  Wi();
}
function St(e) {
  const t = /* @__PURE__ */ $(e);
  return t === e || (ie(t, "iterate", ln), /* @__PURE__ */ ve(e)) ? t : /* @__PURE__ */ Me(e) ? /* @__PURE__ */ it(e) ? t.map((n) => dt(Ge(n))) : t.map(dt) : t.map(Ge);
}
function Zn(e) {
  return ie(e = /* @__PURE__ */ $(e), "iterate", ln), e;
}
function Ue(e, t) {
  return /* @__PURE__ */ Me(e) ? dt(/* @__PURE__ */ it(e) ? Ge(t) : t) : Ge(t);
}
const qo = {
  __proto__: null,
  [Symbol.iterator]() {
    return ai(this, Symbol.iterator, (e) => Ue(this, e));
  },
  concat(...e) {
    return St(this).concat(
      ...e.map((t) => T(t) ? St(t) : t)
    );
  },
  entries() {
    return ai(this, "entries", (e) => (e[1] = Ue(this, e[1]), e));
  },
  every(e, t) {
    return Je(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Je(
      this,
      "filter",
      e,
      t,
      (n) => n.map((i) => Ue(this, i)),
      arguments
    );
  },
  find(e, t) {
    return Je(
      this,
      "find",
      e,
      t,
      (n) => Ue(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return Je(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Je(
      this,
      "findLast",
      e,
      t,
      (n) => Ue(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Je(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Je(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return ui(this, "includes", e);
  },
  indexOf(...e) {
    return ui(this, "indexOf", e);
  },
  join(e) {
    return St(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ui(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Je(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Kt(this, "pop");
  },
  push(...e) {
    return Kt(this, "push", e);
  },
  reduce(e, ...t) {
    return ys(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ys(this, "reduceRight", e, t);
  },
  shift() {
    return Kt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Je(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Kt(this, "splice", e);
  },
  toReversed() {
    return St(this).toReversed();
  },
  toSorted(e) {
    return St(this).toSorted(e);
  },
  toSpliced(...e) {
    return St(this).toSpliced(...e);
  },
  unshift(...e) {
    return Kt(this, "unshift", e);
  },
  values() {
    return ai(this, "values", (e) => Ue(this, e));
  }
};
function ai(e, t, n) {
  const i = Zn(e), s = i[t], r = s.call(i);
  if (i !== e && !/* @__PURE__ */ ve(e)) {
    if (r[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(r));
      return o.next = () => vs(r.next(), n), s !== vr[t] && Object.defineProperties(o, {
        return: {
          get() {
            const l = r.return;
            return typeof l == "function" ? l.bind(r) : l;
          }
        },
        throw: {
          get() {
            const l = r.throw;
            return typeof l == "function" ? l.bind(r) : l;
          }
        }
      }), o;
    }
    r._next = r.next, r.next = () => vs(r._next(), n);
  }
  return r;
}
function vs(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const vr = Array.prototype;
function Je(e, t, n, i, s, r) {
  const o = Zn(e), l = o !== e && !/* @__PURE__ */ ve(e), c = o[t];
  if (c !== vr[t]) {
    const f = c.apply(e, r);
    return l ? Ge(f) : f;
  }
  let p = n;
  o !== e && (l ? p = function(f, h) {
    return n.call(this, Ue(e, f), h, e);
  } : n.length > 2 && (p = function(f, h) {
    return n.call(this, f, h, e);
  }));
  const d = c.call(o, p, i);
  return l && s ? s(d) : d;
}
function ys(e, t, n, i) {
  const s = Zn(e), r = s !== e && !/* @__PURE__ */ ve(e);
  let o = n, l = !1;
  s !== e && (r ? (l = i.length === 0, o = function(p, d, f) {
    return l && (l = !1, p = Ue(e, p)), n.call(this, p, Ue(e, d), f, e);
  }) : n.length > 3 && (o = function(p, d, f) {
    return n.call(this, p, d, f, e);
  }));
  const c = s[t](o, ...i);
  return l ? Ue(e, c) : c;
}
function ui(e, t, n) {
  const i = /* @__PURE__ */ $(e);
  ie(i, "iterate", ln);
  const s = i[t](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ jn(n[0]) ? (n[0] = /* @__PURE__ */ $(n[0]), i[t](...n)) : s;
}
function Kt(e, t, n = []) {
  De(), Ki();
  const i = (/* @__PURE__ */ $(e))[t].apply(e, n);
  return Wi(), we(), i;
}
const Yo = /* @__PURE__ */ rt("__proto__,__v_isRef,__isVue"), yr = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Re)
);
function Jo(e) {
  Re(e) || (e = String(e));
  const t = /* @__PURE__ */ $(this);
  return ie(t, "has", e), t.hasOwnProperty(e);
}
class br {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, i) {
    if (n === "__v_skip") return t.__v_skip;
    const s = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !s;
    if (n === "__v_isReadonly")
      return s;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return i === (s ? r ? wr : Dr : r ? Or : Nr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(i) ? t : void 0;
    const o = T(t);
    if (!s) {
      let c;
      if (o && (c = qo[n]))
        return c;
      if (n === "hasOwnProperty")
        return Jo;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ se(t) ? t : i
    );
    if ((Re(n) ? yr.has(n) : Yo(n)) || (s || ie(t, "get", n), r))
      return l;
    if (/* @__PURE__ */ se(l)) {
      const c = o && Hi(n) ? l : l.value;
      return s && H(c) ? /* @__PURE__ */ wi(c) : c;
    }
    return H(l) ? s ? /* @__PURE__ */ wi(l) : /* @__PURE__ */ zi(l) : l;
  }
}
class _r extends br {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, i, s) {
    let r = t[n];
    const o = T(t) && Hi(n);
    if (!this._isShallow) {
      const p = /* @__PURE__ */ Me(r);
      if (!/* @__PURE__ */ ve(i) && !/* @__PURE__ */ Me(i) && (r = /* @__PURE__ */ $(r), i = /* @__PURE__ */ $(i)), !o && /* @__PURE__ */ se(r) && !/* @__PURE__ */ se(i))
        return p ? (process.env.NODE_ENV !== "production" && $e(
          `Set operation on key "${String(n)}" failed: target is readonly.`,
          t[n]
        ), !0) : (r.value = i, !0);
    }
    const l = o ? Number(n) < t.length : M(t, n), c = Reflect.set(
      t,
      n,
      i,
      /* @__PURE__ */ se(t) ? t : s
    );
    return t === /* @__PURE__ */ $(s) && c && (l ? et(i, r) && Ke(t, "set", n, i, r) : Ke(t, "add", n, i)), c;
  }
  deleteProperty(t, n) {
    const i = M(t, n), s = t[n], r = Reflect.deleteProperty(t, n);
    return r && i && Ke(t, "delete", n, void 0, s), r;
  }
  has(t, n) {
    const i = Reflect.has(t, n);
    return (!Re(n) || !yr.has(n)) && ie(t, "has", n), i;
  }
  ownKeys(t) {
    return ie(
      t,
      "iterate",
      T(t) ? "length" : Et
    ), Reflect.ownKeys(t);
  }
}
class Er extends br {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return process.env.NODE_ENV !== "production" && $e(
      `Set operation on key "${String(n)}" failed: target is readonly.`,
      t
    ), !0;
  }
  deleteProperty(t, n) {
    return process.env.NODE_ENV !== "production" && $e(
      `Delete operation on key "${String(n)}" failed: target is readonly.`,
      t
    ), !0;
  }
}
const Xo = /* @__PURE__ */ new _r(), Zo = /* @__PURE__ */ new Er(), Qo = /* @__PURE__ */ new _r(!0), el = /* @__PURE__ */ new Er(!0), Di = (e) => e, On = (e) => Reflect.getPrototypeOf(e);
function tl(e, t, n) {
  return function(...i) {
    const s = this.__v_raw, r = /* @__PURE__ */ $(s), o = nt(r), l = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, p = s[e](...i), d = n ? Di : t ? dt : Ge;
    return !t && ie(
      r,
      "iterate",
      c ? Oi : Et
    ), Z(
      // inheriting all iterator properties
      Object.create(p),
      {
        // iterator protocol
        next() {
          const { value: f, done: h } = p.next();
          return h ? { value: f, done: h } : {
            value: l ? [d(f[0]), d(f[1])] : d(f),
            done: h
          };
        }
      }
    );
  };
}
function Dn(e) {
  return function(...t) {
    if (process.env.NODE_ENV !== "production") {
      const n = t[0] ? `on key "${t[0]}" ` : "";
      $e(
        `${wt(e)} operation ${n}failed: target is readonly.`,
        /* @__PURE__ */ $(this)
      );
    }
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function nl(e, t) {
  const n = {
    get(s) {
      const r = this.__v_raw, o = /* @__PURE__ */ $(r), l = /* @__PURE__ */ $(s);
      e || (et(s, l) && ie(o, "get", s), ie(o, "get", l));
      const { has: c } = On(o), p = t ? Di : e ? dt : Ge;
      if (c.call(o, s))
        return p(r.get(s));
      if (c.call(o, l))
        return p(r.get(l));
      r !== o && r.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && ie(/* @__PURE__ */ $(s), "iterate", Et), s.size;
    },
    has(s) {
      const r = this.__v_raw, o = /* @__PURE__ */ $(r), l = /* @__PURE__ */ $(s);
      return e || (et(s, l) && ie(o, "has", s), ie(o, "has", l)), s === l ? r.has(s) : r.has(s) || r.has(l);
    },
    forEach(s, r) {
      const o = this, l = o.__v_raw, c = /* @__PURE__ */ $(l), p = t ? Di : e ? dt : Ge;
      return !e && ie(c, "iterate", Et), l.forEach((d, f) => s.call(r, p(d), p(f), o));
    }
  };
  return Z(
    n,
    e ? {
      add: Dn("add"),
      set: Dn("set"),
      delete: Dn("delete"),
      clear: Dn("clear")
    } : {
      add(s) {
        const r = /* @__PURE__ */ $(this), o = On(r), l = /* @__PURE__ */ $(s), c = !t && !/* @__PURE__ */ ve(s) && !/* @__PURE__ */ Me(s) ? l : s;
        return o.has.call(r, c) || et(s, c) && o.has.call(r, s) || et(l, c) && o.has.call(r, l) || (r.add(c), Ke(r, "add", c, c)), this;
      },
      set(s, r) {
        !t && !/* @__PURE__ */ ve(r) && !/* @__PURE__ */ Me(r) && (r = /* @__PURE__ */ $(r));
        const o = /* @__PURE__ */ $(this), { has: l, get: c } = On(o);
        let p = l.call(o, s);
        p ? process.env.NODE_ENV !== "production" && bs(o, l, s) : (s = /* @__PURE__ */ $(s), p = l.call(o, s));
        const d = c.call(o, s);
        return o.set(s, r), p ? et(r, d) && Ke(o, "set", s, r, d) : Ke(o, "add", s, r), this;
      },
      delete(s) {
        const r = /* @__PURE__ */ $(this), { has: o, get: l } = On(r);
        let c = o.call(r, s);
        c ? process.env.NODE_ENV !== "production" && bs(r, o, s) : (s = /* @__PURE__ */ $(s), c = o.call(r, s));
        const p = l ? l.call(r, s) : void 0, d = r.delete(s);
        return c && Ke(r, "delete", s, void 0, p), d;
      },
      clear() {
        const s = /* @__PURE__ */ $(this), r = s.size !== 0, o = process.env.NODE_ENV !== "production" ? nt(s) ? new Map(s) : new Set(s) : void 0, l = s.clear();
        return r && Ke(
          s,
          "clear",
          void 0,
          void 0,
          o
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((s) => {
    n[s] = tl(s, e, t);
  }), n;
}
function Qn(e, t) {
  const n = nl(e, t);
  return (i, s, r) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_isShallow" ? t : s === "__v_raw" ? i : Reflect.get(
    M(n, s) && s in i ? n : i,
    s,
    r
  );
}
const il = {
  get: /* @__PURE__ */ Qn(!1, !1)
}, sl = {
  get: /* @__PURE__ */ Qn(!1, !0)
}, rl = {
  get: /* @__PURE__ */ Qn(!0, !1)
}, ol = {
  get: /* @__PURE__ */ Qn(!0, !0)
};
function bs(e, t, n) {
  const i = /* @__PURE__ */ $(n);
  if (i !== n && t.call(e, i)) {
    const s = Li(e);
    $e(
      `Reactive ${s} contains both the raw and reactive versions of the same object${s === "Map" ? " as keys" : ""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`
    );
  }
}
const Nr = /* @__PURE__ */ new WeakMap(), Or = /* @__PURE__ */ new WeakMap(), Dr = /* @__PURE__ */ new WeakMap(), wr = /* @__PURE__ */ new WeakMap();
function ll(e) {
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
function zi(e) {
  return /* @__PURE__ */ Me(e) ? e : ei(
    e,
    !1,
    Xo,
    il,
    Nr
  );
}
// @__NO_SIDE_EFFECTS__
function cl(e) {
  return ei(
    e,
    !1,
    Qo,
    sl,
    Or
  );
}
// @__NO_SIDE_EFFECTS__
function wi(e) {
  return ei(
    e,
    !0,
    Zo,
    rl,
    Dr
  );
}
// @__NO_SIDE_EFFECTS__
function We(e) {
  return ei(
    e,
    !0,
    el,
    ol,
    wr
  );
}
function ei(e, t, n, i, s) {
  if (!H(e))
    return process.env.NODE_ENV !== "production" && $e(
      `value cannot be made ${t ? "readonly" : "reactive"}: ${String(
        e
      )}`
    ), e;
  if (e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const r = s.get(e);
  if (r)
    return r;
  const o = ll(Li(e));
  if (o === 0)
    return e;
  const l = new Proxy(
    e,
    o === 2 ? i : n
  );
  return s.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function it(e) {
  return /* @__PURE__ */ Me(e) ? /* @__PURE__ */ it(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Me(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function ve(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function jn(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function $(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ $(t) : e;
}
function al(e) {
  return !M(e, "__v_skip") && Object.isExtensible(e) && In(e, "__v_skip", !0), e;
}
const Ge = (e) => H(e) ? /* @__PURE__ */ zi(e) : e, dt = (e) => H(e) ? /* @__PURE__ */ wi(e) : e;
// @__NO_SIDE_EFFECTS__
function se(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function ul(e) {
  return /* @__PURE__ */ se(e) ? e.value : e;
}
const fl = {
  get: (e, t, n) => t === "__v_raw" ? e : ul(Reflect.get(e, t, n)),
  set: (e, t, n, i) => {
    const s = e[t];
    return /* @__PURE__ */ se(s) && !/* @__PURE__ */ se(n) ? (s.value = n, !0) : Reflect.set(e, t, n, i);
  }
};
function xr(e) {
  return /* @__PURE__ */ it(e) ? e : new Proxy(e, fl);
}
class dl {
  constructor(t, n, i) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new mr(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = on - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = i;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    z !== this)
      return ur(this, !0), !0;
    process.env.NODE_ENV;
  }
  get value() {
    const t = process.env.NODE_ENV !== "production" ? this.dep.track({
      target: this,
      type: "get",
      key: "value"
    }) : this.dep.track();
    return pr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter ? this.setter(t) : process.env.NODE_ENV !== "production" && $e("Write operation failed: computed value is readonly");
  }
}
// @__NO_SIDE_EFFECTS__
function pl(e, t, n = !1) {
  let i, s;
  F(e) ? i = e : (i = e.get, s = e.set);
  const r = new dl(i, s, n);
  return process.env.NODE_ENV, r;
}
const wn = {}, Ln = /* @__PURE__ */ new WeakMap();
let yt;
function hl(e, t = !1, n = yt) {
  if (n) {
    let i = Ln.get(n);
    i || Ln.set(n, i = []), i.push(e);
  } else process.env.NODE_ENV !== "production" && !t && $e(
    "onWatcherCleanup() was called when there was no active watcher to associate with."
  );
}
function ml(e, t, n = q) {
  const { immediate: i, deep: s, once: r, scheduler: o, augmentJob: l, call: c } = n, p = (V) => {
    (n.onWarn || $e)(
      "Invalid watch source: ",
      V,
      "A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types."
    );
  }, d = (V) => s ? V : /* @__PURE__ */ ve(V) || s === !1 || s === 0 ? tt(V, 1) : tt(V);
  let f, h, N, R, k = !1, Q = !1;
  if (/* @__PURE__ */ se(e) ? (h = () => e.value, k = /* @__PURE__ */ ve(e)) : /* @__PURE__ */ it(e) ? (h = () => d(e), k = !0) : T(e) ? (Q = !0, k = e.some((V) => /* @__PURE__ */ it(V) || /* @__PURE__ */ ve(V)), h = () => e.map((V) => {
    if (/* @__PURE__ */ se(V))
      return V.value;
    if (/* @__PURE__ */ it(V))
      return d(V);
    if (F(V))
      return c ? c(V, 2) : V();
    process.env.NODE_ENV !== "production" && p(V);
  })) : F(e) ? t ? h = c ? () => c(e, 2) : e : h = () => {
    if (N) {
      De();
      try {
        N();
      } finally {
        we();
      }
    }
    const V = yt;
    yt = f;
    try {
      return c ? c(e, 3, [R]) : e(R);
    } finally {
      yt = V;
    }
  } : (h = ne, process.env.NODE_ENV !== "production" && p(e)), t && s) {
    const V = h, re = s === !0 ? 1 / 0 : s;
    h = () => tt(V(), re);
  }
  const X = Wo(), U = () => {
    f.stop(), X && X.active && Ii(X.effects, f);
  };
  if (r && t) {
    const V = t;
    t = (...re) => {
      try {
        return V(...re);
      } finally {
        U();
      }
    };
  }
  let I = Q ? new Array(e.length).fill(wn) : wn;
  const ye = (V) => {
    if (!(!(f.flags & 1) || !f.dirty && !V))
      if (t) {
        const re = f.run();
        if (V || s || k || (Q ? re.some((Oe, ae) => et(Oe, I[ae])) : et(re, I))) {
          const Oe = yt;
          De();
          try {
            N && N(), yt = f;
            const ae = [
              re,
              // pass undefined as the old value when it's changed for the first time
              I === wn ? void 0 : Q && I[0] === wn ? [] : I,
              R
            ];
            I = re, c ? c(t, 3, ae) : (
              // @ts-expect-error
              t(...ae)
            );
          } finally {
            yt = Oe, we();
          }
        }
      } else
        f.run();
  };
  return l && l(ye), f = new cr(h), f.scheduler = o ? () => o(ye, !1) : ye, R = (V) => hl(V, !1, f), N = f.onStop = () => {
    const V = Ln.get(f);
    if (V) {
      if (c)
        c(V, 4);
      else
        for (const re of V) re();
      Ln.delete(f);
    }
  }, process.env.NODE_ENV !== "production" && (f.onTrack = n.onTrack, f.onTrigger = n.onTrigger), t ? i ? ye(!0) : I = f.run() : o ? o(ye.bind(null, !0), !0) : f.run(), U.pause = f.pause.bind(f), U.resume = f.resume.bind(f), U.stop = U, U;
}
function tt(e, t = 1 / 0, n) {
  if (t <= 0 || !H(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ se(e))
    tt(e.value, t, n);
  else if (T(e))
    for (let i = 0; i < e.length; i++)
      tt(e[i], t, n);
  else if (Pn(e) || nt(e))
    e.forEach((i) => {
      tt(i, t, n);
    });
  else if (sr(e)) {
    for (const i in e)
      tt(e[i], t, n);
    for (const i of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, i) && tt(e[i], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const Nt = [];
function kn(e) {
  Nt.push(e);
}
function Fn() {
  Nt.pop();
}
let fi = !1;
function E(e, ...t) {
  if (fi) return;
  fi = !0, De();
  const n = Nt.length ? Nt[Nt.length - 1].component : null, i = n && n.appContext.config.warnHandler, s = gl();
  if (i)
    Pt(
      i,
      n,
      11,
      [
        // eslint-disable-next-line no-restricted-syntax
        e + t.map((r) => {
          var o, l;
          return (l = (o = r.toString) == null ? void 0 : o.call(r)) != null ? l : JSON.stringify(r);
        }).join(""),
        n && n.proxy,
        s.map(
          ({ vnode: r }) => `at <${_n(n, r.type)}>`
        ).join(`
`),
        s
      ]
    );
  else {
    const r = [`[Vue warn]: ${e}`, ...t];
    s.length && r.push(`
`, ...vl(s)), console.warn(...r);
  }
  we(), fi = !1;
}
function gl() {
  let e = Nt[Nt.length - 1];
  if (!e)
    return [];
  const t = [];
  for (; e; ) {
    const n = t[0];
    n && n.vnode === e ? n.recurseCount++ : t.push({
      vnode: e,
      recurseCount: 0
    });
    const i = e.component && e.component.parent;
    e = i && i.vnode;
  }
  return t;
}
function vl(e) {
  const t = [];
  return e.forEach((n, i) => {
    t.push(...i === 0 ? [] : [`
`], ...yl(n));
  }), t;
}
function yl({ vnode: e, recurseCount: t }) {
  const n = t > 0 ? `... (${t} recursive calls)` : "", i = e.component ? e.component.parent == null : !1, s = ` at <${_n(
    e.component,
    e.type,
    i
  )}`, r = ">" + n;
  return e.props ? [s, ...bl(e.props), r] : [s + r];
}
function bl(e) {
  const t = [], n = Object.keys(e);
  return n.slice(0, 3).forEach((i) => {
    t.push(...Cr(i, e[i]));
  }), n.length > 3 && t.push(" ..."), t;
}
function Cr(e, t, n) {
  return Y(t) ? (t = JSON.stringify(t), n ? t : [`${e}=${t}`]) : typeof t == "number" || typeof t == "boolean" || t == null ? n ? t : [`${e}=${t}`] : /* @__PURE__ */ se(t) ? (t = Cr(e, /* @__PURE__ */ $(t.value), !0), n ? t : [`${e}=Ref<`, t, ">"]) : F(t) ? [`${e}=fn${t.name ? `<${t.name}>` : ""}`] : (t = /* @__PURE__ */ $(t), n ? t : [`${e}=`, t]);
}
const qi = {
  sp: "serverPrefetch hook",
  bc: "beforeCreate hook",
  c: "created hook",
  bm: "beforeMount hook",
  m: "mounted hook",
  bu: "beforeUpdate hook",
  u: "updated",
  bum: "beforeUnmount hook",
  um: "unmounted hook",
  a: "activated hook",
  da: "deactivated hook",
  ec: "errorCaptured hook",
  rtc: "renderTracked hook",
  rtg: "renderTriggered hook",
  0: "setup function",
  1: "render function",
  2: "watcher getter",
  3: "watcher callback",
  4: "watcher cleanup function",
  5: "native event handler",
  6: "component event handler",
  7: "vnode hook",
  8: "directive hook",
  9: "transition hook",
  10: "app errorHandler",
  11: "app warnHandler",
  12: "ref function",
  13: "async component loader",
  14: "scheduler flush",
  15: "component update",
  16: "app unmount cleanup function"
};
function Pt(e, t, n, i) {
  try {
    return i ? e(...i) : e();
  } catch (s) {
    gn(s, t, n);
  }
}
function Pe(e, t, n, i) {
  if (F(e)) {
    const s = Pt(e, t, n, i);
    return s && ji(s) && s.catch((r) => {
      gn(r, t, n, void 0, !0);
    }), s;
  }
  if (T(e)) {
    const s = [];
    for (let r = 0; r < e.length; r++)
      s.push(Pe(e[r], t, n, i));
    return s;
  } else process.env.NODE_ENV !== "production" && E(
    `Invalid value type passed to callWithAsyncErrorHandling(): ${typeof e}`
  );
}
function gn(e, t, n, i = !0, s = !1) {
  const r = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: l } = t && t.appContext.config || q;
  if (t) {
    let c = t.parent;
    const p = t.proxy, d = process.env.NODE_ENV !== "production" ? qi[n] : `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; c; ) {
      const f = c.ec;
      if (f && !c.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!s || c.scope.active)) {
        for (let h = 0; h < f.length; h++)
          if (f[h](e, p, d) === !1)
            return;
      }
      c = c.parent;
    }
    if (o) {
      De(), Pt(o, null, 10, [
        e,
        p,
        d
      ]), we();
      return;
    }
  }
  _l(e, n, r, i, l);
}
function _l(e, t, n, i = !0, s = !1) {
  if (process.env.NODE_ENV !== "production") {
    const r = qi[t];
    if (n && kn(n), E(`Unhandled error${r ? ` during execution of ${r}` : ""}`), n && Fn(), i)
      throw e;
    console.error(e);
  } else {
    if (s)
      throw e;
    console.error(e);
  }
}
const he = [];
let Ve = -1;
const Be = [];
let ut = null, At = 0;
const Sr = /* @__PURE__ */ Promise.resolve();
let Hn = null;
const El = 100;
function Nl(e) {
  const t = Hn || Sr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ol(e) {
  let t = Ve + 1, n = he.length;
  for (; t < n; ) {
    const i = t + n >>> 1, s = he[i], r = an(s);
    r < e || r === e && s.flags & 2 ? t = i + 1 : n = i;
  }
  return t;
}
function cn(e) {
  if (!(e.flags & 1)) {
    const t = an(e), n = he[he.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= an(n) ? he.push(e) : he.splice(Ol(t), 0, e), e.flags |= 1, Vr();
  }
}
function Vr() {
  Hn || (Hn = Sr.then(Fr));
}
function xi(e) {
  if (!T(e))
    ut && e.id === -1 ? ut.splice(At + 1, 0, e) : e.flags & 1 || (Be.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Be.push(e[t]);
  Vr();
}
function Tr(e, t, n, i = Ve + 1) {
  for (process.env.NODE_ENV !== "production" && (n = n || /* @__PURE__ */ new Map()); i < he.length; i++) {
    const s = he[i];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid || t !== void 0 && !(s.id >= t) || process.env.NODE_ENV !== "production" && Yi(n, s))
        continue;
      he.splice(i, 1), i = e ? i - 1 : Ve, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function kr(e, t, n = 0) {
  if (Be.length) {
    let i = Be, s = 0;
    if (t) {
      i = [];
      for (let o = 0; o < Be.length; o++) {
        const l = Be[o];
        (l.i !== void 0 ? !l.i || l.i.uid < n : t.has(l)) ? Be[s++] = l : i.push(l);
      }
    }
    const r = [...new Set(i)].sort((o, l) => an(o) - an(l));
    if (Be.length = s, ut) {
      for (let o = 0; o < r.length; o++)
        ut.push(r[o]);
      return;
    }
    for (ut = r, process.env.NODE_ENV !== "production" && (e = e || /* @__PURE__ */ new Map()), At = 0; At < ut.length; At++) {
      const o = ut[At];
      process.env.NODE_ENV !== "production" && Yi(e, o) || (o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2);
    }
    ut = null, At = 0;
  }
}
let di = !1;
function Dl(e, t) {
  if (di) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(Be);
  e(), di = !0;
  try {
    Tr(void 0, t), kr(void 0, n, t);
  } finally {
    di = !1;
  }
}
const an = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Fr(e) {
  process.env.NODE_ENV !== "production" && (e = e || /* @__PURE__ */ new Map());
  const t = process.env.NODE_ENV !== "production" ? (n) => Yi(e, n) : ne;
  try {
    for (Ve = 0; Ve < he.length; Ve++) {
      const n = he[Ve];
      if (n && !(n.flags & 8)) {
        if (process.env.NODE_ENV !== "production" && t(n))
          continue;
        n.flags & 4 && (n.flags &= -2), Pt(
          n,
          n.i,
          n.i ? 15 : 14
        ), n.flags & 4 || (n.flags &= -2);
      }
    }
  } finally {
    for (; Ve < he.length; Ve++) {
      const n = he[Ve];
      n && (n.flags &= -2);
    }
    Ve = -1, he.length = 0, kr(e), Hn = null, (he.length || Be.length) && Fr(e);
  }
}
function Yi(e, t) {
  const n = e.get(t) || 0;
  if (n > El) {
    const i = t.i, s = i && ns(i.type);
    return gn(
      `Maximum recursive updates exceeded${s ? ` in component <${s}>` : ""}. This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function.`,
      null,
      10
    ), !0;
  }
  return e.set(t, n + 1), !1;
}
let Ee = !1;
const _s = (e) => {
  try {
    return Ee;
  } finally {
    Ee = e;
  }
}, bt = /* @__PURE__ */ new Map();
process.env.NODE_ENV !== "production" && (mn().__VUE_HMR_RUNTIME__ = {
  createRecord: pi(Ar),
  rerender: pi(Cl),
  reload: pi(Sl)
});
const xt = /* @__PURE__ */ new Map();
function wl(e) {
  const t = e.type.__hmrId;
  let n = xt.get(t);
  n || (Ar(t, e.type), n = xt.get(t)), n.instances.add(e);
}
function xl(e) {
  xt.get(e.type.__hmrId).instances.delete(e);
}
function Ar(e, t) {
  return xt.has(e) ? !1 : (xt.set(e, {
    initialDef: Un(t),
    instances: /* @__PURE__ */ new Set()
  }), !0);
}
function Un(e) {
  return ho(e) ? e.__vccOpts : e;
}
function Cl(e, t) {
  const n = xt.get(e);
  n && (n.initialDef.render = t, [...n.instances].forEach((i) => {
    t && (i.render = t, Un(i.type).render = t), i.renderCache = [], Ee = !0, i.job.flags & 8 || i.update(), Ee = !1;
  }));
}
function Sl(e, t) {
  const n = xt.get(e);
  if (!n) return;
  t = Un(t), Es(n.initialDef, t);
  const i = [...n.instances];
  for (let s = 0; s < i.length; s++) {
    const r = i[s], o = Un(r.type);
    let l = bt.get(o);
    if (l || (o !== n.initialDef && Es(o, t), bt.set(o, l = /* @__PURE__ */ new Set())), l.add(r), r.appContext.propsCache.delete(r.type), r.appContext.emitsCache.delete(r.type), r.appContext.optionsCache.delete(r.type), r.ceReload)
      l.add(r), r.ceReload(t.styles), l.delete(r);
    else if (r.parent) {
      const c = () => {
        if (!r.scope.active) return;
        const p = r.asyncDep && !r.asyncResolved ? r : ts(r.parent);
        if (p) {
          p.asyncDep.catch(ne).then(() => {
            r.scope.active && (p.asyncResolved || !p.scope.active) && cn(c);
          });
          return;
        }
        l = bt.get(o), l || bt.set(o, l = /* @__PURE__ */ new Set()), l.add(r), Ee = !0;
        try {
          r.parent.update();
        } finally {
          Ee = !1, l.delete(r), xi(() => bt.clear());
        }
      };
      cn(c);
    } else r.appContext.reload ? r.appContext.reload() : typeof window < "u" ? window.location.reload() : console.warn(
      "[HMR] Root or manually mounted instance modified. Full reload required."
    );
    r.root.ce && r !== r.root && r.root.ce._removeChildStyle(o);
  }
  xi(() => {
    bt.clear();
  });
}
function Es(e, t) {
  Z(e, t);
  for (const n in e)
    n !== "__file" && !(n in t) && delete e[n];
}
function pi(e) {
  return (t, n) => {
    try {
      return e(t, n);
    } catch (i) {
      console.error(i), console.warn(
        "[HMR] Something went wrong during Vue component hot-reload. Full reload required."
      );
    }
  };
}
let Fe, zt = [], Ci = !1;
function vn(e, ...t) {
  Fe ? Fe.emit(e, ...t) : Ci || zt.push({ event: e, args: t });
}
function Ji(e, t) {
  var n, i;
  Fe = e, Fe ? (Fe.enabled = !0, zt.forEach(({ event: s, args: r }) => Fe.emit(s, ...r)), zt = []) : /* handle late devtools injection - only do this if we are in an actual */ /* browser environment to avoid the timer handle stalling test runner exit */ /* (#4815) */ typeof window < "u" && // some envs mock window but not fully
  window.HTMLElement && // also exclude jsdom
  // eslint-disable-next-line no-restricted-syntax
  !((i = (n = window.navigator) == null ? void 0 : n.userAgent) != null && i.includes("jsdom")) ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((r) => {
    Ji(r, t);
  }), setTimeout(() => {
    Fe || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, Ci = !0, zt = []);
  }, 3e3)) : (Ci = !0, zt = []);
}
function Vl(e, t) {
  vn("app:init", e, t, {
    Fragment: J,
    Text: yn,
    Comment: xe,
    Static: $n
  });
}
function Tl(e) {
  vn("app:unmount", e);
}
const kl = /* @__PURE__ */ Xi(
  "component:added"
  /* COMPONENT_ADDED */
), Rr = /* @__PURE__ */ Xi(
  "component:updated"
  /* COMPONENT_UPDATED */
), Fl = /* @__PURE__ */ Xi(
  "component:removed"
  /* COMPONENT_REMOVED */
), Al = (e) => {
  Fe && typeof Fe.cleanupBuffer == "function" && // remove the component if it wasn't buffered
  !Fe.cleanupBuffer(e) && Fl(e);
};
// @__NO_SIDE_EFFECTS__
function Xi(e) {
  return (t) => {
    vn(
      e,
      t.appContext.app,
      t.uid,
      t.parent ? t.parent.uid : void 0,
      t
    );
  };
}
const Rl = /* @__PURE__ */ $r(
  "perf:start"
  /* PERFORMANCE_START */
), $l = /* @__PURE__ */ $r(
  "perf:end"
  /* PERFORMANCE_END */
);
function $r(e) {
  return (t, n, i) => {
    vn(e, t.appContext.app, t.uid, t, n, i);
  };
}
function Ml(e, t, n) {
  vn(
    "component:emit",
    e.appContext.app,
    e,
    t,
    n
  );
}
let ue = null, Mr = null;
function Bn(e) {
  const t = ue;
  return ue = e, Mr = e && e.type.__scopeId || null, t;
}
function Pl(e, t = ue, n) {
  if (!t || e._n)
    return e;
  const i = (...s) => {
    i._d && Ps(-1);
    const r = Bn(t), o = Dt.length;
    let l;
    try {
      l = e(...s);
    } finally {
      for (let c = Dt.length; c > o; c--) ro();
      Bn(r), i._d && Ps(1);
    }
    return process.env.NODE_ENV !== "production" && Rr(t), l;
  };
  return i._n = !0, i._c = !0, i._d = !0, i;
}
function Pr(e) {
  xo(e) && E("Do not use built-in directive ids as custom directive id: " + e);
}
function xn(e, t) {
  if (ue === null)
    return process.env.NODE_ENV !== "production" && E("withDirectives can only be used inside render functions."), e;
  const n = ri(ue), i = e.dirs || (e.dirs = []);
  for (let s = 0; s < t.length; s++) {
    let [r, o, l, c = q] = t[s];
    r && (F(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && tt(o), i.push({
      dir: r,
      instance: n,
      value: o,
      oldValue: void 0,
      arg: l,
      modifiers: c
    }));
  }
  return e;
}
function mt(e, t, n, i) {
  let s = e;
  if (i === "beforeMount")
    e._mount = e;
  else if (i === "beforeUpdate") {
    const l = t && t._mount;
    l && (l._latest = e, e._mount = l);
  } else if (i === "mounted") {
    const l = e._latest;
    e._mount = e._latest = void 0, l && (s = l, l._mount = void 0);
  }
  const r = s.dirs, o = t && t.dirs;
  for (let l = 0; l < r.length; l++) {
    let c = r[l];
    o ? c.oldValue = o[l].value : i === "mounted" && c.oldValue !== void 0 && (c = Z({}, c, { oldValue: void 0 }));
    let p = c.dir[i];
    p && (De(), Pe(p, n, 8, [
      e.el,
      c,
      s,
      t
    ]), we());
  }
}
function Il(e, t) {
  if (process.env.NODE_ENV !== "production" && (!te || te.isMounted) && E("provide() can only be used inside setup()."), te) {
    let n = te.provides;
    const i = te.parent && te.parent.provides;
    i === n && (n = te.provides = Object.create(i)), n[e] = t;
  }
}
function An(e, t, n = !1) {
  const i = uo();
  if (i || $t) {
    let s = $t ? $t._context.provides : i ? i.parent == null || i.ce ? i.vnode.appContext && i.vnode.appContext.provides : i.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return n && F(t) ? t.call(i && i.proxy) : t;
    process.env.NODE_ENV !== "production" && E(`injection "${String(e)}" not found.`);
  } else process.env.NODE_ENV !== "production" && E("inject() can only be used inside setup() or functional components.");
}
const jl = /* @__PURE__ */ Symbol.for("v-scx"), Ll = () => {
  {
    const e = An(jl);
    return e || process.env.NODE_ENV !== "production" && E(
      "Server rendering context not provided. Make sure to only call useSSRContext() conditionally in the server build."
    ), e;
  }
};
function hi(e, t, n) {
  return process.env.NODE_ENV !== "production" && !F(t) && E(
    "`watch(fn, options?)` signature has been moved to a separate API. Use `watchEffect(fn, options?)` instead. `watch` now only supports `watch(source, cb, options?) signature."
  ), Ir(e, t, n);
}
function Ir(e, t, n = q) {
  const { immediate: i, deep: s, flush: r, once: o } = n;
  process.env.NODE_ENV !== "production" && !t && (i !== void 0 && E(
    'watch() "immediate" option is only respected when using the watch(source, callback, options?) signature.'
  ), s !== void 0 && E(
    'watch() "deep" option is only respected when using the watch(source, callback, options?) signature.'
  ), o !== void 0 && E(
    'watch() "once" option is only respected when using the watch(source, callback, options?) signature.'
  ));
  const l = Z({}, n);
  process.env.NODE_ENV !== "production" && (l.onWarn = E);
  const c = t && i || !t && r !== "post";
  let p;
  if (pn) {
    if (r === "sync") {
      const N = Ll();
      p = N.__watcherHandles || (N.__watcherHandles = []);
    } else if (!c) {
      const N = () => {
      };
      return N.stop = ne, N.resume = ne, N.pause = ne, N;
    }
  }
  const d = te;
  l.call = (N, R, k) => Pe(N, d, R, k);
  let f = !1;
  r === "post" ? l.scheduler = (N) => {
    N.i = d, pe(N, d && d.suspense);
  } : r !== "sync" && (f = !0, l.scheduler = (N, R) => {
    R ? N() : cn(N);
  }), l.augmentJob = (N) => {
    t && (N.flags |= 4), f && (N.flags |= 2, d && (N.id = d.uid, N.i = d));
  };
  const h = ml(e, t, l);
  return pn && (p ? p.push(h) : c && h()), h;
}
function Hl(e, t, n) {
  const i = this.proxy, s = Y(e) ? e.includes(".") ? jr(i, e) : () => i[e] : e.bind(i, i);
  let r;
  F(t) ? r = t : (r = t.handler, n = t);
  const o = bn(this), l = Ir(s, r.bind(i), n);
  return o(), l;
}
function jr(e, t) {
  const n = t.split(".");
  return () => {
    let i = e;
    for (let s = 0; s < n.length && i; s++)
      i = i[n[s]];
    return i;
  };
}
const Ul = /* @__PURE__ */ Symbol("_vte"), ti = (e) => e.__isTeleport, mi = /* @__PURE__ */ Symbol("_leaveCb");
function Bl(e) {
  let t = e[0];
  if (e.length > 1) {
    let n = !1;
    for (const i of e)
      if (i.type !== xe) {
        if (process.env.NODE_ENV !== "production" && n) {
          E(
            "<transition> can only be used on a single element or component. Use <transition-group> for lists."
          );
          break;
        }
        if (t = i, n = !0, process.env.NODE_ENV === "production") break;
      }
  }
  return t;
}
function Lr(e) {
  if (!ni(e))
    return ti(e.type) && e.children ? Bl(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && F(n.default))
      return n.default();
  }
}
function Qt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Qt(
      ti(n.type) && Lr(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const i = n.isHydrating ? n.pendingBranch : n.activeBranch;
      i && Qt(i, t.clone(i));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === J && T(e.children)) {
    const n = It(e.children, !1);
    n && Qt(n, t);
  }
}
function Si(e) {
  if (e.component)
    return Si(e.component.subTree);
  if (e.type === J) {
    const t = T(e.children) && It(e.children, !1);
    return t ? Si(t) : void 0;
  }
  if (e.type !== xe)
    return e;
}
function Hr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Ns = /* @__PURE__ */ new WeakSet();
function Os(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Kn = /* @__PURE__ */ new WeakMap();
function en(e, t, n, i, s = !1) {
  if (T(e)) {
    e.forEach(
      (k, Q) => en(
        k,
        t && (T(t) ? t[Q] : t),
        n,
        i,
        s
      )
    );
    return;
  }
  if (tn(i) && !s) {
    i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && en(e, t, n, i.component.subTree);
    return;
  }
  const r = i.shapeFlag & 4 ? ri(i.component) : i.el, o = s ? null : r, { i: l, r: c } = e;
  if (process.env.NODE_ENV !== "production" && !l) {
    E(
      "Missing ref owner context. ref cannot be used on hoisted vnodes. A vnode with ref must be created inside the render function."
    );
    return;
  }
  const p = t && t.r, d = l.refs === q ? l.refs = {} : l.refs, f = l.setupState, h = /* @__PURE__ */ $(f), N = f === q ? nr : (k) => process.env.NODE_ENV !== "production" && (M(h, k) && !/* @__PURE__ */ se(h[k]) && E(
    `Template ref "${k}" used on a non-ref value. It will not work in the production build.`
  ), Ns.has(h[k])) || Os(d, k) ? !1 : M(h, k), R = (k, Q) => !(process.env.NODE_ENV !== "production" && Ns.has(k) || Q && Os(d, Q));
  if (p != null && p !== c) {
    if (Ds(t), Y(p))
      d[p] = null, N(p) && (f[p] = null);
    else if (/* @__PURE__ */ se(p)) {
      const k = t;
      R(p, k.k) && (p.value = null), k.k && (d[k.k] = null);
    }
  }
  if (F(c))
    Pt(c, l, 12, [o, d]);
  else {
    const k = Y(c), Q = /* @__PURE__ */ se(c);
    if (k || Q) {
      const X = () => {
        if (e.f) {
          const U = k ? N(c) ? f[c] : d[c] : R(c) || !e.k ? c.value : d[e.k];
          if (s)
            T(U) && Ii(U, r);
          else if (T(U))
            U.includes(r) || U.push(r);
          else if (k)
            d[c] = [r], N(c) && (f[c] = d[c]);
          else {
            const I = [r];
            R(c, e.k) && (c.value = I), e.k && (d[e.k] = I);
          }
        } else k ? (d[c] = o, N(c) && (f[c] = o)) : Q ? (R(c, e.k) && (c.value = o), e.k && (d[e.k] = o)) : process.env.NODE_ENV !== "production" && E("Invalid template ref type:", c, `(${typeof c})`);
      };
      if (o) {
        const U = () => {
          X(), Kn.delete(e);
        };
        U.id = -1, Kn.set(e, U), pe(U, n);
      } else
        Ds(e), X();
    } else process.env.NODE_ENV !== "production" && E("Invalid template ref type:", c, `(${typeof c})`);
  }
}
function Ds(e) {
  const t = Kn.get(e);
  t && (t.flags |= 8, Kn.delete(e));
}
mn().requestIdleCallback;
mn().cancelIdleCallback;
const tn = (e) => !!e.type.__asyncLoader, ni = (e) => e.type.__isKeepAlive;
function Kl(e, t) {
  Ur(e, "a", t);
}
function Wl(e, t) {
  Ur(e, "da", t);
}
function Ur(e, t, n = te) {
  const i = e.__wdc || (e.__wdc = () => {
    let s = n;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return e();
  });
  if (un(t, i, n), n) {
    let s = n.parent;
    for (; s && s.parent; )
      ni(s.parent.vnode) && Gl(i, t, n, s), s = s.parent;
  }
}
function Gl(e, t, n, i) {
  const s = un(
    t,
    e,
    i,
    !0
    /* prepend */
  ), r = un(
    "um",
    () => Ii(i[t], s),
    n
  );
  r.flags = 16;
}
function un(e, t, n = te, i = !1) {
  if (n) {
    const s = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...o) => {
      De();
      const l = bn(n), c = Pe(t, n, e, o);
      return l(), we(), c;
    });
    return i ? s.unshift(r) : s.push(r), r;
  } else if (process.env.NODE_ENV !== "production") {
    const s = vt(qi[e].replace(/ hook$/, ""));
    E(
      `${s} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement.`
    );
  }
}
const ot = (e) => (t, n = te) => {
  (!pn || e === "sp") && un(e, (...i) => t(...i), n);
}, zl = ot("bm"), ql = ot("m"), Yl = ot(
  "bu"
), Jl = ot("u"), Xl = ot(
  "bum"
), Zl = ot("um"), Ql = ot(
  "sp"
), ec = ot("rtg"), tc = ot("rtc");
function nc(e, t = te) {
  un("ec", e, t);
}
const ic = "components";
function sc(e, t) {
  return oc(ic, e, !0, t) || e;
}
const rc = /* @__PURE__ */ Symbol.for("v-ndc");
function oc(e, t, n = !0, i = !1) {
  const s = ue || te;
  if (s) {
    const r = s.type;
    {
      const l = ns(
        r,
        !1
      );
      if (l && (l === t || l === oe(t) || l === wt(oe(t))))
        return r;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      ws(s[e] || r[e], t) || // global registration
      ws(s.appContext[e], t)
    );
    return !o && i ? r : (process.env.NODE_ENV !== "production" && n && !o && E(`Failed to resolve ${e.slice(0, -1)}: ${t}
If this is a native custom element, make sure to exclude it from component resolution via compilerOptions.isCustomElement.`), o);
  } else process.env.NODE_ENV !== "production" && E(
    `resolve${wt(e.slice(0, -1))} can only be used in render() or setup().`
  );
}
function ws(e, t) {
  return e && (e[t] || e[oe(t)] || e[wt(oe(t))]);
}
function be(e, t, n, i) {
  let s;
  const r = n, o = T(e);
  if (o || Y(e)) {
    const l = o && /* @__PURE__ */ it(e);
    let c = !1, p = !1;
    l && (c = !/* @__PURE__ */ ve(e), p = /* @__PURE__ */ Me(e), e = Zn(e)), s = new Array(e.length);
    for (let d = 0, f = e.length; d < f; d++)
      s[d] = t(
        c ? p ? dt(Ge(e[d])) : Ge(e[d]) : e[d],
        d,
        void 0,
        r
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      process.env.NODE_ENV !== "production" && E(
        `The v-for range expects a positive integer value but got ${e}.`
      ), s = [];
    else {
      s = new Array(e);
      for (let l = 0; l < e; l++)
        s[l] = t(l + 1, l, void 0, r);
    }
  else if (H(e))
    if (e[Symbol.iterator])
      s = Array.from(
        e,
        (l, c) => t(l, c, void 0, r)
      );
    else {
      const l = Object.keys(e);
      s = new Array(l.length);
      for (let c = 0, p = l.length; c < p; c++) {
        const d = l[c];
        s[c] = t(e[d], d, c, r);
      }
    }
  else
    s = [];
  return s;
}
const Vi = (e) => e ? fo(e) ? ri(e) : Vi(e.parent) : null, lc = (e) => {
  let t = !1;
  for (; ; ) {
    if (e.patchFlag > 0 && e.patchFlag & 2048) {
      const s = It(e.children);
      if (!s)
        return;
      e = s, t = !0;
      continue;
    }
    const n = e.component;
    if (n && n.subTree) {
      e = n.subTree;
      continue;
    }
    const i = e.suspense;
    if (i && i.activeBranch) {
      e = i.activeBranch;
      continue;
    }
    return t ? e.el : void 0;
  }
}, cc = (e) => {
  const t = e.subTree && lc(e.subTree);
  return t === void 0 ? e.vnode.el : t;
}, Ot = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Z(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => process.env.NODE_ENV !== "production" ? cc(e) : e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ We(e.props) : e.props,
    $attrs: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ We(e.attrs) : e.attrs,
    $slots: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ We(e.slots) : e.slots,
    $refs: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ We(e.refs) : e.refs,
    $parent: (e) => Vi(e.parent),
    $root: (e) => Vi(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Wr(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      cn(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Nl.bind(e.proxy)),
    $watch: (e) => Hl.bind(e)
  })
), Zi = (e) => e === "_" || e === "$", gi = (e, t) => e !== q && !e.__isScriptSetup && M(e, t), Br = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: i, data: s, props: r, accessCache: o, type: l, appContext: c } = e;
    if (process.env.NODE_ENV !== "production" && t === "__isVue")
      return !0;
    if (t[0] !== "$") {
      const h = o[t];
      if (h !== void 0)
        switch (h) {
          case 1:
            return i[t];
          case 2:
            return s[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (gi(i, t))
          return o[t] = 1, i[t];
        if (s !== q && M(s, t))
          return o[t] = 2, s[t];
        if (M(r, t))
          return o[t] = 3, r[t];
        if (n !== q && M(n, t))
          return o[t] = 4, n[t];
        Ti && (o[t] = 0);
      }
    }
    const p = Ot[t];
    let d, f;
    if (p)
      return t === "$attrs" ? (ie(e.attrs, "get", ""), process.env.NODE_ENV !== "production" && Gn()) : process.env.NODE_ENV !== "production" && t === "$slots" && ie(e, "get", t), p(e);
    if (
      // css module (injected by vue-loader)
      (d = l.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== q && M(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      f = c.config.globalProperties, M(f, t)
    )
      return f[t];
    process.env.NODE_ENV !== "production" && ue && (!Y(t) || // #1091 avoid internal isRef/isVNode checks on component instance leading
    // to infinite warning loop
    t.indexOf("__v") !== 0) && (s !== q && Zi(t[0]) && M(s, t) ? E(
      `Property ${JSON.stringify(
        t
      )} must be accessed via $data because it starts with a reserved character ("$" or "_") and is not proxied on the render context.`
    ) : e === ue && E(
      `Property ${JSON.stringify(t)} was accessed during render but is not defined on instance.`
    ));
  },
  set({ _: e }, t, n) {
    const { data: i, setupState: s, ctx: r } = e;
    return gi(s, t) ? (s[t] = n, !0) : process.env.NODE_ENV !== "production" && s.__isScriptSetup && M(s, t) ? (E(`Cannot mutate <script setup> binding "${t}" from Options API.`), !1) : i !== q && M(i, t) ? (i[t] = n, !0) : M(e.props, t) ? (process.env.NODE_ENV !== "production" && E(`Attempting to mutate prop "${t}". Props are readonly.`), !1) : t[0] === "$" && t.slice(1) in e ? (process.env.NODE_ENV !== "production" && E(
      `Attempting to mutate public property "${t}". Properties starting with $ are reserved and readonly.`
    ), !1) : (process.env.NODE_ENV !== "production" && t in e.appContext.config.globalProperties ? Object.defineProperty(r, t, {
      enumerable: !0,
      configurable: !0,
      value: n
    }) : r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: i, appContext: s, props: r, type: o }
  }, l) {
    let c;
    return !!(n[l] || e !== q && l[0] !== "$" && M(e, l) || gi(t, l) || M(r, l) || M(i, l) || M(Ot, l) || M(s.config.globalProperties, l) || (c = o.__cssModules) && c[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : M(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
process.env.NODE_ENV !== "production" && (Br.ownKeys = (e) => (E(
  "Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead."
), Reflect.ownKeys(e)));
function ac(e) {
  const t = {};
  return Object.defineProperty(t, "_", {
    configurable: !0,
    enumerable: !1,
    get: () => e
  }), Object.keys(Ot).forEach((n) => {
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !1,
      get: () => Ot[n](e),
      // intercepted by the proxy so no need for implementation,
      // but needed to prevent set errors
      set: ne
    });
  }), t;
}
function uc(e) {
  const {
    ctx: t,
    propsOptions: [n]
  } = e;
  n && Object.keys(n).forEach((i) => {
    Object.defineProperty(t, i, {
      enumerable: !0,
      configurable: !0,
      get: () => e.props[i],
      set: ne
    });
  });
}
function fc(e) {
  const { ctx: t, setupState: n } = e;
  Object.keys(/* @__PURE__ */ $(n)).forEach((i) => {
    if (!n.__isScriptSetup) {
      if (Zi(i[0])) {
        E(
          `setup() return property ${JSON.stringify(
            i
          )} should not start with "$" or "_" which are reserved prefixes for Vue internals.`
        );
        return;
      }
      Object.defineProperty(t, i, {
        enumerable: !0,
        configurable: !0,
        get: () => n[i],
        set: ne
      });
    }
  });
}
function xs(e) {
  return T(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function dc() {
  const e = /* @__PURE__ */ Object.create(null);
  return (t, n) => {
    e[n] ? E(`${t} property "${n}" is already defined in ${e[n]}.`) : e[n] = t;
  };
}
let Ti = !0;
function pc(e) {
  const t = Wr(e), n = e.proxy, i = e.ctx;
  Ti = !1, t.beforeCreate && Cs(t.beforeCreate, e, "bc");
  const {
    // state
    data: s,
    computed: r,
    methods: o,
    watch: l,
    provide: c,
    inject: p,
    // lifecycle
    created: d,
    beforeMount: f,
    mounted: h,
    beforeUpdate: N,
    updated: R,
    activated: k,
    deactivated: Q,
    beforeDestroy: X,
    beforeUnmount: U,
    destroyed: I,
    unmounted: ye,
    render: V,
    renderTracked: re,
    renderTriggered: Oe,
    errorCaptured: ae,
    serverPrefetch: me,
    // public API
    expose: ze,
    inheritAttrs: lt,
    // assets
    components: Ce,
    directives: En,
    filters: ss
  } = t, ct = process.env.NODE_ENV !== "production" ? dc() : null;
  if (process.env.NODE_ENV !== "production") {
    const [j] = e.propsOptions;
    if (j)
      for (const P in j)
        ct("Props", P);
  }
  if (p && hc(p, i, ct), o)
    for (const j in o) {
      const P = o[j];
      F(P) ? (process.env.NODE_ENV !== "production" ? Object.defineProperty(i, j, {
        value: P.bind(n),
        configurable: !0,
        enumerable: !0,
        writable: !0
      }) : i[j] = P.bind(n), process.env.NODE_ENV !== "production" && ct("Methods", j)) : process.env.NODE_ENV !== "production" && E(
        `Method "${j}" has type "${typeof P}" in the component definition. Did you reference the function correctly?`
      );
    }
  if (s) {
    process.env.NODE_ENV !== "production" && !F(s) && E(
      "The data option must be a function. Plain object usage is no longer supported."
    );
    const j = s.call(n, n);
    if (process.env.NODE_ENV !== "production" && ji(j) && E(
      "data() returned a Promise - note data() cannot be async; If you intend to perform data fetching before component renders, use async setup() + <Suspense>."
    ), !H(j))
      process.env.NODE_ENV !== "production" && E("data() should return an object.");
    else if (e.data = /* @__PURE__ */ zi(j), process.env.NODE_ENV !== "production")
      for (const P in j)
        ct("Data", P), Zi(P[0]) || Object.defineProperty(i, P, {
          configurable: !0,
          enumerable: !0,
          get: () => j[P],
          set: ne
        });
  }
  if (Ti = !0, r)
    for (const j in r) {
      const P = r[j], Ie = F(P) ? P.bind(n, n) : F(P.get) ? P.get.bind(n, n) : ne;
      process.env.NODE_ENV !== "production" && Ie === ne && E(`Computed property "${j}" has no getter.`);
      const oi = !F(P) && F(P.set) ? P.set.bind(n) : process.env.NODE_ENV !== "production" ? () => {
        E(
          `Write operation failed: computed property "${j}" is readonly.`
        );
      } : ne, jt = ua({
        get: Ie,
        set: oi
      });
      Object.defineProperty(i, j, {
        enumerable: !0,
        configurable: !0,
        get: () => jt.value,
        set: (Ct) => jt.value = Ct
      }), process.env.NODE_ENV !== "production" && ct("Computed", j);
    }
  if (l)
    for (const j in l)
      Kr(l[j], i, n, j);
  if (c) {
    const j = F(c) ? c.call(n) : c;
    Reflect.ownKeys(j).forEach((P) => {
      Il(P, j[P]);
    });
  }
  d && Cs(d, e, "c");
  function ge(j, P) {
    T(P) ? P.forEach((Ie) => j(Ie.bind(n))) : P && j(P.bind(n));
  }
  if (ge(zl, f), ge(ql, h), ge(Yl, N), ge(Jl, R), ge(Kl, k), ge(Wl, Q), ge(nc, ae), ge(tc, re), ge(ec, Oe), ge(Xl, U), ge(Zl, ye), ge(Ql, me), T(ze))
    if (ze.length) {
      const j = e.exposed || (e.exposed = {});
      ze.forEach((P) => {
        Object.defineProperty(j, P, {
          get: () => n[P],
          set: (Ie) => n[P] = Ie,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  V && e.render === ne && (e.render = V), lt != null && (e.inheritAttrs = lt), Ce && (e.components = Ce), En && (e.directives = En), me && Hr(e);
}
function hc(e, t, n = ne) {
  T(e) && (e = ki(e));
  for (const i in e) {
    const s = e[i];
    let r;
    H(s) ? "default" in s ? r = An(
      s.from || i,
      s.default,
      !0
    ) : r = An(s.from || i) : r = An(s), /* @__PURE__ */ se(r) ? Object.defineProperty(t, i, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (o) => r.value = o
    }) : t[i] = r, process.env.NODE_ENV !== "production" && n("Inject", i);
  }
}
function Cs(e, t, n) {
  Pe(
    T(e) ? e.map((i) => i.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Kr(e, t, n, i) {
  let s = i.includes(".") ? jr(n, i) : () => n[i];
  if (Y(e)) {
    const r = t[e];
    F(r) ? hi(s, r) : process.env.NODE_ENV !== "production" && E(`Invalid watch handler specified by key "${e}"`, r);
  } else if (F(e))
    hi(s, e.bind(n));
  else if (H(e))
    if (T(e))
      e.forEach((r) => Kr(r, t, n, i));
    else {
      const r = F(e.handler) ? e.handler.bind(n) : t[e.handler];
      F(r) ? hi(s, r, e) : process.env.NODE_ENV !== "production" && E(`Invalid watch handler specified by key "${e.handler}"`, r);
    }
  else process.env.NODE_ENV !== "production" && E(`Invalid watch option: "${i}"`, e);
}
function Wr(e) {
  const t = e.type, { mixins: n, extends: i } = t, {
    mixins: s,
    optionsCache: r,
    config: { optionMergeStrategies: o }
  } = e.appContext, l = r.get(t);
  let c;
  return l ? c = l : !s.length && !n && !i ? c = t : (c = {}, s.length && s.forEach(
    (p) => Wn(c, p, o, !0)
  ), Wn(c, t, o)), H(t) && r.set(t, c), c;
}
function Wn(e, t, n, i = !1) {
  const { mixins: s, extends: r } = t;
  r && Wn(e, r, n, !0), s && s.forEach(
    (o) => Wn(e, o, n, !0)
  );
  for (const o in t)
    if (i && o === "expose")
      process.env.NODE_ENV !== "production" && E(
        '"expose" option is ignored when declared in mixins or extends. It should only be declared in the base component itself.'
      );
    else {
      const l = mc[o] || n && n[o];
      e[o] = l ? l(e[o], t[o]) : t[o];
    }
  return e;
}
const mc = {
  data: Ss,
  props: Vs,
  emits: Vs,
  // objects
  methods: qt,
  computed: qt,
  // lifecycle
  beforeCreate: de,
  created: de,
  beforeMount: de,
  mounted: de,
  beforeUpdate: de,
  updated: de,
  beforeDestroy: de,
  beforeUnmount: de,
  destroyed: de,
  unmounted: de,
  activated: de,
  deactivated: de,
  errorCaptured: de,
  serverPrefetch: de,
  // assets
  components: qt,
  directives: qt,
  // watch
  watch: vc,
  // provide / inject
  provide: Ss,
  inject: gc
};
function Ss(e, t) {
  return t ? e ? function() {
    return Z(
      F(e) ? e.call(this, this) : e,
      F(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function gc(e, t) {
  return qt(ki(e), ki(t));
}
function ki(e) {
  if (T(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function de(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function qt(e, t) {
  return e ? Z(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Vs(e, t) {
  return e ? T(e) && T(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Z(
    /* @__PURE__ */ Object.create(null),
    xs(e),
    xs(t ?? {})
  ) : t;
}
function vc(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Z(/* @__PURE__ */ Object.create(null), e);
  for (const i in t)
    n[i] = de(e[i], t[i]);
  return n;
}
function Gr() {
  return {
    app: null,
    config: {
      isNativeTag: nr,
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
let yc = 0;
function bc(e, t) {
  return function(i, s = null) {
    F(i) || (i = Z({}, i)), s != null && !H(s) && (process.env.NODE_ENV !== "production" && E("root props passed to app.mount() must be an object."), s = null);
    const r = Gr(), o = /* @__PURE__ */ new WeakSet(), l = [];
    let c = !1;
    const p = r.app = {
      _uid: yc++,
      _component: i,
      _props: s,
      _container: null,
      _context: r,
      _instance: null,
      version: Hs,
      get config() {
        return r.config;
      },
      set config(d) {
        process.env.NODE_ENV !== "production" && E(
          "app.config cannot be replaced. Modify individual options instead."
        );
      },
      use(d, ...f) {
        return o.has(d) ? process.env.NODE_ENV !== "production" && E("Plugin has already been applied to target app.") : d && F(d.install) ? (o.add(d), d.install(p, ...f)) : F(d) ? (o.add(d), d(p, ...f)) : process.env.NODE_ENV !== "production" && E(
          'A plugin must either be a function or an object with an "install" function.'
        ), p;
      },
      mixin(d) {
        return r.mixins.includes(d) ? process.env.NODE_ENV !== "production" && E(
          "Mixin has already been applied to target app" + (d.name ? `: ${d.name}` : "")
        ) : r.mixins.push(d), p;
      },
      component(d, f) {
        return process.env.NODE_ENV !== "production" && $i(d, r.config), f ? (process.env.NODE_ENV !== "production" && r.components[d] && E(`Component "${d}" has already been registered in target app.`), r.components[d] = f, p) : r.components[d];
      },
      directive(d, f) {
        return process.env.NODE_ENV !== "production" && Pr(d), f ? (process.env.NODE_ENV !== "production" && r.directives[d] && E(`Directive "${d}" has already been registered in target app.`), r.directives[d] = f, p) : r.directives[d];
      },
      mount(d, f, h) {
        if (c)
          process.env.NODE_ENV !== "production" && E(
            "App has already been mounted.\nIf you want to remount the same app, move your app creation logic into a factory function and create fresh app instances for each mount - e.g. `const createMyApp = () => createApp(App)`"
          );
        else {
          process.env.NODE_ENV !== "production" && d.__vue_app__ && E(
            "There is already an app instance mounted on the host container.\n If you want to mount another app on the same host container, you need to unmount the previous app by calling `app.unmount()` first."
          );
          const N = p._ceVNode || _e(i, s);
          return N.appContext = r, h === !0 ? h = "svg" : h === !1 && (h = void 0), process.env.NODE_ENV !== "production" && (r.reload = () => {
            const R = pt(N);
            R.el = null, e(R, d, h);
          }), e(N, d, h), c = !0, p._container = d, d.__vue_app__ = p, process.env.NODE_ENV !== "production" && (p._instance = N.component, Vl(p, Hs)), ri(N.component);
        }
      },
      onUnmount(d) {
        process.env.NODE_ENV !== "production" && typeof d != "function" && E(
          `Expected function as first argument to app.onUnmount(), but got ${typeof d}`
        ), l.push(d);
      },
      unmount() {
        c ? (Pe(
          l,
          p._instance,
          16
        ), e(null, p._container), process.env.NODE_ENV !== "production" && (p._instance = null, Tl(p)), delete p._container.__vue_app__) : process.env.NODE_ENV !== "production" && E("Cannot unmount an app that is not mounted.");
      },
      provide(d, f) {
        return process.env.NODE_ENV !== "production" && d in r.provides && (M(r.provides, d) ? E(
          `App already provides property with key "${String(d)}". It will be overwritten with the new value.`
        ) : E(
          `App already provides property with key "${String(d)}" inherited from its parent element. It will be overwritten with the new value.`
        )), r.provides[d] = f, p;
      },
      runWithContext(d) {
        const f = $t;
        $t = p;
        try {
          return d();
        } finally {
          $t = f;
        }
      }
    };
    return p;
  };
}
let $t = null;
const _c = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${oe(t)}Modifiers`] || e[`${ft(t)}Modifiers`];
function Ec(e, t, ...n) {
  if (e.isUnmounted) return;
  const i = e.vnode.props || q;
  if (process.env.NODE_ENV !== "production") {
    const {
      emitsOptions: d,
      propsOptions: [f]
    } = e;
    if (d)
      if (!(t in d))
        (!f || !(vt(oe(t)) in f)) && E(
          `Component emitted event "${t}" but it is neither declared in the emits option nor as an "${vt(oe(t))}" prop.`
        );
      else {
        const h = d[t];
        F(h) && (h(...n) || E(
          `Invalid event arguments: event validation failed for event "${t}".`
        ));
      }
  }
  let s = n;
  const r = t.startsWith("update:"), o = r && _c(i, t.slice(7));
  if (o && (o.trim && (s = n.map((d) => Y(d) ? d.trim() : d)), o.number && (s = s.map(Ui))), process.env.NODE_ENV !== "production" && Ml(e, t, s), process.env.NODE_ENV !== "production") {
    const d = t.toLowerCase();
    d !== t && i[vt(d)] && E(
      `Event "${d}" is emitted in component ${_n(
        e,
        e.type
      )} but the handler is registered for "${t}". Note that HTML attributes are case-insensitive and you cannot use v-on to listen to camelCase events when using in-DOM templates. You should probably use "${ft(
        t
      )}" instead of "${t}".`
    );
  }
  let l, c = i[l = vt(t)] || // also try camelCase event handler (#2249)
  i[l = vt(oe(t))];
  !c && r && (c = i[l = vt(ft(t))]), c && Pe(
    c,
    e,
    6,
    s
  );
  const p = i[l + "Once"];
  if (p) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, Pe(
      p,
      e,
      6,
      s
    );
  }
}
const Nc = /* @__PURE__ */ new WeakMap();
function zr(e, t, n = !1) {
  const i = n ? Nc : t.emitsCache, s = i.get(e);
  if (s !== void 0)
    return s;
  const r = e.emits;
  let o = {}, l = !1;
  if (!F(e)) {
    const c = (p) => {
      const d = zr(p, t, !0);
      d && (l = !0, Z(o, d));
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !r && !l ? (H(e) && i.set(e, null), null) : (T(r) ? r.forEach((c) => o[c] = null) : Z(o, r), H(e) && i.set(e, o), o);
}
function ii(e, t) {
  return !e || !hn(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), M(e, t[0].toLowerCase() + t.slice(1)) || M(e, ft(t)) || M(e, t));
}
let Fi = !1;
function Gn() {
  Fi = !0;
}
function Ts(e) {
  const {
    type: t,
    vnode: n,
    proxy: i,
    withProxy: s,
    propsOptions: [r],
    slots: o,
    attrs: l,
    emit: c,
    render: p,
    renderCache: d,
    props: f,
    data: h,
    setupState: N,
    ctx: R,
    inheritAttrs: k
  } = e, Q = Bn(e);
  let X, U;
  process.env.NODE_ENV !== "production" && (Fi = !1);
  try {
    if (n.shapeFlag & 4) {
      const V = s || i, re = process.env.NODE_ENV !== "production" && N.__isScriptSetup ? new Proxy(V, {
        get(Oe, ae, me) {
          return E(
            `Property '${String(
              ae
            )}' was accessed via 'this'. Avoid using 'this' in templates.`
          ), Reflect.get(Oe, ae, me);
        }
      }) : V;
      X = ke(
        p.call(
          re,
          V,
          d,
          process.env.NODE_ENV !== "production" ? /* @__PURE__ */ We(f) : f,
          N,
          h,
          R
        )
      ), U = l;
    } else {
      const V = t;
      process.env.NODE_ENV !== "production" && l === f && Gn(), X = ke(
        V.length > 1 ? V(
          process.env.NODE_ENV !== "production" ? /* @__PURE__ */ We(f) : f,
          process.env.NODE_ENV !== "production" ? {
            get attrs() {
              return Gn(), /* @__PURE__ */ We(l);
            },
            slots: o,
            emit: c
          } : { attrs: l, slots: o, emit: c }
        ) : V(
          process.env.NODE_ENV !== "production" ? /* @__PURE__ */ We(f) : f,
          null
        )
      ), U = t.props ? l : Oc(l);
    }
  } catch (V) {
    Dt.length = 0, gn(V, e, 1), X = _e(xe);
  }
  let I = X, ye;
  if (process.env.NODE_ENV !== "production" && X.patchFlag > 0 && X.patchFlag & 2048 && ([I, ye] = qr(X)), U && k !== !1) {
    const V = Object.keys(U), { shapeFlag: re } = I;
    if (V.length) {
      if (re & 7)
        r && V.some(sn) && (U = Dc(
          U,
          r
        )), I = pt(I, U, !1, !0);
      else if (process.env.NODE_ENV !== "production" && !Fi && I.type !== xe) {
        const Oe = Object.keys(l), ae = [], me = [];
        for (let ze = 0, lt = Oe.length; ze < lt; ze++) {
          const Ce = Oe[ze];
          hn(Ce) ? sn(Ce) || ae.push(Ce[2].toLowerCase() + Ce.slice(3)) : me.push(Ce);
        }
        me.length && E(
          `Extraneous non-props attributes (${me.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.`
        ), ae.length && E(
          `Extraneous non-emits event listeners (${ae.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text root nodes. If the listener is intended to be a component custom event listener only, declare it using the "emits" option.`
        );
      }
    }
  }
  if (n.dirs && (process.env.NODE_ENV !== "production" && !ks(I) && E(
    "Runtime directive used on component with non-element root node. The directives will not function as intended."
  ), I = pt(I, null, !1, !0), I.dirs = I.dirs ? I.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const V = ti(I.type) && Lr(I) || I;
    process.env.NODE_ENV !== "production" && !ks(V) && E(
      "Component inside <Transition> renders non-element root node that cannot be animated."
    ), Qt(V, n.transition);
  }
  return process.env.NODE_ENV !== "production" && ye ? ye(I) : X = I, Bn(Q), X;
}
const qr = (e) => {
  const t = e.children, n = e.dynamicChildren, i = It(t, !1);
  if (i) {
    if (process.env.NODE_ENV !== "production" && i.patchFlag > 0 && i.patchFlag & 2048)
      return qr(i);
  } else return [e, void 0];
  const s = t.indexOf(i), r = n ? n.indexOf(i) : -1, o = (l) => {
    t[s] = l, n && (r > -1 ? n[r] = l : l.patchFlag > 0 && (e.dynamicChildren = [...n, l]));
  };
  return [ke(i), o];
};
function It(e, t = !0) {
  let n;
  for (let i = 0; i < e.length; i++) {
    const s = e[i];
    if (si(s)) {
      if (s.type !== xe || s.children === "v-if") {
        if (n)
          return;
        if (n = s, process.env.NODE_ENV !== "production" && t && n.patchFlag > 0 && n.patchFlag & 2048)
          return It(n.children);
      }
    } else
      return;
  }
  return n;
}
const Oc = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || hn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Dc = (e, t) => {
  const n = {};
  for (const i in e)
    (!sn(i) || !(i.slice(9) in t)) && (n[i] = e[i]);
  return n;
}, ks = (e) => e.shapeFlag & 7 || e.type === xe;
function wc(e, t, n) {
  const { props: i, children: s, component: r } = e, { props: o, children: l, patchFlag: c } = t, p = r.emitsOptions;
  if (process.env.NODE_ENV !== "production" && (s || l) && Ee || t.dirs || t.transition)
    return !0;
  if (n && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return i ? Fs(i, o, p) : !!o;
    if (c & 8) {
      const d = t.dynamicProps;
      for (let f = 0; f < d.length; f++) {
        const h = d[f];
        if (Yr(o, i, h) && !ii(p, h))
          return !0;
      }
    }
  } else
    return (s || l) && (!l || !l.$stable) ? !0 : i === o ? !1 : i ? o ? Fs(i, o, p) : !0 : !!o;
  return !1;
}
function Fs(e, t, n) {
  const i = Object.keys(t);
  if (i.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < i.length; s++) {
    const r = i[s];
    if (!M(e, r) || Yr(t, e, r) && !ii(n, r))
      return !0;
  }
  return !1;
}
function Yr(e, t, n) {
  const i = e[n], s = t[n];
  return n === "style" && H(i) && H(s) ? !Xn(i, s) : i !== s;
}
function xc({ vnode: e, parent: t, suspense: n }, i) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.suspense.vnode.el = s.el = i, e = s), s === e)
      (e = t.vnode).el = i, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = i);
}
const Jr = {}, Xr = () => Object.create(Jr), Zr = (e) => Object.getPrototypeOf(e) === Jr;
function Cc(e, t, n, i = !1) {
  const s = {}, r = Xr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Qr(e, t, s, r);
  for (const o in e.propsOptions[0])
    o in s || (s[o] = void 0);
  process.env.NODE_ENV !== "production" && to(t || {}, s, e), n ? e.props = i ? s : /* @__PURE__ */ cl(s) : e.type.props ? e.props = s : e.props = r, e.attrs = r;
}
function Sc(e) {
  for (; e; ) {
    if (e.type.__hmrId) return !0;
    e = e.parent;
  }
}
function Vc(e, t, n, i) {
  const {
    props: s,
    attrs: r,
    vnode: { patchFlag: o }
  } = e, l = /* @__PURE__ */ $(s), [c] = e.propsOptions;
  let p = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    !(process.env.NODE_ENV !== "production" && Sc(e)) && (i || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const d = e.vnode.dynamicProps;
      for (let f = 0; f < d.length; f++) {
        let h = d[f];
        if (ii(e.emitsOptions, h))
          continue;
        const N = t[h];
        if (c)
          if (M(r, h))
            N !== r[h] && (r[h] = N, p = !0);
          else {
            const R = oe(h);
            s[R] = Ai(
              c,
              l,
              R,
              N,
              e,
              !1
            );
          }
        else
          N !== r[h] && (r[h] = N, p = !0);
      }
    }
  } else {
    Qr(e, t, s, r) && (p = !0);
    let d;
    for (const f in l)
      (!t || // for camelCase
      !M(t, f) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = ft(f)) === f || !M(t, d))) && (c ? n && // for camelCase
      (n[f] !== void 0 || // for kebab-case
      n[d] !== void 0) && (s[f] = Ai(
        c,
        l,
        f,
        void 0,
        e,
        !0
      )) : delete s[f]);
    if (r !== l)
      for (const f in r)
        (!t || !M(t, f)) && (delete r[f], p = !0);
  }
  p && Ke(e.attrs, "set", ""), process.env.NODE_ENV !== "production" && to(t || {}, s, e);
}
function Qr(e, t, n, i) {
  const [s, r] = e.propsOptions;
  let o = !1, l;
  if (t)
    for (let c in t) {
      if (Jt(c))
        continue;
      const p = t[c];
      let d;
      s && M(s, d = oe(c)) ? !r || !r.includes(d) ? n[d] = p : (l || (l = {}))[d] = p : ii(e.emitsOptions, c) || (!(c in i) || p !== i[c]) && (i[c] = p, o = !0);
    }
  if (r) {
    const c = /* @__PURE__ */ $(n), p = l || q;
    for (let d = 0; d < r.length; d++) {
      const f = r[d];
      n[f] = Ai(
        s,
        c,
        f,
        p[f],
        e,
        !M(p, f)
      );
    }
  }
  return o;
}
function Ai(e, t, n, i, s, r) {
  const o = e[n];
  if (o != null) {
    const l = M(o, "default");
    if (l && i === void 0) {
      const c = o.default;
      if (o.type !== Function && !o.skipFactory && F(c)) {
        const { propsDefaults: p } = s;
        if (n in p)
          i = p[n];
        else {
          const d = bn(s);
          i = p[n] = c.call(
            null,
            t
          ), d();
        }
      } else
        i = c;
      s.ce && s.ce._setProp(n, i);
    }
    o[
      0
      /* shouldCast */
    ] && (r && !l ? i = !1 : o[
      1
      /* shouldCastTrue */
    ] && (i === "" || i === ft(n)) && (i = !0));
  }
  return i;
}
const Tc = /* @__PURE__ */ new WeakMap();
function eo(e, t, n = !1) {
  const i = n ? Tc : t.propsCache, s = i.get(e);
  if (s)
    return s;
  const r = e.props, o = {}, l = [];
  let c = !1;
  if (!F(e)) {
    const d = (f) => {
      c = !0;
      const [h, N] = eo(f, t, !0);
      Z(o, h), N && l.push(...N);
    };
    !n && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  if (!r && !c)
    return H(e) && i.set(e, _t), _t;
  if (T(r))
    for (let d = 0; d < r.length; d++) {
      process.env.NODE_ENV !== "production" && !Y(r[d]) && E("props must be strings when using array syntax.", r[d]);
      const f = oe(r[d]);
      As(f) && (o[f] = q);
    }
  else if (r) {
    process.env.NODE_ENV !== "production" && !H(r) && E("invalid props options", r);
    for (const d in r) {
      const f = oe(d);
      if (As(f)) {
        const h = r[d], N = o[f] = T(h) || F(h) ? { type: h } : Z({}, h), R = N.type;
        let k = !1, Q = !0;
        if (T(R))
          for (let X = 0; X < R.length; ++X) {
            const U = R[X], I = F(U) && U.name;
            if (I === "Boolean") {
              k = !0;
              break;
            } else I === "String" && (Q = !1);
          }
        else
          k = F(R) && R.name === "Boolean";
        N[
          0
          /* shouldCast */
        ] = k, N[
          1
          /* shouldCastTrue */
        ] = Q, (k || M(N, "default")) && l.push(f);
      }
    }
  }
  const p = [o, l];
  return H(e) && i.set(e, p), p;
}
function As(e) {
  return e[0] !== "$" && !Jt(e) ? !0 : (process.env.NODE_ENV !== "production" && E(`Invalid prop name: "${e}" is a reserved property.`), !1);
}
function kc(e) {
  return e === null ? "null" : typeof e == "function" ? e.name || "" : typeof e == "object" && e.constructor && e.constructor.name || "";
}
function to(e, t, n) {
  const i = /* @__PURE__ */ $(t), s = n.propsOptions[0], r = Object.keys(e).map((o) => oe(o));
  for (const o in s) {
    let l = s[o];
    l != null && Fc(
      o,
      i[o],
      l,
      process.env.NODE_ENV !== "production" ? /* @__PURE__ */ We(i) : i,
      !r.includes(o)
    );
  }
}
function Fc(e, t, n, i, s) {
  const { type: r, required: o, validator: l, skipCheck: c } = n;
  if (o && s) {
    E('Missing required prop: "' + e + '"');
    return;
  }
  if (!(t == null && !o)) {
    if (r != null && r !== !0 && !c) {
      let p = !1;
      const d = T(r) ? r : [r], f = [];
      for (let h = 0; h < d.length && !p; h++) {
        const { valid: N, expectedType: R } = Rc(t, d[h]);
        f.push(R || ""), p = N;
      }
      if (!p) {
        E($c(e, t, f));
        return;
      }
    }
    l && !l(t, i) && E('Invalid prop: custom validator check failed for prop "' + e + '".');
  }
}
const Ac = /* @__PURE__ */ rt(
  "String,Number,Boolean,Function,Symbol,BigInt"
);
function Rc(e, t) {
  let n;
  const i = kc(t);
  if (i === "null")
    n = e === null;
  else if (Ac(i)) {
    const s = typeof e;
    n = s === i.toLowerCase(), !n && s === "object" && (n = e instanceof t);
  } else i === "Object" ? n = H(e) : i === "Array" ? n = T(e) : n = e instanceof t;
  return {
    valid: n,
    expectedType: i
  };
}
function $c(e, t, n) {
  if (n.length === 0)
    return `Prop type [] for prop "${e}" won't match anything. Did you mean to use type Array instead?`;
  let i = `Invalid prop: type check failed for prop "${e}". Expected ${n.map(wt).join(" | ")}`;
  const s = n[0], r = Li(t), o = Rs(t, s), l = Rs(t, r);
  return n.length === 1 && $s(s) && Mc(s, r) && (i += ` with value ${o}`), i += `, got ${r} `, $s(r) && (i += `with value ${l}.`), i;
}
function Rs(e, t) {
  return Re(e) ? e.toString() : t === "String" ? `"${e}"` : t === "Number" ? `${Number(e)}` : `${e}`;
}
function $s(e) {
  return ["string", "number", "boolean"].some((n) => e.toLowerCase() === n);
}
function Mc(...e) {
  return e.every((t) => {
    const n = t.toLowerCase();
    return n !== "boolean" && n !== "symbol";
  });
}
const Qi = (e) => e === "_" || e === "_ctx" || e === "$stable", es = (e) => T(e) ? e.map(ke) : [ke(e)], Pc = (e, t, n) => {
  if (t._n)
    return t;
  const i = Pl((...s) => (process.env.NODE_ENV !== "production" && te && !(n === null && ue) && !(n && n.root !== te.root) && E(
    `Slot "${e}" invoked outside of the render function: this will not track dependencies used in the slot. Invoke the slot function inside the render function instead.`
  ), es(t(...s))), n);
  return i._c = !1, i;
}, no = (e, t, n) => {
  const i = e._ctx;
  for (const s in e) {
    if (Qi(s)) continue;
    const r = e[s];
    if (F(r))
      t[s] = Pc(s, r, i);
    else if (r != null) {
      process.env.NODE_ENV !== "production" && E(
        `Non-function value encountered for slot "${s}". Prefer function slots for better performance.`
      );
      const o = es(r);
      t[s] = () => o;
    }
  }
}, io = (e, t) => {
  process.env.NODE_ENV !== "production" && !ni(e.vnode) && E(
    "Non-function value encountered for default slot. Prefer function slots for better performance."
  );
  const n = es(t);
  e.slots.default = () => n;
}, Ri = (e, t, n) => {
  for (const i in t)
    (n || !Qi(i)) && (e[i] = t[i]);
}, Ic = (e, t, n) => {
  const i = e.slots = Xr();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (Ri(i, t, n), n && In(i, "_", s, !0)) : no(t, i);
  } else t && io(e, t);
}, jc = (e, t, n) => {
  const { vnode: i, slots: s } = e;
  let r = !0, o = q;
  if (i.shapeFlag & 32) {
    const l = t._;
    l ? process.env.NODE_ENV !== "production" && Ee ? (Ri(s, t, n), Ke(e, "set", "$slots")) : n && l === 1 ? r = !1 : Ri(s, t, n) : (r = !t.$stable, no(t, s)), o = t;
  } else t && (io(e, t), o = { default: 1 });
  if (r)
    for (const l in s)
      !Qi(l) && o[l] == null && delete s[l];
};
let Wt, Ze;
function Vt(e, t) {
  e.appContext.config.performance && zn() && Ze.mark(`vue-${t}-${e.uid}`), process.env.NODE_ENV !== "production" && Rl(e, t, zn() ? Ze.now() : Date.now());
}
function Tt(e, t) {
  if (e.appContext.config.performance && zn()) {
    const n = `vue-${t}-${e.uid}`, i = n + ":end", s = `<${_n(e, e.type)}> ${t}`;
    Ze.mark(i), Ze.measure(s, n, i), Ze.clearMeasures(s), Ze.clearMarks(n), Ze.clearMarks(i);
  }
  process.env.NODE_ENV !== "production" && $l(e, t, zn() ? Ze.now() : Date.now());
}
function zn() {
  return Wt !== void 0 || (typeof window < "u" && window.performance ? (Wt = !0, Ze = window.performance) : Wt = !1), Wt;
}
function Lc() {
  const e = [];
  if (process.env.NODE_ENV !== "production" && e.length) {
    const t = e.length > 1;
    console.warn(
      `Feature flag${t ? "s" : ""} ${e.join(", ")} ${t ? "are" : "is"} not explicitly defined. You are running the esm-bundler build of Vue, which expects these compile-time feature flags to be globally injected via the bundler config in order to get better tree-shaking in the production bundle.

For more details, see https://link.vuejs.org/feature-flags.`
    );
  }
}
const pe = Gc;
function Hc(e) {
  return Uc(e);
}
function Uc(e, t) {
  Lc();
  const n = mn();
  n.__VUE__ = !0, process.env.NODE_ENV !== "production" && Ji(n.__VUE_DEVTOOLS_GLOBAL_HOOK__, n);
  const {
    insert: i,
    remove: s,
    patchProp: r,
    createElement: o,
    createText: l,
    createComment: c,
    setText: p,
    setElementText: d,
    parentNode: f,
    nextSibling: h,
    setScopeId: N = ne,
    insertStaticContent: R
  } = e, k = (a, u, g, _ = null, v = null, y = null, x = void 0, O = null, D = process.env.NODE_ENV !== "production" && Ee ? !1 : !!u.dynamicChildren) => {
    if (a === u)
      return;
    a && !Gt(a, u) && (_ = Nn(a), qe(a, v, y, !0), a = null), u.patchFlag === -2 && (D = !1, u.dynamicChildren = null), u.dynamicChildren && a && a.dynamicChildren && a.dynamicChildren.hasOnce && (u.dynamicChildren === _t && (u.dynamicChildren = []), u.dynamicChildren.hasOnce = !0);
    const { type: b, ref: C, shapeFlag: w } = u;
    switch (b) {
      case yn:
        Q(a, u, g, _);
        break;
      case xe:
        X(a, u, g, _);
        break;
      case $n:
        a == null ? U(u, g, _, x) : process.env.NODE_ENV !== "production" && I(a, u, g, x);
        break;
      case J:
        En(
          a,
          u,
          g,
          _,
          v,
          y,
          x,
          O,
          D
        );
        break;
      default:
        w & 1 ? re(
          a,
          u,
          g,
          _,
          v,
          y,
          x,
          O,
          D
        ) : w & 6 ? ss(
          a,
          u,
          g,
          _,
          v,
          y,
          x,
          O,
          D
        ) : w & 64 || w & 128 ? b.process(
          a,
          u,
          g,
          _,
          v,
          y,
          x,
          O,
          D,
          Ht
        ) : process.env.NODE_ENV !== "production" && E("Invalid VNode type:", b, `(${typeof b})`);
    }
    C != null && v ? en(C, a && a.ref, y, u || a, !u) : C == null && a && a.ref != null && en(a.ref, null, y, a, !0);
  }, Q = (a, u, g, _) => {
    if (a == null)
      i(
        u.el = l(u.children),
        g,
        _
      );
    else {
      const v = u.el = a.el;
      u.children !== a.children && p(v, u.children);
    }
  }, X = (a, u, g, _) => {
    a == null ? i(
      u.el = c(u.children || ""),
      g,
      _
    ) : u.el = a.el;
  }, U = (a, u, g, _) => {
    [a.el, a.anchor] = R(
      a.children,
      u,
      g,
      _,
      a.el,
      a.anchor
    );
  }, I = (a, u, g, _) => {
    if (u.children !== a.children) {
      const v = h(a.anchor);
      V(a), [u.el, u.anchor] = R(
        u.children,
        g,
        v,
        _
      );
    } else
      u.el = a.el, u.anchor = a.anchor;
  }, ye = ({ el: a, anchor: u }, g, _) => {
    let v;
    for (; a && a !== u; )
      v = h(a), i(a, g, _), a = v;
    i(u, g, _);
  }, V = ({ el: a, anchor: u }) => {
    let g;
    for (; a && a !== u; )
      g = h(a), s(a), a = g;
    s(u);
  }, re = (a, u, g, _, v, y, x, O, D) => {
    if (u.type === "svg" ? x = "svg" : u.type === "math" && (x = "mathml"), a == null)
      Oe(
        u,
        g,
        _,
        v,
        y,
        x,
        O,
        D
      );
    else {
      const b = a.el && a.el._isVueCE ? a.el : null;
      try {
        b && b._beginPatch(), ze(
          a,
          u,
          v,
          y,
          x,
          O,
          D
        );
      } finally {
        b && b._endPatch();
      }
    }
  }, Oe = (a, u, g, _, v, y, x, O) => {
    let D, b;
    const { props: C, shapeFlag: w, transition: S, dirs: A } = a;
    if (D = a.el = o(
      a.type,
      y,
      C && C.is,
      C
    ), w & 8 ? d(D, a.children) : w & 16 && me(
      a.children,
      D,
      null,
      _,
      v,
      vi(a, y),
      x,
      O
    ), A && mt(a, null, _, "created"), ae(D, a, a.scopeId, x, _), C) {
      for (const G in C)
        G !== "value" && !Jt(G) && r(D, G, null, C[G], y, _);
      "value" in C && r(D, "value", null, C.value, y), (b = C.onVnodeBeforeMount) && He(b, _, a);
    }
    process.env.NODE_ENV !== "production" && (In(D, "__vnode", a, !0), In(D, "__vueParentComponent", _, !0)), A && mt(a, null, _, "beforeMount");
    const L = Bc(v, S);
    if (L ? S.beforeEnter(D) : S && !S.persisted && (D[Wc] = !0), i(D, u, g), (b = C && C.onVnodeMounted) || L || A) {
      const G = process.env.NODE_ENV !== "production" && Ee;
      pe(() => {
        let B;
        process.env.NODE_ENV !== "production" && (B = _s(G));
        try {
          b && He(b, _, a), L && S.enter(D), A && mt(a, null, _, "mounted");
        } finally {
          process.env.NODE_ENV !== "production" && _s(B);
        }
      }, v);
    }
  }, ae = (a, u, g, _, v) => {
    if (g && N(a, g), _)
      for (let y = 0; y < _.length; y++)
        N(a, _[y]);
    if (v) {
      let y = v.subTree;
      if (process.env.NODE_ENV !== "production" && y.patchFlag > 0 && y.patchFlag & 2048 && (y = It(y.children) || y), u === y || so(y.type) && (y.ssContent === u || y.ssFallback === u)) {
        const x = v.vnode;
        ae(
          a,
          x,
          x.scopeId,
          x.slotScopeIds,
          v.parent
        );
      }
    }
  }, me = (a, u, g, _, v, y, x, O, D = 0) => {
    for (let b = D; b < a.length; b++) {
      const C = a[b] = O ? Qe(a[b]) : ke(a[b]);
      k(
        null,
        C,
        u,
        g,
        _,
        v,
        y,
        x,
        O
      );
    }
  }, ze = (a, u, g, _, v, y, x) => {
    const O = u.el = a.el;
    process.env.NODE_ENV !== "production" && (O.__vnode = u);
    let { patchFlag: D, dynamicChildren: b, dirs: C } = u;
    D |= a.patchFlag & 16;
    const w = a.props || q, S = u.props || q;
    let A;
    if (g && gt(g, !1), (A = S.onVnodeBeforeUpdate) && He(A, g, u, a), C && mt(u, a, g, "beforeUpdate"), g && gt(g, !0), // HMR updated, force full diff
    (process.env.NODE_ENV !== "production" && Ee || // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    b && (!a.dynamicChildren || a.dynamicChildren.length !== b.length)) && (D = 0, x = !1, b = null), (w.innerHTML && S.innerHTML == null || w.textContent && S.textContent == null) && d(O, ""), b ? (lt(
      a.dynamicChildren,
      b,
      O,
      g,
      _,
      vi(u, v),
      y
    ), process.env.NODE_ENV !== "production" && Rn(a, u)) : x || Ie(
      a,
      u,
      O,
      null,
      g,
      _,
      vi(u, v),
      y,
      !1
    ), D > 0) {
      if (D & 16)
        Ce(O, w, S, g, v);
      else if (D & 2 && w.class !== S.class && r(O, "class", null, S.class, v), D & 4 && r(O, "style", w.style, S.style, v), D & 8) {
        const L = u.dynamicProps;
        for (let G = 0; G < L.length; G++) {
          const B = L[G], ee = w[B], le = S[B];
          (le !== ee || B === "value") && r(O, B, ee, le, v, g);
        }
      }
      D & 1 && a.children !== u.children && d(O, u.children);
    } else !x && b == null && Ce(O, w, S, g, v);
    ((A = S.onVnodeUpdated) || C) && pe(() => {
      A && He(A, g, u, a), C && mt(u, a, g, "updated");
    }, _);
  }, lt = (a, u, g, _, v, y, x) => {
    for (let O = 0; O < u.length; O++) {
      const D = a[O], b = u[O], C = D.el || nn(D), w = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        C && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (D.type === J || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Gt(D, b) || // - In the case of a component, it could contain anything.
        D.shapeFlag & 198) ? f(C) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          g
        )
      );
      k(
        D,
        b,
        w,
        null,
        _,
        v,
        y,
        x,
        !0
      );
    }
  }, Ce = (a, u, g, _, v) => {
    if (u !== g) {
      if (u !== q)
        for (const y in u)
          !Jt(y) && !(y in g) && r(
            a,
            y,
            u[y],
            null,
            v,
            _
          );
      for (const y in g) {
        if (Jt(y)) continue;
        const x = g[y], O = u[y];
        x !== O && y !== "value" && r(a, y, O, x, v, _);
      }
      "value" in g && r(a, "value", u.value, g.value, v);
    }
  }, En = (a, u, g, _, v, y, x, O, D) => {
    const b = u.el = a ? a.el : l(""), C = u.anchor = a ? a.anchor : l("");
    let { patchFlag: w, dynamicChildren: S, slotScopeIds: A } = u;
    process.env.NODE_ENV !== "production" && // #5523 dev root fragment may inherit directives
    (Ee || w & 2048) && (w = 0, D = !1, S = null), A && (O = O ? O.concat(A) : A), a == null ? (i(b, g, _), i(C, g, _), me(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      g,
      C,
      v,
      y,
      x,
      O,
      D
    )) : w > 0 && w & 64 && S && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    a.dynamicChildren && a.dynamicChildren.length === S.length ? (lt(
      a.dynamicChildren,
      S,
      g,
      v,
      y,
      x,
      O
    ), process.env.NODE_ENV !== "production" ? Rn(a, u) : (
      // #2080 if the stable fragment has a key, it's a <template v-for> that may
      //  get moved around. Make sure all root level vnodes inherit el.
      // #2134 or if it's a component root, it may also get moved around
      // as the component is being moved.
      (u.key != null || v && u === v.subTree) && Rn(
        a,
        u,
        !0
        /* shallow */
      )
    )) : Ie(
      a,
      u,
      g,
      C,
      v,
      y,
      x,
      O,
      D
    );
  }, ss = (a, u, g, _, v, y, x, O, D) => {
    u.slotScopeIds = O, a == null ? u.shapeFlag & 512 ? v.ctx.activate(
      u,
      g,
      _,
      x,
      D
    ) : ct(
      u,
      g,
      _,
      v,
      y,
      x,
      D
    ) : ge(a, u, D);
  }, ct = (a, u, g, _, v, y, x) => {
    const O = a.component = ta(
      a,
      _,
      v
    );
    if (process.env.NODE_ENV !== "production" && O.type.__hmrId && wl(O), process.env.NODE_ENV !== "production" && (kn(a), Vt(O, "mount")), ni(a) && (O.ctx.renderer = Ht), process.env.NODE_ENV !== "production" && Vt(O, "init"), ia(O, !1, x), process.env.NODE_ENV !== "production" && Tt(O, "init"), process.env.NODE_ENV !== "production" && Ee && (a.el = null), O.asyncDep) {
      if (v && v.registerDep(
        O,
        j,
        x,
        y
      ), !a.el) {
        const D = O.subTree = _e(xe);
        X(null, D, u, g), a.placeholder = D.el;
      }
    } else
      j(
        O,
        a,
        u,
        g,
        v,
        y,
        x
      );
    process.env.NODE_ENV !== "production" && (Fn(), Tt(O, "mount"));
  }, ge = (a, u, g) => {
    const _ = u.component = a.component;
    if (wc(a, u, g))
      if (_.asyncDep && !_.asyncResolved) {
        process.env.NODE_ENV !== "production" && kn(u), u.el = a.el, u.placeholder = a.placeholder, P(_, u, g), process.env.NODE_ENV !== "production" && Fn();
        return;
      } else
        _.next = u, _.update();
    else
      u.el = a.el, u.placeholder = a.placeholder, _.vnode = u;
  }, j = (a, u, g, _, v, y, x) => {
    const O = () => {
      if (a.isMounted) {
        let { next: w, bu: S, u: A, parent: L, vnode: G } = a;
        {
          const je = ts(a);
          if (je) {
            w && (w.el = G.el, P(a, w, x)), je.asyncDep.then(() => {
              const Ye = () => {
                a.job.flags & 8 || (v && v.pendingBranch ? pe(Ye, v) : b());
              };
              Ye.flags = 48, pe(Ye, v);
            });
            return;
          }
        }
        let B = w, ee;
        process.env.NODE_ENV !== "production" && kn(w || a.vnode), gt(a, !1), w ? (w.el = G.el, P(a, w, x)) : w = G, S && Ft(S), (ee = w.props && w.props.onVnodeBeforeUpdate) && He(ee, L, w, G), gt(a, !0), process.env.NODE_ENV !== "production" && Vt(a, "render");
        const le = Ts(a);
        process.env.NODE_ENV !== "production" && Tt(a, "render");
        const Se = a.subTree;
        a.subTree = le, process.env.NODE_ENV !== "production" && Vt(a, "patch"), k(
          Se,
          le,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          f(
            Se.el || nn(Se)
          ),
          // anchor may have changed if it's in a fragment
          Nn(Se),
          a,
          v,
          y
        ), process.env.NODE_ENV !== "production" && Tt(a, "patch"), w.el = le.el, B === null && xc(a, le.el), A && pe(A, v), (ee = w.props && w.props.onVnodeUpdated) && pe(
          () => He(ee, L, w, G),
          v
        ), process.env.NODE_ENV !== "production" && Rr(a), process.env.NODE_ENV !== "production" && Fn();
      } else {
        let w;
        const { el: S, props: A } = u, { bm: L, m: G, parent: B, root: ee, type: le } = a, Se = tn(u);
        gt(a, !1), L && Ft(L), !Se && (w = A && A.onVnodeBeforeMount) && He(w, B, u), gt(a, !0);
        {
          ee.ce && ee.ce._hasShadowRoot() && ee.ce._injectChildStyle(
            le,
            a.parent ? a.parent.type : void 0
          ), process.env.NODE_ENV !== "production" && Vt(a, "render");
          const je = a.subTree = Ts(a);
          process.env.NODE_ENV !== "production" && Tt(a, "render"), process.env.NODE_ENV !== "production" && Vt(a, "patch"), k(
            null,
            je,
            g,
            _,
            a,
            v,
            y
          ), process.env.NODE_ENV !== "production" && Tt(a, "patch"), u.el = je.el;
        }
        if (G && pe(G, v), !Se && (w = A && A.onVnodeMounted)) {
          const je = u;
          pe(
            () => He(w, B, je),
            v
          );
        }
        (u.shapeFlag & 256 || B && tn(B.vnode) && B.vnode.shapeFlag & 256) && a.a && pe(a.a, v), a.isMounted = !0, process.env.NODE_ENV !== "production" && kl(a), u = g = _ = null;
      }
    };
    a.scope.on();
    const D = a.effect = new cr(O);
    a.scope.off();
    const b = a.update = D.run.bind(D), C = a.job = D.runIfDirty.bind(D);
    C.i = a, C.id = a.uid, D.scheduler = () => cn(C), gt(a, !0), process.env.NODE_ENV !== "production" && (D.onTrack = a.rtc ? (w) => Ft(a.rtc, w) : void 0, D.onTrigger = a.rtg ? (w) => Ft(a.rtg, w) : void 0), b();
  }, P = (a, u, g) => {
    u.component = a;
    const _ = a.vnode.props;
    a.vnode = u, a.next = null, Vc(a, u.props, _, g), jc(a, u.children, g), De(), Tr(a), we();
  }, Ie = (a, u, g, _, v, y, x, O, D = !1) => {
    const b = a && a.children, C = a ? a.shapeFlag : 0, w = u.children, { patchFlag: S, shapeFlag: A } = u;
    if (S > 0) {
      if (S & 128) {
        jt(
          b,
          w,
          g,
          _,
          v,
          y,
          x,
          O,
          D
        );
        return;
      } else if (S & 256) {
        oi(
          b,
          w,
          g,
          _,
          v,
          y,
          x,
          O,
          D
        );
        return;
      }
    }
    A & 8 ? (C & 16 && Lt(b, v, y), w !== b && d(g, w)) : C & 16 ? A & 16 ? jt(
      b,
      w,
      g,
      _,
      v,
      y,
      x,
      O,
      D
    ) : Lt(b, v, y, !0) : (C & 8 && d(g, ""), A & 16 && me(
      w,
      g,
      _,
      v,
      y,
      x,
      O,
      D
    ));
  }, oi = (a, u, g, _, v, y, x, O, D) => {
    a = a || _t, u = u || _t;
    const b = a.length, C = u.length, w = Math.min(b, C);
    let S;
    for (S = 0; S < w; S++) {
      const A = u[S] = D ? Qe(u[S]) : ke(u[S]);
      k(
        a[S],
        A,
        g,
        null,
        v,
        y,
        x,
        O,
        D
      );
    }
    b > C ? Lt(
      a,
      v,
      y,
      !0,
      !1,
      w
    ) : me(
      u,
      g,
      _,
      v,
      y,
      x,
      O,
      D,
      w
    );
  }, jt = (a, u, g, _, v, y, x, O, D) => {
    let b = 0;
    const C = u.length;
    let w = a.length - 1, S = C - 1;
    for (; b <= w && b <= S; ) {
      const A = a[b], L = u[b] = D ? Qe(u[b]) : ke(u[b]);
      if (Gt(A, L))
        k(
          A,
          L,
          g,
          null,
          v,
          y,
          x,
          O,
          D
        );
      else
        break;
      b++;
    }
    for (; b <= w && b <= S; ) {
      const A = a[w], L = u[S] = D ? Qe(u[S]) : ke(u[S]);
      if (Gt(A, L))
        k(
          A,
          L,
          g,
          null,
          v,
          y,
          x,
          O,
          D
        );
      else
        break;
      w--, S--;
    }
    if (b > w) {
      if (b <= S) {
        const A = S + 1, L = A < C ? u[A].el : _;
        for (; b <= S; )
          k(
            null,
            u[b] = D ? Qe(u[b]) : ke(u[b]),
            g,
            L,
            v,
            y,
            x,
            O,
            D
          ), b++;
      }
    } else if (b > S)
      for (; b <= w; )
        qe(a[b], v, y, !0), b++;
    else {
      const A = b, L = b, G = /* @__PURE__ */ new Map();
      for (b = L; b <= S; b++) {
        const fe = u[b] = D ? Qe(u[b]) : ke(u[b]);
        fe.key != null && (process.env.NODE_ENV !== "production" && G.has(fe.key) && E(
          "Duplicate keys found during update:",
          JSON.stringify(fe.key),
          "Make sure keys are unique."
        ), G.set(fe.key, b));
      }
      let B, ee = 0;
      const le = S - L + 1;
      let Se = !1, je = 0;
      const Ye = new Array(le);
      for (b = 0; b < le; b++) Ye[b] = 0;
      for (b = A; b <= w; b++) {
        const fe = a[b];
        if (ee >= le) {
          qe(fe, v, y, !0);
          continue;
        }
        let Le;
        if (fe.key != null)
          Le = G.get(fe.key);
        else
          for (B = L; B <= S; B++)
            if (Ye[B - L] === 0 && Gt(fe, u[B])) {
              Le = B;
              break;
            }
        Le === void 0 ? qe(fe, v, y, !0) : (Ye[Le - L] = b + 1, Le >= je ? je = Le : Se = !0, k(
          fe,
          u[Le],
          g,
          null,
          v,
          y,
          x,
          O,
          D
        ), ee++);
      }
      const cs = Se ? Kc(Ye) : _t;
      for (B = cs.length - 1, b = le - 1; b >= 0; b--) {
        const fe = L + b, Le = u[fe], as = u[fe + 1], us = fe + 1 < C ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          as.el || nn(as)
        ) : _;
        Ye[b] === 0 ? k(
          null,
          Le,
          g,
          us,
          v,
          y,
          x,
          O,
          D
        ) : Se && (B < 0 || b !== cs[B] ? Ct(Le, g, us, 2) : B--);
      }
    }
  }, Ct = (a, u, g, _, v = null) => {
    const { el: y, type: x, transition: O, children: D, shapeFlag: b } = a;
    if (b & 6) {
      Ct(a.component.subTree, u, g, _);
      return;
    }
    if (b & 128) {
      a.suspense.move(u, g, _);
      return;
    }
    if (b & 64) {
      x.move(a, u, g, Ht);
      return;
    }
    if (x === J) {
      i(y, u, g);
      for (let w = 0; w < D.length; w++)
        Ct(D[w], u, g, _);
      i(a.anchor, u, g);
      return;
    }
    if (x === $n) {
      ye(a, u, g);
      return;
    }
    if (_ !== 2 && b & 1 && O)
      if (_ === 0)
        O.persisted && !y[mi] ? i(y, u, g) : (O.beforeEnter(y), i(y, u, g), pe(() => O.enter(y), v));
      else {
        const { leave: w, delayLeave: S, afterLeave: A } = O, L = () => {
          a.ctx.isUnmounted ? s(y) : i(y, u, g);
        }, G = () => {
          const B = y._isLeaving || !!y[mi];
          y._isLeaving && y[mi](
            !0
            /* cancelled */
          ), O.persisted && !B ? L() : w(y, () => {
            L(), A && A();
          });
        };
        S ? S(y, L, G) : G();
      }
    else
      i(y, u, g);
  }, qe = (a, u, g, _ = !1, v = !1) => {
    const {
      type: y,
      props: x,
      ref: O,
      children: D,
      dynamicChildren: b,
      shapeFlag: C,
      patchFlag: w,
      dirs: S,
      cacheIndex: A,
      memo: L
    } = a;
    if ((w === -2 || b && b.hasOnce) && (v = !1), O != null && (De(), en(O, null, g, a, !0), we()), A != null && (!a.ctx || a.ctx === u) && (u.renderCache[A] = void 0), C & 256 && u.ctx.deactivate(a))
      return;
    const G = C & 1 && S, B = !tn(a);
    let ee;
    if (B && (ee = x && x.onVnodeBeforeUnmount) && He(ee, u, a), C & 6)
      vo(a.component, g, _);
    else {
      if (C & 128) {
        a.suspense.unmount(g, _);
        return;
      }
      G && mt(a, null, u, "beforeUnmount"), C & 64 ? a.type.remove(
        a,
        u,
        g,
        Ht,
        _
      ) : b && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !b.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (y !== J || w > 0 && w & 64) ? Lt(
        b,
        u,
        g,
        !1,
        !0
      ) : (y === J && w & 384 || !v && C & 16) && Lt(D, u, g), _ && rs(a);
    }
    const le = L != null && A == null;
    (B && (ee = x && x.onVnodeUnmounted) || G || le) && pe(() => {
      ee && He(ee, u, a), G && mt(a, null, u, "unmounted"), le && (a.el = null);
    }, g);
  }, rs = (a) => {
    const { type: u, el: g, anchor: _, transition: v } = a, y = u === J;
    if (y && !v) {
      os(g, _);
      return;
    }
    if (u === $n) {
      V(a), v && !v.persisted && v.afterLeave && v.afterLeave();
      return;
    }
    const x = y ? Si(a) : a, O = () => {
      y ? f(g) && os(g, _) : s(g), v && !v.persisted && v.afterLeave && v.afterLeave();
    };
    if (x && x.shapeFlag & 1 && v && !v.persisted) {
      const { leave: D, delayLeave: b } = v, C = x.el, w = () => D(C, O);
      b ? b(C, O, w) : w();
    } else
      O();
  }, os = (a, u) => {
    let g;
    for (; a !== u; )
      g = h(a), s(a), a = g;
    s(u);
  }, vo = (a, u, g) => {
    process.env.NODE_ENV !== "production" && a.type.__hmrId && xl(a);
    const { bum: _, scope: v, job: y, subTree: x, um: O, m: D, a: b } = a;
    Ms(D), Ms(b), _ && Ft(_), v.stop(), y ? (y.flags |= 8, qe(x, a, u, g)) : x && (x.transition = a.vnode.transition, qe(x, a, u, g)), O && pe(O, u);
    const C = () => {
      a.isUnmounted = !0;
    };
    C.flags = 16, pe(C, u), process.env.NODE_ENV !== "production" && Al(a);
  }, Lt = (a, u, g, _ = !1, v = !1, y = 0) => {
    for (let x = y; x < a.length; x++)
      qe(a[x], u, g, _, v);
  }, Nn = (a) => {
    if (a.shapeFlag & 6)
      return Nn(a.component.subTree);
    if (a.shapeFlag & 128)
      return a.suspense.next();
    const u = h(a.anchor || a.el), g = u && u[Ul];
    return g ? h(g) : u;
  }, ls = (a, u, g) => {
    const _ = a && u._vnode ? void 0 : a && a.component ? a.component.uid : ea();
    Dl(() => {
      a == null ? u._vnode && qe(u._vnode, null, null, !0) : k(
        u._vnode || null,
        a,
        u,
        null,
        null,
        null,
        g
      ), u._vnode = a;
    }, _);
  }, Ht = {
    p: k,
    um: qe,
    m: Ct,
    r: rs,
    mt: ct,
    mc: me,
    pc: Ie,
    pbc: lt,
    n: Nn,
    o: e
  };
  return {
    render: ls,
    hydrate: void 0,
    createApp: bc(ls)
  };
}
function vi({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function gt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Bc(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Rn(e, t, n = !1) {
  const i = e.children, s = t.children;
  if (T(i) && T(s))
    for (let r = 0; r < i.length; r++) {
      const o = i[r];
      let l = s[r];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = s[r] = Qe(s[r]), l.el = o.el), !n && l.patchFlag !== -2 && Rn(o, l)), l.type === yn && (l.patchFlag === -1 && (l = s[r] = Qe(l)), l.el = o.el), l.type === xe && !l.el && (l.el = o.el), process.env.NODE_ENV !== "production" && l.el && (l.el.__vnode = l);
    }
}
function Kc(e) {
  const t = e.slice(), n = [0];
  let i, s, r, o, l;
  const c = e.length;
  for (i = 0; i < c; i++) {
    const p = e[i];
    if (p !== 0) {
      if (s = n[n.length - 1], e[s] < p) {
        t[i] = s, n.push(i);
        continue;
      }
      for (r = 0, o = n.length - 1; r < o; )
        l = r + o >> 1, e[n[l]] < p ? r = l + 1 : o = l;
      p < e[n[r]] && (r > 0 && (t[i] = n[r - 1]), n[r] = i);
    }
  }
  for (r = n.length, o = n[r - 1]; r-- > 0; )
    n[r] = o, o = t[o];
  return n;
}
function ts(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : ts(t);
}
function Ms(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function nn(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return nn(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? nn(n.activeBranch) : null;
}
const so = (e) => e.__isSuspense, Wc = /* @__PURE__ */ Symbol("_deferredEnter");
function Gc(e, t) {
  t && t.pendingBranch ? T(e) ? t.effects.push(...e) : t.effects.push(e) : xi(e);
}
const J = /* @__PURE__ */ Symbol.for("v-fgt"), yn = /* @__PURE__ */ Symbol.for("v-txt"), xe = /* @__PURE__ */ Symbol.for("v-cmt"), $n = /* @__PURE__ */ Symbol.for("v-stc"), Dt = [];
let Ne = null;
function K(e = !1) {
  Dt.push(Ne = e ? null : []);
}
function ro() {
  Dt.pop(), Ne = Dt[Dt.length - 1] || null;
}
let fn = 1;
function Ps(e, t = !1) {
  fn += e, e < 0 && Ne && t && (Ne.hasOnce = !0);
}
function zc(e) {
  return e.dynamicChildren = fn > 0 ? Ne || _t : null, ro(), fn > 0 && Ne && Ne.push(e), e;
}
function W(e, t, n, i, s, r) {
  return zc(
    m(
      e,
      t,
      n,
      i,
      s,
      r,
      !0
    )
  );
}
function si(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Gt(e, t) {
  if (process.env.NODE_ENV !== "production" && t.shapeFlag & 6 && e.component) {
    const n = bt.get(t.type);
    if (n && n.has(e.component))
      return e.shapeFlag &= -257, t.shapeFlag &= -513, !1;
  }
  return e.type === t.type && e.key === t.key;
}
const qc = (...e) => lo(
  ...e
), oo = ({ key: e }) => e ?? null, Mn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Y(e) || /* @__PURE__ */ se(e) || F(e) ? { i: ue, r: e, k: t, f: !!n } : e : null);
function m(e, t = null, n = null, i = 0, s = null, r = e === J ? 0 : 1, o = !1, l = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && oo(t),
    ref: t && Mn(t),
    scopeId: Mr,
    slotScopeIds: null,
    children: n,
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
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: ue
  };
  if (l ? (qn(c, n), r & 128 && e.normalize(c)) : n && (c.shapeFlag |= Y(n) ? 8 : 16), process.env.NODE_ENV !== "production" && c.key !== c.key && E("VNode created with invalid key (NaN). VNode type:", c.type), process.env.NODE_ENV !== "production" && t && c.shapeFlag & 1) {
    const p = t.innerHTML != null ? "innerHTML" : t.textContent != null ? "textContent" : null;
    p && Yc(c.children) && E(
      `The \`${p}\` prop on <${c.type}> will override its children. Remove either the \`${p}\` prop or the children.`
    );
  }
  return fn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ne && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && Ne.push(c), c;
}
function Yc(e) {
  return Y(e) ? e !== "" : T(e) ? e.length > 0 : !1;
}
const _e = process.env.NODE_ENV !== "production" ? qc : lo;
function lo(e, t = null, n = null, i = 0, s = null, r = !1) {
  if ((!e || e === rc) && (process.env.NODE_ENV !== "production" && !e && E(`Invalid vnode type when creating vnode: ${e}.`), e = xe), si(e)) {
    const l = pt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && qn(l, n), fn > 0 && !r && Ne && (l.shapeFlag & 6 ? Ne[Ne.indexOf(e)] = l : Ne.push(l)), l.patchFlag = -2, l;
  }
  if (ho(e) && (e = e.__vccOpts), t) {
    t = Jc(t);
    let { class: l, style: c } = t;
    l && !Y(l) && (t.class = rn(l)), H(c) && (/* @__PURE__ */ jn(c) && !T(c) && (c = Z({}, c)), t.style = Bi(c));
  }
  const o = Y(e) ? 1 : so(e) ? 128 : ti(e) ? 64 : H(e) ? 4 : F(e) ? 2 : 0;
  return process.env.NODE_ENV !== "production" && o & 4 && /* @__PURE__ */ jn(e) && (e = /* @__PURE__ */ $(e), E(
    "Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`.",
    `
Component that was made reactive: `,
    e
  )), m(
    e,
    t,
    n,
    i,
    s,
    o,
    r,
    !0
  );
}
function Jc(e) {
  return e ? /* @__PURE__ */ jn(e) ? Z({}, e) : Zr(e) ? Z({}, e[Mi] || e) : e : null;
}
function pt(e, t, n = !1, i = !1) {
  const { props: s, ref: r, patchFlag: o, children: l, transition: c } = e, p = t ? Zc(s || {}, t) : s, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: p,
    key: p && oo(p),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? T(r) ? r.concat(Mn(t)) : [r, Mn(t)] : Mn(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: process.env.NODE_ENV !== "production" && o === -1 && T(l) ? l.map(co) : l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== J ? o === -1 ? 16 : o | 16 : o,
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
  return c && i && Qt(
    d,
    c.clone(d)
  ), d;
}
function co(e) {
  const t = pt(e);
  return T(e.children) && (t.children = e.children.map(co)), t;
}
function Xc(e = " ", t = 0) {
  return _e(yn, null, e, t);
}
function ke(e) {
  return e == null || typeof e == "boolean" ? _e(xe) : T(e) ? _e(
    J,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : si(e) ? Qe(e) : _e(yn, null, String(e));
}
function Qe(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : pt(e);
}
function qn(e, t) {
  let n = 0;
  const { shapeFlag: i } = e;
  if (t == null)
    t = null;
  else if (T(t))
    n = 16;
  else if (typeof t == "object")
    if (i & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), qn(e, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = t._;
      !s && !Zr(t) ? t._ctx = ue : s === 3 && ue && (ue.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (F(t)) {
    if (i & 65) {
      qn(e, { default: t });
      return;
    }
    t = { default: t, _ctx: ue }, n = 32;
  } else
    t = String(t), i & 64 ? (n = 16, t = [Xc(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Zc(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    for (const s in i)
      if (s === "class")
        t.class !== i.class && (t.class = rn([t.class, i.class]));
      else if (s === "style")
        t.style = Bi([t.style, i.style]);
      else if (hn(s)) {
        const r = t[s], o = i[s];
        o && r !== o && !(T(r) && r.includes(o)) ? t[s] = r ? [].concat(r, o) : o : o == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !sn(s) && (t[s] = o);
      } else s !== "" && (t[s] = i[s]);
  }
  return t;
}
function He(e, t, n, i = null) {
  Pe(e, t, 7, [
    n,
    i
  ]);
}
const Qc = /* @__PURE__ */ Gr();
let ao = 0;
function ea() {
  return ao;
}
function ta(e, t, n) {
  const i = e.type, s = (t ? t.appContext : e.appContext) || Qc, r = {
    uid: ao++,
    vnode: e,
    type: i,
    parent: t,
    appContext: s,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Ko(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(s.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: eo(i, s),
    emitsOptions: zr(i, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: q,
    // inheritAttrs
    inheritAttrs: i.inheritAttrs,
    // state
    ctx: q,
    data: q,
    props: q,
    attrs: q,
    slots: q,
    refs: q,
    setupState: q,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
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
  return process.env.NODE_ENV !== "production" ? r.ctx = ac(r) : r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Ec.bind(null, r), e.ce && e.ce(r), r;
}
let te = null;
const uo = () => te || ue;
let Yn, dn;
{
  const e = mn(), t = (n, i) => {
    let s;
    return (s = e[n]) || (s = e[n] = []), s.push(i), (r) => {
      s.length > 1 ? s.forEach((o) => o(r)) : s[0](r);
    };
  };
  Yn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => te = n
  ), dn = t(
    "__VUE_SSR_SETTERS__",
    (n) => pn = n
  );
}
const bn = (e) => {
  const t = te;
  return Yn(e), e.scope.on(), () => {
    e.scope.off(), Yn(t);
  };
}, Is = () => {
  te && te.scope.off(), Yn(null);
}, na = /* @__PURE__ */ rt("slot,component");
function $i(e, { isNativeTag: t }) {
  (na(e) || t(e)) && E(
    "Do not use built-in or reserved HTML elements as component id: " + e
  );
}
function fo(e) {
  return e.vnode.shapeFlag & 4;
}
let pn = !1;
function ia(e, t = !1, n = !1) {
  t && dn(t);
  const { props: i, children: s } = e.vnode, r = fo(e);
  Cc(e, i, r, t), Ic(e, s, n || t);
  const o = r ? sa(e, t) : void 0;
  return t && dn(!1), o;
}
function sa(e, t) {
  const n = e.type;
  if (process.env.NODE_ENV !== "production") {
    if (n.name && $i(n.name, e.appContext.config), n.components) {
      const s = Object.keys(n.components);
      for (let r = 0; r < s.length; r++)
        $i(s[r], e.appContext.config);
    }
    if (n.directives) {
      const s = Object.keys(n.directives);
      for (let r = 0; r < s.length; r++)
        Pr(s[r]);
    }
    n.compilerOptions && ra() && E(
      '"compilerOptions" is only supported when using a build of Vue that includes the runtime compiler. Since you are using a runtime-only build, the options should be passed via your build tool config instead.'
    );
  }
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Br), process.env.NODE_ENV !== "production" && uc(e);
  const { setup: i } = n;
  if (i) {
    De();
    const s = e.setupContext = i.length > 1 ? la(e) : null, r = bn(e), o = Pt(
      i,
      e,
      0,
      [
        process.env.NODE_ENV !== "production" ? /* @__PURE__ */ We(e.props) : e.props,
        s
      ]
    ), l = ji(o);
    if (we(), r(), (l || e.sp) && !tn(e) && Hr(e), l) {
      if (o.then(Is, Is), t)
        return o.then((c) => {
          dn(!0);
          try {
            js(e, c, t);
          } finally {
            dn(!1);
          }
        }).catch((c) => {
          gn(c, e, 0, void 0, !0), e.ssrRender = (p, d) => d("<!---->");
        });
      if (e.asyncDep = o, process.env.NODE_ENV !== "production" && !e.suspense) {
        const c = _n(e, n);
        E(
          `Component <${c}>: setup function returned a promise, but no <Suspense> boundary was found in the parent component tree. A component with async setup() must be nested in a <Suspense> in order to be rendered.`
        );
      }
    } else
      js(e, o, t);
  } else
    po(e, t);
}
function js(e, t, n) {
  F(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : H(t) ? (process.env.NODE_ENV !== "production" && si(t) && E(
    "setup() should not return VNodes directly - return a render function instead."
  ), process.env.NODE_ENV !== "production" && (e.devtoolsRawSetupState = t), e.setupState = xr(t), process.env.NODE_ENV !== "production" && fc(e)) : process.env.NODE_ENV !== "production" && t !== void 0 && E(
    `setup() should return an object. Received: ${t === null ? "null" : typeof t}`
  ), po(e, n);
}
const ra = () => !0;
function po(e, t, n) {
  const i = e.type;
  e.render || (e.render = i.render || ne);
  {
    const s = bn(e);
    De();
    try {
      pc(e);
    } finally {
      we(), s();
    }
  }
  process.env.NODE_ENV !== "production" && !i.render && e.render === ne && !t && (i.template ? E(
    'Component provided template option but runtime compilation is not supported in this build of Vue. Configure your bundler to alias "vue" to "vue/dist/vue.esm-bundler.js".'
  ) : E("Component is missing template or render function: ", i));
}
const Mi = /* @__PURE__ */ Symbol(), Ls = process.env.NODE_ENV !== "production" ? {
  get(e, t) {
    return Gn(), ie(e, "get", ""), t === Mi ? e : e[t];
  },
  set() {
    return E("setupContext.attrs is readonly."), !1;
  },
  deleteProperty() {
    return E("setupContext.attrs is readonly."), !1;
  }
} : {
  get(e, t) {
    return ie(e, "get", ""), t === Mi ? e : e[t];
  }
};
function oa(e) {
  return new Proxy(e.slots, {
    get(t, n) {
      return ie(e, "get", "$slots"), t[n];
    }
  });
}
function la(e) {
  const t = (n) => {
    if (process.env.NODE_ENV !== "production" && (e.exposed && E("expose() should be called only once per setup()."), n != null)) {
      let i = typeof n;
      i === "object" && (T(n) ? i = "array" : /* @__PURE__ */ se(n) && (i = "ref")), i !== "object" && E(
        `expose() should be passed a plain object, received ${i}.`
      );
    }
    e.exposed = n || {};
  };
  if (process.env.NODE_ENV !== "production") {
    let n, i;
    return Object.freeze({
      get attrs() {
        return n || (n = new Proxy(e.attrs, Ls));
      },
      get slots() {
        return i || (i = oa(e));
      },
      get emit() {
        return (s, ...r) => e.emit(s, ...r);
      },
      expose: t
    });
  } else
    return {
      attrs: new Proxy(e.attrs, Ls),
      slots: e.slots,
      emit: e.emit,
      expose: t
    };
}
function ri(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(xr(al(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Ot)
        return Ot[n](e);
    },
    has(t, n) {
      return n in t || n in Ot;
    }
  })) : e.proxy;
}
const ca = /(?:^|[-_])\w/g, aa = (e) => e.replace(ca, (t) => t.toUpperCase()).replace(/[-_]/g, "");
function ns(e, t = !0) {
  return F(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function _n(e, t, n = !1) {
  let i = ns(t);
  if (!i && t.__file) {
    const s = t.__file.match(/([^/\\]+)\.\w+$/);
    s && (i = s[1]);
  }
  if (!i && e) {
    const s = (r) => {
      for (const o in r)
        if (r[o] === t)
          return o;
    };
    i = s(e.components) || e.parent && s(
      e.parent.type.components
    ) || s(e.appContext.components);
  }
  return i ? aa(i) : n ? "App" : "Anonymous";
}
function ho(e) {
  return F(e) && "__vccOpts" in e;
}
const ua = (e, t) => {
  const n = /* @__PURE__ */ pl(e, t, pn);
  if (process.env.NODE_ENV !== "production") {
    const i = uo();
    i && i.appContext.config.warnRecursiveComputed && (n._warnRecursive = !0);
  }
  return n;
};
function fa() {
  if (process.env.NODE_ENV === "production" || typeof window > "u")
    return;
  const e = { style: "color:#3ba776" }, t = { style: "color:#1677ff" }, n = { style: "color:#f5222d" }, i = { style: "color:#eb2f96" }, s = {
    __vue_custom_formatter: !0,
    header(f) {
      if (!H(f))
        return null;
      if (f.__isVue)
        return ["div", e, "VueInstance"];
      if (/* @__PURE__ */ se(f)) {
        De();
        const h = f.value;
        return we(), [
          "div",
          {},
          ["span", e, d(f)],
          "<",
          l(h),
          ">"
        ];
      } else {
        if (/* @__PURE__ */ it(f))
          return [
            "div",
            {},
            ["span", e, /* @__PURE__ */ ve(f) ? "ShallowReactive" : "Reactive"],
            "<",
            l(f),
            `>${/* @__PURE__ */ Me(f) ? " (readonly)" : ""}`
          ];
        if (/* @__PURE__ */ Me(f))
          return [
            "div",
            {},
            ["span", e, /* @__PURE__ */ ve(f) ? "ShallowReadonly" : "Readonly"],
            "<",
            l(f),
            ">"
          ];
      }
      return null;
    },
    hasBody(f) {
      return f && f.__isVue;
    },
    body(f) {
      if (f && f.__isVue)
        return [
          "div",
          {},
          ...r(f.$)
        ];
    }
  };
  function r(f) {
    const h = [];
    f.type.props && f.props && h.push(o("props", /* @__PURE__ */ $(f.props))), f.setupState !== q && h.push(o("setup", f.setupState)), f.data !== q && h.push(o("data", /* @__PURE__ */ $(f.data)));
    const N = c(f, "computed");
    N && h.push(o("computed", N));
    const R = c(f, "inject");
    return R && h.push(o("injected", R)), h.push([
      "div",
      {},
      [
        "span",
        {
          style: i.style + ";opacity:0.66"
        },
        "$ (internal): "
      ],
      ["object", { object: f }]
    ]), h;
  }
  function o(f, h) {
    return h = Z({}, h), Object.keys(h).length ? [
      "div",
      { style: "line-height:1.25em;margin-bottom:0.6em" },
      [
        "div",
        {
          style: "color:#476582"
        },
        f
      ],
      [
        "div",
        {
          style: "padding-left:1.25em"
        },
        ...Object.keys(h).map((N) => [
          "div",
          {},
          ["span", i, N + ": "],
          l(h[N], !1)
        ])
      ]
    ] : ["span", {}];
  }
  function l(f, h = !0) {
    return typeof f == "number" ? ["span", t, f] : typeof f == "string" ? ["span", n, JSON.stringify(f)] : typeof f == "boolean" ? ["span", i, f] : H(f) ? ["object", { object: h ? /* @__PURE__ */ $(f) : f }] : ["span", n, String(f)];
  }
  function c(f, h) {
    const N = f.type;
    if (F(N))
      return;
    const R = {};
    for (const k in f.ctx)
      p(N, k, h) && (R[k] = f.ctx[k]);
    return R;
  }
  function p(f, h, N) {
    const R = f[N];
    if (T(R) && R.includes(h) || H(R) && h in R || f.extends && p(f.extends, h, N) || f.mixins && f.mixins.some((k) => p(k, h, N)))
      return !0;
  }
  function d(f) {
    return /* @__PURE__ */ ve(f) ? "ShallowRef" : f.effect ? "ComputedRef" : "Ref";
  }
  window.devtoolsFormatters ? window.devtoolsFormatters.push(s) : window.devtoolsFormatters = [s];
}
const Hs = "3.5.46", st = process.env.NODE_ENV !== "production" ? E : ne;
process.env.NODE_ENV;
process.env.NODE_ENV;
/**
* @vue/runtime-dom v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Pi;
const Us = typeof window < "u" && window.trustedTypes;
if (Us)
  try {
    Pi = /* @__PURE__ */ Us.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch (e) {
    process.env.NODE_ENV !== "production" && st(`Error creating trusted types policy: ${e}`);
  }
const mo = Pi ? (e) => Pi.createHTML(e) : (e) => e, da = "http://www.w3.org/2000/svg", pa = "http://www.w3.org/1998/Math/MathML", Xe = typeof document < "u" ? document : null, Bs = Xe && /* @__PURE__ */ Xe.createElement("template"), ha = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, i) => {
    const s = t === "svg" ? Xe.createElementNS(da, e) : t === "mathml" ? Xe.createElementNS(pa, e) : n ? Xe.createElement(e, { is: n }) : Xe.createElement(e);
    return e === "select" && i && i.multiple != null && s.setAttribute("multiple", i.multiple), s;
  },
  createText: (e) => Xe.createTextNode(e),
  createComment: (e) => Xe.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Xe.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, i, s, r) {
    const o = n ? n.previousSibling : t.lastChild;
    if (s && (s === r || s.nextSibling))
      for (; t.insertBefore(s.cloneNode(!0), n), !(s === r || !(s = s.nextSibling)); )
        ;
    else {
      Bs.innerHTML = mo(
        i === "svg" ? `<svg>${e}</svg>` : i === "mathml" ? `<math>${e}</math>` : e
      );
      const l = Bs.content;
      if (i === "svg" || i === "mathml") {
        const c = l.firstChild;
        for (; c.firstChild; )
          l.appendChild(c.firstChild);
        l.removeChild(c);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, ma = /* @__PURE__ */ Symbol("_vtc");
function ga(e, t, n) {
  const i = e[ma];
  i && (t = (t ? [t, ...i] : [...i]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Ks = /* @__PURE__ */ Symbol("_vod"), va = /* @__PURE__ */ Symbol("_vsh"), ya = /* @__PURE__ */ Symbol(process.env.NODE_ENV !== "production" ? "CSS_VAR_TEXT" : "");
process.env.NODE_ENV;
const ba = /(?:^|;)\s*display\s*:/;
function _a(e, t, n) {
  const i = e.style, s = Y(n);
  let r = !1;
  if (n && !s) {
    if (t)
      if (Y(t))
        for (const o of t.split(";")) {
          const l = o.slice(0, o.indexOf(":")).trim();
          n[l] == null && Yt(i, l, "");
        }
      else
        for (const o in t)
          n[o] == null && Yt(i, o, "");
    for (const o in n) {
      o === "display" && (r = !0);
      const l = n[o];
      l != null ? Oa(
        e,
        o,
        !Y(t) && t ? t[o] : void 0,
        l
      ) || Yt(i, o, l) : Yt(i, o, "");
    }
  } else if (s) {
    if (t !== n) {
      const o = i[ya];
      o && (n += ";" + o), i.cssText = n, r = ba.test(n);
    }
  } else t && e.removeAttribute("style");
  Ks in e && ((!s || t !== n) && (e[Ks] = r ? i.display : ""), e[va] && (i.display = "none"));
}
const Ea = /[^\\];\s*$/, Cn = /\s*!important$/;
function Yt(e, t, n) {
  if (T(n))
    n.forEach((i) => Yt(e, t, i));
  else if (n == null && (n = ""), process.env.NODE_ENV !== "production" && Ea.test(n) && st(
    `Unexpected semicolon at the end of '${t}' style value: '${n}'`
  ), t.startsWith("--"))
    Cn.test(n) ? e.setProperty(t, n.replace(Cn, ""), "important") : e.setProperty(t, n);
  else {
    const i = Na(e, t);
    Cn.test(n) ? e.setProperty(
      ft(i),
      n.replace(Cn, ""),
      "important"
    ) : e[i] = n;
  }
}
const Ws = ["Webkit", "Moz", "ms"], yi = {};
function Na(e, t) {
  const n = yi[t];
  if (n)
    return n;
  let i = oe(t);
  if (i !== "filter" && i in e)
    return yi[t] = i;
  i = wt(i);
  for (let s = 0; s < Ws.length; s++) {
    const r = Ws[s] + i;
    if (r in e)
      return yi[t] = r;
  }
  return t;
}
function Oa(e, t, n, i) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Y(i) && n === i;
}
const Gs = "http://www.w3.org/1999/xlink";
function zs(e, t, n, i, s, r = Ho(t)) {
  i && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Gs, t.slice(6, t.length)) : e.setAttributeNS(Gs, t, n) : n == null || r && !rr(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Re(n) ? String(n) : n
  );
}
function qs(e, t, n, i, s) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? mo(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const l = r === "OPTION" ? e.getAttribute("value") || "" : e.value, c = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== c || !("_value" in e)) && (e.value = c), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = rr(n) : n == null && l === "string" ? (n = "", o = !0) : l === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch (l) {
    process.env.NODE_ENV !== "production" && !o && st(
      `Failed setting prop "${t}" on <${r.toLowerCase()}>: value ${n} is invalid.`,
      l
    );
  }
  o && e.removeAttribute(s || t);
}
function Rt(e, t, n, i) {
  e.addEventListener(t, n, i);
}
function Da(e, t, n, i) {
  e.removeEventListener(t, n, i);
}
const Ys = /* @__PURE__ */ Symbol("_vei");
function wa(e, t, n, i, s = null) {
  const r = e[Ys] || (e[Ys] = {}), o = r[t];
  if (i && o)
    o.value = process.env.NODE_ENV !== "production" ? Js(i, t) : i;
  else {
    const [l, c] = Sa(t);
    if (i) {
      const p = r[t] = ka(
        process.env.NODE_ENV !== "production" ? Js(i, t) : i,
        s
      );
      Rt(e, l, p, c);
    } else o && (Da(e, l, o, c), r[t] = void 0);
  }
}
const xa = /(Once|Passive|Capture)$/, Ca = /^on:?(?:Once|Passive|Capture)$/;
function Sa(e) {
  let t, n;
  for (; (n = e.match(xa)) && !Ca.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : ft(e.slice(2)), t];
}
let bi = 0;
const Va = /* @__PURE__ */ Promise.resolve(), Ta = () => bi || (Va.then(() => bi = 0), bi = Date.now());
function ka(e, t) {
  const n = (i) => {
    if (!i._vts)
      i._vts = Date.now();
    else if (i._vts <= n.attached)
      return;
    const s = n.value;
    if (T(s)) {
      const r = i.stopImmediatePropagation;
      i.stopImmediatePropagation = () => {
        r.call(i), i._stopped = !0;
      };
      const o = s.slice(), l = [i];
      for (let c = 0; c < o.length && !i._stopped; c++) {
        const p = o[c];
        p && Pe(
          p,
          t,
          5,
          l
        );
      }
    } else
      Pe(
        s,
        t,
        5,
        [i]
      );
  };
  return n.value = e, n.attached = Ta(), n;
}
function Js(e, t) {
  return F(e) || T(e) ? e : (st(
    `Wrong type passed as event handler to ${t} - did you forget @ or : in front of your prop?
Expected function or array of functions, received type ${typeof e}.`
  ), ne);
}
const Xs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Fa = (e, t, n, i, s, r) => {
  const o = s === "svg";
  t === "class" ? ga(e, i, o) : t === "style" ? _a(e, n, i) : hn(t) ? sn(t) || wa(e, t, n, i, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Aa(e, t, i, o)) ? (qs(e, t, i), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && zs(e, t, i, o, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Ra(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Y(i))) ? qs(e, oe(t), i, r, t) : (t === "true-value" ? e._trueValue = i : t === "false-value" && (e._falseValue = i), zs(e, t, i, o));
};
function Aa(e, t, n, i) {
  if (i)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Xs(t) && F(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return Xs(t) && Y(n) ? !1 : t in e;
}
function Ra(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const i = oe(t);
  return Array.isArray(n) ? n.some((s) => oe(s) === i) : Object.keys(n).some((s) => oe(s) === i);
}
const Zs = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return T(t) ? (n) => Ft(t, n) : t;
};
function $a(e) {
  e.target.composing = !0;
}
function Qs(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Sn = /* @__PURE__ */ Symbol("_assign"), Vn = /* @__PURE__ */ Symbol("_initialValue");
function _i(e, t, n) {
  return t && (e = e.trim()), n && (e = Ui(e)), e;
}
const Tn = {
  created(e, { modifiers: { lazy: t, trim: n, number: i } }, s) {
    e.parentNode && (e.type === "text" ? e[Vn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Vn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Sn] = Zs(s);
    const r = i || s.props && s.props.type === "number";
    Rt(e, t ? "change" : "input", (o) => {
      o.target.composing || e[Sn](_i(e.value, n, r));
    }), (n || r) && Rt(e, "change", () => {
      e.value = _i(e.value, n, r);
    }), t || (Rt(e, "compositionstart", $a), Rt(e, "compositionend", Qs), Rt(e, "change", Qs));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: i } }) {
    const s = t ?? "", r = e[Vn];
    delete e[Vn], r !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== r ? e[Sn](_i(e.value, n, i)) : e.value = s;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: i, trim: s, number: r } }, o) {
    if (e[Sn] = Zs(o), e.composing) return;
    const l = (r || e.type === "number") && !/^0\d/.test(e.value) ? Ui(e.value) : e.value, c = t ?? "";
    if (l === c)
      return;
    const p = e.getRootNode();
    (p instanceof Document || p instanceof ShadowRoot) && p.activeElement === e && e.type !== "range" && (i && t === n || s && e.value.trim() === c) || (e.value = c);
  }
}, Ma = ["ctrl", "shift", "alt", "meta"], Pa = {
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
  exact: (e, t) => Ma.some((n) => e[`${n}Key`] && !t.includes(n))
}, at = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), i = t.join(".");
  return n[i] || (n[i] = (s, ...r) => {
    for (let o = 0; o < t.length; o++) {
      const l = Pa[t[o]];
      if (l && l(s, t)) return;
    }
    return e(s, ...r);
  });
}, Ia = /* @__PURE__ */ Z({ patchProp: Fa }, ha);
let er;
function ja() {
  return er || (er = Hc(Ia));
}
const go = (...e) => {
  const t = ja().createApp(...e);
  process.env.NODE_ENV !== "production" && (Ha(t), Ua(t));
  const { mount: n } = t;
  return t.mount = (i) => {
    const s = Ba(i);
    if (!s) return;
    const r = t._component;
    !F(r) && !r.render && !r.template && (r.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const o = n(s, !1, La(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), o;
  }, t;
};
function La(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Ha(e) {
  Object.defineProperty(e.config, "isNativeTag", {
    value: (t) => Po(t) || Io(t) || jo(t),
    writable: !1
  });
}
function Ua(e) {
  {
    const t = e.config.isCustomElement;
    Object.defineProperty(e.config, "isCustomElement", {
      get() {
        return t;
      },
      set() {
        st(
          "The `isCustomElement` config option is deprecated. Use `compilerOptions.isCustomElement` instead."
        );
      }
    });
    const n = e.config.compilerOptions, i = 'The `compilerOptions` config option is only respected when using a build of Vue.js that includes the runtime compiler (aka "full build"). Since you are using the runtime-only build, `compilerOptions` must be passed to `@vue/compiler-dom` in the build setup instead.\n- For vue-loader: pass it via vue-loader\'s `compilerOptions` loader option.\n- For vue-cli: see https://cli.vuejs.org/guide/webpack.html#modifying-options-of-a-loader\n- For vite: pass it via @vitejs/plugin-vue options. See https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue#example-for-passing-options-to-vuecompiler-sfc';
    Object.defineProperty(e.config, "compilerOptions", {
      get() {
        return st(i), n;
      },
      set() {
        st(i);
      }
    });
  }
}
function Ba(e) {
  if (Y(e)) {
    const t = document.querySelector(e);
    return process.env.NODE_ENV !== "production" && !t && st(
      `Failed to mount app: mount target selector "${e}" returned null.`
    ), t;
  }
  return process.env.NODE_ENV !== "production" && window.ShadowRoot && e instanceof window.ShadowRoot && e.mode === "closed" && st(
    'mounting on a ShadowRoot with `{mode: "closed"}` may lead to unpredictable bugs'
  ), e;
}
/**
* vue v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Ka() {
  fa();
}
process.env.NODE_ENV !== "production" && Ka();
const kt = {
  BOOST: "boost",
  SETBACK: "setback",
  ABILITY: "ability",
  DIFFICULTY: "difficulty",
  PROFICIENCY: "proficiency",
  CHALLENGE: "challenge"
}, Wa = {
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
class tr {
  constructor(t, n, i) {
    ht(this, "skillName");
    ht(this, "baseDice");
    ht(this, "additionalDice");
    this.skillName = t, this.baseDice = {
      ability: n,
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
      boost: this._rollDiceType(kt.BOOST, this.additionalDice.boost),
      setback: this._rollDiceType(kt.SETBACK, this.additionalDice.setback),
      ability: this._rollDiceType(kt.ABILITY, this.baseDice.ability),
      difficulty: this._rollDiceType(kt.DIFFICULTY, this.additionalDice.difficulty),
      proficiency: this._rollDiceType(kt.PROFICIENCY, this.baseDice.proficiency),
      challenge: this._rollDiceType(kt.CHALLENGE, this.additionalDice.challenge)
    };
    return this._processResults(t);
  }
  _rollDiceType(t, n) {
    const i = [], s = Wa[t];
    for (let r = 0; r < n; r++) {
      const o = Math.floor(Math.random() * s.length);
      i.push({ ...s[o], faceIndex: o + 1 });
    }
    return i;
  }
  _processResults(t) {
    let n = 0, i = 0, s = 0, r = 0, o = 0, l = 0;
    for (const h of t.boost)
      n += h.success || 0, s += h.advantage || 0, o += h.triumph || 0;
    for (const h of t.ability)
      n += h.success || 0, s += h.advantage || 0;
    for (const h of t.proficiency)
      n += h.success || 0, s += h.advantage || 0, o += h.triumph || 0;
    for (const h of t.setback)
      i += h.failure || 0, r += h.threat || 0;
    for (const h of t.difficulty)
      i += h.failure || 0, r += h.threat || 0;
    for (const h of t.challenge)
      i += h.failure || 0, r += h.threat || 0, l += h.despair || 0;
    const c = Math.max(0, n - i), p = Math.max(0, s - r), d = Math.max(0, r - s), f = Math.max(0, i - n);
    return {
      rolls: t,
      summary: {
        success: c,
        failure: f,
        advantage: p,
        threat: d,
        triumph: o,
        despair: l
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
const is = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, s] of t)
    n[i] = s;
  return n;
}, Ga = {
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
}, za = { class: "dice-roller-dialog" }, qa = { class: "dice-configuration" }, Ya = { class: "base-dice" }, Ja = { class: "dice-row" }, Xa = { class: "dice-group" }, Za = { class: "dice-display proficiency-display" }, Qa = { class: "dice-count" }, eu = { class: "dice-group" }, tu = { class: "dice-display ability-display" }, nu = { class: "dice-count" }, iu = { class: "additional-dice" }, su = { class: "dice-row" }, ru = { class: "dice-modifier" }, ou = { class: "dice-input-group" }, lu = { class: "dice-modifier" }, cu = { class: "dice-input-group" }, au = { class: "dice-row" }, uu = { class: "dice-modifier" }, fu = { class: "dice-input-group" }, du = { class: "dice-modifier" }, pu = { class: "dice-input-group" }, hu = { class: "dice-actions" };
function mu(e, t, n, i, s, r) {
  return K(), W("div", za, [
    m("h2", null, Te(n.skillName), 1),
    m("div", qa, [
      m("div", Ya, [
        t[15] || (t[15] = m("h3", null, "Base Dice Pool", -1)),
        m("div", Ja, [
          m("div", Xa, [
            t[13] || (t[13] = m("label", null, "Proficiency Dice", -1)),
            m("div", Za, [
              (K(!0), W(J, null, be(n.proficiencyDice, (o) => (K(), W("div", {
                key: `prof-${o}`,
                class: "die-icon",
                style: { color: "#ffff00" }
              }, " l "))), 128))
            ]),
            m("span", Qa, Te(n.proficiencyDice) + "d12", 1)
          ]),
          m("div", eu, [
            t[14] || (t[14] = m("label", null, "Ability Dice", -1)),
            m("div", tu, [
              (K(!0), W(J, null, be(n.abilityDice, (o) => (K(), W("div", {
                key: `abil-${o}`,
                class: "die-icon",
                style: { color: "#41ad48" }
              }, " k "))), 128))
            ]),
            m("span", nu, Te(n.abilityDice) + "d8", 1)
          ])
        ])
      ]),
      m("div", iu, [
        t[24] || (t[24] = m("h3", null, "Additional Dice", -1)),
        m("div", su, [
          m("div", ru, [
            t[16] || (t[16] = m("label", null, "Boost Dice", -1)),
            m("div", ou, [
              m("button", {
                class: "dice-btn minus",
                onClick: t[0] || (t[0] = at((o) => r.decrementDice("boost"), ["prevent"]))
              }, "−"),
              xn(m("input", {
                "onUpdate:modelValue": t[1] || (t[1] = (o) => s.additionalDice.boost = o),
                type: "number",
                class: "dice-input",
                min: "0"
              }, null, 512), [
                [
                  Tn,
                  s.additionalDice.boost,
                  void 0,
                  { number: !0 }
                ]
              ]),
              m("button", {
                class: "dice-btn plus",
                onClick: t[2] || (t[2] = at((o) => r.incrementDice("boost"), ["prevent"]))
              }, "+")
            ]),
            t[17] || (t[17] = m("span", { class: "dice-info" }, "d6 (Blue)", -1))
          ]),
          m("div", lu, [
            t[18] || (t[18] = m("label", null, "Setback Dice", -1)),
            m("div", cu, [
              m("button", {
                class: "dice-btn minus",
                onClick: t[3] || (t[3] = at((o) => r.decrementDice("setback"), ["prevent"]))
              }, "−"),
              xn(m("input", {
                "onUpdate:modelValue": t[4] || (t[4] = (o) => s.additionalDice.setback = o),
                type: "number",
                class: "dice-input",
                min: "0"
              }, null, 512), [
                [
                  Tn,
                  s.additionalDice.setback,
                  void 0,
                  { number: !0 }
                ]
              ]),
              m("button", {
                class: "dice-btn plus",
                onClick: t[5] || (t[5] = at((o) => r.incrementDice("setback"), ["prevent"]))
              }, "+")
            ]),
            t[19] || (t[19] = m("span", { class: "dice-info" }, "d6 (Black)", -1))
          ])
        ]),
        m("div", au, [
          m("div", uu, [
            t[20] || (t[20] = m("label", null, "Difficulty Dice", -1)),
            m("div", fu, [
              m("button", {
                class: "dice-btn minus",
                onClick: t[6] || (t[6] = at((o) => r.decrementDice("difficulty"), ["prevent"]))
              }, "−"),
              xn(m("input", {
                "onUpdate:modelValue": t[7] || (t[7] = (o) => s.additionalDice.difficulty = o),
                type: "number",
                class: "dice-input",
                min: "0"
              }, null, 512), [
                [
                  Tn,
                  s.additionalDice.difficulty,
                  void 0,
                  { number: !0 }
                ]
              ]),
              m("button", {
                class: "dice-btn plus",
                onClick: t[8] || (t[8] = at((o) => r.incrementDice("difficulty"), ["prevent"]))
              }, "+")
            ]),
            t[21] || (t[21] = m("span", { class: "dice-info" }, "d8 (Purple)", -1))
          ]),
          m("div", du, [
            t[22] || (t[22] = m("label", null, "Challenge Dice", -1)),
            m("div", pu, [
              m("button", {
                class: "dice-btn minus",
                onClick: t[9] || (t[9] = at((o) => r.decrementDice("challenge"), ["prevent"]))
              }, "−"),
              xn(m("input", {
                "onUpdate:modelValue": t[10] || (t[10] = (o) => s.additionalDice.challenge = o),
                type: "number",
                class: "dice-input",
                min: "0"
              }, null, 512), [
                [
                  Tn,
                  s.additionalDice.challenge,
                  void 0,
                  { number: !0 }
                ]
              ]),
              m("button", {
                class: "dice-btn plus",
                onClick: t[11] || (t[11] = at((o) => r.incrementDice("challenge"), ["prevent"]))
              }, "+")
            ]),
            t[23] || (t[23] = m("span", { class: "dice-info" }, "d12 (Dark Red)", -1))
          ])
        ])
      ])
    ]),
    m("div", hu, [
      m("button", {
        class: "btn btn-primary",
        onClick: t[12] || (t[12] = (...o) => r.rollDice && r.rollDice(...o))
      }, "Roll Dice")
    ])
  ]);
}
const gu = /* @__PURE__ */ is(Ga, [["render", mu], ["__scopeId", "data-v-1a49c3a1"]]);
class vu extends Dialog {
  constructor(n, i, s) {
    const r = new tr(n, i, s), o = {
      close: {
        icon: '<i class="fas fa-times"></i>',
        label: "Close",
        callback: () => {
        }
      }
    };
    super(
      {
        title: `Roll ${n}`,
        content: '<div id="dice-roller-mount"></div>',
        buttons: o,
        default: "close"
      },
      {
        width: 500,
        height: "auto",
        classes: ["genesys", "dice-roller-dialog"]
      }
    );
    ht(this, "diceRoller");
    ht(this, "vueApp", null);
    this.diceRoller = r;
  }
  activateListeners(n) {
    super.activateListeners(n);
    const s = (n[0] || n).querySelector("#dice-roller-mount");
    s && (this.vueApp = go({
      components: { DiceRollerDialogComponent: gu },
      template: `<DiceRollerDialogComponent
        :skill-name="skillName"
        :proficiency-dice="proficiencyDice"
        :ability-dice="abilityDice"
        @roll="handleRoll"
      />`,
      data() {
        return {
          skillName: this.diceRoller.skillName,
          proficiencyDice: this.diceRoller.proficiencyDice,
          abilityDice: this.diceRoller.abilityDice
        };
      },
      methods: {
        handleRoll: this._onRollDice.bind(this)
      }
    }), this.vueApp.mount(s));
  }
  close(n = {}) {
    return this.vueApp && (this.vueApp.unmount(), this.vueApp = null), super.close(n);
  }
  _onRollDice(n) {
    const { additionalDice: i } = n;
    this.diceRoller.additionalDice = i;
    const s = this.diceRoller.rollDice();
    this._postResultsToChat(s), this.close();
  }
  _postResultsToChat(n) {
    const i = n.summary, s = n.rolls;
    let r = `<div class="genesys-roll-result">
      <h3>${this.diceRoller.skillName} Roll</h3>

      <div class="dice-rolls-summary">`;
    const o = ["proficiency", "ability", "boost", "challenge", "difficulty", "setback"];
    for (const l of o) {
      const c = s[l];
      if (c.length === 0) continue;
      const d = tr.getDiceVisuals()[l];
      let f = "";
      for (let h = 0; h < c.length; h++)
        f += `<span style="font-family: Genesys; font-size: 16px; color: ${d.color}; margin-right: 4px;">${d.symbol}</span>`;
      r += `<div class="dice-type-group" style="margin: 8px 0;">
        <div style="color: #000000; margin-bottom: 4px;">
          <strong>${d.label}:</strong> ${f}
        </div>
        <div style="font-family: Genesys; font-size: 16px; color: #000000; letter-spacing: 2px;">`;
      for (const h of c) {
        if (h.blank)
          r += "−";
        else {
          if (h.success)
            for (let N = 0; N < h.success; N++)
              r += '<span style="color: #41ad48;">s</span>';
          if (h.failure)
            for (let N = 0; N < h.failure; N++)
              r += '<span style="color: #ef4444;">f</span>';
          if (h.advantage)
            for (let N = 0; N < h.advantage; N++)
              r += '<span style="color: #3b82f6;">a</span>';
          if (h.threat)
            for (let N = 0; N < h.threat; N++)
              r += '<span style="color: #f97316;">h</span>';
          h.triumph && (r += '<span style="color: #d4af37;">t</span>'), h.despair && (r += '<span style="color: #991b1b;">d</span>');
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
const yu = {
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
      const n = t.target.type === "checkbox" ? t.target.checked : t.target.type === "number" ? parseInt(t.target.value, 10) || 0 : t.target.value;
      this.$emit("update-field", { fieldPath: e, value: n });
    },
    toggleRank(e, t, n = null) {
      const s = `system.skills.${n || this.category}.${e}.rank`;
      this.$emit("update-field", { fieldPath: s, value: t + 1, isRankToggle: !0 });
    },
    substring(e, t, n) {
      return e.substring(t, n);
    }
  }
}, bu = { class: "skills-table" }, _u = { class: "skill-table" }, Eu = { class: "skill-name" }, Nu = { class: "skill-name" }, Ou = ["onClick"], Du = ["value", "data-skill-path", "onChange"], wu = { class: "skill-char" }, xu = ["onChange"], Cu = ["value", "selected"], Su = ["title"], Vu = { class: "skill-dice" }, Tu = { class: "dice-pool" }, ku = { class: "skill-career" }, Fu = ["checked", "onChange"], Au = { class: "skill-rank" }, Ru = ["onClick"], $u = { class: "skill-name" }, Mu = ["value", "onChange"], Pu = { class: "skill-char" }, Iu = ["onChange"], ju = ["value", "selected"], Lu = { class: "skill-dice" }, Hu = { class: "dice-pool" }, Uu = { class: "skill-career" }, Bu = ["checked", "onChange"], Ku = { class: "skill-rank" }, Wu = ["onClick"];
function Gu(e, t, n, i, s, r) {
  return K(), W("div", bu, [
    m("h3", null, Te(n.title), 1),
    m("table", _u, [
      m("thead", null, [
        m("tr", null, [
          m("th", Eu, Te(n.isCustomKnowledge ? "Skill Name" : "Skill"), 1),
          t[0] || (t[0] = m("th", { class: "skill-char" }, "Char", -1)),
          t[1] || (t[1] = m("th", { class: "skill-dice" }, "Dice Pool", -1)),
          t[2] || (t[2] = m("th", { class: "skill-career" }, "Career?", -1)),
          t[3] || (t[3] = m("th", { class: "skill-rank" }, "Rank", -1))
        ])
      ]),
      m("tbody", null, [
        (K(!0), W(J, null, be(n.skills, (o, l) => (K(), W("tr", {
          key: l,
          class: "skill-row"
        }, [
          m("td", Nu, [
            !n.isCustom && !n.isCustomKnowledge ? (K(), W("span", {
              key: 0,
              class: "skill-name-clickable",
              onClick: (c) => r.openDiceRoller(o, l)
            }, Te(o.name), 9, Ou)) : (K(), W("input", {
              key: 1,
              type: "text",
              class: "skill-name-input",
              value: o.name,
              "data-skill-path": `system.skills.${n.category}.${l}.name`,
              onChange: (c) => r.emitUpdateField(`system.skills.${n.category}.${l}.name`, c),
              placeholder: "Enter skill name..."
            }, null, 40, Du))
          ]),
          m("td", wu, [
            n.isCustom || n.isCustomKnowledge ? (K(), W("select", {
              key: 0,
              class: "skill-characteristic-select",
              onChange: (c) => r.emitUpdateField(`system.skills.${n.category}.${l}.characteristic`, c)
            }, [
              (K(!0), W(J, null, be(n.characteristics, (c) => (K(), W("option", {
                key: c,
                value: c,
                selected: o.characteristic === c
              }, Te(r.substring(c, 0, 3)), 9, Cu))), 128))
            ], 40, xu)) : (K(), W("span", {
              key: 1,
              title: o.characteristic
            }, Te(r.substring(o.characteristic, 0, 3)), 9, Su))
          ]),
          m("td", Vu, [
            m("div", Tu, [
              (K(!0), W(J, null, be(o.proficiencyDice, (c) => (K(), W("div", {
                key: `prof-${c}`,
                class: "die proficiency-die",
                title: "Proficiency"
              }, " ⬢ "))), 128)),
              (K(!0), W(J, null, be(o.abilityDice, (c) => (K(), W("div", {
                key: `abil-${c}`,
                class: "die ability-die",
                title: "Ability"
              }, " ◆ "))), 128))
            ])
          ]),
          m("td", ku, [
            m("input", {
              type: "checkbox",
              class: "skill-career-checkbox",
              checked: o.career,
              onChange: (c) => r.emitUpdateField(`system.skills.${n.category}.${l}.career`, c)
            }, null, 40, Fu)
          ]),
          m("td", Au, [
            (K(), W(J, null, be(5, (c) => m("div", {
              key: c,
              class: rn(["skill-rank-box", { marked: c <= o.rank }]),
              onClick: (p) => r.toggleRank(l, c - 1)
            }, null, 10, Ru)), 64))
          ])
        ]))), 128)),
        (K(!0), W(J, null, be(n.customSkills, (o, l) => (K(), W("tr", {
          key: `custom-${l}`,
          class: "skill-row"
        }, [
          m("td", $u, [
            m("input", {
              type: "text",
              class: "skill-name-input",
              value: o.name,
              onChange: (c) => r.emitUpdateField(`system.skills.${n.customCategory}.${l}.name`, c),
              placeholder: "Enter skill name..."
            }, null, 40, Mu)
          ]),
          m("td", Pu, [
            m("select", {
              class: "skill-characteristic-select",
              onChange: (c) => r.emitUpdateField(
                `system.skills.${n.customCategory}.${l}.characteristic`,
                c
              )
            }, [
              (K(!0), W(J, null, be(n.characteristics, (c) => (K(), W("option", {
                key: c,
                value: c,
                selected: o.characteristic === c
              }, Te(r.substring(c, 0, 3)), 9, ju))), 128))
            ], 40, Iu)
          ]),
          m("td", Lu, [
            m("div", Hu, [
              (K(!0), W(J, null, be(o.proficiencyDice, (c) => (K(), W("div", {
                key: `prof-${c}`,
                class: "die proficiency-die",
                title: "Proficiency"
              }, " ⬢ "))), 128)),
              (K(!0), W(J, null, be(o.abilityDice, (c) => (K(), W("div", {
                key: `abil-${c}`,
                class: "die ability-die",
                title: "Ability"
              }, " ◆ "))), 128))
            ])
          ]),
          m("td", Uu, [
            m("input", {
              type: "checkbox",
              class: "skill-career-checkbox",
              checked: o.career,
              onChange: (c) => r.emitUpdateField(`system.skills.${n.customCategory}.${l}.career`, c)
            }, null, 40, Bu)
          ]),
          m("td", Ku, [
            (K(), W(J, null, be(5, (c) => m("div", {
              key: c,
              class: rn(["skill-rank-box", { marked: c <= o.rank }]),
              onClick: (p) => r.toggleRank(l, c - 1, n.customCategory)
            }, null, 10, Wu)), 64))
          ])
        ]))), 128))
      ])
    ])
  ]);
}
const zu = /* @__PURE__ */ is(yu, [["render", Gu], ["__scopeId", "data-v-f888b907"]]), qu = {
  name: "CharacterSheet",
  components: {
    SkillTable: zu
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
      const n = t.target.type === "number" ? parseInt(t.target.value, 10) || 0 : t.target.value;
      this.$emit("update-field", { fieldPath: e, value: n });
    },
    capitalizeFirst(e) {
      return e.charAt(0).toUpperCase() + e.slice(1);
    },
    calculateAllDicePools() {
      const e = {}, t = this.system;
      return Object.entries(t.skills || {}).forEach(([n, i]) => {
        e[n] = {}, Object.entries(i).forEach(([s, r]) => {
          const o = t.characteristics[r.characteristic] || 0, l = r.rank || 0, c = Math.max(o, l), p = Math.min(o, l), d = c - p;
          e[n][s] = {
            ...r,
            charValue: o,
            totalDice: c,
            proficiencyDice: p,
            abilityDice: d
          };
        });
      }), e;
    },
    openDiceRoller(e) {
      this.$emit("open-roller", e);
    }
  }
}, Yu = {
  class: "genesys-character-sheet",
  autocomplete: "off"
}, Ju = { class: "sheet-header" }, Xu = { class: "header-row" }, Zu = { class: "form-group" }, Qu = ["value"], ef = { class: "form-group" }, tf = ["value"], nf = { class: "form-group" }, sf = ["value"], rf = { class: "form-group" }, of = ["value"], lf = { class: "sheet-body" }, cf = { class: "stats-row" }, af = { class: "stat-box" }, uf = ["value"], ff = { class: "stat-box" }, df = { class: "stat-pair" }, pf = { class: "stat-input" }, hf = ["value"], mf = { class: "stat-input" }, gf = ["value"], vf = { class: "stat-box" }, yf = { class: "stat-pair" }, bf = { class: "stat-input" }, _f = ["value"], Ef = { class: "stat-input" }, Nf = ["value"], Of = { class: "stat-box" }, Df = { class: "stat-pair" }, wf = { class: "stat-input" }, xf = ["value"], Cf = { class: "stat-input" }, Sf = ["value"], Vf = { class: "characteristics-section" }, Tf = { class: "characteristics-grid" }, kf = ["for"], Ff = ["id", "name", "value", "onChange"], Af = { class: "skills-section" }, Rf = { class: "skills-columns" }, $f = { class: "skills-column" }, Mf = { class: "skills-column" };
function Pf(e, t, n, i, s, r) {
  const o = sc("SkillTable");
  return K(), W("form", Yu, [
    m("div", Ju, [
      m("div", Xu, [
        m("div", Zu, [
          t[11] || (t[11] = m("label", { for: "name" }, "Character Name", -1)),
          m("input", {
            type: "text",
            id: "name",
            name: "name",
            value: n.actor.name,
            onChange: t[0] || (t[0] = (l) => r.updateField("name", l))
          }, null, 40, Qu)
        ]),
        m("div", ef, [
          t[12] || (t[12] = m("label", { for: "species" }, "Species/Archetype", -1)),
          m("input", {
            type: "text",
            id: "species",
            name: "system.species",
            value: r.system.species,
            onChange: t[1] || (t[1] = (l) => r.updateField("system.species", l))
          }, null, 40, tf)
        ]),
        m("div", nf, [
          t[13] || (t[13] = m("label", { for: "career" }, "Career", -1)),
          m("input", {
            type: "text",
            id: "career",
            name: "system.career",
            value: r.system.career,
            onChange: t[2] || (t[2] = (l) => r.updateField("system.career", l))
          }, null, 40, sf)
        ]),
        m("div", rf, [
          t[14] || (t[14] = m("label", { for: "player" }, "Player", -1)),
          m("input", {
            type: "text",
            id: "player",
            name: "system.player",
            value: r.system.player,
            onChange: t[3] || (t[3] = (l) => r.updateField("system.player", l))
          }, null, 40, of)
        ])
      ])
    ]),
    m("div", lf, [
      m("div", cf, [
        m("div", af, [
          t[15] || (t[15] = m("h3", null, "Soak Value", -1)),
          m("input", {
            type: "number",
            name: "system.soakValue",
            value: r.system.soakValue,
            onChange: t[4] || (t[4] = (l) => r.updateField("system.soakValue", l)),
            min: "0"
          }, null, 40, uf)
        ]),
        m("div", ff, [
          t[18] || (t[18] = m("h3", null, "Wounds", -1)),
          m("div", df, [
            m("div", pf, [
              t[16] || (t[16] = m("label", { for: "wounds-threshold" }, "Threshold", -1)),
              m("input", {
                type: "number",
                id: "wounds-threshold",
                name: "system.wounds.threshold",
                value: r.system.wounds.threshold,
                onChange: t[5] || (t[5] = (l) => r.updateField("system.wounds.threshold", l)),
                min: "0"
              }, null, 40, hf)
            ]),
            m("div", mf, [
              t[17] || (t[17] = m("label", { for: "wounds-current" }, "Current", -1)),
              m("input", {
                type: "number",
                id: "wounds-current",
                name: "system.wounds.current",
                value: r.system.wounds.current,
                onChange: t[6] || (t[6] = (l) => r.updateField("system.wounds.current", l)),
                min: "0"
              }, null, 40, gf)
            ])
          ])
        ]),
        m("div", vf, [
          t[21] || (t[21] = m("h3", null, "Strain", -1)),
          m("div", yf, [
            m("div", bf, [
              t[19] || (t[19] = m("label", { for: "strain-threshold" }, "Threshold", -1)),
              m("input", {
                type: "number",
                id: "strain-threshold",
                name: "system.strain.threshold",
                value: r.system.strain.threshold,
                onChange: t[7] || (t[7] = (l) => r.updateField("system.strain.threshold", l)),
                min: "0"
              }, null, 40, _f)
            ]),
            m("div", Ef, [
              t[20] || (t[20] = m("label", { for: "strain-current" }, "Current", -1)),
              m("input", {
                type: "number",
                id: "strain-current",
                name: "system.strain.current",
                value: r.system.strain.current,
                onChange: t[8] || (t[8] = (l) => r.updateField("system.strain.current", l)),
                min: "0"
              }, null, 40, Nf)
            ])
          ])
        ]),
        m("div", Of, [
          t[24] || (t[24] = m("h3", null, "Defense", -1)),
          m("div", Df, [
            m("div", wf, [
              t[22] || (t[22] = m("label", { for: "defense-ranged" }, "Ranged", -1)),
              m("input", {
                type: "number",
                id: "defense-ranged",
                name: "system.defense.ranged",
                value: r.system.defense.ranged,
                onChange: t[9] || (t[9] = (l) => r.updateField("system.defense.ranged", l)),
                min: "0"
              }, null, 40, xf)
            ]),
            m("div", Cf, [
              t[23] || (t[23] = m("label", { for: "defense-melee" }, "Melee", -1)),
              m("input", {
                type: "number",
                id: "defense-melee",
                name: "system.defense.melee",
                value: r.system.defense.melee,
                onChange: t[10] || (t[10] = (l) => r.updateField("system.defense.melee", l)),
                min: "0"
              }, null, 40, Sf)
            ])
          ])
        ])
      ]),
      m("div", Vf, [
        t[25] || (t[25] = m("h2", null, "Characteristics", -1)),
        m("div", Tf, [
          (K(!0), W(J, null, be(s.characteristics, (l) => (K(), W("div", {
            key: l,
            class: "characteristic"
          }, [
            m("label", { for: l }, Te(r.capitalizeFirst(l)), 9, kf),
            m("input", {
              type: "number",
              id: l,
              name: `system.characteristics.${l}`,
              value: r.system.characteristics[l],
              onChange: (c) => r.updateField(`system.characteristics.${l}`, c),
              min: "1",
              max: "5"
            }, null, 40, Ff)
          ]))), 128))
        ])
      ]),
      m("div", Af, [
        t[26] || (t[26] = m("h2", null, "Skills", -1)),
        m("div", Rf, [
          m("div", $f, [
            _e(o, {
              title: "General Skills",
              skills: r.skillsWithDice.general,
              category: "general",
              characteristics: s.characteristics,
              onOpenRoller: r.openDiceRoller,
              onUpdateField: r.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"]),
            _e(o, {
              title: "Magic Skills",
              skills: r.skillsWithDice.magic,
              category: "magic",
              characteristics: s.characteristics,
              onOpenRoller: r.openDiceRoller,
              onUpdateField: r.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"])
          ]),
          m("div", Mf, [
            _e(o, {
              title: "Combat Skills",
              skills: r.skillsWithDice.combat,
              category: "combat",
              characteristics: s.characteristics,
              onOpenRoller: r.openDiceRoller,
              onUpdateField: r.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"]),
            _e(o, {
              title: "Social Skills",
              skills: r.skillsWithDice.social,
              category: "social",
              characteristics: s.characteristics,
              onOpenRoller: r.openDiceRoller,
              onUpdateField: r.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"]),
            _e(o, {
              title: "Knowledge Skills",
              skills: r.skillsWithDice.knowledge,
              "custom-skills": r.skillsWithDice.customKnowledge,
              category: "knowledge",
              "custom-category": "customKnowledge",
              "is-custom-knowledge": "",
              characteristics: s.characteristics,
              onOpenRoller: r.openDiceRoller,
              onUpdateField: r.updateField
            }, null, 8, ["skills", "custom-skills", "characteristics", "onOpenRoller", "onUpdateField"]),
            _e(o, {
              title: "Custom Skills",
              skills: r.skillsWithDice.custom,
              category: "custom",
              "is-custom": "",
              characteristics: s.characteristics,
              onOpenRoller: r.openDiceRoller,
              onUpdateField: r.updateField
            }, null, 8, ["skills", "characteristics", "onOpenRoller", "onUpdateField"])
          ])
        ])
      ])
    ])
  ]);
}
const If = /* @__PURE__ */ is(qu, [["render", Pf], ["__scopeId", "data-v-10cb15e0"]]);
class jf extends ActorSheet {
  constructor() {
    super(...arguments);
    ht(this, "vueApp", null);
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
  async getData(n) {
    const i = await super.getData(n);
    return i.system = this.actor.system, i.actor = this.actor, i;
  }
  async render(n = !1, i = {}) {
    return this.vueApp && (this.vueApp.unmount(), this.vueApp = null), super.render(n, i);
  }
  activateListeners(n) {
    super.activateListeners(n);
    const s = (n[0] || n).querySelector("form");
    s && (this.vueApp = go({
      components: { CharacterSheet: If },
      template: '<CharacterSheet :actor="actor" @update-field="handleUpdateField" @open-roller="handleOpenRoller" />',
      data() {
        return {
          actor: this.actor
        };
      },
      methods: {
        handleUpdateField: this.handleUpdateField.bind(this),
        handleOpenRoller: this.handleOpenRoller.bind(this)
      }
    }), this.vueApp.mount(s));
  }
  handleUpdateField(n) {
    const { fieldPath: i, value: s, isRankToggle: r } = n;
    if (r) {
      const o = i.split(".");
      let l = 0;
      if (o.length === 5) {
        const [, , p, d] = o;
        l = this.actor.system.skills[p][d].rank || 0;
      }
      const c = l === s ? Math.max(0, s - 1) : s;
      this.actor.update({ [i]: c });
    } else
      this.actor.update({ [i]: s });
  }
  handleOpenRoller(n) {
    new vu(
      n.skillName,
      n.abilityDice,
      n.proficiencyDice
    ).render(!0);
  }
}
console.log("Genesys | Loading system");
Hooks.once("init", () => {
  console.log("Genesys | Initializing"), CONFIG.Actor.dataModels.player = Do, CONFIG.Actor.typeLabels = {
    player: "Character",
    vehicle: "Vehicle"
  }, Actors.unregisterSheet("core", ActorSheet), Actors.registerSheet("blargh-genesys", jf, {
    types: ["player"],
    makeDefault: !0
  }), Handlebars.registerHelper("substring", function(e, t, n) {
    return e.substring(t, n);
  }), Handlebars.registerHelper("times", function(e, t) {
    let n = "";
    for (let i = 0; i < e; i++)
      n += t.fn(i);
    return n;
  }), Handlebars.registerHelper("range", function(e) {
    return Array.from({ length: e }, (t, n) => n);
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
