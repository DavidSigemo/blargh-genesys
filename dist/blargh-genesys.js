// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (let c of r(i)) !a.call(e, c) && c !== o && (s = n(i, c), t(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => i[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = {
	general: [
		{
			name: "Alchemy",
			characteristic: "intellect"
		},
		{
			name: "Astrocartography",
			characteristic: "intellect"
		},
		{
			name: "Athletics",
			characteristic: "brawn"
		},
		{
			name: "Computers",
			characteristic: "intellect"
		},
		{
			name: "Cool",
			characteristic: "presence"
		},
		{
			name: "Coordination",
			characteristic: "agility"
		},
		{
			name: "Discipline",
			characteristic: "willpower"
		},
		{
			name: "Driving",
			characteristic: "agility"
		},
		{
			name: "Mechanics",
			characteristic: "intellect"
		},
		{
			name: "Medicine",
			characteristic: "intellect"
		},
		{
			name: "Operating",
			characteristic: "intellect"
		},
		{
			name: "Perception",
			characteristic: "cunning"
		},
		{
			name: "Piloting",
			characteristic: "agility"
		},
		{
			name: "Resilience",
			characteristic: "brawn"
		},
		{
			name: "Riding",
			characteristic: "agility"
		},
		{
			name: "Skulduggery",
			characteristic: "cunning"
		},
		{
			name: "Stealth",
			characteristic: "agility"
		},
		{
			name: "Streetwise",
			characteristic: "cunning"
		},
		{
			name: "Survival",
			characteristic: "cunning"
		},
		{
			name: "Vigilance",
			characteristic: "willpower"
		}
	],
	magic: [
		{
			name: "Arcana",
			characteristic: "intellect"
		},
		{
			name: "Divine",
			characteristic: "willpower"
		},
		{
			name: "Primal",
			characteristic: "cunning"
		}
	],
	combat: [
		{
			name: "Brawl",
			characteristic: "brawn"
		},
		{
			name: "Gunnery",
			characteristic: "agility"
		},
		{
			name: "Melee",
			characteristic: "brawn"
		},
		{
			name: "Melee (Light)",
			characteristic: "brawn"
		},
		{
			name: "Melee (Heavy)",
			characteristic: "brawn"
		},
		{
			name: "Ranged",
			characteristic: "agility"
		},
		{
			name: "Ranged (Heavy)",
			characteristic: "agility"
		},
		{
			name: "Ranged (Light)",
			characteristic: "agility"
		}
	],
	social: [
		{
			name: "Charm",
			characteristic: "presence"
		},
		{
			name: "Coercion",
			characteristic: "willpower"
		},
		{
			name: "Deception",
			characteristic: "cunning"
		},
		{
			name: "Leadership",
			characteristic: "presence"
		},
		{
			name: "Negotiation",
			characteristic: "presence"
		}
	],
	knowledge: []
}, u = [{
	name: "Knowledge",
	characteristic: "intellect"
}];
function d() {
	let e = {};
	return Object.values(l).forEach((t) => {
		t.forEach((t) => {
			let n = t.name.toLowerCase().replace(/\s+/g, "-");
			e[n] = t.name;
		});
	}), e;
}
var f = d();
function p(e) {
	return f[e] || e;
}
// src/js/data/character.ts
function m(e) {
	let t = foundry.data.fields, n = {};
	return e.forEach((e) => {
		n[e.name.toLowerCase().replace(/\s+/g, "-")] = new t.SchemaField({
			name: new t.StringField({ initial: e.name }),
			characteristic: new t.StringField({ initial: e.characteristic }),
			rank: new t.NumberField({
				initial: 0,
				min: 0,
				max: 5
			}),
			career: new t.BooleanField({ initial: !1 })
		});
	}), new t.SchemaField(n);
}
function h() {
	return new foundry.data.fields.ObjectField({ initial: {} });
}
function g() {
	let e = foundry.data.fields;
	return new e.ArrayField(new e.SchemaField({
		name: new e.StringField({ initial: "" }),
		tier: new e.NumberField({
			initial: 1,
			min: 1,
			max: 5
		}),
		activation: new e.BooleanField({ initial: !1 }),
		ranked: new e.BooleanField({ initial: !1 }),
		ranks: new e.NumberField({
			initial: 0,
			min: 0
		}),
		rules: new e.StringField({ initial: "" })
	}), { initial: [] });
}
function _(e) {
	let t = foundry.data.fields, n = {};
	return e.forEach((e, t) => {
		let r = `custom-knowledge-${t + 1}`;
		n[r] = {
			name: e.name,
			characteristic: e.characteristic,
			rank: 0,
			career: !1
		};
	}), new t.ObjectField({ initial: n });
}
var v = class extends foundry.abstract.TypeDataModel {
	static defineSchema() {
		let e = foundry.data.fields;
		return {
			species: new e.StringField({ initial: "" }),
			career: new e.StringField({ initial: "" }),
			player: new e.StringField({ initial: "" }),
			soakValue: new e.NumberField({
				initial: 0,
				min: 0
			}),
			wounds: new e.SchemaField({
				threshold: new e.NumberField({
					initial: 0,
					min: 0
				}),
				current: new e.NumberField({
					initial: 0,
					min: 0
				})
			}),
			strain: new e.SchemaField({
				threshold: new e.NumberField({
					initial: 0,
					min: 0
				}),
				current: new e.NumberField({
					initial: 0,
					min: 0
				})
			}),
			defense: new e.SchemaField({
				ranged: new e.NumberField({
					initial: 0,
					min: 0
				}),
				melee: new e.NumberField({
					initial: 0,
					min: 0
				})
			}),
			characteristics: new e.SchemaField({
				brawn: new e.NumberField({
					initial: 2,
					min: 1,
					max: 5
				}),
				agility: new e.NumberField({
					initial: 2,
					min: 1,
					max: 5
				}),
				intellect: new e.NumberField({
					initial: 2,
					min: 1,
					max: 5
				}),
				cunning: new e.NumberField({
					initial: 2,
					min: 1,
					max: 5
				}),
				willpower: new e.NumberField({
					initial: 2,
					min: 1,
					max: 5
				}),
				presence: new e.NumberField({
					initial: 2,
					min: 1,
					max: 5
				})
			}),
			skills: new e.SchemaField({
				general: m(l.general),
				magic: m(l.magic),
				combat: m(l.combat),
				social: m(l.social),
				customKnowledge: _(u),
				custom: h()
			}),
			chosenCareerSkills: new e.ArrayField(new e.StringField({ initial: "" }), { initial: [] }),
			chosenArchetypeSkills: new e.ArrayField(new e.StringField({ initial: "" }), { initial: [] }),
			weapons: new e.ArrayField(new e.SchemaField({
				name: new e.StringField({ initial: "" }),
				skill: new e.StringField({ initial: "" }),
				damage: new e.StringField({ initial: "" }),
				crit: new e.StringField({ initial: "" }),
				range: new e.StringField({ initial: "" }),
				special: new e.StringField({ initial: "" })
			}), { initial: [{
				name: "",
				skill: "",
				damage: "",
				crit: "",
				range: "",
				special: ""
			}] }),
			experience: new e.SchemaField({
				availableXp: new e.NumberField({
					initial: 0,
					min: 0
				}),
				totalXp: new e.NumberField({
					initial: 0,
					min: 0
				})
			}),
			talents: g(),
			biography: new e.SchemaField({
				motivations: new e.SchemaField({
					strength: new e.SchemaField({
						title: new e.StringField({ initial: "" }),
						description: new e.StringField({ initial: "" })
					}),
					flaw: new e.SchemaField({
						title: new e.StringField({ initial: "" }),
						description: new e.StringField({ initial: "" })
					}),
					desire: new e.SchemaField({
						title: new e.StringField({ initial: "" }),
						description: new e.StringField({ initial: "" })
					}),
					fear: new e.SchemaField({
						title: new e.StringField({ initial: "" }),
						description: new e.StringField({ initial: "" })
					})
				}),
				illustration: new e.StringField({ initial: "" }),
				description: new e.SchemaField({
					gender: new e.StringField({ initial: "" }),
					age: new e.StringField({ initial: "" }),
					height: new e.StringField({ initial: "" }),
					build: new e.StringField({ initial: "" }),
					hair: new e.StringField({ initial: "" }),
					eyes: new e.StringField({ initial: "" }),
					notableFeatures: new e.StringField({ initial: "" })
				}),
				archetypeAbilities: new e.StringField({ initial: "" }),
				equipment: new e.SchemaField({
					money: new e.StringField({ initial: "" }),
					weaponsArmor: new e.StringField({ initial: "" }),
					personalGear: new e.StringField({ initial: "" })
				}),
				criticalInjuries: new e.ArrayField(new e.SchemaField({
					severities: new e.ArrayField(new e.NumberField({
						min: 1,
						max: 4
					})),
					result: new e.StringField({ initial: "" })
				}), { initial: [
					{
						severities: [],
						result: ""
					},
					{
						severities: [],
						result: ""
					},
					{
						severities: [],
						result: ""
					},
					{
						severities: [],
						result: ""
					},
					{
						severities: [],
						result: ""
					},
					{
						severities: [],
						result: ""
					},
					{
						severities: [],
						result: ""
					},
					{
						severities: [],
						result: ""
					}
				] })
			})
		};
	}
}, y = class extends foundry.abstract.TypeDataModel {
	static defineSchema() {
		let e = foundry.data.fields;
		return {
			description: new e.StringField({ initial: "" }),
			general: new e.SchemaField({
				handling: new e.NumberField({
					initial: 0,
					min: -4,
					max: 4
				}),
				maxSpeed: new e.NumberField({
					initial: 0,
					min: 0
				}),
				silhouette: new e.NumberField({
					initial: 0,
					min: 0,
					max: 10
				})
			}),
			defense: new e.SchemaField({
				defense: new e.NumberField({
					initial: 0,
					min: 0
				}),
				armor: new e.NumberField({
					initial: 0,
					min: 0
				}),
				hullTraumaThreshold: new e.NumberField({
					initial: 0,
					min: 0
				}),
				systemStrainThreshold: new e.NumberField({
					initial: 0,
					min: 0
				})
			}),
			offense: new e.SchemaField({ weapons: new e.ArrayField(new e.SchemaField({
				name: new e.StringField({ initial: "" }),
				damage: new e.StringField({ initial: "" }),
				crit: new e.StringField({ initial: "" }),
				range: new e.StringField({ initial: "" }),
				fireArc: new e.StringField({ initial: "" }),
				special: new e.StringField({ initial: "" })
			}), { initial: [{
				name: "",
				damage: "",
				crit: "",
				range: "",
				fireArc: "",
				special: ""
			}] }) }),
			components: new e.SchemaField({
				brakes: new e.BooleanField({ initial: !1 }),
				defenses: new e.BooleanField({ initial: !1 }),
				hull: new e.BooleanField({ initial: !1 }),
				navigation: new e.BooleanField({ initial: !1 }),
				propulsion: new e.BooleanField({ initial: !1 }),
				weapons: new e.BooleanField({ initial: !1 })
			})
		};
	}
}, b = class extends foundry.abstract.TypeDataModel {
	static defineSchema() {
		let e = foundry.data.fields;
		return {
			description: new e.StringField({ initial: "" }),
			careerSkills: new e.ArrayField(new e.StringField({ initial: "" }), { initial: [] })
		};
	}
}, ee = class extends foundry.abstract.TypeDataModel {
	static defineSchema() {
		let e = foundry.data.fields;
		return {
			description: new e.StringField({ initial: "" }),
			characteristics: new e.SchemaField({
				brawn: new e.NumberField({
					initial: 2,
					min: 1,
					max: 5
				}),
				agility: new e.NumberField({
					initial: 2,
					min: 1,
					max: 5
				}),
				intellect: new e.NumberField({
					initial: 2,
					min: 1,
					max: 5
				}),
				cunning: new e.NumberField({
					initial: 2,
					min: 1,
					max: 5
				}),
				willpower: new e.NumberField({
					initial: 2,
					min: 1,
					max: 5
				}),
				presence: new e.NumberField({
					initial: 2,
					min: 1,
					max: 5
				})
			}),
			woundThresholdBase: new e.NumberField({
				initial: 0,
				min: 0
			}),
			strainThresholdBase: new e.NumberField({
				initial: 0,
				min: 0
			}),
			startingExperience: new e.NumberField({
				initial: 0,
				min: 0
			}),
			startingSkills: new e.SchemaField({
				description: new e.StringField({ initial: "" }),
				skills: new e.ArrayField(new e.StringField({ initial: "" }), { initial: [] }),
				skillOptions: new e.ArrayField(new e.StringField({ initial: "" }), { initial: [] }),
				ranksEach: new e.NumberField({
					initial: 1,
					min: 0,
					max: 5
				}),
				chooseFromNonCareerSkills: new e.NumberField({
					initial: 0,
					min: 0,
					max: 5
				})
			}),
			ability: new e.SchemaField({
				name: new e.StringField({ initial: "" }),
				description: new e.StringField({ initial: "" })
			}),
			notes: new e.StringField({ initial: "" })
		};
	}
}, te = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function ee(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, te || (te = !0, ae());
			else {
				var t = n(l);
				t !== null && se(ee, t.startTime - e);
			}
		}
	}
	var te = !1, ne = -1, re = 5, x = -1;
	function S() {
		return g ? !0 : !(e.unstable_now() - x < re);
	}
	function ie() {
		if (g = !1, te) {
			var t = e.unstable_now();
			x = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(ne), ne = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && S());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && se(ee, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? ae() : te = !1;
			}
		}
	}
	var ae;
	if (typeof y == "function") ae = function() {
		y(ie);
	};
	else if (typeof MessageChannel < "u") {
		var oe = new MessageChannel(), C = oe.port2;
		oe.port1.onmessage = ie, ae = function() {
			C.postMessage(null);
		};
	} else ae = function() {
		_(ie, 0);
	};
	function se(t, n) {
		ne = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : re = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(ne), ne = -1) : h = !0, se(ee, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, te || (te = !0, ae()))), r;
	}, e.unstable_shouldYield = S, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), ne = /* @__PURE__ */ o(((e, t) => {
	t.exports = te();
})), re = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function ee(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var te = ee.prototype = new b();
	te.constructor = ee, _(te, y.prototype), te.isPureReactComponent = !0;
	var ne = Array.isArray;
	function re() {}
	var x = {
		H: null,
		A: null,
		T: null,
		S: null
	}, S = Object.prototype.hasOwnProperty;
	function ie(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ae(e, t) {
		return ie(e.type, t, e.props);
	}
	function oe(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function C(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var se = /\/+/g;
	function w(e, t) {
		return typeof e == "object" && e && e.key != null ? C("" + e.key) : t.toString(36);
	}
	function ce(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(re, re) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function le(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, le(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + w(e, 0) : a, ne(o) ? (i = "", c != null && (i = c.replace(se, "$&/") + "/"), le(o, r, i, "", function(e) {
			return e;
		})) : o != null && (oe(o) && (o = ae(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(se, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (ne(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + w(a, u), c += le(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + w(a, u++), c += le(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return le(ce(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function ue(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return le(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function T(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var de = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function E(e) {
		var t = x.T, n = {};
		n.types = t === null ? null : t.types, x.T = n;
		try {
			var r = e(), i = x.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(re, de);
		} catch (e) {
			de(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), x.T = t;
		}
	}
	function fe(e) {
		var t = x.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else E(fe.bind(null, e));
	}
	var pe = {
		map: ue,
		forEach: function(e, t, n) {
			ue(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return ue(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return ue(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!oe(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = pe, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = ee, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = x, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return x.H.useMemoCache(e);
		}
	}, e.addTransitionType = fe, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !S.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return ie(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) S.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return ie(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = oe, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: T
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = E, e.unstable_useCacheRefresh = function() {
		return x.H.useCacheRefresh();
	}, e.use = function(e) {
		return x.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return x.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return x.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return x.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return x.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return x.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return x.H.useEffectEvent(e);
	}, e.useId = function() {
		return x.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return x.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return x.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return x.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return x.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return x.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return x.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return x.H.useRef(e);
	}, e.useState = function(e) {
		return x.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return x.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return x.H.useTransition();
	}, e.version = "19.3.1";
})), x = /* @__PURE__ */ o(((e, t) => {
	t.exports = re();
})), S = /* @__PURE__ */ o(((e) => {
	var t = x();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key");
	function c(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : r === s ? s : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function u(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return c(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = i.p;
		try {
			if (l.T = null, i.p = 2, e) return e();
		} finally {
			l.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = u(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = u(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), ie = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = S();
})), ae = /* @__PURE__ */ o(((e) => {
	var t = ne(), n = x(), r = ie();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function d(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = d(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function f(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && f(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function p(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function m(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function h(e) {
		var t = [null, null], n = p(e);
		return n === null || g(t, e, n.child, { foundSelf: !1 }), t;
	}
	function g(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && g(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function _(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var v = null, y = null;
	function b(e, t, n) {
		return e === n || e === t && (v = e, !0);
	}
	function ee(e, t, n) {
		return e === n ? (y = e, !1) : e === t && (y !== null && (v = e), !0);
	}
	function te(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function re(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var S = Object.assign, ae = Symbol.for("react.element"), oe = Symbol.for("react.transitional.element"), C = Symbol.for("react.portal"), se = Symbol.for("react.fragment"), w = Symbol.for("react.strict_mode"), ce = Symbol.for("react.profiler"), le = Symbol.for("react.consumer"), ue = Symbol.for("react.context"), T = Symbol.for("react.forward_ref"), de = Symbol.for("react.suspense"), E = Symbol.for("react.suspense_list"), fe = Symbol.for("react.memo"), pe = Symbol.for("react.lazy"), me = Symbol.for("react.activity"), he = Symbol.for("react.legacy_hidden"), ge = Symbol.for("react.memo_cache_sentinel"), D = Symbol.for("react.view_transition"), O = Symbol.for("react.recoverable"), _e = Symbol.iterator;
	function ve(e) {
		return typeof e != "object" || !e ? null : (e = _e && e[_e] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var ye = Symbol.for("react.client.reference");
	function be(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ye ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case se: return "Fragment";
			case ce: return "Profiler";
			case w: return "StrictMode";
			case de: return "Suspense";
			case E: return "SuspenseList";
			case me: return "Activity";
			case D: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case C: return "Portal";
			case ue: return e.displayName || "Context";
			case le: return (e._context.displayName || "Context") + ".Consumer";
			case T:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case fe: return t = e.displayName || null, t === null ? be(e.type) || "Memo" : t;
			case pe:
				t = e._payload, e = e._init;
				try {
					return be(e(t));
				} catch {}
		}
		return null;
	}
	var xe = Array.isArray, k = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, A = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Se = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, Ce = [], we = -1;
	function Te(e) {
		return { current: e };
	}
	function Ee(e) {
		0 > we || (e.current = Ce[we], Ce[we] = null, we--);
	}
	function j(e, t) {
		we++, Ce[we] = e.current, e.current = t;
	}
	var De = Te(null), Oe = Te(null), ke = Te(null), Ae = Te(null);
	function je(e, t) {
		switch (j(ke, t), j(Oe, e), j(De, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? dp(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = dp(t), e = fp(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		Ee(De), j(De, e);
	}
	function Me() {
		Ee(De), Ee(Oe), Ee(ke);
	}
	function Ne(e) {
		var t = e.memoizedState;
		t !== null && (ch._currentValue = t.memoizedState, j(Ae, e)), t = De.current;
		var n = fp(t, e.type);
		t !== n && (j(Oe, e), j(De, n));
	}
	function Pe(e) {
		Oe.current === e && (Ee(De), Ee(Oe)), Ae.current === e && (Ee(Ae), ch._currentValue = Se);
	}
	var M, Fe;
	function Ie(e) {
		if (M === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			M = t && t[1] || "", Fe = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + M + e + Fe;
	}
	var Le = !1;
	function Re(e, t) {
		if (!e || Le) return "";
		Le = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Le = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Ie(n) : "";
	}
	function ze(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Ie(e.type);
			case 16: return Ie("Lazy");
			case 13: return e.child !== t && t !== null ? Ie("Suspense Fallback") : Ie("Suspense");
			case 19: return Ie("SuspenseList");
			case 0:
			case 15: return Re(e.type, !1);
			case 11: return Re(e.type.render, !1);
			case 1: return Re(e.type, !0);
			case 31: return Ie("Activity");
			case 30: return Ie("ViewTransition");
			default: return "";
		}
	}
	function Be(e) {
		try {
			var t = "", n = null;
			do
				t += ze(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Ve = Object.prototype.hasOwnProperty, He = t.unstable_scheduleCallback, Ue = t.unstable_cancelCallback, We = t.unstable_shouldYield, Ge = t.unstable_requestPaint, Ke = t.unstable_now, qe = t.unstable_getCurrentPriorityLevel, Je = t.unstable_ImmediatePriority, Ye = t.unstable_UserBlockingPriority, Xe = t.unstable_NormalPriority, Ze = t.unstable_LowPriority, Qe = t.unstable_IdlePriority, $e = t.log, et = t.unstable_setDisableYieldValue, tt = null, nt = null;
	function rt(e) {
		if (typeof $e == "function" && et(e), nt && typeof nt.setStrictMode == "function") try {
			nt.setStrictMode(tt, e);
		} catch {}
	}
	var it = Math.clz32 ? Math.clz32 : st, at = Math.log, ot = Math.LN2;
	function st(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (at(e) / ot | 0) | 0;
	}
	var ct = 256, lt = 262144, ut = 4194304;
	function dt(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function ft(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = dt(n))) : i = dt(o) : i = dt(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = dt(n))) : i = dt(o)) : i = dt(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function pt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function mt(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - it(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function ht(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function gt() {
		var e = ut;
		return ut <<= 1, !(ut & 62914560) && (ut = 4194304), e;
	}
	function _t(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function vt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function yt(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - it(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && bt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function bt(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - it(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function xt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - it(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function St(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : Ct(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function Ct(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function wt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function Tt() {
		var e = A.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : wh(e.type)) : e;
	}
	function Et(e, t) {
		var n = A.p;
		try {
			return A.p = e, t();
		} finally {
			A.p = n;
		}
	}
	var Dt = Math.random().toString(36).slice(2), Ot = "__reactFiber$" + Dt, N = "__reactProps$" + Dt, kt = "__reactContainer$" + Dt, At = "__reactEvents$" + Dt, jt = "__reactListeners$" + Dt, Mt = "__reactHandles$" + Dt, Nt = "__reactResources$" + Dt, P = "__reactMarker$" + Dt, Pt = "__reactLoad$" + Dt;
	function Ft(e) {
		delete e[Ot], delete e[N], delete e[jt], delete e[Mt];
	}
	function It(e) {
		var t;
		if (t = e[Ot]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[kt] || n[Ot]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = pm(e); e !== null;) {
					if (n = e[Ot]) return n;
					e = pm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Lt(e) {
		if (e = e[Ot] || e[kt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Rt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function zt(e) {
		var t = e[Nt];
		return t ||= e[Nt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Bt(e) {
		e[P] = !0;
	}
	function Vt(e) {
		e[Pt] = void 0;
	}
	var Ht = /* @__PURE__ */ new Set(), Ut = {};
	function Wt(e, t) {
		Gt(e, t), Gt(e + "Capture", t);
	}
	function Gt(e, t) {
		for (Ut[e] = t, e = 0; e < t.length; e++) Ht.add(t[e]);
	}
	var Kt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), qt = {}, F = {};
	function Jt(e) {
		return Ve.call(F, e) ? !0 : Ve.call(qt, e) ? !1 : Kt.test(e) ? F[e] = !0 : (qt[e] = !0, !1);
	}
	var I = !1;
	function Yt() {
		var e = I;
		return I = !1, e;
	}
	function Xt(e, t, n) {
		if (Jt(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function Zt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function Qt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function $t(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function en(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function tn(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function nn(e) {
		if (!e._valueTracker) {
			var t = en(e) ? "checked" : "value";
			e._valueTracker = tn(e, t, "" + e[t]);
		}
	}
	function rn(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = en(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var an = /[\n"\\]/g;
	function on(e) {
		return e.replace(an, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function sn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + $t(t)) : e.value !== "" + $t(t) && (e.value = "" + $t(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : ln(e, $t(n)) : o === "number" && e.value == t ? ln(e, $t(e.value)) : ln(e, $t(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + $t(s) : e.removeAttribute("name");
	}
	function cn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				nn(e);
				return;
			}
			n = n == null ? "" : "" + $t(n), t = t == null ? n : "" + $t(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), nn(e);
	}
	function ln(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function un(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + $t(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function dn(e, t, n) {
		t != null && (t = "" + $t(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + $t(n);
	}
	function fn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (xe(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = $t(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), nn(e);
	}
	function pn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var mn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function hn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || mn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function gn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", I = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (hn(e, a, r), I = !0);
		} else for (var o in t) t.hasOwnProperty(o) && hn(e, o, t[o]);
	}
	function _n(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var vn = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), yn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function bn(e) {
		return yn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function xn() {}
	var Sn = null;
	function Cn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var wn = null, Tn = null;
	function En(e) {
		var t = Lt(e);
		if (t && (e = t.stateNode)) {
			var n = e[N] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (sn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + on("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[N] || null;
								if (!a) throw Error(i(90));
								sn(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && rn(r);
					}
					break;
				case "textarea":
					dn(e, n.value, n.defaultValue);
					break;
				case "select": t = n.value, t != null && un(e, !!n.multiple, t, !1);
			}
		}
	}
	var Dn = !1;
	function On(e, t, n) {
		if (Dn) return e(t, n);
		Dn = !0;
		try {
			return e(t);
		} finally {
			if (Dn = !1, (wn !== null || Tn !== null) && (Bd(), wn && (t = wn, e = Tn, Tn = wn = null, En(t), e))) for (t = 0; t < e.length; t++) En(e[t]);
		}
	}
	function kn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[N] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var An = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, jn = !1;
	if (An) try {
		var Mn = {};
		Object.defineProperty(Mn, "passive", { get: function() {
			jn = !0;
		} }), window.addEventListener("test", Mn, Mn), window.removeEventListener("test", Mn, Mn);
	} catch {
		jn = !1;
	}
	var Nn = null, Pn = null, Fn = null;
	function In() {
		if (Fn) return Fn;
		var e, t = Pn, n = t.length, r, i = "value" in Nn ? Nn.value : Nn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Fn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Ln(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Rn() {
		return !0;
	}
	function zn() {
		return !1;
	}
	function Bn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Rn : zn, this.isPropagationStopped = zn, this;
		}
		return S(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Rn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Rn);
			},
			persist: function() {},
			isPersistent: Rn
		}), t;
	}
	var Vn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Hn = Bn(Vn), Un = S({}, Vn, {
		view: 0,
		detail: 0
	}), Wn = Bn(Un), Gn, Kn, qn, Jn = S({}, Un, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: ar,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== qn && (qn && e.type === "mousemove" ? (Gn = e.screenX - qn.screenX, Kn = e.screenY - qn.screenY) : Kn = Gn = 0, qn = e), Gn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Kn;
		}
	}), Yn = Bn(Jn), Xn = Bn(S({}, Jn, { dataTransfer: 0 })), Zn = Bn(S({}, Un, { relatedTarget: 0 })), Qn = Bn(S({}, Vn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), $n = Bn(S({}, Vn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), er = Bn(S({}, Vn, { data: 0 })), tr = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, nr = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, rr = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function ir(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = rr[e]) ? !!t[e] : !1;
	}
	function ar() {
		return ir;
	}
	var or = Bn(S({}, Un, {
		key: function(e) {
			if (e.key) {
				var t = tr[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Ln(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? nr[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: ar,
		charCode: function(e) {
			return e.type === "keypress" ? Ln(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Ln(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), sr = Bn(S({}, Jn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), cr = Bn(S({}, Vn, { submitter: 0 })), lr = Bn(S({}, Un, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: ar
	})), ur = Bn(S({}, Vn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), dr = Bn(S({}, Jn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), fr = Bn(S({}, Vn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), pr = [
		9,
		13,
		27,
		32
	], mr = An && "CompositionEvent" in window, hr = null;
	An && "documentMode" in document && (hr = document.documentMode);
	var gr = An && "TextEvent" in window && !hr, _r = An && (!mr || hr && 8 < hr && 11 >= hr), vr = " ", yr = !1;
	function br(e, t) {
		switch (e) {
			case "keyup": return pr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function xr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Sr = !1;
	function Cr(e, t) {
		switch (e) {
			case "compositionend": return xr(t);
			case "keypress": return t.which === 32 ? (yr = !0, vr) : null;
			case "textInput": return e = t.data, e === vr && yr ? null : e;
			default: return null;
		}
	}
	function wr(e, t) {
		if (Sr) return e === "compositionend" || !mr && br(e, t) ? (e = In(), Fn = Pn = Nn = null, Sr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return _r && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Tr = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function Er(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Tr[e.type] : t === "textarea";
	}
	function Dr(e, t, n, r) {
		wn ? Tn ? Tn.push(r) : Tn = [r] : wn = r, t = Yf(t, "onChange"), 0 < t.length && (n = new Hn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Or = null, kr = null;
	function Ar(e) {
		Hf(e, 0);
	}
	function jr(e) {
		if (rn(Rt(e))) return e;
	}
	function Mr(e, t) {
		if (e === "change") return t;
	}
	var Nr = !1;
	if (An) {
		var Pr;
		if (An) {
			var Fr = "oninput" in document;
			if (!Fr) {
				var Ir = document.createElement("div");
				Ir.setAttribute("oninput", "return;"), Fr = typeof Ir.oninput == "function";
			}
			Pr = Fr;
		} else Pr = !1;
		Nr = Pr && (!document.documentMode || 9 < document.documentMode);
	}
	function Lr() {
		Or && (Or.detachEvent("onpropertychange", Rr), kr = Or = null);
	}
	function Rr(e) {
		if (e.propertyName === "value" && jr(kr)) {
			var t = [];
			Dr(t, kr, e, Cn(e)), On(Ar, t);
		}
	}
	function zr(e, t, n) {
		e === "focusin" ? (Lr(), Or = t, kr = n, Or.attachEvent("onpropertychange", Rr)) : e === "focusout" && Lr();
	}
	function Br(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return jr(kr);
	}
	function Vr(e, t) {
		if (e === "click") return jr(t);
	}
	function Hr(e, t) {
		if (e === "input" || e === "change") return jr(t);
	}
	function Ur(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Wr = typeof Object.is == "function" ? Object.is : Ur;
	function Gr(e, t) {
		if (Wr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Ve.call(t, i) || !Wr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Kr(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function qr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Jr(e, t) {
		var n = qr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = qr(n);
		}
	}
	function Yr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Yr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Xr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Kr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Kr(e.document);
		}
		return t;
	}
	function Zr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Qr = An && "documentMode" in document && 11 >= document.documentMode, $r = null, ei = null, L = null, ti = !1;
	function ni(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ti || $r == null || $r !== Kr(r) || (r = $r, "selectionStart" in r && Zr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), L && Gr(L, r) || (L = r, r = Yf(ei, "onSelect"), 0 < r.length && (t = new Hn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = $r)));
	}
	function ri(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var ii = {
		animationend: ri("Animation", "AnimationEnd"),
		animationiteration: ri("Animation", "AnimationIteration"),
		animationstart: ri("Animation", "AnimationStart"),
		transitionrun: ri("Transition", "TransitionRun"),
		transitionstart: ri("Transition", "TransitionStart"),
		transitioncancel: ri("Transition", "TransitionCancel"),
		transitionend: ri("Transition", "TransitionEnd")
	}, ai = {}, oi = {};
	An && (oi = document.createElement("div").style, "AnimationEvent" in window || (delete ii.animationend.animation, delete ii.animationiteration.animation, delete ii.animationstart.animation), "TransitionEvent" in window || delete ii.transitionend.transition);
	function si(e) {
		if (ai[e]) return ai[e];
		if (!ii[e]) return e;
		var t = ii[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in oi) return ai[e] = t[n];
		return e;
	}
	var ci = si("animationend"), li = si("animationiteration"), di = si("animationstart"), fi = si("transitionrun"), pi = si("transitionstart"), mi = si("transitioncancel"), hi = si("transitionend"), gi = /* @__PURE__ */ new Map(), _i = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	_i.push("scrollEnd");
	function vi(e, t) {
		gi.set(e, t), Wt(t, [e]);
	}
	var yi = 0;
	function bi(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = xd.identifierPrefix;
		var n = yi++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function xi(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = kd;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function Si(e, t) {
		return e = xi(e), t = xi(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var Ci = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, wi = [], Ti = 0, Ei = 0;
	function Di() {
		for (var e = Ti, t = Ei = Ti = 0; t < e;) {
			var n = wi[t];
			wi[t++] = null;
			var r = wi[t];
			wi[t++] = null;
			var i = wi[t];
			wi[t++] = null;
			var a = wi[t];
			if (wi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && ji(n, i, a);
		}
	}
	function Oi(e, t, n, r) {
		wi[Ti++] = e, wi[Ti++] = t, wi[Ti++] = n, wi[Ti++] = r, Ei |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function ki(e, t, n, r) {
		return Oi(e, t, n, r), Mi(e);
	}
	function Ai(e, t) {
		return Oi(e, null, null, t), Mi(e);
	}
	function ji(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - it(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Mi(e) {
		if (50 < Ad) throw Ad = 0, jd = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Ni = {};
	function Pi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Fi(e, t, n, r) {
		return new Pi(e, t, n, r);
	}
	function Ii(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Li(e, t) {
		var n = e.alternate;
		return n === null ? (n = Fi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Ri(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function zi(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Ii(r) && (s = 1);
		else if (typeof r == "string") s = Jm(e, n, De.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case me: return e = Fi(31, n, t, a), e.elementType = me, e.lanes = o, e;
			case se: return Bi(n.children, a, o, t);
			case w:
				s = 8, a |= 24;
				break;
			case ce: return e = Fi(12, n, t, a | 2), e.elementType = ce, e.lanes = o, e;
			case de: return e = Fi(13, n, t, a), e.elementType = de, e.lanes = o, e;
			case E: return e = Fi(19, n, t, a), e.elementType = E, e.lanes = o, e;
			case he:
			case D: return e = a | 32, e = Fi(30, n, t, e), e.elementType = D, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case ue:
						s = 10;
						break e;
					case le:
						s = 9;
						break e;
					case T:
						s = 11;
						break e;
					case fe:
						s = 14;
						break e;
					case pe:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Fi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Bi(e, t, n, r) {
		return e = Fi(7, e, r, t), e.lanes = n, e;
	}
	function Vi(e, t, n) {
		return e = Fi(6, e, null, t), e.lanes = n, e;
	}
	function Hi(e) {
		var t = Fi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Ui(e, t, n) {
		return t = Fi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Wi = /* @__PURE__ */ new WeakMap();
	function Gi(e, t) {
		if (typeof e == "object" && e) {
			var n = Wi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Be(t)
			}, Wi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Be(t)
		};
	}
	var Ki = [], qi = 0, Ji = null, Yi = 0, Xi = [], Zi = 0, Qi = null, $i = 1, ea = "";
	function ta(e, t) {
		Ki[qi++] = Yi, Ki[qi++] = Ji, Ji = e, Yi = t;
	}
	function na(e, t, n) {
		Xi[Zi++] = $i, Xi[Zi++] = ea, Xi[Zi++] = Qi, Qi = e;
		var r = $i;
		e = ea;
		var i = 32 - it(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - it(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, $i = 1 << 32 - it(t) + i | n << i | r, ea = a + e;
		} else $i = 1 << a | n << i | r, ea = e;
	}
	function ra(e) {
		e.return !== null && (ta(e, 1), na(e, 1, 0));
	}
	function ia(e) {
		for (; e === Ji;) Ji = Ki[--qi], Ki[qi] = null, Yi = Ki[--qi], Ki[qi] = null;
		for (; e === Qi;) Qi = Xi[--Zi], Xi[Zi] = null, ea = Xi[--Zi], Xi[Zi] = null, $i = Xi[--Zi], Xi[Zi] = null;
	}
	function aa(e, t) {
		Xi[Zi++] = $i, Xi[Zi++] = ea, Xi[Zi++] = Qi, $i = t.id, ea = t.overflow, Qi = e;
	}
	var oa = null, R = null, z = !1, sa = null, ca = !1, la = Error(i(519));
	function ua(e) {
		throw ga(Gi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), la;
	}
	function da(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[Ot] = e, t[N] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Bf.length; n++) Q(Bf[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), cn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), fn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || tp(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = xn), t = !0) : t = !1, t || ua(e, !0);
	}
	function fa(e) {
		for (oa = e.return; oa;) switch (oa.tag) {
			case 5:
			case 31:
			case 13:
				ca = !1;
				return;
			case 27:
			case 3:
				ca = !0;
				return;
			default: oa = oa.return;
		}
	}
	function pa(e) {
		if (e !== oa) return !1;
		if (!z) return fa(e), z = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || mp(e.type, e.memoizedProps)), n = !n), n && R && ua(e), fa(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			R = fm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			R = fm(e);
		} else t === 27 ? (t = R, Cp(e.type) ? (e = dm, dm = null, R = e) : R = t) : R = oa ? um(e.stateNode.nextSibling) : null;
		return !0;
	}
	function ma() {
		R = oa = null, z = !1;
	}
	function ha() {
		var e = sa;
		return e !== null && (pd === null ? pd = e : pd.push.apply(pd, e), sa = null), e;
	}
	function ga(e) {
		sa === null ? sa = [e] : sa.push(e);
	}
	var _a = Te(null), va = null, ya = null;
	function ba(e, t, n) {
		j(_a, t._currentValue), t._currentValue = n;
	}
	function xa(e) {
		e._currentValue = _a.current, Ee(_a);
	}
	function Sa(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Ca(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Sa(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Sa(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), Sa(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function wa(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Wr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Ae.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [ch] : e.push(ch));
			}
			a = a.return;
		}
		return e !== null && Ca(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function Ta(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Wr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Ea(e) {
		va = e, ya = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Da(e) {
		return ka(va, e);
	}
	function Oa(e, t) {
		return va === null && Ea(e), ka(e, t);
	}
	function ka(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, ya === null) {
			if (e === null) throw Error(i(308));
			ya = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else ya = ya.next = t;
		return n;
	}
	var Aa = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, ja = t.unstable_scheduleCallback, Ma = t.unstable_NormalPriority, Na = {
		$$typeof: ue,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Pa() {
		return {
			controller: new Aa(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Fa(e) {
		e.refCount--, e.refCount === 0 && ja(Ma, function() {
			e.controller.abort();
		});
	}
	function Ia(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var La = null;
	function Ra(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var za = null, Ba = 0, Va = 0, Ha = null;
	function Ua(e, t) {
		if (za === null) {
			var n = za = [];
			Ba = 0, Va = Ff(), Ha = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Ba++, t.then(Wa, Wa), t;
	}
	function Wa() {
		if (--Ba === 0 && (La = null, za !== null)) {
			Ha !== null && (Ha.status = "fulfilled");
			var e = za;
			za = null, Va = 0, Ha = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Ga(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Ka = k.S;
	k.S = function(e, t) {
		if (gd = Ke(), typeof t == "object" && t && typeof t.then == "function" && Ua(e, t), La !== null) for (var n = xf; n !== null;) Ia(n, La), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = xf; r !== null;) Ia(r, n), r = r.next;
			if (Va !== 0) {
				r = La, r === null && (r = La = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Ka !== null && Ka(e, t);
	};
	var qa = Te(null);
	function Ja() {
		var e = qa.current;
		return e === null ? q.pooledCache : e;
	}
	function Ya(e, t) {
		t === null ? j(qa, qa.current) : j(qa, t.pool);
	}
	function Xa() {
		var e = Ja();
		return e === null ? null : {
			parent: Na._currentValue,
			pool: e
		};
	}
	var Za = Error(i(460)), Qa = Error(i(474)), $a = Error(i(542)), eo = { then: function() {} };
	function to(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function no(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(xn, xn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, oo(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(xn, xn);
				else {
					if (e = q, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, oo(e), e;
				}
				throw io = t, Za;
		}
	}
	function ro(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (io = e, Za) : e;
		}
	}
	var io = null;
	function ao() {
		if (io === null) throw Error(i(459));
		var e = io;
		return io = null, e;
	}
	function oo(e) {
		if (e === Za || e === $a) throw Error(i(483));
	}
	var so = null, co = 0;
	function lo(e) {
		var t = co;
		return co += 1, so === null && (so = []), no(so, e, t);
	}
	function uo(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function fo(e, t) {
		throw t.$$typeof === ae ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function po(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = Li(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Vi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === se ? (e = d(e, t, n.props.children, r, n.key), uo(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === pe && ro(i) === t.type) ? (t = a(t, n.props), uo(t, n), t.return = e, t) : (t = zi(n.type, n.key, n.props, null, e.mode, r), uo(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Ui(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Bi(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Vi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case oe: return n = zi(t.type, t.key, t.props, null, e.mode, n), uo(n, t), n.return = e, n;
					case C: return t = Ui(t, e.mode, n), t.return = e, t;
					case pe: return t = ro(t), f(e, t, n);
				}
				if (xe(t) || ve(t)) return t = Bi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, lo(t), n);
				if (t.$$typeof === ue) return f(e, Oa(e, t), n);
				fo(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case oe: return n.key === i ? l(e, t, n, r) : null;
					case C: return n.key === i ? u(e, t, n, r) : null;
					case pe: return n = ro(n), p(e, t, n, r);
				}
				if (xe(n) || ve(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, lo(n), r);
				if (n.$$typeof === ue) return p(e, t, Oa(e, n), r);
				fo(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case oe: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case C: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case pe: return r = ro(r), m(e, t, n, r, i);
				}
				if (xe(r) || ve(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, lo(r), i);
				if (r.$$typeof === ue) return m(e, t, n, Oa(t, r), i);
				fo(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), z && ta(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return z && ta(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), z && ta(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), z && ta(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return z && ta(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), z && ta(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === se && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case oe:
						e: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === se) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), uo(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === pe && ro(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), uo(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === se ? (c = Bi(o.props.children, e.mode, c, o.key), uo(c, o), c.return = e, e = c) : (c = zi(o.type, o.key, o.props, null, e.mode, c), uo(c, o), c.return = e, e = c);
						}
						return s(e);
					case C:
						e: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Ui(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case pe: return o = ro(o), _(e, r, o, c);
				}
				if (xe(o)) return h(e, r, o, c);
				if (ve(o)) {
					if (l = ve(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, lo(o), c);
				if (o.$$typeof === ue) return _(e, r, Oa(e, o), c);
				fo(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Vi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				co = 0;
				var i = _(e, t, n, r);
				return so = null, i;
			} catch (t) {
				if (t === Za || t === $a) throw t;
				var a = Fi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var mo = po(!0), ho = po(!1), go = !1;
	function _o(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function vo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function yo(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function bo(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Mi(e), ji(e, null, n), t;
		}
		return Oi(e, r, t, n), Mi(e);
	}
	function xo(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, xt(e, n);
		}
	}
	function So(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var Co = !1;
	function wo() {
		if (Co) {
			var e = Ha;
			if (e !== null) throw e;
		}
	}
	function To(e, t, n, r) {
		Co = !1;
		var i = e.updateQueue;
		go = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Y & f) === f : (r & f) === f) {
					f !== 0 && f === Va && (Co = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break e;
								d = S({}, d, f);
								break e;
							case 2: go = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), sd |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Eo(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Do(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Eo(n[e], t);
	}
	var Oo = Te(null), ko = Te(0);
	function Ao(e, t) {
		e = ad, j(ko, e), j(Oo, t), ad = e | t.baseLanes;
	}
	function jo() {
		j(ko, ad), j(Oo, Oo.current);
	}
	function Mo() {
		ad = ko.current, Ee(Oo), Ee(ko);
	}
	var No = Te(null), Po = null;
	function Fo(e) {
		var t = e.alternate;
		j(Bo, Bo.current & 1), j(No, e), Po === null && (t === null || Oo.current !== null || t.memoizedState !== null) && (Po = e);
	}
	function Io(e) {
		j(Bo, Bo.current), j(No, e), Po === null && (Po = e);
	}
	function Lo(e) {
		e.tag === 22 ? (j(Bo, Bo.current), j(No, e), Po === null && (Po = e)) : Ro();
	}
	function Ro() {
		j(Bo, Bo.current), j(No, No.current);
	}
	function zo(e) {
		Ee(No), Po === e && (Po = null), Ee(Bo);
	}
	var Bo = Te(0);
	function Vo(e, t) {
		j(No, No.current), j(Bo, t);
	}
	function Ho(e) {
		Ee(Bo), Ee(No), Po === e && (Po = null);
	}
	function Uo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || sm(n) || cm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Wo = 0, B = null, V = null, Go = null, Ko = !1, qo = !1, Jo = !1, Yo = 0, Xo = 0, Zo = null, Qo = 0;
	function $o() {
		throw Error(i(321));
	}
	function es(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Wr(e[n], t[n])) return !1;
		return !0;
	}
	function ts(e, t, n, r, i, a) {
		return Wo = a, B = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, k.H = e === null || e.memoizedState === null ? gc : _c, Jo = !1, a = n(r, i), Jo = !1, qo && (a = rs(t, n, r, i)), ns(e), a;
	}
	function ns(e) {
		k.H = hc;
		var t = V !== null && V.next !== null;
		if (Wo = 0, Go = V = B = null, Ko = !1, Xo = 0, Zo = null, t) throw Error(i(300));
		e === null || Nc || (e = e.dependencies, e !== null && Ta(e) && (Nc = !0));
	}
	function rs(e, t, n, r) {
		B = e;
		var a = 0;
		do {
			if (qo && (Zo = null), Xo = 0, qo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Go = V = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			k.H = vc, o = t(n, r);
		} while (qo);
		return o;
	}
	function is() {
		var e = k.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? us(t) : t, e = e.useState()[0], (V === null ? null : V.memoizedState) !== e && (B.flags |= 1024), t;
	}
	function as() {
		var e = Yo !== 0;
		return Yo = 0, e;
	}
	function os(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function ss(e) {
		if (Ko) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Ko = !1;
		}
		Wo = 0, Go = V = B = null, qo = !1, Xo = Yo = 0, Zo = null;
	}
	function cs() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Go === null ? B.memoizedState = Go = e : Go = Go.next = e, Go;
	}
	function H() {
		if (V === null) {
			var e = B.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = V.next;
		var t = Go === null ? B.memoizedState : Go.next;
		if (t !== null) Go = t, V = e;
		else {
			if (e === null) throw B.alternate === null ? Error(i(467)) : Error(i(310));
			V = e, e = {
				memoizedState: V.memoizedState,
				baseState: V.baseState,
				baseQueue: V.baseQueue,
				queue: V.queue,
				next: null
			}, Go === null ? B.memoizedState = Go = e : Go = Go.next = e;
		}
		return Go;
	}
	function ls() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function us(e) {
		var t = Xo;
		return Xo += 1, Zo === null && (Zo = []), e = no(Zo, e, t), t = B, (Go === null ? t.memoizedState : Go.next) === null && (t = t.alternate, k.H = t === null || t.memoizedState === null ? gc : _c), e;
	}
	function ds(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return us(e);
			if (e.$$typeof === O) return;
			if (e.$$typeof === ue) return Da(e);
		}
		throw Error(i(438, String(e)));
	}
	function fs(e) {
		var t = null, n = B.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = B.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = ls(), B.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ge;
		return t.index++, n;
	}
	function ps(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function ms(e) {
		return hs(H(), V, e);
	}
	function hs(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Wo & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Va && (d = !0);
					else if ((Wo & p) === p) {
						u = u.next, p === Va && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, B.lanes |= p, sd |= p;
					f = u.action, Jo && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, B.lanes |= f, sd |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Wr(o, e.memoizedState) && (Nc = !0, d && (n = Ha, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function gs(e) {
		var t = H(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Wr(o, t.memoizedState) || (Nc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function _s(e, t, n) {
		var r = B, a = H(), o = z;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Wr((V || a).memoizedState, n);
		if (s && (a.memoizedState = n, Nc = !0), a = a.queue, Hs(bs.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Go !== null && !!(Go.memoizedState.tag & 1), Ls(e ? 9 : 8, { destroy: void 0 }, ys.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, q === null) throw Error(i(349));
			o || Wo & 127 || vs(r, t, n);
		}
		return n;
	}
	function vs(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = B.updateQueue, t === null ? (t = ls(), B.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function ys(e, t, n, r) {
		t.value = n, t.getSnapshot = r, xs(t) && Ss(e);
	}
	function bs(e, t, n) {
		return n(function() {
			xs(t) && Ss(e);
		});
	}
	function xs(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Wr(e, n);
		} catch {
			return !0;
		}
	}
	function Ss(e) {
		var t = Ai(e, 2);
		t !== null && Fd(t, e, 2);
	}
	function Cs(e) {
		var t = cs();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Jo) {
				rt(!0);
				try {
					n();
				} finally {
					rt(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ps,
			lastRenderedState: e
		}, t;
	}
	function ws(e, t, n, r) {
		return e.baseState = n, hs(e, V, typeof r == "function" ? r : ps);
	}
	function Ts(e, t, n, r, a) {
		if (U(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			k.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Es(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Es(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = k.T, o = {};
			o.types = a === null ? null : a.types, k.T = o;
			try {
				var s = n(i, r), c = k.S;
				c !== null && c(o, s), Ds(e, t, s);
			} catch (n) {
				ks(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), k.T = a;
			}
		} else try {
			a = n(i, r), Ds(e, t, a);
		} catch (n) {
			ks(e, t, n);
		}
	}
	function Ds(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Os(e, t, n);
		}, function(n) {
			return ks(e, t, n);
		}) : Os(e, t, n);
	}
	function Os(e, t, n) {
		t.status = "fulfilled", t.value = n, As(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Es(e, n)));
	}
	function ks(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, As(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function As(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function js(e, t) {
		return t;
	}
	function Ms(e, t) {
		if (z) {
			var n = q.formState;
			if (n !== null) {
				e: {
					var r = B;
					if (z) {
						if (R) {
							t: {
								for (var i = R, a = ca; i.nodeType !== 8;) if (!a || (i = um(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								R = um(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						ua(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = cs(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: js,
			lastRenderedState: t
		}, n.queue = r, n = uc.bind(null, B, r), r.dispatch = n, r = Cs(!1), a = fc.bind(null, B, !1, r.queue), r = cs(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Ts.bind(null, B, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Ns(e) {
		return Ps(H(), V, e);
	}
	function Ps(e, t, n) {
		if (t = hs(e, t, js)[0], e = ms(ps)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = us(t);
		} catch (e) {
			throw e === Za ? $a : e;
		}
		else r = t;
		t = H();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (B.flags |= 2048, Ls(9, { destroy: void 0 }, Fs.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Fs(e, t) {
		e.action = t;
	}
	function Is(e) {
		var t = H(), n = V;
		if (n !== null) return Ps(t, n, e);
		H(), t = t.memoizedState, n = H();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Ls(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = B.updateQueue, t === null && (t = ls(), B.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Rs() {
		return H().memoizedState;
	}
	function zs(e, t, n, r) {
		var i = cs();
		B.flags |= e, i.memoizedState = Ls(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Bs(e, t, n, r) {
		var i = H();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		V !== null && r !== null && es(r, V.memoizedState.deps) ? i.memoizedState = Ls(t, a, n, r) : (B.flags |= e, i.memoizedState = Ls(1 | t, a, n, r));
	}
	function Vs(e, t) {
		zs(8390656, 8, e, t);
	}
	function Hs(e, t) {
		Bs(2048, 8, e, t);
	}
	function Us(e) {
		B.flags |= 4;
		var t = B.updateQueue;
		if (t === null) t = ls(), B.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Ws(e) {
		var t = H().memoizedState;
		return Us({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Gs(e, t) {
		return Bs(4, 2, e, t);
	}
	function Ks(e, t) {
		return Bs(4, 4, e, t);
	}
	function qs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function Js(e, t, n) {
		n = n == null ? null : n.concat([e]), Bs(4, 4, qs.bind(null, t, e), n);
	}
	function Ys() {}
	function Xs(e, t) {
		var n = H();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && es(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Zs(e, t) {
		var n = H();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && es(t, r[1])) return r[0];
		if (r = e(), Jo) {
			rt(!0);
			try {
				e();
			} finally {
				rt(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Qs(e, t, n) {
		return n === void 0 || Wo & 0x40000000 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Nd(), B.lanes |= e, sd |= e, n);
	}
	function $s(e, t, n, r) {
		return Wr(n, t) ? n : Oo.current === null ? !(Wo & 106) || Wo & 0x40000000 && !(Y & 261930) ? (Nc = !0, e.memoizedState = n) : (e = Nd(), B.lanes |= e, sd |= e, t) : (e = Qs(e, n, r), Wr(e, t) || (Nc = !0), e);
	}
	function ec(e, t, n, r, i) {
		var a = A.p;
		A.p = a !== 0 && 8 > a ? a : 8;
		var o = k.T, s = {};
		s.types = o === null ? null : o.types, k.T = s, fc(e, !1, t, n);
		try {
			var c = i(), l = k.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? dc(e, t, Ga(c, r), Md(e)) : dc(e, t, r, Md(e));
		} catch (n) {
			dc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, Md());
		} finally {
			A.p = a, o !== null && s.types !== null && (o.types = s.types), k.T = o;
		}
	}
	function tc() {}
	function nc(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		ec(e, rc(e).queue, t, Se, n === null ? tc : function() {
			return ic(e), n(r);
		});
	}
	function rc(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: Se,
			baseState: Se,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ps,
				lastRenderedState: Se
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ps,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function ic(e) {
		var t = rc(e);
		t.next === null && (t = e.alternate.memoizedState), dc(e, t.next.queue, {}, Md());
	}
	function ac() {
		return Da(ch);
	}
	function oc() {
		return H().memoizedState;
	}
	function sc() {
		return H().memoizedState;
	}
	function cc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = Md();
					e = yo(n);
					var r = bo(t, e, n);
					r !== null && (Fd(r, t, n), xo(r, t, n)), t = { cache: Pa() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function lc(e, t, n) {
		var r = Md();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, U(e) ? pc(t, n) : (n = ki(e, t, n, r), n !== null && (Fd(n, e, r), mc(n, t, r)));
	}
	function uc(e, t, n) {
		dc(e, t, n, Md());
	}
	function dc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (U(e)) pc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Wr(s, o)) return Oi(e, t, i, 0), q === null && Di(), !1;
			} catch {}
			if (n = ki(e, t, i, r), n !== null) return Fd(n, e, r), mc(n, t, r), !0;
		}
		return !1;
	}
	function fc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Ff(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, U(e)) {
			if (t) throw Error(i(479));
		} else t = ki(e, n, r, 2), t !== null && Fd(t, e, 2);
	}
	function U(e) {
		var t = e.alternate;
		return e === B || t !== null && t === B;
	}
	function pc(e, t) {
		qo = Ko = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function mc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, xt(e, n);
		}
	}
	var hc = {
		readContext: Da,
		use: ds,
		useCallback: $o,
		useContext: $o,
		useEffect: $o,
		useImperativeHandle: $o,
		useLayoutEffect: $o,
		useInsertionEffect: $o,
		useMemo: $o,
		useReducer: $o,
		useRef: $o,
		useState: $o,
		useDebugValue: $o,
		useDeferredValue: $o,
		useTransition: $o,
		useSyncExternalStore: $o,
		useId: $o,
		useHostTransitionStatus: $o,
		useFormState: $o,
		useActionState: $o,
		useOptimistic: $o,
		useMemoCache: $o,
		useCacheRefresh: $o,
		useEffectEvent: $o
	}, gc = {
		readContext: Da,
		use: ds,
		useCallback: function(e, t) {
			return cs().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Da,
		useEffect: Vs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), zs(4194308, 4, qs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return zs(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			zs(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = cs();
			t = t === void 0 ? null : t;
			var r = e();
			if (Jo) {
				rt(!0);
				try {
					e();
				} finally {
					rt(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = cs();
			if (n !== void 0) {
				var i = n(t);
				if (Jo) {
					rt(!0);
					try {
						n(t);
					} finally {
						rt(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = lc.bind(null, B, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = cs();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Cs(e);
			var t = e.queue, n = uc.bind(null, B, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Ys,
		useDeferredValue: function(e, t) {
			return Qs(cs(), e, t);
		},
		useTransition: function() {
			var e = Cs(!1);
			return e = ec.bind(null, B, e.queue, !0, !1), cs().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = B, a = cs();
			if (z) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), q === null) throw Error(i(349));
				Y & 127 || vs(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Vs(bs.bind(null, r, o, e), [e]), r.flags |= 2048, Ls(9, { destroy: void 0 }, ys.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = cs(), t = q.identifierPrefix;
			if (z) {
				var n = ea, r = $i;
				n = (r & ~(1 << 32 - it(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Yo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Qo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: ac,
		useFormState: Ms,
		useActionState: Ms,
		useOptimistic: function(e) {
			var t = cs();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = fc.bind(null, B, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: fs,
		useCacheRefresh: function() {
			return cs().memoizedState = cc.bind(null, B);
		},
		useEffectEvent: function(e) {
			var t = cs(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, _c = {
		readContext: Da,
		use: ds,
		useCallback: Xs,
		useContext: Da,
		useEffect: Hs,
		useImperativeHandle: Js,
		useInsertionEffect: Gs,
		useLayoutEffect: Ks,
		useMemo: Zs,
		useReducer: ms,
		useRef: Rs,
		useState: function() {
			return ms(ps);
		},
		useDebugValue: Ys,
		useDeferredValue: function(e, t) {
			return $s(H(), V.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ms(ps)[0], t = H().memoizedState;
			return [typeof e == "boolean" ? e : us(e), t];
		},
		useSyncExternalStore: _s,
		useId: oc,
		useHostTransitionStatus: ac,
		useFormState: Ns,
		useActionState: Ns,
		useOptimistic: function(e, t) {
			return ws(H(), V, e, t);
		},
		useMemoCache: fs,
		useCacheRefresh: sc,
		useEffectEvent: Ws
	}, vc = {
		readContext: Da,
		use: ds,
		useCallback: Xs,
		useContext: Da,
		useEffect: Hs,
		useImperativeHandle: Js,
		useInsertionEffect: Gs,
		useLayoutEffect: Ks,
		useMemo: Zs,
		useReducer: gs,
		useRef: Rs,
		useState: function() {
			return gs(ps);
		},
		useDebugValue: Ys,
		useDeferredValue: function(e, t) {
			var n = H();
			return V === null ? Qs(n, e, t) : $s(n, V.memoizedState, e, t);
		},
		useTransition: function() {
			var e = gs(ps)[0], t = H().memoizedState;
			return [typeof e == "boolean" ? e : us(e), t];
		},
		useSyncExternalStore: _s,
		useId: oc,
		useHostTransitionStatus: ac,
		useFormState: Is,
		useActionState: Is,
		useOptimistic: function(e, t) {
			var n = H();
			return V === null ? (n.baseState = e, [e, n.queue.dispatch]) : ws(n, V, e, t);
		},
		useMemoCache: fs,
		useCacheRefresh: sc,
		useEffectEvent: Ws
	};
	function yc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : S({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var bc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = Md(), i = yo(r);
			i.payload = t, n != null && (i.callback = n), t = bo(e, i, r), t !== null && (Fd(t, e, r), xo(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = Md(), i = yo(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = bo(e, i, r), t !== null && (Fd(t, e, r), xo(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = Md(), r = yo(n);
			r.tag = 2, t != null && (r.callback = t), t = bo(e, r, n), t !== null && (Fd(t, e, n), xo(t, e, n));
		}
	};
	function xc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Gr(n, r) || !Gr(i, a) : !0;
	}
	function Sc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && bc.enqueueReplaceState(t, t.state, null);
	}
	function Cc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = S({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function wc(e) {
		Ci(e);
	}
	function Tc(e) {
		console.error(e);
	}
	function W(e) {
		Ci(e);
	}
	function Ec(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Dc(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Oc(e, t, n) {
		return n = yo(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Ec(e, t);
		}, n;
	}
	function kc(e) {
		return e = yo(e), e.tag = 3, e;
	}
	function Ac(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Dc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Dc(t, n, r), typeof i != "function" && (yd === null ? yd = /* @__PURE__ */ new Set([this]) : yd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function jc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && wa(t, n, a, !0), n = No.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Po === null ? qd() : n.alternate === null && od === 0 && (od = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === eo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), hf(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === eo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), hf(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return hf(e, r, a), qd(), !1;
		}
		if (z) return t = No.current, t === null ? (r !== la && (t = Error(i(423), { cause: r }), ga(Gi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Gi(r, n), a = Oc(e.stateNode, r, a), So(e, a), od !== 4 && (od = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== la && (e = Error(i(422), { cause: r }), ga(Gi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Gi(o, n), fd === null ? fd = [o] : fd.push(o), od !== 4 && (od = 2), t === null) return !0;
		r = Gi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Oc(n.stateNode, r, e), So(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (yd === null || !yd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = kc(a), Ac(a, e, n, r), So(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Mc = Error(i(461)), Nc = !1;
	function Pc(e, t, n, r) {
		t.child = e === null ? ho(t, null, n, r) : mo(t, e.child, n, r);
	}
	function Fc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Ea(t), r = ts(e, t, n, o, a, i), s = as(), e !== null && !Nc ? (os(e, t, i), ll(e, t, i)) : (z && s && ra(t), t.flags |= 1, Pc(e, t, r, i), t.child);
	}
	function Ic(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Ii(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Lc(e, t, a, r, i)) : (e = zi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !ul(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Gr : n, n(o, r) && e.ref === t.ref) return ll(e, t, i);
		}
		return t.flags |= 1, e = Li(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Lc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Gr(a, r) && e.ref === t.ref) {
				if (Nc = !1, t.pendingProps = r = a, ul(e, i)) e.flags & 131072 && (Nc = !0);
				else return t.lanes = e.lanes, ll(e, t, i);
			}
		}
		return Gc(e, t, n, r, i);
	}
	function Rc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Bc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ya(t, a === null ? null : a.cachePool), a === null ? jo() : Ao(t, a), Lo(t);
			else return r = t.lanes = 536870912, Bc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ya(t, null), jo(), Ro()) : (Ya(t, a.cachePool), Ao(t, a), Ro(), t.memoizedState = null);
		return Pc(e, t, i, n), t.child;
	}
	function zc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Bc(e, t, n, r, i) {
		var a = Ja();
		return a = a === null ? null : {
			parent: Na._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ya(t, null), jo(), Lo(t), e !== null && wa(e, t, r, !0), t.childLanes = i, null;
	}
	function Vc(e, t) {
		return t = el({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Hc(e, t, n) {
		return mo(t, e.child, null, n), e = Vc(t, t.pendingProps), e.flags |= 2, zo(t), t.memoizedState = null, e;
	}
	function Uc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (z) {
				if (r.mode === "hidden") return e = Vc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, zc(null, e);
				if (Io(t), (e = R) ? (e = om(e, ca), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Qi === null ? null : {
						id: $i,
						overflow: ea
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Hi(e), n.return = t, t.child = n, oa = t, R = null)) : e = null, e === null) throw ua(t);
				return t.lanes = 536870912, null;
			}
			return Vc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Io(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Hc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Nc || wa(e, t, n, !1), a = (n & e.childLanes) !== 0, Nc || a) {
				if (Oo.current === null) {
					if (r = q, r !== null && (s = St(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Ai(e, s), Fd(r, e, s), Mc;
					qd();
				}
				t = Hc(e, t, n);
			} else e = o.treeContext, R = um(s.nextSibling), oa = t, z = !0, sa = null, ca = !1, e !== null && aa(t, e), t = Vc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Li(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Wc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Gc(e, t, n, r, i) {
		return Ea(t), n = ts(e, t, n, r, void 0, i), r = as(), e !== null && !Nc ? (os(e, t, i), ll(e, t, i)) : (z && r && ra(t), t.flags |= 1, Pc(e, t, n, i), t.child);
	}
	function Kc(e, t, n, r, i, a) {
		return Ea(t), t.updateQueue = null, n = rs(t, r, n, i), ns(e), r = as(), e !== null && !Nc ? (os(e, t, a), ll(e, t, a)) : (z && r && ra(t), t.flags |= 1, Pc(e, t, n, a), t.child);
	}
	function qc(e, t, n, r, i) {
		if (Ea(t), t.stateNode === null) {
			var a = Ni, o = n.contextType;
			typeof o == "object" && o && (a = Da(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = bc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, _o(t), o = n.contextType, a.context = typeof o == "object" && o ? Da(o) : Ni, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (yc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && bc.enqueueReplaceState(a, a.state, null), To(t, r, a, i), wo(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Cc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Ni, typeof u == "object" && u && (o = Da(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Sc(t, a, r, o), go = !1;
			var f = t.memoizedState;
			a.state = f, To(t, r, a, i), wo(), l = t.memoizedState, s || f !== l || go ? (typeof d == "function" && (yc(t, n, d, r), l = t.memoizedState), (c = go || xc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, vo(e, t), o = t.memoizedProps, u = Cc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Ni, typeof l == "object" && l && (c = Da(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Sc(t, a, r, c), go = !1, f = t.memoizedState, a.state = f, To(t, r, a, i), wo();
			var p = t.memoizedState;
			o !== d || f !== p || go || e !== null && e.dependencies !== null && Ta(e.dependencies) ? (typeof s == "function" && (yc(t, n, s, r), p = t.memoizedState), (u = go || xc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Ta(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Wc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = mo(t, e.child, null, i), t.child = mo(t, null, n, i)) : Pc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = ll(e, t, i), e;
	}
	function Jc(e, t, n, r) {
		return ma(), t.flags |= 256, Pc(e, t, n, r), t.child;
	}
	var Yc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Xc(e) {
		return {
			baseLanes: e,
			cachePool: Xa()
		};
	}
	function Zc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= ud), e;
	}
	function Qc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Bo.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (z) {
				if (i ? Fo(t) : Ro(), (e = R) ? (e = om(e, ca), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Qi === null ? null : {
						id: $i,
						overflow: ea
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Hi(e), n.return = t, t.child = n, oa = t, R = null)) : e = null, e === null) throw ua(t);
				return t.lanes = cm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Ro(), i = t.mode, a = el({
				mode: "hidden",
				children: a
			}, i), r = Bi(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Xc(n), r.childLanes = Zc(e, o, n), t.memoizedState = Yc, zc(null, r)) : (Fo(t), $c(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return nl(e, t, a, o, r, c, s, n);
		}
		return i ? (Ro(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Li(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Bi(i, a, n, null), i.flags |= 2) : i = Li(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, zc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Xc(n) : (a = i.cachePool, a === null ? a = Xa() : (s = Na._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Zc(e, o, n), t.memoizedState = Yc, zc(e.child, r)) : (Fo(t), n = e.child, e = n.sibling, n = Li(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function $c(e, t) {
		return t = el({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function el(e, t) {
		return e = Fi(22, e, null, t), e.lanes = 0, e;
	}
	function tl(e, t, n) {
		return mo(t, e.child, null, n), e = $c(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function nl(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Fo(t), t.flags &= -257, tl(e, t, c)) : t.memoizedState === null ? (Ro(), o = a.fallback, s = t.mode, a = el({
			mode: "visible",
			children: a.children
		}, s), o = Bi(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, mo(t, e.child, null, c), a = t.child, a.memoizedState = Xc(c), a.childLanes = Zc(e, r, c), t.memoizedState = Yc, zc(null, a)) : (Ro(), t.child = e.child, t.flags |= 128, null);
		if (Fo(t), cm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, ga({
				value: a,
				source: null,
				stack: null
			})), tl(e, t, c);
		}
		if (Nc || wa(e, t, c, !1), r = (c & e.childLanes) !== 0, Nc || r) {
			if (Oo.current !== null) return tl(e, t, c);
			if (r = q, r !== null && (a = St(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, Ai(e, a), Fd(r, e, a), Mc;
			return sm(o) || qd(), tl(e, t, c);
		}
		return sm(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, R = um(o.nextSibling), oa = t, z = !0, sa = null, ca = !1, e !== null && aa(t, e), t = $c(t, a.children), t.flags |= 0x8001000, t);
	}
	function rl(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Sa(e.return, t, n);
	}
	function il(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Uo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function al(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function ol(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function sl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Bo.current;
		if (t.flags & 128) return Vo(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Vo(t, o), i === "backwards" && e !== null ? (ol(e), Pc(e, t, r, n), ol(e)) : Pc(e, t, r, n), r = z ? Yi : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && rl(e, n, t);
			else if (e.tag === 19) rl(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = il(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, ol(t)), al(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Uo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				al(t, !0, n, null, a, r);
				break;
			case "together":
				al(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = il(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), al(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function cl(e, t, n) {
		var r = t.pendingProps;
		return ba(t, t.type, r.value), Pc(e, t, r.children, n), t.child;
	}
	function ll(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), sd |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (wa(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Li(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Li(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function ul(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Ta(e)));
	}
	function dl(e, t, n) {
		switch (t.tag) {
			case 3:
				je(t, t.stateNode.containerInfo), ba(t, Na, e.memoizedState.cache), ma();
				break;
			case 27:
			case 5:
				Ne(t);
				break;
			case 4:
				je(t, t.stateNode.containerInfo);
				break;
			case 10:
				ba(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Io(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Fo(t), t.flags |= 128, null;
					r = wa(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Qc(e, t, n) : (Fo(t), e = ll(e, t, n), e === null ? null : e.sibling);
				}
				Fo(t);
				break;
			case 19:
				if (t.flags & 128) return sl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (wa(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return sl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Vo(t, Bo.current), r) break;
				return null;
			case 22: return t.lanes = 0, Rc(e, t, n, t.pendingProps);
			case 24: ba(t, Na, e.memoizedState.cache);
		}
		return ll(e, t, n);
	}
	function fl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Nc = !0;
			else {
				if (!ul(e, n) && !(t.flags & 128)) return Nc = !1, dl(e, t, n);
				Nc = !!(e.flags & 131072);
			}
		} else Nc = !1, z && t.flags & 1048576 && na(t, Yi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = ro(t.elementType), t.type = e, typeof e == "function") Ii(e) ? (r = Cc(e, r), t.tag = 1, t = qc(null, t, e, r, n)) : (t.tag = 0, t = Gc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === T) {
								t.tag = 11, t = Fc(null, t, e, r, n);
								break e;
							}
							if (a === fe) {
								t.tag = 14, t = Ic(null, t, e, r, n);
								break e;
							}
							if (a === ue) {
								t.tag = 10, t.type = e, t = cl(null, t, n);
								break e;
							}
						}
						throw t = be(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Gc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Cc(r, t.pendingProps), qc(e, t, r, a, n);
			case 3:
				e: {
					if (je(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, vo(e, t), To(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, ba(t, Na, r), r !== o.cache && Ca(t, [Na], n, !0), wo(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Jc(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = Gi(Error(i(424)), t), ga(a), t = Jc(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, R = um(e.firstChild), oa = t, z = !0, sa = null, ca = !0, n = ho(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (ma(), r === a) {
							t = ll(e, t, n);
							break e;
						}
						Pc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Wc(e, t), e === null ? (n = Pm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : z || (t.stateNode = pp(t.type, t.pendingProps, ke.current, t)) : t.memoizedState = Pm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Ne(t), e === null && z && (r = t.stateNode = gm(t.type, t.pendingProps, ke.current), oa = t, ca = !0, a = R, Cp(t.type) ? (dm = a, R = um(r.firstChild)) : R = a), Pc(e, t, t.pendingProps.children, n), Wc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && z && ((a = r = R) && (r = im(r, t.type, t.pendingProps, ca), r === null ? a = !1 : (t.stateNode = r, oa = t, R = um(r.firstChild), ca = !1, a = !0)), a || ua(t)), Ne(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, mp(a, o) ? r = null : s !== null && mp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = ts(e, t, is, null, null, n), ch._currentValue = a), Wc(e, t), Pc(e, t, r, n), t.child;
			case 6: return e === null && z && ((e = n = R) && (n = am(n, t.pendingProps, ca), n === null ? e = !1 : (t.stateNode = n, oa = t, R = null, e = !0)), e || ua(t)), null;
			case 13: return Qc(e, t, n);
			case 4: return je(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = mo(t, null, r, n) : Pc(e, t, r, n), t.child;
			case 11: return Fc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Wc(e, t), Pc(e, t, r, n), t.child;
			case 8:
			case 12: return Pc(e, t, t.pendingProps.children, n), t.child;
			case 10: return cl(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, Ea(t), a = Da(a), r = r(a), t.flags |= 1, Pc(e, t, r, n), t.child;
			case 14: return Ic(e, t, t.type, t.pendingProps, n);
			case 15: return Lc(e, t, t.type, t.pendingProps, n);
			case 19: return sl(e, t, n);
			case 31: return Uc(e, t, n);
			case 22: return Rc(e, t, n, t.pendingProps);
			case 24: return Ea(t), r = Da(Na), e === null ? (a = Ja(), a === null && (a = q, o = Pa(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, _o(t), ba(t, Na, a)) : ((e.lanes & n) !== 0 && (vo(e, t), To(t, null, null, n), wo()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, ba(t, Na, r), r !== a.cache && Ca(t, [Na], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), ba(t, Na, r))), Pc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : z && ra(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Wc(e, t), Pc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function pl(e) {
		e.flags |= 4;
	}
	function ml(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Ym(t, r) : Ym(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Wd()) e.flags |= 8192;
				else throw io = eo, Qa;
			}
		} else e.flags &= -16777217;
	}
	function hl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Xm(t)) {
			if (Wd()) e.flags |= 8192;
			else throw io = eo, Qa;
		}
	}
	function gl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : gt(), e.lanes |= t, dd |= t);
	}
	function _l(e, t) {
		if (!z) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function vl(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function yl(e, t, n) {
		var r = t.pendingProps;
		switch (ia(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return vl(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), xa(Na), Me(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (pa(t) ? pl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ha())), vl(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (pl(t), o === null ? (vl(t), ml(t, a, null, r, n)) : (vl(t), hl(t, o))) : o ? o === e.memoizedState ? (vl(t), t.flags &= -16777217) : (pl(t), vl(t), hl(t, o)) : (e = e.memoizedProps, e !== r && pl(t), vl(t), ml(t, a, e, r, n)), null;
			case 27:
				if (Pe(t), n = ke.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return vl(t), t.subtreeFlags &= -33554433, null;
					}
					e = De.current, pa(t) ? da(t, e) : (e = gm(a, r, n), t.stateNode = e, pl(t));
				}
				return vl(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Pe(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return vl(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = De.current, pa(t)) da(t, o);
					else {
						var s = up(ke.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[Ot] = t, o[N] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, rp(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && pl(t);
					}
				}
				return vl(t), t.subtreeFlags &= -33554433, ml(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = ke.current, pa(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = oa, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[Ot] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || tp(e.nodeValue, n)), e || ua(t, !0);
					} else e = up(e).createTextNode(r), e[Ot] = t, t.stateNode = e;
				}
				return vl(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = pa(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[Ot] = t;
						} else ma(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						vl(t), e = !1;
					} else n = ha(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (zo(t), t) : (zo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return vl(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = pa(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[Ot] = t;
						} else ma(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						vl(t), a = !1;
					} else a = ha(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (zo(t), t) : (zo(t), null);
				}
				return zo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), gl(t, t.updateQueue), vl(t), null);
			case 4: return Me(), e === null && Gf(t.stateNode.containerInfo), t.flags |= 67108864, vl(t), null;
			case 10: return xa(t.type), vl(t), null;
			case 19:
				if (Ho(t), r = t.memoizedState, r === null) return vl(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) _l(r, !1);
					else {
						if (od !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = Uo(e), o !== null) {
								for (t.flags |= 128, _l(r, !1), e = o.updateQueue, t.updateQueue = e, gl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Ri(n, e), n = n.sibling;
								return Vo(t, Bo.current & 1 | 2), z && ta(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Ke() > _d && (t.flags |= 128, a = !0, _l(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = Uo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, gl(t, e), _l(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !z) return vl(t), null;
						} else 2 * Ke() - r.renderingStartTime > _d && n !== 536870912 && (t.flags |= 128, a = !0, _l(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Ke(), e.sibling = null, o = Bo.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || z ? Vo(t, o) : (n = o, j(No, t), j(Bo, n), Po === null && (Po = t)), z && ta(t, r.treeForkCount), e;
				}
				return vl(t), null;
			case 22:
			case 23: return zo(t), Mo(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (vl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : vl(t), n = t.updateQueue, n !== null && gl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && Ee(qa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), xa(Na), vl(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, vl(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function bl(e, t) {
		switch (ia(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return xa(Na), Me(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Pe(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (zo(t), t.alternate === null) throw Error(i(340));
					ma();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (zo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					ma();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Ho(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Me(), null;
			case 10: return xa(t.type), null;
			case 22:
			case 23: return zo(t), Mo(), e !== null && Ee(qa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return xa(Na), null;
			default: return null;
		}
	}
	function xl(e, t) {
		switch (ia(t), t.tag) {
			case 3:
				xa(Na), Me();
				break;
			case 26:
			case 27:
			case 5:
				Pe(t);
				break;
			case 4:
				Me();
				break;
			case 31:
				t.memoizedState !== null && zo(t);
				break;
			case 13:
				zo(t);
				break;
			case 19:
				Ho(t);
				break;
			case 10:
				xa(t.type);
				break;
			case 22:
			case 23:
				zo(t), Mo(), e !== null && Ee(qa);
				break;
			case 24: xa(Na);
		}
	}
	function Sl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Cl(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function wl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Do(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function Tl(e, t, n) {
		n.props = Cc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function El(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = bi(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Fp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Ip(e);
							f(e.child, !1, $p, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function Dl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function Ol(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) tm(e.stateNode, t[n]);
	}
	function kl(e) {
		for (var t = e.return; t !== null && (Ml(t) && tm(e.stateNode, t.stateNode), !jl(t));) t = t.return;
	}
	function Al(e) {
		for (var t = e.return; t !== null && (Ml(t) && nm(e.stateNode, t.stateNode), !jl(t));) t = t.return;
	}
	function jl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Ml(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Nl(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Pl(e, t, n) {
		try {
			var r = e.stateNode;
			ap(r, e.type, n, t), r[N] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Fl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Cp(e.type) || e.tag === 4;
	}
	function Il(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Fl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Cp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Ll(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = xn)), Ol(e, r), I = !0;
		else if (i !== 4 && (i === 27 && (Ol(e, r), r = null, Cp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Ll(e, t, n, r), e = e.sibling; e !== null;) Ll(e, t, n, r), e = e.sibling;
	}
	function Rl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Ol(e, r), I = !0;
		else if (i !== 4 && (i === 27 && (Ol(e, r), r = null, Cp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Rl(e, t, n, r), e = e.sibling; e !== null;) Rl(e, t, n, r), e = e.sibling;
	}
	function zl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			rp(t, r, n), t[Ot] = e, t[N] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var Bl = !1, Vl = null;
	function Hl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Bl = !0);
	}
	var Ul = null;
	function Wl() {
		var e = Ul;
		return Ul = null, e;
	}
	var Gl = 0;
	function Kl(e, t, n, r, i) {
		return Gl = 0, ql(e.child, t, n, r, i);
	}
	function ql(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = kp(o);
					r.push(s), s.view && (a = !0);
				} else a || kp(o).view && (a = !0);
				Bl = !0, Ep(o, Gl === 0 ? t : t + "_" + Gl, n), Gl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || ql(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function Jl(e, t) {
		for (; e !== null;) e.tag === 5 ? Dp(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Jl(e.child, t), e = e.sibling;
	}
	function Yl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Yl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = Si(t.default, t.share), t !== "none" && (Kl(e, n, t, null, !1) || Jl(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Xl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = bi(r, n), a = Si(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Yl(e) : Kl(e, i, a, null, !1) ? (Yl(e), n.paired || t || Pd(e, r.onEnter)) : Jl(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Xl(e, t), e = e.sibling;
		else Yl(e);
	}
	function Zl(e) {
		if (Vl !== null && Vl.size !== 0) {
			var t = Vl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = Si(n.default, n.share);
								if (a !== "none" && (Kl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Pd(e, n.onShare)) : Jl(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Zl(e);
				}
				e = e.sibling;
			}
		}
	}
	function Ql(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = bi(t, e.stateNode), r = Vl === null ? void 0 : Vl.get(n), i = Si(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Kl(e, n, i, null, !1) ? r === void 0 ? Pd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Vl.delete(n), Pd(e, t.onShare)) : Jl(e.child, !1)), Vl !== null && Zl(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Ql(e), e = e.sibling;
		else Vl !== null && Zl(e);
	}
	function $l(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = bi(t, e.stateNode);
				t = Si(t.default, t.update), e.flags &= -5, t !== "none" && Kl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && $l(e);
			e = e.sibling;
		}
	}
	function eu(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, Jl(e.child, !1));
				}
				eu(e);
			}
			e = e.sibling;
		}
	}
	function tu(e) {
		if (e.tag === 30) e.stateNode.paired = null, Jl(e.child, !1), eu(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) tu(e), e = e.sibling;
		else eu(e);
	}
	function nu(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? Jl(e.child, !1) : e.subtreeFlags & 33554432 && nu(e), e = e.sibling;
	}
	function ru(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Gl < a.length) {
					var l = a[Gl], u = kp(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Ep(c, Gl === 0 ? n : n + "_" + Gl, i), s && e.flags & 4 || (Ul === null && (Ul = []), Ul.push(c, Gl === 0 ? r : r + "_" + Gl, t.memoizedProps)), Gl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : ru(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function iu(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = bi(n, r), a = Si(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(Ap);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Gl = 0, i = ru(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Pd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && iu(e, t);
			e = e.sibling;
		}
	}
	var au = !1, G = !1, ou = !1, su = !1, cu = typeof WeakSet == "function" ? WeakSet : Set, lu = null, uu = !1, du = !1, fu = !1, pu = !1;
	function mu(e, t, n) {
		if (e = e.containerInfo, cp = _h, e = Xr(e), Zr(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (lp = {
			focusedElem: e,
			selectionRange: r
		}, _h = !1, n = (n & 335544064) === n, lu = t, t = n ? 9270 : 1024; lu !== null;) {
			if (e = lu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Ql(r[a]);
			if (e.alternate === null && e.flags & 2) n && Hl(e), hu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Ql(r), hu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Hl(e), hu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, lu = r) : (n && $l(e), hu(n));
			}
		}
		Vl = null;
	}
	function hu(e) {
		for (; lu !== null;) {
			var t = lu, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = Cc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) rm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								rm(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = bi(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = Si(a.default, a.update), a !== "none" && Kl(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, lu = r;
				break;
			}
			lu = t.return;
		}
	}
	function gu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Iu(e, n), r & 4 && Sl(5, n);
				break;
			case 1:
				if (Iu(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = Cc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && wl(n), r & 512 && El(n, n.return);
				break;
			case 3:
				if (Iu(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						Do(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && zl(n);
			case 26:
			case 5:
				Iu(e, n), t === null && r & 4 && Nl(n), r & 512 && El(n, n.return);
				break;
			case 12:
				Iu(e, n);
				break;
			case 31:
				Iu(e, n), r & 4 && Tu(e, n);
				break;
			case 13:
				Iu(e, n), r & 4 && Eu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = vf.bind(null, n), lm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || au, !r) {
					var a = t !== null && t.memoizedState !== null || G;
					t = au, i = G, au = r, (G = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Ru(e, n, r)) : Iu(e, n), au = t, G = i;
				}
				break;
			case 30:
				Iu(e, n), r & 512 && El(n, n.return);
				break;
			case 7: r & 512 && El(n, n.return);
			default: Iu(e, n);
		}
	}
	function _u(e, t) {
		for (e = e.child; e !== null;) vu(e, t), e = e.sibling;
	}
	function vu(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				yu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, I = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? Tp(s, !0) : Tp(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && _u(e, t);
				break;
			default: _u(e, t);
		}
	}
	function yu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						vu(n, r);
						break e;
					case 22:
						n.memoizedState === null && yu(n, r);
						break e;
					default: yu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function bu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, bu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ft(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var xu = null, Su = !1;
	function Cu(e, t, n) {
		for (n = n.child; n !== null;) wu(e, t, n), n = n.sibling;
	}
	function wu(e, t, n) {
		if (nt && typeof nt.onCommitFiberUnmount == "function") try {
			nt.onCommitFiberUnmount(tt, n);
		} catch {}
		switch (n.tag) {
			case 26:
				G || Dl(n, t), Cu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !G && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				G || Dl(n, t), Al(n);
				var r = xu, i = Su;
				Cp(n.type) && (xu = n.stateNode, Su = !1), Cu(e, t, n), _m(n.stateNode, n.type, n.memoizedProps), xu = r, Su = i;
				break;
			case 5: G || Dl(n, t), Al(n);
			case 6:
				if (n.tag === 6 && Al(n), r = xu, i = Su, xu = null, Cu(e, t, n), xu = r, Su = i, xu !== null) {
					if (Su) try {
						(xu.nodeType === 9 ? xu.body : xu.nodeName === "HTML" ? xu.ownerDocument.body : xu).removeChild(n.stateNode), I = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						xu.removeChild(n.stateNode), I = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				xu !== null && (Su ? (e = xu, wp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Uh(e)) : wp(xu, n.stateNode));
				break;
			case 4:
				r = xu, i = Su, xu = n.stateNode.containerInfo, Su = !0, Cu(e, t, n), xu = r, Su = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Cl(2, n, t), G || Cl(4, n, t), Cu(e, t, n);
				break;
			case 1:
				G || (Dl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Tl(n, t, r)), Cu(e, t, n);
				break;
			case 21:
				Cu(e, t, n);
				break;
			case 22:
				G = (r = G) || n.memoizedState !== null, Cu(e, t, n), G = r;
				break;
			case 30:
				Dl(n, t), Cu(e, t, n);
				break;
			case 7:
				G || Dl(n, t), Cu(e, t, n);
				break;
			default: Cu(e, t, n);
		}
	}
	function Tu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Uh(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function Eu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Uh(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Du(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new cu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new cu()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function Ou(e, t) {
		var n = Du(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = yf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function ku(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Cp(l.type)) {
							xu = l.stateNode, Su = !1;
							break e;
						}
						break;
					case 5:
						xu = l.stateNode, Su = !1;
						break e;
					case 3:
					case 4:
						xu = l.stateNode.containerInfo, Su = !0;
						break e;
				}
				l = l.return;
			}
			if (xu === null) throw Error(i(160));
			wu(s, c, o), xu = null, Su = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) ju(t, e, n), t = t.sibling;
	}
	var Au = null;
	function ju(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				ku(t, e, n), Mu(e), a & 4 && (Cl(3, e, e.return), Sl(3, e), Cl(5, e, e.return));
				break;
			case 1:
				ku(t, e, n), Mu(e), a & 512 && (G || r === null || Dl(r, r.return)), a & 64 && au && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = Au, ku(t, e, n), Mu(e), a & 512 && (G || r === null || Dl(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (au) e.stateNode = pp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[P] || r[Ot] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), rp(r, t, n), r[Ot] = e, Bt(r), t = r;
												break e;
											case "link":
												if (o = Km("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), rp(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Km("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), rp(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[Ot] = e, Bt(r), t = r;
									}
									e.stateNode = t;
								}
							} else au || qm(o, e.type, e.stateNode);
						} else e.stateNode = Vm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Pl(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || G || t.parentNode.removeChild(t)) : a.count--, n === null ? au || qm(o, e.type, e.stateNode) : Vm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				ku(t, e, n), Mu(e), a & 512 && (G || r === null || Dl(r, r.return)), r !== null && a & 4 && Pl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = ou, ou = !1, ku(t, e, n), ou = o, Mu(e), a & 512 && (G || r === null || Dl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						pn(t, ""), I = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Pl(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (su = !0);
				break;
			case 6:
				if (ku(t, e, n), Mu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, I = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (I = !1, Gm = null, o = Au, Au = xm(t.containerInfo), ku(t, e, n), Au = o, Mu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Uh(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				su && (su = !1, Nu(e)), I = !1;
				break;
			case 4:
				a = ou, ou = au, r = Yt(), o = Au, Au = xm(e.stateNode.containerInfo), ku(t, e, n), Mu(e), Au = o, I && du && (fu = !0), I = r, ou = a;
				break;
			case 12:
				ku(t, e, n), Mu(e);
				break;
			case 31:
				ku(t, e, n), Mu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ou(e, t)));
				break;
			case 13:
				ku(t, e, n), Mu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (hd = Ke()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ou(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = au, l = G, u = ou;
				au = c || o, ou = u || o, G = l || s, ku(t, e, n), G = l, ou = u, au = c, Mu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || au || G || (t = s || G, n = au, r = G, au = o || au, G = t, Lu(e, 2), au = n, G = r), !o && ou || _u(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Ou(e, n))));
				break;
			case 19:
				ku(t, e, n), Mu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ou(e, t)));
				break;
			case 30:
				a & 512 && (G || r === null || Dl(r, r.return)), a = Yt(), o = du, s = (n & 335544064) === n, c = e.memoizedProps, du = s && Si(c.default, c.update) !== "none", ku(t, e, n), Mu(e), s && r !== null && I && (e.flags |= 4), du = o, I = a;
				break;
			case 21: break;
			case 7: a & 512 && (G || r === null || Dl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: ku(t, e, n), Mu(e);
		}
	}
	function Mu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Fl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (Ml(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (jl(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Rl(e, Il(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (pn(l, ""), n.flags &= -33), Rl(e, Il(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Ll(e, Il(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Nu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Nu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, _h = !0, t.reset(), _h = !1), e = e.sibling;
		}
	}
	function Pu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Fu(t, e), t = t.sibling;
		else iu(t, !1);
	}
	function Fu(e, t) {
		var n = e.alternate;
		if (n === null) Xl(e, !1);
		else switch (e.tag) {
			case 3:
				if (pu = uu = !1, Wl(), Pu(t, e), !uu && !fu) {
					if (e = Ul, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Dp(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), pu = !0;
				}
				Ul = null;
				break;
			case 5:
				Pu(t, e);
				break;
			case 4:
				r = uu, uu = !1, Pu(t, e), uu && (fu = !0), uu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Pu(t, e) : Xl(e, !1));
				break;
			case 30:
				r = uu, i = Wl(), uu = !1, Pu(t, e), uu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = bi(a, o), o = bi(n.memoizedProps, o);
				var s = Si(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Gl = 0, t = ru(e, n, t, o, s, a, !0), Gl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Pd(e, e.memoizedProps.onUpdate), Ul = i) : i !== null && (i.push.apply(i, Ul), Ul = i), uu = e.flags & 32 ? !0 : r;
				break;
			default: Pu(t, e);
		}
	}
	function Iu(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) gu(e, t.alternate, t), t = t.sibling;
	}
	function Lu(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Cl(4, n, n.return), Lu(n, r);
					break;
				case 1:
					Dl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && Tl(n, n.return, i), Lu(n, r);
					break;
				case 27: r & 2 && _m(n.stateNode, n.type, n.memoizedProps);
				case 5:
					Dl(n, n.return), n.tag !== 5 && n.tag !== 27 || Al(n), Lu(n, r);
					break;
				case 6:
					Al(n);
					break;
				case 26:
					Dl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || G || i.parentNode.removeChild(i), Lu(n, r);
					break;
				case 22:
					n.memoizedState === null && Lu(n, r);
					break;
				case 30:
					Dl(n, n.return), Lu(n, r);
					break;
				case 7: Dl(n, n.return);
				default: Lu(n, r);
			}
			e = e.sibling;
		}
	}
	function Ru(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Ru(i, a, n), Sl(4, a);
					break;
				case 1:
					if (Ru(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Eo(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && wl(a), El(a, a.return);
					break;
				case 27: n & 2 && zl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || kl(a), Ru(i, a, n), s && r === null && o & 4 && Nl(a), El(a, a.return);
					break;
				case 6:
					kl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || au || qm(xm(c.ownerDocument), a.type, c), Ru(i, a, n), s && r === null && o & 4 && Nl(a), El(a, a.return);
					break;
				case 12:
					Ru(i, a, n);
					break;
				case 31:
					Ru(i, a, n), s && o & 4 && Tu(i, a);
					break;
				case 13:
					Ru(i, a, n), s && o & 4 && Eu(i, a);
					break;
				case 22:
					a.memoizedState === null && Ru(i, a, n), El(a, a.return);
					break;
				case 30:
					Ru(i, a, n), El(a, a.return);
					break;
				case 7: El(a, a.return);
				default: Ru(i, a, n);
			}
			t = t.sibling;
		}
	}
	function zu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Fa(n));
	}
	function Bu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Fa(e));
	}
	function Vu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Hu(e, t, n, r), t = t.sibling;
		else i && nu(t);
	}
	function Hu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && tu(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Vu(e, t, n, r), a & 2048 && Sl(9, t);
				break;
			case 1:
				Vu(e, t, n, r);
				break;
			case 3:
				Vu(e, t, n, r), i && pu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Fa(a)));
				break;
			case 12:
				if (a & 2048) {
					Vu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else Vu(e, t, n, r);
				break;
			case 31:
			case 13:
				Vu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && tu(t), o._visibility & 2 ? Vu(e, t, n, r) : (o._visibility |= 2, Uu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && tu(s), o._visibility & 2 ? Vu(e, t, n, r) : Wu(e, t)), a & 2048 && zu(s, t);
				break;
			case 24:
				Vu(e, t, n, r), a & 2048 && Bu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (Jl(a.child, !0), Jl(t.child, !0))), Vu(e, t, n, r);
				break;
			default: Vu(e, t, n, r);
		}
	}
	function Uu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Uu(a, o, s, c, i), Sl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Uu(a, o, s, c, i)) : u._visibility & 2 ? Uu(a, o, s, c, i) : Wu(a, o), i && l & 2048 && zu(o.alternate, o);
					break;
				case 24:
					Uu(a, o, s, c, i), i && l & 2048 && Bu(o.alternate, o);
					break;
				default: Uu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Wu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Wu(n, r), i & 2048 && zu(r.alternate, r);
					break;
				case 24:
					Wu(n, r), i & 2048 && Bu(r.alternate, r);
					break;
				default: Wu(n, r);
			}
			t = t.sibling;
		}
	}
	var Gu = 8192;
	function Ku(e, t, n) {
		if (e.subtreeFlags & Gu) for (e = e.child; e !== null;) qu(e, t, n), e = e.sibling;
	}
	function qu(e, t, n) {
		switch (e.tag) {
			case 26:
				Ku(e, t, n), e.flags & Gu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Qm(n, e)) : $m(n, Au, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Ku(e, t, n), e.flags & Gu && (e = e.stateNode, (t & 335544128) === t && Qm(n, e));
				break;
			case 3:
			case 4:
				var r = Au;
				Au = xm(e.stateNode.containerInfo), Ku(e, t, n), Au = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Gu, Gu = 16777216, Ku(e, t, n), Gu = r) : Ku(e, t, n));
				break;
			case 30:
				if ((e.flags & Gu) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Vl === null && (Vl = /* @__PURE__ */ new Map()), Vl.set(r, i);
				}
				Ku(e, t, n);
				break;
			default: Ku(e, t, n);
		}
	}
	function Ju(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Yu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				lu = r, Qu(r, e);
			}
			Ju(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Xu(e), e = e.sibling;
	}
	function Xu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Yu(e), e.flags & 2048 && Cl(9, e, e.return);
				break;
			case 3:
			case 12:
				Yu(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Zu(e)) : Yu(e);
				break;
			default: Yu(e);
		}
	}
	function Zu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				lu = r, Qu(r, e);
			}
			Ju(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Cl(8, t, t.return), Zu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Zu(t));
					break;
				default: Zu(t);
			}
			e = e.sibling;
		}
	}
	function Qu(e, t) {
		for (; lu !== null;) {
			var n = lu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Cl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Fa(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, lu = r;
			else for (n = e; lu !== null;) {
				r = lu;
				var i = r.sibling, a = r.return;
				if (bu(r), r === n) {
					lu = null;
					break;
				}
				if (i !== null) {
					i.return = a, lu = i;
					break;
				}
				lu = a;
			}
		}
	}
	var $u = {
		getCacheForType: function(e) {
			var t = Da(Na), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Da(Na).controller.signal;
		}
	}, ed = typeof WeakMap == "function" ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, td = null, nd = !1, rd = !1, id = !1, ad = 0, od = 0, sd = 0, cd = 0, ld = 0, ud = 0, dd = 0, fd = null, pd = null, md = !1, hd = 0, gd = 0, _d = 1e400, vd = null, yd = null, bd = 0, xd = null, Sd = null, Cd = 0, wd = 0, Td = null, Ed = null, Dd = null, Od = null, kd = null, Ad = 0, jd = null;
	function Md() {
		return K & 2 && Y !== 0 ? Y & -Y : k.T === null ? Tt() : Ff();
	}
	function Nd() {
		if (ud === 0) {
			if (!(Y & 536870912) || z) {
				var e = lt;
				lt <<= 1, !(lt & 3932160) && (lt = 262144), ud = e;
			} else ud = 536870912;
		}
		return e = No.current, e !== null && (e.flags |= 32), ud;
	}
	function Pd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Fp(bi(e.memoizedProps, n))), Od === null && (Od = []), Od.push(t.bind(null, r));
		}
	}
	function Fd(e, t, n) {
		(e === q && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (Hd(e, 0), zd(e, Y, ud, !1)), vt(e, n), K & 2 && e === q || (e === q && (!(K & 2) && (cd |= n), od === 4 && zd(e, Y, ud, !1)), Df(e));
	}
	function Id(e, t, n) {
		if (K & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || pt(e, t), a = r ? Xd(e, t) : Jd(e, t, !0), o = r;
		do {
			if (a === 0) {
				rd && !r && zd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Rd(n)) a = Jd(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = fd;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Hd(c, s).flags |= 256), s = Jd(c, s, !1), s !== 2 && s !== 6) {
								if (id && !l) {
									c.errorRecoveryDisabledLanes |= o, cd |= o, a = 4;
									break e;
								}
								o = pd, pd = a, o !== null && (pd === null ? pd = o : pd.push.apply(pd, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Hd(e, 0), zd(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							zd(r, t, ud, !nd);
							break e;
						case 2:
							pd = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = hd + 300 - Ke(), 10 < a)) {
						if (zd(r, t, ud, !nd), ft(r, 0, !0) !== 0) break e;
						Cd = t, r.timeoutHandle = _p(Ld.bind(null, r, n, pd, vd, md, t, ud, cd, dd, nd, o, "Throttled", -0, 0), a);
						break e;
					}
					Ld(r, n, pd, vd, md, t, ud, cd, dd, nd, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		Df(e);
	}
	function Ld(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: xn
		}, Vl = null, qu(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = rh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? hd - Ke() : (a & 4194048) === a ? gd - Ke() : 0, m = th(d, m), m !== null) ? (Cd = a, e.cancelPendingCommit = m(rf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), zd(e, a, o, !l)) : rf(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Rd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Wr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function zd(e, t, n, r) {
		t = mt(e, t), t &= ~ld, t &= ~cd, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - it(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && bt(e, n, t);
	}
	function Bd() {
		return K & 6 ? !0 : (Of(0, !1), !1);
	}
	function Vd() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, ya = va = null, ss(e), so = null, co = 0, e = J;
			for (; e !== null;) xl(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function Hd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, vp(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Cd = 0, Vd(), q = e, J = n = Li(e.current, null), Y = t, X = 0, td = null, nd = !1, rd = pt(e, t), id = !1, dd = ud = ld = cd = sd = od = 0, pd = fd = null, md = !1, ad = mt(e, t), Di(), n;
	}
	function Ud(e, t) {
		B = null, k.H = hc, t === Za || t === $a ? (t = ao(), X = 3) : t === Qa ? (t = ao(), X = 4) : X = t === Mc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, td = t, J === null && (od = 1, Ec(e, Gi(t, e.current)));
	}
	function Wd() {
		var e = No.current;
		return e === null ? !0 : (Y & 4194048) === Y ? Po === null : (Y & 62914560) === Y || Y & 536870912 ? e === Po : !1;
	}
	function Gd() {
		var e = k.H;
		return k.H = hc, e === null ? hc : e;
	}
	function Kd() {
		var e = k.A;
		return k.A = $u, e;
	}
	function qd() {
		od = 4, nd || (Y & 4194048) !== Y && No.current !== null || (rd = !0), !(sd & 0x7ffffff) && !(cd & 0x7ffffff) || q === null || zd(q, Y, ud, !1);
	}
	function Jd(e, t, n) {
		var r = K;
		K |= 2;
		var i = Gd(), a = Kd();
		(q !== e || Y !== t) && (vd = null, Hd(e, t)), t = !1;
		var o = od;
		e: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = td;
					switch (X) {
						case 8:
							Vd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							No.current === null && (t = !0);
							var l = X;
							if (X = 0, td = null, ef(e, s, c, l), n && rd) {
								o = 0;
								break e;
							}
							break;
						default: l = X, X = 0, td = null, ef(e, s, c, l);
					}
				}
				Yd(), o = od;
				break;
			} catch (t) {
				Ud(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, ya = va = null, K = r, k.H = i, k.A = a, J === null && (q = null, Y = 0, Di()), o;
	}
	function Yd() {
		for (; J !== null;) Qd(J);
	}
	function Xd(e, t) {
		var n = K;
		K |= 2;
		var r = Gd(), a = Kd();
		q !== e || Y !== t ? (vd = null, _d = Ke() + 500, Hd(e, t)) : rd = pt(e, t);
		e: do
			try {
				if (X !== 0 && J !== null) {
					t = J;
					var o = td;
					t: switch (X) {
						case 1:
							X = 0, td = null, ef(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (to(o)) {
								X = 0, td = null, $d(t);
								break;
							}
							t = function() {
								X !== 2 && X !== 9 || q !== e || (X = 7), Df(e);
							}, o.then(t, t);
							break e;
						case 3:
							X = 7;
							break e;
						case 4:
							X = 5;
							break e;
						case 7:
							to(o) ? (X = 0, td = null, $d(t)) : (X = 0, td = null, ef(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (J.tag) {
								case 26: s = J.memoizedState;
								case 5:
								case 27:
									var c = J;
									if (s ? Xm(s) : c.stateNode.complete) {
										X = 0, td = null;
										var l = c.sibling;
										if (l !== null) J = l;
										else {
											var u = c.return;
											u === null ? J = null : (J = u, tf(u));
										}
										break t;
									}
							}
							X = 0, td = null, ef(e, t, o, 5);
							break;
						case 6:
							X = 0, td = null, ef(e, t, o, 6);
							break;
						case 8:
							Vd(), od = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				Zd();
				break;
			} catch (t) {
				Ud(e, t);
			}
		while (1);
		return ya = va = null, k.H = r, k.A = a, K = n, J === null ? (q = null, Y = 0, Di(), od) : 0;
	}
	function Zd() {
		for (; J !== null && !We();) Qd(J);
	}
	function Qd(e) {
		var t = fl(e.alternate, e, ad);
		e.memoizedProps = e.pendingProps, t === null ? tf(e) : J = t;
	}
	function $d(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Kc(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = Kc(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5:
				ss(t);
				var r = t;
				r === oa && (z ? (fa(r), r.tag === 5 && r.stateNode != null && (R = r.stateNode)) : (fa(r), z = !0));
			default: xl(n, t), t = J = Ri(t, ad), t = fl(n, t, ad);
		}
		e.memoizedProps = e.pendingProps, t === null ? tf(e) : J = t;
	}
	function ef(e, t, n, r) {
		ya = va = null, ss(t), so = null, co = 0;
		var i = t.return;
		try {
			if (jc(e, i, t, n, Y)) {
				od = 1, Ec(e, Gi(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			od = 1, Ec(e, Gi(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (z || r === 1 ? e = !0 : rd || Y & 536870912 ? e = !1 : (nd = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = No.current, r !== null && r.tag === 13 && (r.flags |= 16384))), nf(t, e)) : tf(t);
	}
	function tf(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				nf(t, nd);
				return;
			}
			e = t.return;
			var n = yl(t.alternate, t, ad);
			if (n !== null) {
				J = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				J = t;
				return;
			}
			J = t = e;
		} while (t !== null);
		od === 0 && (od = 5);
	}
	function nf(e, t) {
		do {
			var n = bl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, J = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				J = e;
				return;
			}
			J = e = n;
		} while (e !== null);
		od = 6, J = null;
	}
	function rf(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			ff();
		while (bd !== 0);
		if (K & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === q && (J = q = null, Y = 0), Sd = t, xd = e, Cd = n, Td = a, Ed = r, af(e, t, n, s, c, l, f);
		}
	}
	function af(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (wd = s, s |= Ei, yt(e, n, s, r, i, a), Od = null, (n & 335544064) === n ? (kd = Ra(e), r = 10262) : (kd = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, bf(Xe, function() {
			return pf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Bl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = k.T, k.T = null, i = A.p, A.p = 2, a = K, K |= 4;
			try {
				mu(e, t, n);
			} finally {
				K = a, A.p = i, k.T = r;
			}
		}
		bd = 1, Bl ? Dd = Np(o, e.containerInfo, kd, cf, lf, sf, uf, pf, of, null, null) : (cf(), lf(), uf());
	}
	function of(e) {
		bd !== 0 && (0, xd.onRecoverableError)(e, { componentStack: null });
	}
	function sf() {
		bd === 3 && (bd = 0, Fu(Sd, xd), bd = 4);
	}
	function cf() {
		if (bd === 1) {
			bd = 0;
			var e = xd, t = Sd, n = Cd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = k.T, k.T = null;
				var i = A.p;
				A.p = 2;
				var a = K;
				K |= 4;
				try {
					du = fu = !1, ju(t, e, n), n = lp;
					var o = Xr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Yr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Zr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Jr(s, h), v = Jr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					_h = !!cp, lp = cp = null;
				} finally {
					K = a, A.p = i, k.T = r;
				}
			}
			e.current = t, bd = 2;
		}
	}
	function lf() {
		if (bd === 2) {
			bd = 0;
			var e = xd, t = Sd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = k.T, k.T = null;
				var r = A.p;
				A.p = 2;
				var i = K;
				K |= 4;
				try {
					gu(e, t.alternate, t);
				} finally {
					K = i, A.p = r, k.T = n;
				}
			}
			bd = 3;
		}
	}
	function uf() {
		if (bd === 4 || bd === 3) {
			bd = 0;
			var e = Dd;
			Dd = null, Ge();
			var t = xd, n = Sd, r = Cd, i = Ed, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? bd = 5 : (bd = 0, Sd = xd = null, df(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (yd = null), wt(r), n = n.stateNode, nt && typeof nt.onCommitFiberRoot == "function") try {
				nt.onCommitFiberRoot(tt, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = k.T, a = A.p, A.p = 2, k.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					k.T = n, A.p = a;
				}
			}
			if (i = Od, o = kd, kd = null, i !== null && (Od = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			Cd & 3 && ff(), Df(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === jd ? Ad++ : (Ad = 0, jd = t) : (Ad = 0, jd = null), Of(0, !1);
		}
	}
	function df(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Fa(t)));
	}
	function ff() {
		return Dd !== null && (Dd.skipTransition(), Dd = null), cf(), lf(), uf(), pf();
	}
	function pf() {
		if (bd !== 5) return !1;
		var e = xd, t = wd;
		wd = 0;
		var n = wt(Cd), r = k.T, a = A.p;
		try {
			A.p = 32 > n ? 32 : n, k.T = null, n = Td, Td = null;
			var o = xd, s = Cd;
			if (bd = 0, Sd = xd = null, Cd = 0, K & 6) throw Error(i(331));
			var c = K;
			if (K |= 4, Xu(o.current), Hu(o, o.current, s, n), K = c, Of(0, !1), nt && typeof nt.onPostCommitFiberRoot == "function") try {
				nt.onPostCommitFiberRoot(tt, o);
			} catch {}
			return !0;
		} finally {
			A.p = a, k.T = r, df(e, t);
		}
	}
	function mf(e, t, n) {
		t = Gi(n, t), t = Oc(e.stateNode, t, 2), e = bo(e, t, 2), e !== null && (vt(e, 2), Df(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) mf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				mf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (yd === null || !yd.has(r))) {
					e = Gi(n, e), n = kc(2), r = bo(t, n, 2), r !== null && (Ac(n, r, t, e), vt(r, 2), Df(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function hf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new ed();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (id = !0, i.add(n), e = gf.bind(null, e, t, n), t.then(e, e));
	}
	function gf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, q === e && (Y & n) === n && (od === 4 || od === 3 && (Y & 62914560) === Y && 300 > Ke() - hd ? K & 2 ? ld |= n : Hd(e, 0) : ld |= n, dd === Y && (dd = 0)), Df(e);
	}
	function _f(e, t) {
		t === 0 && (t = gt()), e = Ai(e, t), e !== null && (vt(e, t), Df(e));
	}
	function vf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), _f(e, n);
	}
	function yf(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), _f(e, n);
	}
	function bf(e, t) {
		return He(e, t);
	}
	var xf = null, Sf = null, Cf = !1, wf = !1, Tf = !1, Ef = 0;
	function Df(e) {
		e !== Sf && e.next === null && (Sf === null ? xf = Sf = e : Sf = Sf.next = e), wf = !0, Cf || (Cf = !0, Pf());
	}
	function Of(e, t) {
		if (!Tf && wf) {
			Tf = !0;
			do
				for (var n = !1, r = xf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - it(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Nf(r, a));
						} else a = Y, a = ft(r, r === q ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || pt(r, a) || (n = !0, Nf(r, a));
					}
					r = r.next;
				}
			while (n);
			Tf = !1;
		}
	}
	function kf() {
		Af();
	}
	function Af() {
		wf = Cf = !1;
		var e = 0;
		Ef !== 0 && gp() && (e = Ef);
		for (var t = Ke(), n = null, r = xf; r !== null;) {
			var i = r.next, a = jf(r, t);
			a === 0 ? (r.next = null, n === null ? xf = i : n.next = i, i === null && (Sf = n)) : (n = r, (e !== 0 || a & 3) && (wf = !0)), r = i;
		}
		bd !== 0 && bd !== 5 || Of(e, !1), Ef !== 0 && (Ef = 0);
	}
	function jf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - it(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = ht(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = q, n = Y, n = ft(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Ue(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || pt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Ue(r), wt(n)) {
				case 2:
				case 8:
					n = Ye;
					break;
				case 32:
					n = Xe;
					break;
				case 268435456:
					n = Qe;
					break;
				default: n = Xe;
			}
			return r = Mf.bind(null, e), n = He(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Ue(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Mf(e, t) {
		if (bd !== 0 && bd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (ff() && e.callbackNode !== n) return null;
		var r = Y;
		return r = ft(e, e === q ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Id(e, r, t), jf(e, Ke()), e.callbackNode != null && e.callbackNode === n ? Mf.bind(null, e) : null);
	}
	function Nf(e, t) {
		if (ff()) return null;
		Id(e, t, !0);
	}
	function Pf() {
		xp(function() {
			K & 6 ? He(Je, kf) : Af();
		});
	}
	function Ff() {
		if (Ef === 0) {
			var e = Va;
			e === 0 && (e = ct, ct <<= 1, !(ct & 261888) && (ct = 256)), Ef = e;
		}
		return Ef;
	}
	function If(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : bn(e);
	}
	function Lf(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = If((i[N] || null).action), o = r.submitter;
			o && (t = (t = o[N] || null) ? If(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Hn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Ef !== 0) {
								var e = new FormData(i, o);
								nc(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), nc(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var Rf = 0; Rf < _i.length; Rf++) {
		var zf = _i[Rf];
		vi(zf.toLowerCase(), "on" + (zf[0].toUpperCase() + zf.slice(1)));
	}
	vi(ci, "onAnimationEnd"), vi(li, "onAnimationIteration"), vi(di, "onAnimationStart"), vi("dblclick", "onDoubleClick"), vi("focusin", "onFocus"), vi("focusout", "onBlur"), vi(fi, "onTransitionRun"), vi(pi, "onTransitionStart"), vi(mi, "onTransitionCancel"), vi(hi, "onTransitionEnd"), Gt("onMouseEnter", ["mouseout", "mouseover"]), Gt("onMouseLeave", ["mouseout", "mouseover"]), Gt("onPointerEnter", ["pointerout", "pointerover"]), Gt("onPointerLeave", ["pointerout", "pointerover"]), Wt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Wt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Wt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Wt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Wt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Wt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Bf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Vf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Bf));
	function Hf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Ci(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Ci(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[At];
		n === void 0 && (n = t[At] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Kf(t, e, 2, !1), n.add(r));
	}
	function Uf(e, t, n) {
		var r = 0;
		t && (r |= 4), Kf(n, e, r, t);
	}
	var Wf = "_reactListening" + Math.random().toString(36).slice(2);
	function Gf(e) {
		if (!e[Wf]) {
			e[Wf] = !0, Ht.forEach(function(t) {
				t !== "selectionchange" && (Vf.has(t) || Uf(t, !1, e), Uf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Wf] || (t[Wf] = !0, Uf("selectionchange", !1, t));
		}
	}
	function Kf(e, t, n, r) {
		switch (wh(t)) {
			case 2:
				var i = vh;
				break;
			case 8:
				i = yh;
				break;
			default: i = bh;
		}
		n = i.bind(null, t, n, e), i = void 0, !jn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function qf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = It(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		On(function() {
			var r = a, i = Cn(n), s = [];
			e: {
				var c = gi.get(e);
				if (c !== void 0) {
					var l = Hn, u = e;
					switch (e) {
						case "keypress": if (Ln(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = or;
							break;
						case "focusin":
							u = "focus", l = Zn;
							break;
						case "focusout":
							u = "blur", l = Zn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Zn;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Yn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Xn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = lr;
							break;
						case ci:
						case li:
						case di:
							l = Qn;
							break;
						case hi:
							l = ur;
							break;
						case "scroll":
						case "scrollend":
							l = Wn;
							break;
						case "wheel":
							l = dr;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = $n;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = sr;
							break;
						case "submit":
							l = cr;
							break;
						case "toggle":
						case "beforetoggle": l = fr;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = kn(m, p), g != null && d.push(Jf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== Sn && (u = n.relatedTarget || n.fromElement) && (It(u) || u[kt])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? It(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Yn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = sr, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : Rt(c), h = l == null ? u : Rt(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, It(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? re(c, l, Xf) : null, c !== null && Zf(s, u, c, d, !1), l !== null && f !== null && Zf(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? Rt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = Mr;
					else if (Er(c)) {
						if (Nr) _ = Hr;
						else {
							_ = Br;
							var v = zr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && _n(r.elementType) && (_ = Mr) : _ = Vr;
					if (_ &&= _(e, r)) {
						Dr(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? Rt(r) : window, e) {
					case "focusin":
						(Er(v) || v.contentEditable === "true") && ($r = v, ei = r, L = null);
						break;
					case "focusout":
						L = ei = $r = null;
						break;
					case "mousedown":
						ti = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ti = !1, ni(s, n, i);
						break;
					case "selectionchange": if (Qr) break;
					case "keydown":
					case "keyup": ni(s, n, i);
				}
				var y;
				if (mr) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else Sr ? br(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (_r && n.locale !== "ko" && (Sr || b !== "onCompositionStart" ? b === "onCompositionEnd" && Sr && (y = In()) : (Nn = i, Pn = "value" in Nn ? Nn.value : Nn.textContent, Sr = !0)), v = Yf(r, b), 0 < v.length && (b = new er(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = xr(n), y !== null && (b.data = y)))), (y = gr ? Cr(e, n) : wr(e, n)) && (b = Yf(r, "onBeforeInput"), 0 < b.length && (v = new er("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Lf(s, e, r, n, i);
			}
			Hf(s, t);
		});
	}
	function Jf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Yf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = kn(e, n), i != null && r.unshift(Jf(e, i, a)), i = kn(e, t), i != null && r.push(Jf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Xf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Zf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = kn(n, a), l != null && o.unshift(Jf(n, l, c))) : i || (l = kn(n, a), l != null && o.push(Jf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Qf = /\r\n?/g, $f = /\u0000|\uFFFD/g;
	function ep(e) {
		return (typeof e == "string" ? e : "" + e).replace(Qf, "\n").replace($f, "");
	}
	function tp(e, t) {
		return t = ep(t), ep(e) === t;
	}
	function $(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || pn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && pn(e, "" + r);
				else return;
				break;
			case "className":
				Zt(e, "class", r);
				break;
			case "tabIndex":
				Zt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Zt(e, n, r);
				break;
			case "style":
				gn(e, r, o);
				return;
			case "data": if (t !== "object") {
				Zt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = bn(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", a.name, a, null), $(e, t, "formEncType", a.formEncType, a, null), $(e, t, "formMethod", a.formMethod, a, null), $(e, t, "formTarget", a.formTarget, a, null)) : ($(e, t, "encType", a.encType, a, null), $(e, t, "method", a.method, a, null), $(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = bn(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = xn);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = bn(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), Xt(e, "popover", r);
				break;
			case "xlinkActuate":
				Qt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Qt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Qt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Qt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Qt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Qt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Xt(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = vn.get(n) || n, Xt(e, n, r);
			else return;
		}
		I = !0;
	}
	function np(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				gn(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") pn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") pn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = xn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!Ut.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[N] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					I = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Xt(e, n, r);
				}
				return;
		}
		I = !0;
	}
	function rp(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: $(e, t, o, s, n, null);
					}
				}
				a && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				cn(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && un(e, !!r, n, !0) : un(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: $(e, t, s, c, n, null);
				}
				fn(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $(e, t, l, r, n, null));
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Bf.length; r++) Q(Bf[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (_n(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && np(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && $(e, t, c, r, n, null));
	}
	var ip = {};
	function ap(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (I = !0), o = m;
							break;
						case "name":
							m !== f && (I = !0), a = m;
							break;
						case "checked":
							m !== f && (I = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (I = !0), d = m;
							break;
						case "value":
							m !== f && (I = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (I = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				sn(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (I = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (I = !0), c = o;
						break;
					case "multiple": o !== l && (I = !0), s = o;
					default: o !== l && $(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? un(e, !!n, n ? [] : "", !1) : un(e, !!n, t, !0)) : un(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (I = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (I = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $(e, t, s, a, r, o);
				}
				dn(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (I = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (_n(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && np(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || np(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function op(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function sp() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && op(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && op(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var cp = null, lp = null;
	function up(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function dp(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function fp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function pp(e, t, n, r) {
		return n = up(n).createElement(e), n[Ot] = r, n[N] = t, rp(n, e, t), Bt(n), n;
	}
	function mp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var hp = null;
	function gp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== hp && (hp = e, !0) : (hp = null, !1);
	}
	var _p = typeof setTimeout == "function" ? setTimeout : void 0, vp = typeof clearTimeout == "function" ? clearTimeout : void 0, yp = typeof Promise == "function" ? Promise : void 0, bp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : _p, xp = typeof queueMicrotask == "function" ? queueMicrotask : yp === void 0 ? _p : function(e) {
		return yp.resolve(null).then(e).catch(Sp);
	};
	function Sp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Cp(e) {
		return e === "head";
	}
	function wp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Uh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") vm(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, vm(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[P] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && vm(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Uh(t);
	}
	function Tp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function Ep(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Dp(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Op(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function kp(e) {
		return Op(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function Ap(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Op(t, n, e);
	}
	function jp(e) {
		return e.documentElement.clientHeight;
	}
	function Mp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Np(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (jp(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Zm(f), u > eh) {
									s.length = o;
									break;
								}
								f = new Promise(Mp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Pp(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Pp.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : S({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Pp.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Pp.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Fp(e) {
		return {
			name: e,
			group: new Pp("group", e),
			imagePair: new Pp("image-pair", e),
			old: new Pp("old", e),
			new: new Pp("new", e)
		};
	}
	function Ip(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Ip.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Vp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = zp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), f(this._fragmentFiber.child, !1, Lp, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Lp(e, t, n, r) {
		return _(e).addEventListener(t, n, r), !1;
	}
	Ip.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Vp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = zp(i.optionsOrUseCapture), f(this._fragmentFiber.child, !1, Rp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Rp(e, t, n, r) {
		return _(e).removeEventListener(t, n, r), !1;
	}
	function zp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function Bp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Vp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = Bp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && Bp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Ip.prototype.dispatchEvent = function(e) {
		var t = p(this._fragmentFiber);
		if (t === null) return !0;
		t = _(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, zp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, zp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Ip.prototype.focus = function(e) {
		f(this._fragmentFiber.child, !0, Hp, e, void 0, void 0);
	};
	function Hp(e, t) {
		return e.tag !== 6 && (e = _(e), mm(e, t));
	}
	Ip.prototype.focusLast = function(e) {
		var t = [];
		f(this._fragmentFiber.child, !0, Up, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Hp(t[n], e); n--);
	};
	function Up(e, t) {
		return t.push(e), !1;
	}
	Ip.prototype.blur = function() {
		var e = p(this._fragmentFiber);
		e !== null && (e = _(e), e = up(e).activeElement, e !== null && f(this._fragmentFiber.child, !1, Wp, e, void 0, void 0));
	};
	function Wp(e, t) {
		return e.tag !== 6 && (e = _(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Ip.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), f(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = _(e), t.observe(e)), !1;
	}
	Ip.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), f(this._fragmentFiber.child, !1, Kp, e, void 0, void 0);
			for (var n = t = 0; n < qp.length; n++) {
				var r = qp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : qp[t++] = r;
			}
			qp.length = t;
		}
	};
	function Kp(e, t) {
		return e.tag === 6 || (e = _(e), t.unobserve(e)), !1;
	}
	var qp = [], Jp = !1;
	function Yp(e, t, n) {
		qp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), Jp || (Jp = !0, hm(function() {
			Jp = !1;
			var e = qp;
			qp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Ip.prototype.getClientRects = function() {
		var e = [];
		return f(this._fragmentFiber.child, !1, Xp, e, void 0, void 0), e;
	};
	function Xp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = _(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Ip.prototype.getRootNode = function(e) {
		var t = p(this._fragmentFiber);
		return t === null ? this : _(t).getRootNode(e);
	}, Ip.prototype.compareDocumentPosition = function(e) {
		var t = p(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		f(this._fragmentFiber.child, !1, Up, n, void 0, void 0);
		var r = _(t);
		if (n.length === 0) {
			if (n = r, m(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = h(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = _(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = _(n[0]), i = _(n[n.length - 1]);
		var a = m(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Zp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Zp(e, t, n, r, i) {
		var a = It(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = p(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = re(n, a, te), t === null ? t = !1 : (f(t, !0, b, a, n), a = v, v = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = re(r, a, te), t === null ? t = !1 : (f(t, !0, ee, a, r), a = v, y = v = null, t = a !== null)), t) : !1;
	}
	function Qp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Ip.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		f(this._fragmentFiber.child, !1, Up, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = h(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || p(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = _(r), Qp(e, n);
				return;
			}
			if (r = _(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = _(a), Qp(a, n)) : _(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function $p(e, t) {
		return e = _(e), em(e, t), !1;
	}
	function em(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function tm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, zp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < qp.length; i++) {
				var a = qp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (qp[r++] = a);
			}
			qp.length = r, n.observe(e);
		}), em(e, t));
	}
	function nm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, zp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Yp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function rm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					rm(n), Ft(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function im(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[P]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = um(e.nextSibling), e === null) break;
		}
		return null;
	}
	function am(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = um(e.nextSibling), e === null)) return null;
		return e;
	}
	function om(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = um(e.nextSibling), e === null)) return null;
		return e;
	}
	function sm(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function cm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function lm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function um(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var dm = null;
	function fm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return um(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function pm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function mm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function hm(e) {
		bp(function() {
			bp(function(t) {
				return e(t);
			});
		});
	}
	function gm(e, t, n) {
		switch (t = up(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function _m(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, ip, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === xn && (e.onclick = null), Ft(e);
	}
	function vm(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Ft(e);
	}
	var ym = /* @__PURE__ */ new Map(), bm = /* @__PURE__ */ new Set();
	function xm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var Sm = A.d;
	A.d = {
		f: Cm,
		r: wm,
		D: Dm,
		C: Om,
		L: km,
		m: Am,
		X: Mm,
		S: jm,
		M: Nm
	};
	function Cm() {
		var e = Sm.f(), t = Bd();
		return e || t;
	}
	function wm(e) {
		var t = Lt(e);
		t !== null && t.tag === 5 && t.type === "form" ? ic(t) : Sm.r(e);
	}
	var Tm = typeof document > "u" ? null : document;
	function Em(e, t, n) {
		var r = Tm;
		if (r && typeof t == "string" && t) {
			var i = on(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), bm.has(i) || (bm.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), rp(t, "link", e), Bt(t), r.head.appendChild(t)));
		}
	}
	function Dm(e) {
		Sm.D(e), Em("dns-prefetch", e, null);
	}
	function Om(e, t) {
		Sm.C(e, t), Em("preconnect", e, t);
	}
	function km(e, t, n) {
		Sm.L(e, t, n);
		var r = Tm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + on(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + on(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + on(n.imageSizes) + "\"]")) : i += "[href=\"" + on(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Fm(e);
					break;
				case "script": a = zm(e);
			}
			if (!(ym.has(a) || (e = S({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), ym.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Im(a)) || t === "script" && r.querySelector(Bm(a))))) {
				var o = r.createElement("link");
				rp(o, "link", e), t === "style" && (o[Pt] = !0, o.onload = o.onerror = function() {
					Vt(o);
				}), Bt(o), r.head.appendChild(o);
			}
		}
	}
	function Am(e, t) {
		Sm.m(e, t);
		var n = Tm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + on(r) + "\"][href=\"" + on(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = zm(e);
			}
			if (!ym.has(a) && (e = S({
				rel: "modulepreload",
				href: e
			}, t), ym.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Bm(a))) return;
				}
				r = n.createElement("link"), rp(r, "link", e), Bt(r), n.head.appendChild(r);
			}
		}
	}
	function jm(e, t, n) {
		Sm.S(e, t, n);
		var r = Tm;
		if (r && e) {
			var i = zt(r).hoistableStyles, a = Fm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Im(a))) s.loading = 5;
				else {
					e = S({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = ym.get(a)) && Um(e, n);
					var c = o = r.createElement("link");
					Bt(c), rp(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Hm(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Mm(e, t) {
		Sm.X(e, t);
		var n = Tm;
		if (n && e) {
			var r = zt(n).hoistableScripts, i = zm(e), a = r.get(i);
			a || (a = n.querySelector(Bm(i)), a || (e = S({
				src: e,
				async: !0
			}, t), (t = ym.get(i)) && Wm(e, t), a = n.createElement("script"), Bt(a), rp(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t) {
		Sm.M(e, t);
		var n = Tm;
		if (n && e) {
			var r = zt(n).hoistableScripts, i = zm(e), a = r.get(i);
			a || (a = n.querySelector(Bm(i)), a || (e = S({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = ym.get(i)) && Wm(e, t), a = n.createElement("script"), Bt(a), rp(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Pm(e, t, n, r) {
		var a = (a = ke.current) ? xm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Fm(n.href), t = zt(a).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Fm(n.href);
					var o = zt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Im(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = ym.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, ym.set(e, o)), Rm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = zm(n), t = zt(a).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Fm(e) {
		return "href=\"" + on(e) + "\"";
	}
	function Im(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Lm(e) {
		return S({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Rm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[Pt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[Pt] = !0, t.onload = t.onerror = Vt.bind(null, t), rp(t, "link", n), Bt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function zm(e) {
		return "[src=\"" + on(e) + "\"]";
	}
	function Bm(e) {
		return "script[async]" + e;
	}
	function Vm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + on(n.href) + "\"]");
				if (r) return t.instance = r, Bt(r), r;
				var a = S({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Bt(r), rp(r, "style", a), Hm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Fm(n.href);
				var o = e.querySelector(Im(a));
				if (o) return t.state.loading |= 4, t.instance = o, Bt(o), o;
				r = Lm(n), (a = ym.get(a)) && Um(r, a), o = (e.ownerDocument || e).createElement("link"), Bt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), rp(o, "link", r), t.state.loading |= 4, Hm(o, n.precedence, e), t.instance = o;
			case "script": return o = zm(n.src), (a = e.querySelector(Bm(o))) ? (t.instance = a, Bt(a), a) : (r = n, (a = ym.get(o)) && (r = S({}, n), Wm(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Bt(a), rp(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Hm(r, n.precedence, e));
		return t.instance;
	}
	function Hm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Um(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Wm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Gm = null;
	function Km(e, t, n) {
		if (Gm === null) {
			var r = /* @__PURE__ */ new Map(), i = Gm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Gm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[P] || a[Ot] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function qm(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Jm(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Ym(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Xm(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Zm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function Qm(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Zm(t), e.suspenseyImages.push(t)), e = ih.bind(e), t.decode().then(e, e));
	}
	function $m(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Fm(r.href), a = t.querySelector(Im(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = rh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Bt(a);
					return;
				}
				a = t.ownerDocument || t, r = Lm(r), (i = ym.get(i)) && Um(r, i), a = a.createElement("link"), Bt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), rp(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = rh.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var eh = 0;
	function th(e, t) {
		return e.stylesheets && e.count === 0 && oh(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && oh(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && eh === 0 && (eh = 62500 * sp());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && oh(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > eh ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function nh(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) oh(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function rh() {
		this.count--, nh(this);
	}
	function ih() {
		this.imgCount--, nh(this);
	}
	var ah = null;
	function oh(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ah = /* @__PURE__ */ new Map(), t.forEach(sh, e), ah = null, rh.call(e));
	}
	function sh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ah.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ah.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = rh.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var ch = {
		$$typeof: ue,
		Provider: null,
		Consumer: null,
		_currentValue: Se,
		_currentValue2: Se,
		_threadCount: 0
	};
	function lh(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = _t(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = _t(0), this.hiddenUpdates = _t(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function uh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new lh(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Fi(3, null, null, t), e.current = a, a.stateNode = e, t = Pa(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, _o(a), e;
	}
	function dh(e) {
		return e ? (e = Ni, e) : Ni;
	}
	function fh(e, t, n, r, i, a) {
		i = dh(i), r.context === null ? r.context = i : r.pendingContext = i, r = yo(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = bo(e, r, t), n !== null && (Fd(n, e, t), xo(n, e, t));
	}
	function ph(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function mh(e, t) {
		ph(e, t), (e = e.alternate) && ph(e, t);
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Ai(e, 67108864);
			t !== null && Fd(t, e, 67108864), mh(e, 67108864);
		}
	}
	function gh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Md();
			t = Ct(t);
			var n = Ai(e, t);
			n !== null && Fd(n, e, t), mh(e, t);
		}
	}
	var _h = !0;
	function vh(e, t, n, r) {
		var i = k.T;
		k.T = null;
		var a = A.p;
		try {
			A.p = 2, bh(e, t, n, r);
		} finally {
			A.p = a, k.T = i;
		}
	}
	function yh(e, t, n, r) {
		var i = k.T;
		k.T = null;
		var a = A.p;
		try {
			A.p = 8, bh(e, t, n, r);
		} finally {
			A.p = a, k.T = i;
		}
	}
	function bh(e, t, n, r) {
		if (_h) {
			var i = xh(r);
			if (i === null) qf(e, t, r, Sh, n), Nh(e, r);
			else if (Fh(i, e, t, n, r)) r.stopPropagation();
			else if (Nh(e, r), t & 4 && -1 < Mh.indexOf(e)) {
				for (; i !== null;) {
					var a = Lt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = dt(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - it(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Df(a), !(K & 6) && (_d = Ke() + 500, Of(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Ai(a, 2), s !== null && Fd(s, a, 2), Bd(), mh(a, 2);
					}
					if (a = xh(r), a === null && qf(e, t, r, Sh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else qf(e, t, r, null, n);
		}
	}
	function xh(e) {
		return e = Cn(e), Ch(e);
	}
	var Sh = null;
	function Ch(e) {
		if (Sh = null, e = It(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return Sh = e, null;
	}
	function wh(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (qe()) {
				case Je: return 2;
				case Ye: return 8;
				case Xe:
				case Ze: return 32;
				case Qe: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var Th = !1, Eh = null, Dh = null, Oh = null, kh = /* @__PURE__ */ new Map(), Ah = /* @__PURE__ */ new Map(), jh = [], Mh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Nh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Eh = null;
				break;
			case "dragenter":
			case "dragleave":
				Dh = null;
				break;
			case "mouseover":
			case "mouseout":
				Oh = null;
				break;
			case "pointerover":
			case "pointerout":
				kh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": Ah.delete(t.pointerId);
		}
	}
	function Ph(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Lt(t), t !== null && hh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Fh(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Eh = Ph(Eh, e, t, n, r, i), !0;
			case "dragenter": return Dh = Ph(Dh, e, t, n, r, i), !0;
			case "mouseover": return Oh = Ph(Oh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return kh.set(a, Ph(kh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, Ah.set(a, Ph(Ah.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Ih(e) {
		var t = It(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, Et(e.priority, function() {
							gh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, Et(e.priority, function() {
							gh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Lh(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = xh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Sn = r, n.target.dispatchEvent(r), Sn = null;
			} else return t = Lt(n), t !== null && hh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Rh(e, t, n) {
		Lh(e) && n.delete(t);
	}
	function zh() {
		Th = !1, Eh !== null && Lh(Eh) && (Eh = null), Dh !== null && Lh(Dh) && (Dh = null), Oh !== null && Lh(Oh) && (Oh = null), kh.forEach(Rh), Ah.forEach(Rh);
	}
	function Bh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, Th || (Th = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, zh)));
	}
	var Vh = null;
	function Hh(e) {
		Vh !== e && (Vh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Vh === e && (Vh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Ch(r || n) === null) continue;
					break;
				}
				var a = Lt(n);
				a !== null && (e.splice(t, 3), t -= 3, nc(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Uh(e) {
		function t(t) {
			return Bh(t, e);
		}
		Eh !== null && Bh(Eh, e), Dh !== null && Bh(Dh, e), Oh !== null && Bh(Oh, e), kh.forEach(t), Ah.forEach(t);
		for (var n = 0; n < jh.length; n++) {
			var r = jh[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < jh.length && (n = jh[0], n.blockedOn === null);) Ih(n), n.blockedOn === null && jh.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[N] || null;
			if (typeof a == "function") o || Hh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[N] || null) s = o.formAction;
					else if (Ch(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Hh(n);
			}
		}
	}
	function Wh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Gh(e) {
		this._internalRoot = e;
	}
	Kh.prototype.render = Gh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		fh(t.current, Md(), e, t, null, null);
	}, Kh.prototype.unmount = Gh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			fh(e.current, 2, null, e, null, null), Bd(), t[kt] = null;
		}
	};
	function Kh(e) {
		this._internalRoot = e;
	}
	Kh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = Tt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < jh.length && t !== 0 && t < jh[n].priority; n++);
			jh.splice(n, 0, e), n === 0 && Ih(e);
		}
	};
	var qh = n.version;
	if (qh !== "19.3.1") throw Error(i(527, qh, "19.3.1"));
	A.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode, e;
	};
	var Jh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: k,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Yh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Yh.isDisabled && Yh.supportsFiber) try {
			tt = Yh.inject(Jh), nt = Yh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = wc, s = Tc, c = W;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = uh(e, 1, !1, null, null, n, r, null, o, s, c, Wh), e[kt] = t.current, Gf(e), new Gh(t);
	};
})), oe = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = ae();
})), C = /* @__PURE__ */ c(x(), 1), se = ie(), w = oe(), ce = {
	BOOST: "boost",
	SETBACK: "setback",
	ABILITY: "ability",
	DIFFICULTY: "difficulty",
	PROFICIENCY: "proficiency",
	CHALLENGE: "challenge"
}, le = {
	boost: [
		{ blank: !0 },
		{ blank: !0 },
		{ success: 1 },
		{
			success: 1,
			advantage: 1
		},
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
		{
			success: 1,
			advantage: 1
		},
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
		{
			failure: 1,
			threat: 1
		}
	],
	proficiency: [
		{ blank: !0 },
		{ success: 1 },
		{ success: 1 },
		{ success: 2 },
		{ success: 2 },
		{ advantage: 1 },
		{
			success: 1,
			advantage: 1
		},
		{
			success: 1,
			advantage: 1
		},
		{
			success: 1,
			advantage: 1
		},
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
		{
			failure: 1,
			threat: 1
		},
		{
			failure: 1,
			threat: 1
		},
		{ threat: 2 },
		{ threat: 2 },
		{ despair: 1 }
	]
}, ue = class {
	skillName;
	baseDice;
	additionalDice;
	isCustom;
	constructor(e, t, n, r) {
		this.skillName = e, this.baseDice = {
			ability: t || 0,
			proficiency: n || 0
		}, this.additionalDice = {
			boost: 0,
			setback: 0,
			difficulty: 0,
			challenge: 0
		}, this.isCustom = !!r;
	}
	rollDice() {
		let e = {
			boost: this._rollDiceType(ce.BOOST, this.additionalDice.boost),
			setback: this._rollDiceType(ce.SETBACK, this.additionalDice.setback),
			ability: this._rollDiceType(ce.ABILITY, this.baseDice.ability),
			difficulty: this._rollDiceType(ce.DIFFICULTY, this.additionalDice.difficulty),
			proficiency: this._rollDiceType(ce.PROFICIENCY, this.baseDice.proficiency),
			challenge: this._rollDiceType(ce.CHALLENGE, this.additionalDice.challenge)
		};
		return this._processResults(e);
	}
	_rollDiceType(e, t) {
		let n = [], r = le[e];
		for (let e = 0; e < t; e++) {
			let e = Math.floor(Math.random() * r.length);
			n.push({
				...r[e],
				faceIndex: e + 1
			});
		}
		return n;
	}
	_processResults(e) {
		let t = 0, n = 0, r = 0, i = 0, a = 0, o = 0;
		for (let n of e.boost) t += n.success || 0, r += n.advantage || 0, a += n.triumph || 0;
		for (let n of e.ability) t += n.success || 0, r += n.advantage || 0;
		for (let n of e.proficiency) t += n.success || 0, r += n.advantage || 0, a += n.triumph || 0;
		for (let t of e.setback) n += t.failure || 0, i += t.threat || 0;
		for (let t of e.difficulty) n += t.failure || 0, i += t.threat || 0;
		for (let t of e.challenge) n += t.failure || 0, i += t.threat || 0, o += t.despair || 0;
		let s = Math.max(0, t - n), c = Math.max(0, r - i), l = Math.max(0, i - r);
		return {
			rolls: e,
			summary: {
				success: s,
				failure: Math.max(0, n - t),
				advantage: c,
				threat: l,
				triumph: a,
				despair: o
			}
		};
	}
	static getDiceVisuals() {
		return {
			boost: {
				symbol: "j",
				color: "#72cedd",
				label: "Boost"
			},
			setback: {
				symbol: "j",
				color: "#000000",
				label: "Setback"
			},
			ability: {
				symbol: "k",
				color: "#41ad48",
				label: "Ability"
			},
			difficulty: {
				symbol: "k",
				color: "#522381",
				label: "Difficulty"
			},
			proficiency: {
				symbol: "l",
				color: "#ffff00",
				label: "Proficiency"
			},
			challenge: {
				symbol: "l",
				color: "#761214",
				label: "Challenge"
			}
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
}, T = /* @__PURE__ */ c((/* @__PURE__ */ o(((e, t) => {
	var n;
	(function() {
		var e = {}.hasOwnProperty;
		function r() {
			for (var e = "", t = 0; t < arguments.length; t++) {
				var n = arguments[t];
				n && (e = a(e, i(n)));
			}
			return e;
		}
		function i(t) {
			if (typeof t == "string" || typeof t == "number") return t;
			if (typeof t != "object") return "";
			if (Array.isArray(t)) return r.apply(null, t);
			if (t.toString !== Object.prototype.toString && !t.toString.toString().includes("[native code]")) return t.toString();
			var n = "";
			for (var i in t) e.call(t, i) && t[i] && (n = a(n, i));
			return n;
		}
		function a(e, t) {
			return t ? e ? e + " " + t : e + t : e;
		}
		t !== void 0 && t.exports ? (r.default = r, t.exports = r) : typeof n == "function" && typeof n.amd == "object" && n.amd ? n("classnames", [], function() {
			return r;
		}) : window.classNames = r;
	})();
})))(), 1), de = {
	diceRow: "_diceRow_14522_3",
	diceGroup: "_diceGroup_14522_25",
	diceInputGroup: "_diceInputGroup_14522_63",
	diceInput: "_diceInput_14522_63",
	dieIcon: "_dieIcon_14522_91",
	dieProficiency: "_dieProficiency_14522_111",
	dieAbility: "_dieAbility_14522_119",
	diceInfo: "_diceInfo_14522_127"
}, E = /* @__PURE__ */ function(e) {
	return e[e.Inherit = -1] = "Inherit", e[e.None = 0] = "None", e[e.Limited = 1] = "Limited", e[e.Observer = 2] = "Observer", e[e.Owner = 3] = "Owner", e;
}({}), fe = {
	button: "_button_956bb_10",
	sm: "_sm_956bb_52",
	md: "_md_956bb_58",
	lg: "_lg_956bb_64",
	square: "_square_956bb_72",
	primary: "_primary_956bb_90",
	secondary: "_secondary_956bb_107",
	ghost: "_ghost_956bb_124"
}, pe = (0, C.createContext)({}), me = "default", he = ({ actor: e }) => {
	if (!e) return E.Owner;
	let t = game.user;
	return t ? t.isGM ? E.Owner : (t?._id ? e.ownership[t._id] : void 0) ?? e.ownership[me] ?? E.Inherit : E.Inherit;
}, ge = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), D = (/* @__PURE__ */ o(((e, t) => {
	t.exports = ge();
})))();
function O({ variant: e = "secondary", size: t = "md", square: n = !1, className: r, children: i, permissionToEdit: a, ...o }) {
	let { actor: s } = (0, C.useContext)(pe) || {}, c = he({ actor: s });
	return /* @__PURE__ */ (0, D.jsx)("button", {
		...o,
		type: "button",
		className: (0, T.default)(fe.button, fe[e], fe[t], { [fe.square]: n }, r),
		disabled: o.disabled || c < (a ?? E.Owner),
		children: i
	});
}
// src/components/dice/BaseDicePool.tsx
function _e({ proficiencyDice: e, abilityDice: t, isCustomRoll: n, onIncrementProficiency: r, onIncrementAbility: i, onDecrementProficiency: a, onDecrementAbility: o }) {
	return /* @__PURE__ */ (0, D.jsxs)(D.Fragment, { children: [/* @__PURE__ */ (0, D.jsx)("h3", { children: "Base Dice Pool" }), /* @__PURE__ */ (0, D.jsxs)("div", {
		className: de.diceRow,
		children: [/* @__PURE__ */ (0, D.jsxs)("div", {
			className: de.diceGroup,
			children: [
				/* @__PURE__ */ (0, D.jsx)("label", { children: "Proficiency Dice" }),
				n && /* @__PURE__ */ (0, D.jsxs)("div", {
					className: de.diceInputGroup,
					children: [
						/* @__PURE__ */ (0, D.jsx)(O, {
							square: !0,
							size: "sm",
							onClick: a,
							children: "−"
						}),
						/* @__PURE__ */ (0, D.jsx)("input", {
							type: "number",
							className: de.diceInput,
							value: e,
							min: "0",
							readOnly: !0
						}),
						/* @__PURE__ */ (0, D.jsx)(O, {
							square: !0,
							size: "sm",
							onClick: r,
							children: "+"
						})
					]
				}),
				/* @__PURE__ */ (0, D.jsx)("span", {
					className: (0, T.default)(de.diceInfo, de.dieProficiency),
					children: Array.from({ length: e }).map((e, t) => /* @__PURE__ */ (0, D.jsx)("div", {
						className: (0, T.default)(de.dieIcon, de.dieProficiency),
						children: "l"
					}, `prof-${t}`))
				})
			]
		}), /* @__PURE__ */ (0, D.jsxs)("div", {
			className: de.diceGroup,
			children: [
				/* @__PURE__ */ (0, D.jsx)("label", { children: "Ability Dice" }),
				n && /* @__PURE__ */ (0, D.jsxs)("div", {
					className: de.diceInputGroup,
					children: [
						/* @__PURE__ */ (0, D.jsx)(O, {
							square: !0,
							size: "sm",
							onClick: o,
							children: "−"
						}),
						/* @__PURE__ */ (0, D.jsx)("input", {
							type: "number",
							className: de.diceInput,
							value: t,
							min: "0",
							readOnly: !0
						}),
						/* @__PURE__ */ (0, D.jsx)(O, {
							square: !0,
							size: "sm",
							onClick: i,
							children: "+"
						})
					]
				}),
				/* @__PURE__ */ (0, D.jsx)("span", {
					className: (0, T.default)(de.diceInfo, de.dieAbility),
					children: Array.from({ length: t }).map((e, t) => /* @__PURE__ */ (0, D.jsx)("div", {
						className: (0, T.default)(de.dieIcon, de.dieAbility),
						children: "k"
					}, `abil-${t}`))
				})
			]
		})]
	})] });
}
var ve = {
	additionalDice: "_additionalDice_vpqir_2",
	diceModifier: "_diceModifier_vpqir_9",
	diceInputGroup: "_diceInputGroup_vpqir_28",
	diceInput: "_diceInput_vpqir_28",
	diceInfo: "_diceInfo_vpqir_42",
	boost: "_boost_vpqir_49",
	setback: "_setback_vpqir_52",
	difficulty: "_difficulty_vpqir_55",
	challenge: "_challenge_vpqir_58"
};
// src/components/dice/AdditionalDiceModifier.tsx
function ye({ label: e, diceType: t, value: n, displayValue: r, onIncrement: i, onDecrement: a }) {
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: ve.diceModifier,
		children: [
			/* @__PURE__ */ (0, D.jsx)("label", { children: e }),
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: ve.diceInputGroup,
				children: [
					/* @__PURE__ */ (0, D.jsx)(O, {
						square: !0,
						size: "sm",
						onClick: () => a(t),
						children: "−"
					}),
					/* @__PURE__ */ (0, D.jsx)("input", {
						type: "number",
						className: ve.diceInput,
						value: n,
						min: "0",
						readOnly: !0
					}),
					/* @__PURE__ */ (0, D.jsx)(O, {
						square: !0,
						size: "sm",
						onClick: () => i(t),
						children: "+"
					})
				]
			}),
			/* @__PURE__ */ (0, D.jsx)("span", {
				className: (0, T.default)(ve.diceInfo, ve[t]),
				children: r
			})
		]
	});
}
var be = {
	diceRollerDialog: "_diceRollerDialog_1g848_3",
	diceRow: "_diceRow_1g848_61",
	diceConfiguration: "_diceConfiguration_1g848_83",
	diceActions: "_diceActions_1g848_91",
	btn: "_btn_1g848_105",
	diceResults: "_diceResults_1g848_143",
	diceRolls: "_diceRolls_1g848_159",
	diceGroupDisplay: "_diceGroupDisplay_1g848_173",
	dieResult: "_dieResult_1g848_185",
	dieShape: "_dieShape_1g848_205",
	dieSymbols: "_dieSymbols_1g848_221",
	rollSummary: "_rollSummary_1g848_245",
	summaryItem: "_summaryItem_1g848_265",
	symbol: "_symbol_1g848_283",
	count: "_count_1g848_299",
	success: "_success_1g848_311",
	failure: "_failure_1g848_319",
	advantage: "_advantage_1g848_327",
	threat: "_threat_1g848_335",
	triumph: "_triumph_1g848_343",
	despair: "_despair_1g848_351"
};
// src/components/dice/DiceRollerDialog.tsx
function xe({ skillName: e, proficiencyDice: t, abilityDice: n, isCustom: r = !1, onRoll: i }) {
	let a = r, [o, s] = (0, C.useState)(t || 0), [c, l] = (0, C.useState)(n || 0), [u, d] = (0, C.useState)({
		boost: 0,
		setback: 0,
		difficulty: 0,
		challenge: 0
	}), f = (e) => {
		d((t) => ({
			...t,
			[e]: t[e] + 1
		}));
	}, p = (e) => {
		d((t) => ({
			...t,
			[e]: Math.max(0, t[e] - 1)
		}));
	}, m = () => s((e) => e + 1), h = () => s((e) => Math.max(0, e - 1)), g = () => l((e) => e + 1), _ = () => l((e) => Math.max(0, e - 1)), v = () => {
		i && i({
			proficiencyDice: o,
			abilityDice: c,
			additionalDice: u
		});
	}, y = (0, C.useMemo)(() => " j ".repeat(u.boost), [u.boost]), b = (0, C.useMemo)(() => " j ".repeat(u.setback), [u.setback]), ee = (0, C.useMemo)(() => " k ".repeat(u.challenge), [u.challenge]), te = (0, C.useMemo)(() => " l ".repeat(u.difficulty), [u.difficulty]);
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: be.diceRollerDialog,
		children: [
			/* @__PURE__ */ (0, D.jsx)("h2", { children: e }),
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: be.diceConfiguration,
				children: [/* @__PURE__ */ (0, D.jsx)(_e, {
					proficiencyDice: o,
					abilityDice: c,
					isCustomRoll: a,
					onIncrementProficiency: m,
					onDecrementProficiency: h,
					onIncrementAbility: g,
					onDecrementAbility: _
				}), /* @__PURE__ */ (0, D.jsxs)("div", {
					className: be.additionalDice,
					children: [
						/* @__PURE__ */ (0, D.jsx)("h3", { children: "Additional Dice" }),
						/* @__PURE__ */ (0, D.jsxs)("div", {
							className: be.diceRow,
							children: [/* @__PURE__ */ (0, D.jsx)(ye, {
								label: "Boost Dice",
								diceType: "boost",
								value: u.boost,
								displayValue: y,
								onIncrement: f,
								onDecrement: p
							}), /* @__PURE__ */ (0, D.jsx)(ye, {
								label: "Setback Dice",
								diceType: "setback",
								value: u.setback,
								displayValue: b,
								onIncrement: f,
								onDecrement: p
							})]
						}),
						/* @__PURE__ */ (0, D.jsxs)("div", {
							className: be.diceRow,
							children: [/* @__PURE__ */ (0, D.jsx)(ye, {
								label: "Difficulty Dice",
								diceType: "difficulty",
								value: u.difficulty,
								displayValue: te,
								onIncrement: f,
								onDecrement: p
							}), /* @__PURE__ */ (0, D.jsx)(ye, {
								label: "Challenge Dice",
								diceType: "challenge",
								value: u.challenge,
								displayValue: ee,
								onIncrement: f,
								onDecrement: p
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: be.diceActions,
				children: /* @__PURE__ */ (0, D.jsx)(O, {
					variant: "primary",
					size: "lg",
					onClick: v,
					children: "Roll Dice"
				})
			})
		]
	});
}
// src/js/utils/chat-helpers.ts
async function k(e, t) {
	let n = t.summary, r = t.rolls, i = `<div class="genesys-roll-result">
      ${!e.isCustom && e.skillName ? `<h3>${e.skillName} Roll</h3>` : "Custom Roll"}

      <div class="dice-rolls-summary">`;
	for (let e of [
		"proficiency",
		"ability",
		"boost",
		"challenge",
		"difficulty",
		"setback"
	]) {
		let t = r[e];
		if (t.length === 0) continue;
		let n = ue.getDiceVisuals()[e], a = "";
		for (let e = 0; e < t.length; e++) a += `<span style="font-family: Genesys; font-size: 16px; color: ${n.color}; margin-right: 4px;">${n.symbol}</span>`;
		i += `<div class="dice-type-group" style="margin: 8px 0;">
        <div style="color: #000000; margin-bottom: 4px;">
          <strong>${n.label}:</strong> ${a}
        </div>
        <div style="font-family: Genesys; font-size: 16px; color: #000000; letter-spacing: 2px;">`;
		for (let e of t) {
			if (e.blank) i += "−";
			else {
				if (e.success) for (let t = 0; t < e.success; t++) i += "<span style=\"color: #41ad48;\">s</span>";
				if (e.failure) for (let t = 0; t < e.failure; t++) i += "<span style=\"color: #ef4444;\">f</span>";
				if (e.advantage) for (let t = 0; t < e.advantage; t++) i += "<span style=\"color: #3b82f6;\">a</span>";
				if (e.threat) for (let t = 0; t < e.threat; t++) i += "<span style=\"color: #f97316;\">h</span>";
				e.triumph && (i += "<span style=\"color: #d4af37;\">t</span>"), e.despair && (i += "<span style=\"color: #991b1b;\">d</span>");
			}
			i += " ";
		}
		i += "</div></div>";
	}
	i += "</div>\n\n    <div class=\"roll-summary\" style=\"margin-top: 12px; padding: 12px; background: #3a3a3a; border-radius: 3px; border: 1px solid #505050; display: grid; grid-template-columns: 1fr auto; gap: 12px;\">", n.success > 0 ? i += `<div style="font-size: 14px;"><strong style="color: #41ad48;">(${n.success}) Success${n.success === 1 ? "" : "es"}!</strong></div>` : n.failure > 0 ? i += `<div style="font-size: 14px;"><strong style="color: #ef4444;">(${n.failure}) Failure${n.failure === 1 ? "" : "s"}!</strong></div>` : i += "<div style=\"font-size: 14px;\"><strong style=\"color: #ef4444;\">(0) Failure!</strong></div>", i += "<div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;\">", n.success > 0 ? i += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
        <div style="font-family: Genesys; font-size: 16px; color: #41ad48;">s</div>
        <div style="color: #41ad48; font-weight: bold; font-size: 11px;">${n.success}</div>
      </div>` : n.failure > 0 && (i += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
        <div style="font-family: Genesys; font-size: 16px; color: #ef4444;">f</div>
        <div style="color: #ef4444; font-weight: bold; font-size: 11px;">${n.failure}</div>
      </div>`), i += "</div>", (n.advantage > 0 || n.threat > 0) && (n.advantage > 0 ? i += `<div style="font-size: 14px;"><strong style="color: #3b82f6;">(${n.advantage}) Advantage${n.advantage === 1 ? "" : "s"}!</strong></div>` : n.threat > 0 && (i += `<div style="font-size: 14px;"><strong style="color: #f97316;">(${n.threat}) Threat${n.threat === 1 ? "" : "s"}!</strong></div>`), i += "<div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;\">", n.advantage > 0 && (i += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #3b82f6;">a</div>
          <div style="color: #3b82f6; font-weight: bold; font-size: 11px;">${n.advantage}</div>
        </div>`), n.threat > 0 && n.advantage === 0 && (i += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #f97316;">h</div>
          <div style="color: #f97316; font-weight: bold; font-size: 11px;">${n.threat}</div>
        </div>`), i += "</div>"), n.triumph > 0 && (i += `<div style="font-size: 14px;"><strong style="color: #d4af37;">▲ (${n.triumph}) Triumph${n.triumph === 1 ? "" : "s"}!</strong></div>`, i += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">
        <div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #d4af37;">t</div>
          <div style="color: #d4af37; font-weight: bold; font-size: 11px;">${n.triumph}</div>
        </div>
      </div>`), n.despair > 0 && (i += `<div style="font-size: 14px;"><strong style="color: #991b1b;">▼ (${n.despair}) Despair!</strong></div>`, i += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">
        <div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #991b1b;">d</div>
          <div style="color: #991b1b; font-weight: bold; font-size: 11px;">${n.despair}</div>
        </div>
      </div>`), i += "</div></div>", await ChatMessage.create({
		content: i,
		speaker: ChatMessage.getSpeaker({ actor: game.user?.character ?? null })
	});
}
// src/js/dialogs/dice-roller.ts
var A = class extends foundry.applications.api.ApplicationV2 {
	static DEFAULT_OPTIONS = {
		classes: ["genesys", "dice-roller-dialog"],
		position: {
			width: 500,
			height: "auto"
		}
	};
	diceRoller;
	reactRoot = null;
	isCustom = !1;
	constructor(e, t, n, r) {
		super({ window: { title: r ? "Custom Roll" : `Roll ${e}` } }), this.diceRoller = new ue(e, t, n, r), this.isCustom = !!r;
	}
	async _renderHTML() {
		return null;
	}
	_replaceHTML(e, t) {
		this.reactRoot ??= (0, w.createRoot)(t);
		let n = this.diceRoller;
		(0, se.flushSync)(() => {
			this.reactRoot.render(C.createElement(xe, {
				skillName: n.skillName,
				proficiencyDice: n.baseDice.proficiency,
				abilityDice: n.baseDice.ability,
				isCustom: this.isCustom,
				onRoll: this._onRollDice.bind(this)
			}));
		});
	}
	_onClose(e) {
		this.reactRoot?.unmount(), this.reactRoot = null, super._onClose(e);
	}
	async _onRollDice(e) {
		let { proficiencyDice: t, abilityDice: n, additionalDice: r } = e;
		this.diceRoller.baseDice.proficiency = t, this.diceRoller.baseDice.ability = n, this.diceRoller.additionalDice = r;
		let i = this.diceRoller.rollDice();
		await k(this.diceRoller, i), this.close();
	}
}, Se = {
	rollDice(e) {
		let t = new ue("Custom Roll", e.ability, e.proficiency, !0);
		return t.additionalDice = {
			boost: e.boost,
			setback: e.setback,
			difficulty: e.difficulty,
			challenge: e.challenge
		}, t.rollDice();
	},
	async rollDiceToChat(e) {
		let t = new ue("Custom Roll", e.ability, e.proficiency, !0);
		t.additionalDice = {
			boost: e.boost,
			setback: e.setback,
			difficulty: e.difficulty,
			challenge: e.challenge
		}, await k(t, t.rollDice()), window.dispatchEvent(new Event("genesysDiceRolled"));
	},
	getDiceVisuals: ue.getDiceVisuals,
	getSymbolMap: ue.getSymbolMap
};
// src/components/dice/WeaponRollerDialog.tsx
function Ce({ weaponName: e, skillName: t, proficiencyDice: n, abilityDice: r, damageFormula: i, brawn: a, critThreshold: o, onRoll: s }) {
	let [c, l] = (0, C.useState)({
		boost: 0,
		setback: 0,
		difficulty: 0,
		challenge: 0
	}), u = (e) => {
		l((t) => ({
			...t,
			[e]: t[e] + 1
		}));
	}, d = (e) => {
		l((t) => ({
			...t,
			[e]: Math.max(0, t[e] - 1)
		}));
	}, f = () => {
		s && s({ additionalDice: c });
	}, p = (0, C.useMemo)(() => " j ".repeat(c.boost), [c.boost]), m = (0, C.useMemo)(() => " j ".repeat(c.setback), [c.setback]), h = (0, C.useMemo)(() => " k ".repeat(c.challenge), [c.challenge]), g = (0, C.useMemo)(() => " l ".repeat(c.difficulty), [c.difficulty]), _ = (0, C.useMemo)(() => {
		let e = i.trim();
		if (!e || e === "+") return 0;
		if (e.startsWith("+")) {
			let t = parseInt(e.substring(1));
			return isNaN(t) ? 0 : a + t;
		}
		let t = parseInt(e);
		return isNaN(t) ? 0 : t;
	}, [i, a]);
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: be.diceRollerDialog,
		children: [
			/* @__PURE__ */ (0, D.jsx)("h2", { children: e }),
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: be.diceConfiguration,
				children: [
					/* @__PURE__ */ (0, D.jsxs)("div", { children: [/* @__PURE__ */ (0, D.jsxs)("h4", { children: [t, " Roll"] }), /* @__PURE__ */ (0, D.jsx)(_e, {
						proficiencyDice: n,
						abilityDice: r
					})] }),
					/* @__PURE__ */ (0, D.jsxs)("div", {
						style: {
							margin: "12px 0",
							padding: "12px",
							background: "#3a3a3a",
							borderRadius: "3px"
						},
						children: [/* @__PURE__ */ (0, D.jsxs)("div", {
							style: {
								display: "flex",
								justifyContent: "space-between",
								marginBottom: "8px"
							},
							children: [/* @__PURE__ */ (0, D.jsx)("span", { children: "Base Damage:" }), /* @__PURE__ */ (0, D.jsx)("span", {
								style: { color: "#d4af37" },
								children: i.startsWith("+") ? `Brawn ${i} = ${_}` : _
							})]
						}), /* @__PURE__ */ (0, D.jsxs)("div", {
							style: {
								display: "flex",
								justifyContent: "space-between"
							},
							children: [/* @__PURE__ */ (0, D.jsx)("span", { children: "Crit Threshold:" }), /* @__PURE__ */ (0, D.jsxs)("span", {
								style: { color: "#d4af37" },
								children: [o, " Advantages"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, D.jsxs)("div", {
						className: be.additionalDice,
						children: [
							/* @__PURE__ */ (0, D.jsx)("h3", { children: "Additional Dice" }),
							/* @__PURE__ */ (0, D.jsxs)("div", {
								className: be.diceRow,
								children: [/* @__PURE__ */ (0, D.jsx)(ye, {
									label: "Boost Dice",
									diceType: "boost",
									value: c.boost,
									displayValue: p,
									onIncrement: u,
									onDecrement: d
								}), /* @__PURE__ */ (0, D.jsx)(ye, {
									label: "Setback Dice",
									diceType: "setback",
									value: c.setback,
									displayValue: m,
									onIncrement: u,
									onDecrement: d
								})]
							}),
							/* @__PURE__ */ (0, D.jsxs)("div", {
								className: be.diceRow,
								children: [/* @__PURE__ */ (0, D.jsx)(ye, {
									label: "Difficulty Dice",
									diceType: "difficulty",
									value: c.difficulty,
									displayValue: g,
									onIncrement: u,
									onDecrement: d
								}), /* @__PURE__ */ (0, D.jsx)(ye, {
									label: "Challenge Dice",
									diceType: "challenge",
									value: c.challenge,
									displayValue: h,
									onIncrement: u,
									onDecrement: d
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: be.diceActions,
				children: /* @__PURE__ */ (0, D.jsx)(O, {
					variant: "primary",
					size: "lg",
					onClick: f,
					children: "Roll Attack"
				})
			})
		]
	});
}
// src/js/dialogs/weapon-roller.ts
var we = class extends foundry.applications.api.ApplicationV2 {
	static DEFAULT_OPTIONS = {
		classes: ["genesys", "weapon-roller-dialog"],
		position: {
			width: 500,
			height: "auto"
		}
	};
	diceRoller;
	weaponName;
	skillName;
	damageFormula;
	brawn;
	critThreshold;
	reactRoot = null;
	constructor(e, t, n, r, i, a, o) {
		super({ window: { title: `Roll ${e}` } }), this.diceRoller = new ue(t, r, n), this.weaponName = e, this.skillName = t, this.damageFormula = i, this.brawn = a, this.critThreshold = o;
	}
	calculateBaseDamage() {
		let e = this.damageFormula.trim();
		if (!e || e === "+") return 0;
		if (e.startsWith("+")) {
			let t = parseInt(e.substring(1));
			return isNaN(t) ? 0 : this.brawn + t;
		}
		let t = parseInt(e);
		return isNaN(t) ? 0 : t;
	}
	async _renderHTML() {
		return null;
	}
	_replaceHTML(e, t) {
		this.reactRoot ??= (0, w.createRoot)(t);
		let n = this.diceRoller;
		(0, se.flushSync)(() => {
			this.reactRoot.render(C.createElement(Ce, {
				weaponName: this.weaponName,
				skillName: this.skillName,
				proficiencyDice: n.baseDice.proficiency,
				abilityDice: n.baseDice.ability,
				damageFormula: this.damageFormula,
				brawn: this.brawn,
				critThreshold: this.critThreshold,
				onRoll: this._onRollDice.bind(this)
			}));
		});
	}
	_onClose(e) {
		this.reactRoot?.unmount(), this.reactRoot = null, super._onClose(e);
	}
	_onRollDice(e) {
		let { additionalDice: t } = e;
		this.diceRoller.additionalDice = t;
		let n = this.diceRoller.rollDice();
		this._postResultsToChat(n), this.close();
	}
	_postResultsToChat(e) {
		let t = e.summary, n = e.rolls, r = this.calculateBaseDamage(), i = `<div class="genesys-roll-result">
      <h3>${this.weaponName} - ${this.skillName} Attack</h3>

      <div class="dice-rolls-summary">`;
		for (let e of [
			"proficiency",
			"ability",
			"boost",
			"challenge",
			"difficulty",
			"setback"
		]) {
			let t = n[e];
			if (t.length === 0) continue;
			let r = ue.getDiceVisuals()[e], a = "";
			for (let e = 0; e < t.length; e++) a += `<span style="font-family: Genesys; font-size: 16px; color: ${r.color}; margin-right: 4px;">${r.symbol}</span>`;
			i += `<div class="dice-type-group" style="margin: 8px 0;">
        <div style="color: #000000; margin-bottom: 4px;">
          <strong>${r.label}:</strong> ${a}
        </div>
        <div style="font-family: Genesys; font-size: 16px; color: #000000; letter-spacing: 2px;">`;
			for (let e of t) {
				if (e.blank) i += "−";
				else {
					if (e.success) for (let t = 0; t < e.success; t++) i += "<span style=\"color: #41ad48;\">s</span>";
					if (e.failure) for (let t = 0; t < e.failure; t++) i += "<span style=\"color: #ef4444;\">f</span>";
					if (e.advantage) for (let t = 0; t < e.advantage; t++) i += "<span style=\"color: #3b82f6;\">a</span>";
					if (e.threat) for (let t = 0; t < e.threat; t++) i += "<span style=\"color: #f97316;\">h</span>";
					e.triumph && (i += "<span style=\"color: #d4af37;\">t</span>"), e.despair && (i += "<span style=\"color: #991b1b;\">d</span>");
				}
				i += " ";
			}
			i += "</div></div>";
		}
		if (i += "</div>\n\n    <div class=\"roll-summary\" style=\"margin-top: 12px; padding: 12px; background: #3a3a3a; border-radius: 3px; border: 1px solid #505050;\">", t.success > 0) {
			i += `<div style="font-size: 14px; margin-bottom: 8px;"><strong style="color: #41ad48;">✓ Attack Hits!</strong> (${t.success} ${t.success === 1 ? "Success" : "Successes"})</div>`;
			let e = r + (t.success > 1 ? t.success - 1 : 0);
			i += `<div style="font-size: 14px; margin-bottom: 8px;"><strong style="color: #d4af37;">Damage:</strong> ${e}</div>`, t.advantage >= this.critThreshold && (i += `<div style="font-size: 14px; color: #991b1b;"><strong>⚠ CRITICAL HIT!</strong> (${t.advantage} Advantages ≥ ${this.critThreshold} Threshold)</div>`, i += "<button class=\"d100-crit-roll\" data-action=\"roll-d100\" style=\"margin-top: 8px; padding: 6px 12px; background: #991b1b; color: white; border: none; border-radius: 3px; cursor: pointer; font-weight: bold;\">Roll d100</button>");
		} else t.failure > 0 ? i += `<div style="font-size: 14px; margin-bottom: 8px;"><strong style="color: #ef4444;">✗ Attack Misses!</strong> (${t.failure} ${t.failure === 1 ? "Failure" : "Failures"})</div>` : i += "<div style=\"font-size: 14px; margin-bottom: 8px;\"><strong style=\"color: #ef4444;\">✗ Attack Misses!</strong></div>";
		(t.advantage > 0 || t.threat > 0) && (i += "<div style=\"font-size: 12px; margin-top: 8px;\">", t.advantage > 0 && (i += `<strong style="color: #3b82f6;">${t.advantage} Advantage${t.advantage === 1 ? "" : "s"}</strong>`), t.threat > 0 && t.advantage === 0 && (i += `<strong style="color: #f97316;">${t.threat} Threat${t.threat === 1 ? "" : "s"}</strong>`), i += "</div>"), (t.triumph > 0 || t.despair > 0) && (i += "<div style=\"font-size: 12px; margin-top: 4px;\">", t.triumph > 0 && (i += "<strong style=\"color: #d4af37;\">▲ Triumph</strong>"), t.despair > 0 && (i += "<strong style=\"color: #991b1b;\">▼ Despair</strong>"), i += "</div>"), i += "</div></div>", ChatMessage.create({
			content: i,
			speaker: ChatMessage.getSpeaker({ actor: game.user?.character ?? null })
		});
	}
};
// src/components/character/TalentsTab/talentUtils.ts
function Te(e, t) {
	return Math.min(5, e.tier + (e.ranked ? t - 1 : 0));
}
function Ee(e) {
	let t = [
		0,
		0,
		0,
		0,
		0,
		0
	];
	if (!e || !Array.isArray(e)) return t;
	for (let n of e) if (n) {
		if (n.ranked) for (let e = 1; e <= n.ranks; e++) {
			let r = Te(n, e);
			r >= 0 && r < t.length && t[r]++;
		}
		else n.tier >= 1 && n.tier <= 5 && t[n.tier]++;
	}
	return t;
}
function j(e) {
	let t = /* @__PURE__ */ new Map();
	for (let e = 1; e <= 5; e++) t.set(e, []);
	for (let n of e) {
		let e = t.get(n.tier);
		e && e.push(n);
	}
	return t;
}
function De(e, t, n) {
	let r = 5 * e;
	if (n < r) return `Need ${r - n} more XP (cost: ${r} XP)`;
	if (e >= 2) {
		let n = t[e - 1], r = t[e];
		if (n < r + 2) return `Need ${r + 2 - n} more Tier ${e - 1} talents (have ${n}, need ${r + 2})`;
	}
	return null;
}
// src/utils/xpCalculator.ts
function Oe(e) {
	return 10 * e;
}
function ke(e, t) {
	return t ? 5 * e : 5 * e + 5;
}
function Ae(e, t, n) {
	let r = 0;
	for (let i = e + 1; i <= t; i++) r += ke(i, n);
	return r;
}
function je(e) {
	return e.ranked ? 5 * e.tier * e.ranks : 5 * e.tier;
}
function Me(e, t, n, r, i, a) {
	let o = 0;
	if (e) {
		let t = r?.system.characteristics || {};
		for (let [n, r] of Object.entries(e)) if (typeof r == "number") {
			let e = t[n] || 2;
			if (r > e) for (let t = e + 1; t <= r; t++) o += 10 * t;
		}
	}
	if (t) {
		let e = {};
		for (let t of i || []) e[t] = (e[t] || 0) + 1;
		for (let t of a || []) e[t] = (e[t] || 0) + 1;
		for (let n of Object.values(t)) if (typeof n == "object" && n) {
			for (let t of Object.values(n)) if (typeof t == "object" && t && "rank" in t && "career" in t) {
				let n = t, r = n.rank || 0, i = n.career || !1, a = e[n.name] || 0;
				for (let e = 1; e <= r; e++) e <= a || (o += ke(e, i));
			}
		}
	}
	if (n && Array.isArray(n)) for (let e of n) e && (o += je(e));
	return o;
}
var Ne = {
	dialogOverlay: "_dialogOverlay_12mid_3",
	dialogContent: "_dialogContent_12mid_29",
	dialogTitle: "_dialogTitle_12mid_53",
	formFields: "_formFields_12mid_71",
	formInput: "_formInput_12mid_85",
	formTextarea: "_formTextarea_12mid_87",
	dialogActions: "_dialogActions_12mid_95",
	dialogButton: "_dialogButton_12mid_111"
}, Pe = {
	field: "_field_hovf8_8",
	label: "_label_hovf8_15",
	hint: "_hint_hovf8_28",
	inline: "_inline_hovf8_36",
	fieldWithAction: "_fieldWithAction_hovf8_56"
};
// src/elements/Field/Field.tsx
function M({ label: e, children: t, action: n, hint: r, inline: i = !1, className: a }) {
	let o = (0, C.useId)(), s = t.props.id ?? o, c = r ? `${s}-hint` : void 0, l = [t.props["aria-describedby"], c].filter(Boolean).join(" ") || void 0, u = (0, C.cloneElement)(t, {
		id: s,
		"aria-describedby": l
	}), d = n === void 0 ? u : /* @__PURE__ */ (0, D.jsxs)("div", {
		className: Pe.fieldWithAction,
		children: [u, n]
	}), f = /* @__PURE__ */ (0, D.jsx)("label", {
		htmlFor: s,
		className: Pe.label,
		children: e
	});
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: (0, T.default)(Pe.field, { [Pe.inline]: i }, a),
		children: [i ? /* @__PURE__ */ (0, D.jsxs)(D.Fragment, { children: [d, f] }) : /* @__PURE__ */ (0, D.jsxs)(D.Fragment, { children: [f, d] }), r && /* @__PURE__ */ (0, D.jsx)("p", {
			id: c,
			className: Pe.hint,
			children: r
		})]
	});
}
// src/components/character/TalentsTab/TalentEditDialog/TalentEditDialog.tsx
function Fe({ talent: e, onSave: t, onCancel: n }) {
	let [r, i] = (0, C.useState)(e), a = (e, t) => {
		i((n) => ({
			...n,
			[e]: t
		}));
	};
	return /* @__PURE__ */ (0, D.jsx)("div", {
		className: Ne.dialogOverlay,
		onClick: n,
		children: /* @__PURE__ */ (0, D.jsxs)("div", {
			className: Ne.dialogContent,
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, D.jsx)("h2", {
					className: Ne.dialogTitle,
					children: "Edit Talent"
				}),
				/* @__PURE__ */ (0, D.jsxs)("div", {
					className: Ne.formFields,
					children: [
						/* @__PURE__ */ (0, D.jsx)(M, {
							label: "Name",
							children: /* @__PURE__ */ (0, D.jsx)("input", {
								id: "talent-name",
								type: "text",
								value: r.name,
								onChange: (e) => a("name", e.target.value),
								className: Ne.formInput,
								placeholder: "Talent name"
							})
						}),
						/* @__PURE__ */ (0, D.jsx)(M, {
							label: "Ranked",
							hint: "If checked, this talent can be purchased multiple times",
							inline: !0,
							children: /* @__PURE__ */ (0, D.jsx)("input", {
								type: "checkbox",
								checked: r.ranked,
								onChange: (e) => a("ranked", e.target.checked)
							})
						}),
						r.ranked && /* @__PURE__ */ (0, D.jsx)(M, {
							label: "Number of Ranks",
							children: /* @__PURE__ */ (0, D.jsx)("input", {
								id: "talent-ranks",
								type: "number",
								min: "1",
								max: "5",
								value: r.ranks,
								onChange: (e) => a("ranks", parseInt(e.target.value)),
								className: Ne.formInput
							})
						}),
						/* @__PURE__ */ (0, D.jsx)(M, {
							label: "Active (Requires Activation)",
							inline: !0,
							children: /* @__PURE__ */ (0, D.jsx)("input", {
								type: "checkbox",
								checked: r.activation,
								onChange: (e) => a("activation", e.target.checked)
							})
						}),
						/* @__PURE__ */ (0, D.jsx)(M, {
							label: "Rules / Description",
							children: /* @__PURE__ */ (0, D.jsx)("textarea", {
								id: "talent-rules",
								value: r.rules,
								onChange: (e) => a("rules", e.target.value),
								className: Ne.formTextarea,
								placeholder: "Describe what this talent does...",
								rows: 4
							})
						})
					]
				}),
				/* @__PURE__ */ (0, D.jsxs)("div", {
					className: Ne.dialogActions,
					children: [/* @__PURE__ */ (0, D.jsx)(O, {
						variant: "primary",
						size: "lg",
						onClick: () => {
							r.name.trim() ? t(r) : alert("Talent name cannot be empty");
						},
						className: Ne.dialogButton,
						children: "Save Changes"
					}), /* @__PURE__ */ (0, D.jsx)(O, {
						size: "lg",
						onClick: n,
						className: Ne.dialogButton,
						children: "Cancel"
					})]
				})
			]
		})
	});
}
var Ie = {
	talentItem: "_talentItem_aek3p_1",
	talentHeader: "_talentHeader_aek3p_15",
	talentName: "_talentName_aek3p_29",
	talentRanked: "_talentRanked_aek3p_41",
	talentActivation: "_talentActivation_aek3p_43",
	talentActions: "_talentActions_aek3p_79",
	talentRules: "_talentRules_aek3p_89"
}, Le = ({ actor: e, required: t, children: n, fallback: r = null }) => {
	let i = he({ actor: e });
	return /* @__PURE__ */ (0, D.jsx)(D.Fragment, { children: i >= t ? n : r });
};
// src/components/character/TalentsTab/TalentItem/TalentItem.tsx
function Re({ talent: e, talentIndex: t, onUpdateField: n, onDeleteTalent: r }) {
	let { actor: i } = (0, C.useContext)(pe) || {}, [a, o] = (0, C.useState)(!1);
	return /* @__PURE__ */ (0, D.jsxs)(D.Fragment, { children: [/* @__PURE__ */ (0, D.jsxs)("div", {
		className: Ie.talentItem,
		children: [/* @__PURE__ */ (0, D.jsxs)("div", {
			className: Ie.talentHeader,
			children: [
				/* @__PURE__ */ (0, D.jsx)("span", {
					className: Ie.talentName,
					children: e.name
				}),
				e.ranked && /* @__PURE__ */ (0, D.jsxs)("span", {
					className: Ie.talentRanked,
					children: ["Ranked x", e.ranks]
				}),
				e.activation && /* @__PURE__ */ (0, D.jsx)("span", {
					className: Ie.talentActivation,
					children: "Active"
				}),
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: Ie.talentActions,
					children: /* @__PURE__ */ (0, D.jsxs)(Le, {
						actor: i,
						required: E.Owner,
						children: [/* @__PURE__ */ (0, D.jsx)(O, {
							square: !0,
							size: "sm",
							onClick: () => o(!0),
							title: "Edit talent",
							children: "✎"
						}), /* @__PURE__ */ (0, D.jsx)(O, {
							square: !0,
							size: "sm",
							onClick: () => {
								confirm("Are you sure you want to delete this talent?") && r();
							},
							title: "Delete talent",
							children: "✕"
						})]
					})
				})
			]
		}), e.rules && /* @__PURE__ */ (0, D.jsx)("p", {
			className: Ie.talentRules,
			children: e.rules
		})]
	}), a && /* @__PURE__ */ (0, D.jsx)(Fe, {
		talent: e,
		onSave: (e) => {
			n({
				fieldPath: `talents.${t}`,
				value: e
			}), o(!1);
		},
		onCancel: () => o(!1)
	})] });
}
var ze = { talentsList: "_talentsList_13nfd_1" };
// src/components/character/TalentsTab/TalentsList/TalentsList.tsx
function Be({ talents: e, availableXp: t, onUpdateField: n, startingIndex: r = 0 }) {
	let i = (r) => () => {
		let i = e[r];
		if (!i) {
			console.error("Cannot delete talent: talent not found at index", r);
			return;
		}
		let a = je(i);
		n({
			fieldPath: "talents",
			value: e.filter((e, t) => t !== r)
		}), n({
			fieldPath: "system.experience.availableXp",
			value: t + a
		});
	};
	return e.length === 0 ? /* @__PURE__ */ (0, D.jsx)("p", {
		className: ze.noTalents,
		children: "No talents acquired"
	}) : /* @__PURE__ */ (0, D.jsx)("div", {
		className: ze.talentsList,
		children: e.map((e, t) => /* @__PURE__ */ (0, D.jsx)(Re, {
			talent: e,
			talentIndex: r + t,
			onUpdateField: n,
			onDeleteTalent: i(t)
		}, t))
	});
}
var Ve = {
	addTalentContainer: "_addTalentContainer_k4eh4_1",
	disabledReason: "_disabledReason_k4eh4_13"
};
// src/components/character/TalentsTab/AddTalentSection/AddTalentSection.tsx
function He({ tier: e, canPurchase: t, disabledReason: n, onAddTalent: r }) {
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: Ve.addTalentContainer,
		children: [/* @__PURE__ */ (0, D.jsxs)(O, {
			variant: "primary",
			size: "lg",
			onClick: r,
			disabled: !t,
			title: n || "Add a talent of this tier",
			children: [
				"+ Add Tier ",
				e,
				" Talent (",
				5 * e,
				" XP)"
			]
		}), n && /* @__PURE__ */ (0, D.jsx)("p", {
			className: Ve.disabledReason,
			children: n
		})]
	});
}
var Ue = {
	accordionItem: "_accordionItem_1xtex_1",
	accordionHeader: "_accordionHeader_1xtex_13",
	accordionToggle: "_accordionToggle_1xtex_45",
	accordionTitle: "_accordionTitle_1xtex_57",
	accordionContent: "_accordionContent_1xtex_67"
};
// src/components/character/TalentsTab/TalentTierAccordion/TalentTierAccordion.tsx
function We({ tier: e, talents: t, isExpanded: n, canPurchase: r, disabledReason: i, onToggleTier: a, onAddTalent: o, onUpdateField: s, talentStartIndex: c, availableXp: l }) {
	let { actor: u } = (0, C.useContext)(pe) || {};
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: Ue.accordionItem,
		children: [/* @__PURE__ */ (0, D.jsxs)("div", {
			className: Ue.accordionHeader,
			onClick: () => a(e),
			children: [/* @__PURE__ */ (0, D.jsx)("span", {
				className: Ue.accordionToggle,
				children: n ? "▼" : "▶"
			}), /* @__PURE__ */ (0, D.jsxs)("span", {
				className: Ue.accordionTitle,
				children: [
					"Tier ",
					e,
					" (",
					t.length,
					")"
				]
			})]
		}), n && /* @__PURE__ */ (0, D.jsxs)("div", {
			className: Ue.accordionContent,
			children: [/* @__PURE__ */ (0, D.jsx)(Be, {
				talents: t,
				availableXp: l,
				onUpdateField: s,
				startingIndex: c
			}), /* @__PURE__ */ (0, D.jsx)(Le, {
				actor: u,
				required: E.Owner,
				children: /* @__PURE__ */ (0, D.jsx)(He, {
					tier: e,
					canPurchase: r,
					disabledReason: i,
					onAddTalent: () => o(e)
				})
			})]
		})]
	});
}
var Ge = {
	talentTab: "_talentTab_1c5r9_1",
	talentsAccordion: "_talentsAccordion_1c5r9_7"
};
// src/components/character/TalentsTab/TalentTab.tsx
function Ke({ talents: e = [], availableXp: t = 0, onUpdateField: n }) {
	let [r, i] = (0, C.useState)(/* @__PURE__ */ new Set([1])), a = (0, C.useMemo)(() => Ee(e), [e]), o = (0, C.useMemo)(() => j(e), [e]), s = (e) => {
		let t = 0;
		for (let n = 1; n < e; n++) t += (o.get(n) || []).length;
		return t;
	}, c = (e) => {
		let t = new Set(r);
		t.has(e) ? t.delete(e) : t.add(e), i(t);
	}, l = (t) => {
		n({
			fieldPath: `talents.${e?.length || 0}`,
			value: {
				name: `New Tier ${t} Talent`,
				tier: t,
				activation: !1,
				ranked: !1,
				ranks: 0,
				rules: ""
			}
		});
	};
	return /* @__PURE__ */ (0, D.jsx)("div", {
		className: Ge.talentTab,
		children: /* @__PURE__ */ (0, D.jsx)("div", {
			className: Ge.talentsAccordion,
			children: [
				1,
				2,
				3,
				4,
				5
			].map((e) => {
				let i = o.get(e) || [], u = r.has(e), d = De(e, a, t), f = !d, p = s(e);
				return /* @__PURE__ */ (0, D.jsx)(We, {
					tier: e,
					talents: i,
					isExpanded: u,
					canPurchase: f,
					disabledReason: d,
					onToggleTier: c,
					onAddTalent: l,
					onUpdateField: n,
					talentStartIndex: p,
					availableXp: t
				}, e);
			})
		})
	}, "talents-tab");
}
// src/elements/TextInput/TextInput.tsx
function qe({ value: e, onChange: t, onCommit: n, normalize: r, commitTrigger: i, onBlur: a, onKeyDown: o, permissionToEdit: s, ...c }) {
	let l = (0, C.useRef)(i), { actor: u } = (0, C.useContext)(pe) || {}, d = he({ actor: u }), f = (e) => {
		let i = r ? r(e) : e;
		i !== null && (i !== e && t(i), n?.(i));
	};
	return (0, C.useEffect)(() => {
		l.current !== i && i !== void 0 && (l.current = i, f(e));
	}), /* @__PURE__ */ (0, D.jsx)("input", {
		...c,
		type: "text",
		value: e,
		onChange: (e) => t(e.target.value),
		onBlur: (t) => {
			f(e), a?.(t);
		},
		onKeyDown: (n) => {
			n.key === "Enter" ? (n.preventDefault(), f(e)) : n.key === "Escape" && t(""), o?.(n);
		},
		disabled: c.disabled || d < (s ?? E.Owner)
	});
}
var Je = {
	sheetHeader: "_sheetHeader_fezj8_4",
	headerRow: "_headerRow_fezj8_10",
	headerField: "_headerField_fezj8_17"
};
// src/components/character/StatsTab/CharacterHeader/CharacterHeader.tsx
function Ye({ actor: e, onUpdateField: t, onRemoveCareer: n, onRemoveArchetype: r }) {
	let { career: i, archetype: a } = (0, C.useContext)(pe) || {}, o = e.name, s = e.system?.species ?? "", c = e.system?.career ?? "", l = e.system?.player ?? "", [u, d] = (0, C.useState)(o), [f, p] = (0, C.useState)(s), [m, h] = (0, C.useState)(c), [g, _] = (0, C.useState)(l);
	(0, C.useEffect)(() => d(o), [o]), (0, C.useEffect)(() => p(s), [s]), (0, C.useEffect)(() => h(c), [c]), (0, C.useEffect)(() => _(l), [l]);
	let v = a?.name ?? f, y = i?.name ?? m;
	return /* @__PURE__ */ (0, D.jsx)("div", {
		className: Je.sheetHeader,
		children: /* @__PURE__ */ (0, D.jsxs)("div", {
			className: Je.headerRow,
			children: [
				/* @__PURE__ */ (0, D.jsx)(M, {
					label: "Character Name",
					className: Je.headerField,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						id: "charName",
						value: u,
						onChange: d,
						onCommit: (e) => t({
							fieldPath: "name",
							value: e
						})
					})
				}),
				/* @__PURE__ */ (0, D.jsx)(M, {
					name: "archetype",
					label: "Archetype",
					className: Je.headerField,
					action: a && r ? /* @__PURE__ */ (0, D.jsx)(O, {
						variant: "secondary",
						size: "sm",
						square: !0,
						title: "Remove Archetype",
						onClick: r,
						children: "✕"
					}) : null,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						id: "archetype",
						value: v,
						onChange: p,
						onCommit: (e) => t({
							fieldPath: "system.species",
							value: e
						}),
						disabled: !!a
					})
				}),
				/* @__PURE__ */ (0, D.jsx)(M, {
					label: "Career",
					className: Je.headerField,
					action: i && n ? /* @__PURE__ */ (0, D.jsx)(O, {
						variant: "secondary",
						size: "sm",
						square: !0,
						title: "Remove Career",
						onClick: n,
						children: "✕"
					}) : null,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						id: "career",
						value: y,
						onChange: h,
						onCommit: (e) => t({
							fieldPath: "system.career",
							value: e
						}),
						disabled: !!i
					})
				}),
				/* @__PURE__ */ (0, D.jsx)(M, {
					label: "Player",
					className: Je.headerField,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						id: "player",
						value: g,
						onChange: _,
						onCommit: (e) => t({
							fieldPath: "system.player",
							value: e
						})
					})
				})
			]
		})
	});
}
var Xe = {
	biographyContainer: "_biographyContainer_tj81y_5",
	twoColumnSection: "_twoColumnSection_tj81y_19"
}, Ze = {
	panel: "_panel_1unzc_8",
	default: "_default_1unzc_17",
	inset: "_inset_1unzc_23",
	header: "_header_1unzc_29",
	body: "_body_1unzc_35",
	title: "_title_1unzc_39",
	actions: "_actions_1unzc_52",
	level2: "_level2_1unzc_60",
	level3: "_level3_1unzc_73"
};
// src/elements/Panel/Panel.tsx
function Qe({ title: e, level: t = 2, actions: n, variant: r = "default", className: i, bodyClassName: a, children: o, ...s }) {
	let c = (0, C.useId)(), l = t === 2 ? "h2" : "h3", u = e !== void 0 || n !== void 0;
	return /* @__PURE__ */ (0, D.jsxs)("section", {
		"aria-labelledby": e === void 0 ? void 0 : c,
		...s,
		className: (0, T.default)(Ze.panel, Ze[r], i),
		children: [u && /* @__PURE__ */ (0, D.jsxs)("div", {
			className: (0, T.default)(Ze.header, Ze[`level${t}`]),
			children: [e !== void 0 && /* @__PURE__ */ (0, D.jsx)(l, {
				id: c,
				className: Ze.title,
				children: e
			}), n && /* @__PURE__ */ (0, D.jsx)("div", {
				className: Ze.actions,
				children: n
			})]
		}), /* @__PURE__ */ (0, D.jsx)("div", {
			className: (0, T.default)(Ze.body, a),
			children: o
		})]
	});
}
// src/elements/TextArea/TextArea.tsx
function $e({ value: e, onChange: t, onCommit: n, commitTrigger: r, onFocus: i, onBlur: a, onKeyDown: o, permissionToEdit: s, ...c }) {
	let { actor: l } = (0, C.useContext)(pe) || {}, u = he({ actor: l }), d = (0, C.useRef)(r), f = (e) => {
		n?.(e);
	};
	return (0, C.useEffect)(() => {
		d.current !== r && r !== void 0 && (d.current = r, f(e));
	}), /* @__PURE__ */ (0, D.jsx)("textarea", {
		...c,
		value: e,
		onChange: (e) => t(e.target.value),
		onFocus: (e) => {
			i?.(e);
		},
		onBlur: (t) => {
			f(e), a?.(t);
		},
		onKeyDown: (e) => {
			e.key === "Escape" && t(""), o?.(e);
		},
		disabled: u < (s ?? E.Owner)
	});
}
// src/utils/stringUtils.ts
function et(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
var tt = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
};
function nt(e) {
	return e.replace(/[&<>"']/g, (e) => tt[e]);
}
var rt = {
	motivationsGrid: "_motivationsGrid_1apv5_3",
	motivationItem: "_motivationItem_1apv5_15",
	input: "_input_1apv5_39"
}, it = [
	"strength",
	"flaw",
	"desire",
	"fear"
];
function at({ motivations: e, getDraftValue: t, setDraftValue: n, handleUpdateField: r }) {
	return /* @__PURE__ */ (0, D.jsx)(Qe, {
		title: "Motivations",
		bodyClassName: rt.motivationsGrid,
		children: it.map((i) => {
			let a = et(i);
			return /* @__PURE__ */ (0, D.jsxs)("div", {
				className: rt.motivationItem,
				children: [/* @__PURE__ */ (0, D.jsx)(M, {
					label: a,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						className: rt.input,
						value: t(`motivation-${i}`, e[i]?.title || ""),
						onChange: (e) => n(`motivation-${i}`, e),
						onCommit: (e) => r(`system.biography.motivations.${i}.title`, e),
						placeholder: `Enter ${i}...`
					})
				}), /* @__PURE__ */ (0, D.jsx)($e, {
					"aria-label": `${a} description`,
					className: rt.textarea,
					value: t(`motivation-desc-${i}`, e[i]?.description || ""),
					onChange: (e) => n(`motivation-desc-${i}`, e),
					onCommit: (e) => r(`system.biography.motivations.${i}.description`, e),
					placeholder: `Describe your ${i}...`,
					rows: 3
				})]
			}, i);
		})
	});
}
var ot = {
	illustrationSection: "_illustrationSection_19cl4_1",
	illustrationContainer: "_illustrationContainer_19cl4_1",
	illustrationImage: "_illustrationImage_19cl4_37",
	fileInput: "_fileInput_19cl4_51"
}, st = ({ fieldPath: e, illustration: t, onEditImage: n }) => /* @__PURE__ */ (0, D.jsxs)(Qe, {
	title: "Character Illustration",
	className: ot.illustrationSection,
	bodyClassName: ot.illustrationContainer,
	children: [t && /* @__PURE__ */ (0, D.jsx)("img", {
		src: t,
		alt: "Character",
		className: ot.illustrationImage
	}), /* @__PURE__ */ (0, D.jsx)(O, {
		onClick: () => n?.(e),
		children: "Browse Image"
	})]
}), ct = {
	fieldStack: "_fieldStack_5ahfx_1",
	descriptionGrid: "_descriptionGrid_5ahfx_15",
	input: "_input_5ahfx_39",
	textarea: "_textarea_5ahfx_41"
}, lt = [
	{
		key: "gender",
		label: "Gender"
	},
	{
		key: "age",
		label: "Age"
	},
	{
		key: "height",
		label: "Height"
	},
	{
		key: "build",
		label: "Build"
	},
	{
		key: "hair",
		label: "Hair"
	},
	{
		key: "eyes",
		label: "Eyes"
	}
];
function ut({ description: e, getDraftValue: t, setDraftValue: n, handleUpdateField: r }) {
	return /* @__PURE__ */ (0, D.jsxs)(Qe, {
		title: "Character Description",
		bodyClassName: ct.fieldStack,
		children: [/* @__PURE__ */ (0, D.jsx)("div", {
			className: ct.descriptionGrid,
			children: lt.map((i) => /* @__PURE__ */ (0, D.jsx)(M, {
				label: i.label,
				children: /* @__PURE__ */ (0, D.jsx)(qe, {
					className: ct.input,
					value: t(`description-${i.key}`, e?.[i.key] || ""),
					onCommit: (e) => r(`system.biography.description.${i.key}`, e),
					onChange: (e) => n(`description-${i.key}`, e),
					placeholder: `Enter ${i.label.toLowerCase()}...`
				})
			}, i.key))
		}), /* @__PURE__ */ (0, D.jsx)(M, {
			label: "Notable Features",
			children: /* @__PURE__ */ (0, D.jsx)($e, {
				className: ct.textarea,
				value: t("description-notableFeatures", e?.notableFeatures || ""),
				onChange: (e) => n("description-notableFeatures", e),
				onCommit: (e) => r("system.biography.description.notableFeatures", e),
				placeholder: "Describe any notable features...",
				rows: 4
			})
		})]
	});
}
var dt = { textarea: "_textarea_js3ak_1" };
// src/components/character/BiographyEquipmentTab/Abilities/Abilities.tsx
function ft({ abilities: e, getDraftValue: t, setDraftValue: n, handleUpdateField: r }) {
	return /* @__PURE__ */ (0, D.jsx)(Qe, {
		title: "Archetype/Species Abilities",
		children: /* @__PURE__ */ (0, D.jsx)($e, {
			"aria-label": "Archetype/Species Abilities",
			className: dt.textarea,
			value: t("archetypeAbilities", e || ""),
			onChange: (e) => n("archetypeAbilities", e),
			onCommit: (e) => r("system.biography.archetypeAbilities", e),
			placeholder: "Describe your archetype or species abilities...",
			rows: 5
		})
	});
}
var pt = {
	fieldStack: "_fieldStack_yypct_1",
	input: "_input_yypct_13",
	textarea: "_textarea_yypct_15"
};
// src/components/character/BiographyEquipmentTab/EquipmentLog/EquipmentLog.tsx
function mt({ equipment: e, handleUpdateField: t }) {
	let [n, r] = (0, C.useState)(() => ({})), i = (e, t = "") => n[e] ?? t, a = (e, t) => {
		r((n) => ({
			...n,
			[e]: t
		}));
	}, o = e || {};
	return /* @__PURE__ */ (0, D.jsxs)(Qe, {
		title: "Equipment Log",
		bodyClassName: pt.fieldStack,
		children: [
			/* @__PURE__ */ (0, D.jsx)(M, {
				label: "Money",
				children: /* @__PURE__ */ (0, D.jsx)(qe, {
					className: pt.input,
					value: i("money", o.money || ""),
					onChange: (e) => a("money", e),
					onCommit: (e) => t("system.biography.equipment.money", e),
					placeholder: "Enter amount..."
				})
			}),
			/* @__PURE__ */ (0, D.jsx)(M, {
				label: "Weapons & Armor",
				children: /* @__PURE__ */ (0, D.jsx)($e, {
					className: pt.textarea,
					value: i("weaponsArmor", o.weaponsArmor || ""),
					onChange: (e) => a("weaponsArmor", e),
					onCommit: (e) => t("system.biography.equipment.weaponsArmor", e),
					placeholder: "List your weapons and armor...",
					rows: 5
				})
			}),
			/* @__PURE__ */ (0, D.jsx)(M, {
				label: "Personal Gear",
				children: /* @__PURE__ */ (0, D.jsx)($e, {
					className: pt.textarea,
					value: i("personalGear", o.personalGear || ""),
					onChange: (e) => a("personalGear", e),
					onCommit: (e) => t("system.biography.equipment.personalGear", e),
					placeholder: "List your personal gear...",
					rows: 5
				})
			})
		]
	});
}
var ht = {
	injuriesGrid: "_injuriesGrid_1i2f2_3",
	injuryColumn: "_injuryColumn_1i2f2_15",
	injuryHeaderRow: "_injuryHeaderRow_1i2f2_27",
	headerCell: "_headerCell_1i2f2_47",
	injuryHeader: "_injuryHeader_1i2f2_27",
	injuryRow: "_injuryRow_1i2f2_85",
	input: "_input_1i2f2_107",
	severityCheckboxes: "_severityCheckboxes_1i2f2_115",
	checkbox: "_checkbox_1i2f2_127",
	textarea: "_textarea_1i2f2_177"
};
// src/components/character/BiographyEquipmentTab/CriticalInjuries/CriticalInjuries.tsx
function gt({ criticalInjuries: e, updateInjury: t, userPermission: n, getDraftValue: r, setDraftValue: i }) {
	return /* @__PURE__ */ (0, D.jsx)(Qe, {
		title: "Critical Injuries",
		bodyClassName: ht.injuriesGrid,
		children: e.map((e, a) => /* @__PURE__ */ (0, D.jsxs)("div", {
			className: ht.injuryColumn,
			children: [a === 0 || a === 1 ? /* @__PURE__ */ (0, D.jsxs)("div", {
				className: ht.injuryHeaderRow,
				children: [/* @__PURE__ */ (0, D.jsx)("div", {
					className: ht.headerCell,
					children: "Severity"
				}), /* @__PURE__ */ (0, D.jsx)("div", {
					className: ht.headerCell,
					children: "Result"
				})]
			}) : null, /* @__PURE__ */ (0, D.jsxs)("div", {
				className: ht.injuryRow,
				children: [/* @__PURE__ */ (0, D.jsx)("div", {
					className: ht.severityCheckboxes,
					children: [
						1,
						2,
						3,
						4
					].map((r) => /* @__PURE__ */ (0, D.jsx)(C.Fragment, { children: /* @__PURE__ */ (0, D.jsx)("input", {
						type: "checkbox",
						"aria-label": `Injury ${a + 1} severity ${r}`,
						checked: (e.severities || []).includes(r),
						onChange: () => {
							let n = e.severities || [];
							t(a, { severities: n.includes(r) ? n.filter((e) => e !== r) : [...n, r] });
						},
						disabled: n < E.Owner
					}) }, r))
				}), /* @__PURE__ */ (0, D.jsx)(qe, {
					"aria-label": `Injury ${a + 1} result`,
					className: ht.input,
					value: r(`injury-${a}`, e.result || ""),
					onChange: (e) => i(`injury-${a}`, e),
					onCommit: (e) => t(a, { result: e }),
					placeholder: "Enter injury result..."
				})]
			})]
		}, a))
	});
}
// src/components/character/BiographyEquipmentTab/BiographyEquipmentTab.tsx
function _t({ actor: e, onUpdateField: t, onEditImage: n }) {
	let r = he({ actor: e }), [i, a] = (0, C.useState)(() => ({})), o = (e, t = "") => i[e] ?? t, s = (e, t) => {
		a((n) => ({
			...n,
			[e]: t
		}));
	}, c = e.system.biography || {}, l = c.motivations || {}, u = c.equipment || {}, d = c.criticalInjuries || [
		{
			severities: [],
			result: ""
		},
		{
			severities: [],
			result: ""
		},
		{
			severities: [],
			result: ""
		},
		{
			severities: [],
			result: ""
		},
		{
			severities: [],
			result: ""
		},
		{
			severities: [],
			result: ""
		},
		{
			severities: [],
			result: ""
		},
		{
			severities: [],
			result: ""
		}
	], f = (e, n) => {
		t({
			fieldPath: e,
			value: n
		});
	};
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: Xe.biographyContainer,
		children: [
			/* @__PURE__ */ (0, D.jsx)(at, {
				motivations: l,
				getDraftValue: o,
				setDraftValue: s,
				handleUpdateField: f
			}),
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: Xe.twoColumnSection,
				children: [/* @__PURE__ */ (0, D.jsx)(st, {
					fieldPath: "system.biography.illustration",
					illustration: c.illustration,
					onEditImage: n
				}), /* @__PURE__ */ (0, D.jsx)(ut, {
					description: c.description,
					getDraftValue: o,
					setDraftValue: s,
					handleUpdateField: f
				})]
			}),
			/* @__PURE__ */ (0, D.jsx)(ft, {
				abilities: c.archetypeAbilities,
				getDraftValue: o,
				setDraftValue: s,
				handleUpdateField: f
			}),
			/* @__PURE__ */ (0, D.jsx)(mt, {
				equipment: u,
				handleUpdateField: f
			}),
			/* @__PURE__ */ (0, D.jsx)(gt, {
				criticalInjuries: d,
				updateInjury: (e, t) => {
					f("system.biography.criticalInjuries", d.map((n, r) => r === e ? {
						...n,
						...t
					} : n));
				},
				userPermission: r,
				getDraftValue: o,
				setDraftValue: s
			})
		]
	}, "biography-tab");
}
// src/utils/diceCalculator.ts
function vt(e, t) {
	let n = {};
	return Object.entries(e || {}).forEach(([e, r]) => {
		n[e] = {}, Object.entries(r).forEach(([r, i]) => {
			if (!i) return;
			let a = t[i.characteristic] || 0, o = i.rank || 0, s = Math.max(a, o), c = Math.min(a, o), l = s - c;
			n[e][r] = {
				...i,
				charValue: a,
				totalDice: s,
				proficiencyDice: c,
				abilityDice: l
			};
		});
	}), n;
}
// src/hooks/useXpCalculation.ts
function yt({ characteristics: e, skills: t, talents: n, availableXp: r, currentTotalXp: i, onUpdateField: a, archetype: o, chosenCareerSkills: s, chosenArchetypeSkills: c }) {
	(0, C.useEffect)(() => {
		let l = Me(e, t, n, o, s, c) + r;
		i !== l && a({
			fieldPath: "system.experience.totalXp",
			value: l
		});
	}, [
		e,
		t,
		n,
		r,
		i,
		a,
		s,
		c,
		o
	]);
}
var bt = {
	genesysCharacterSheet: "_genesysCharacterSheet_1bo9r_5",
	sheetBody: "_sheetBody_1bo9r_25"
}, xt = {
	container: "_container_vd6ml_1",
	rollDiceButton: "_rollDiceButton_vd6ml_11"
};
// node_modules/@fortawesome/fontawesome-svg-core/index.mjs
function St(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Ct(e) {
	if (Array.isArray(e)) return e;
}
function wt(e) {
	if (Array.isArray(e)) return St(e);
}
function Tt(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function Et(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, Lt(r.key), r);
	}
}
function Dt(e, t, n) {
	return t && Et(e.prototype, t), n && Et(e, n), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function Ot(e, t) {
	var n = typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (!n) {
		if (Array.isArray(e) || (n = zt(e)) || t && e && typeof e.length == "number") {
			n && (e = n);
			var r = 0, i = function() {};
			return {
				s: i,
				n: function() {
					return r >= e.length ? { done: !0 } : {
						done: !1,
						value: e[r++]
					};
				},
				e: function(e) {
					throw e;
				},
				f: i
			};
		}
		throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}
	var a, o = !0, s = !1;
	return {
		s: function() {
			n = n.call(e);
		},
		n: function() {
			var e = n.next();
			return o = e.done, e;
		},
		e: function(e) {
			s = !0, a = e;
		},
		f: function() {
			try {
				o || n.return == null || n.return();
			} finally {
				if (s) throw a;
			}
		}
	};
}
function N(e, t, n) {
	return (t = Lt(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function kt(e) {
	if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function At(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function jt() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Mt() {
	throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Nt(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function P(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Nt(Object(n), !0).forEach(function(t) {
			N(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Nt(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Pt(e, t) {
	return Ct(e) || At(e, t) || zt(e, t) || jt();
}
function Ft(e) {
	return wt(e) || kt(e) || zt(e) || Mt();
}
function It(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Lt(e) {
	var t = It(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Rt(e) {
	"@babel/helpers - typeof";
	return Rt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, Rt(e);
}
function zt(e, t) {
	if (e) {
		if (typeof e == "string") return St(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? St(e, t) : void 0;
	}
}
var Bt = function() {}, Vt = {}, Ht = {}, Ut = null, Wt = {
	mark: Bt,
	measure: Bt
};
try {
	typeof window < "u" && (Vt = window), typeof document < "u" && (Ht = document), typeof MutationObserver < "u" && (Ut = MutationObserver), typeof performance < "u" && (Wt = performance);
} catch {}
var Gt = (Vt.navigator || {}).userAgent, Kt = Gt === void 0 ? "" : Gt, qt = Vt, F = Ht, Jt = Ut, I = Wt;
qt.document;
var Yt = !!F.documentElement && !!F.head && typeof F.addEventListener == "function" && typeof F.createElement == "function", Xt = ~Kt.indexOf("MSIE") || ~Kt.indexOf("Trident/"), Zt, Qt = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/, $t = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i, en = {
	classic: {
		fa: "solid",
		fas: "solid",
		"fa-solid": "solid",
		far: "regular",
		"fa-regular": "regular",
		fal: "light",
		"fa-light": "light",
		fat: "thin",
		"fa-thin": "thin",
		fab: "brands",
		"fa-brands": "brands"
	},
	duotone: {
		fa: "solid",
		fad: "solid",
		"fa-solid": "solid",
		"fa-duotone": "solid",
		fadr: "regular",
		"fa-regular": "regular",
		fadl: "light",
		"fa-light": "light",
		fadt: "thin",
		"fa-thin": "thin"
	},
	sharp: {
		fa: "solid",
		fass: "solid",
		"fa-solid": "solid",
		fasr: "regular",
		"fa-regular": "regular",
		fasl: "light",
		"fa-light": "light",
		fast: "thin",
		"fa-thin": "thin"
	},
	"sharp-duotone": {
		fa: "solid",
		fasds: "solid",
		"fa-solid": "solid",
		fasdr: "regular",
		"fa-regular": "regular",
		fasdl: "light",
		"fa-light": "light",
		fasdt: "thin",
		"fa-thin": "thin"
	},
	slab: {
		"fa-regular": "regular",
		faslr: "regular"
	},
	"slab-press": {
		"fa-regular": "regular",
		faslpr: "regular"
	},
	"slab-duo": {
		"fa-regular": "regular",
		fasldr: "regular"
	},
	"slab-press-duo": {
		"fa-regular": "regular",
		faslpdr: "regular"
	},
	thumbprint: {
		"fa-light": "light",
		fatl: "light"
	},
	vellum: {
		"fa-solid": "solid",
		favs: "solid"
	},
	pixel: {
		"fa-regular": "regular",
		fapr: "regular"
	},
	mosaic: {
		"fa-solid": "solid",
		fams: "solid"
	},
	whiteboard: {
		"fa-semibold": "semibold",
		fawsb: "semibold"
	},
	notdog: {
		"fa-solid": "solid",
		fans: "solid"
	},
	"notdog-duo": {
		"fa-solid": "solid",
		fands: "solid"
	},
	etch: {
		"fa-solid": "solid",
		faes: "solid"
	},
	graphite: {
		"fa-thin": "thin",
		fagt: "thin"
	},
	jelly: {
		"fa-regular": "regular",
		fajr: "regular"
	},
	"jelly-fill": {
		"fa-regular": "regular",
		fajfr: "regular"
	},
	"jelly-duo": {
		"fa-regular": "regular",
		fajdr: "regular"
	},
	chisel: {
		"fa-regular": "regular",
		facr: "regular"
	},
	utility: {
		"fa-semibold": "semibold",
		fausb: "semibold"
	},
	"utility-duo": {
		"fa-semibold": "semibold",
		faudsb: "semibold"
	},
	"utility-fill": {
		"fa-semibold": "semibold",
		faufsb: "semibold"
	}
}, tn = {
	GROUP: "duotone-group",
	SWAP_OPACITY: "swap-opacity",
	PRIMARY: "primary",
	SECONDARY: "secondary"
}, nn = [
	"fa-classic",
	"fa-duotone",
	"fa-sharp",
	"fa-sharp-duotone",
	"fa-thumbprint",
	"fa-whiteboard",
	"fa-notdog",
	"fa-notdog-duo",
	"fa-chisel",
	"fa-etch",
	"fa-graphite",
	"fa-jelly",
	"fa-jelly-fill",
	"fa-jelly-duo",
	"fa-slab",
	"fa-slab-press",
	"fa-slab-press-duo",
	"fa-slab-duo",
	"fa-mosaic",
	"fa-pixel",
	"fa-vellum",
	"fa-utility",
	"fa-utility-duo",
	"fa-utility-fill"
], rn = "classic", an = "duotone", on = "sharp", sn = "sharp-duotone", cn = "chisel", ln = "etch", un = "graphite", dn = "jelly", fn = "jelly-duo", pn = "jelly-fill", mn = "mosaic", hn = "notdog", gn = "notdog-duo", _n = "pixel", vn = "slab", yn = "slab-duo", bn = "slab-press", xn = "slab-press-duo", Sn = "thumbprint", Cn = "utility", wn = "utility-duo", Tn = "utility-fill", En = "vellum", Dn = "whiteboard", On = "Classic", kn = "Duotone", An = "Sharp", jn = "Sharp Duotone", Mn = "Chisel", Nn = "Etch", Pn = "Graphite", Fn = "Jelly", In = "Jelly Duo", Ln = "Jelly Fill", Rn = "Mosaic", zn = "Notdog", Bn = "Notdog Duo", Vn = "Pixel", Hn = "Slab", Un = "Slab Duo", Wn = "Slab Press", Gn = "Slab Press Duo", Kn = "Thumbprint", qn = "Utility", Jn = "Utility Duo", Yn = "Utility Fill", Xn = "Vellum", Zn = "Whiteboard", Qn = [
	rn,
	an,
	on,
	sn,
	cn,
	ln,
	un,
	dn,
	fn,
	pn,
	mn,
	hn,
	gn,
	_n,
	vn,
	yn,
	bn,
	xn,
	Sn,
	Cn,
	wn,
	Tn,
	En,
	Dn
];
Zt = {}, N(N(N(N(N(N(N(N(N(N(Zt, rn, On), an, kn), on, An), sn, jn), cn, Mn), ln, Nn), un, Pn), dn, Fn), fn, In), pn, Ln), N(N(N(N(N(N(N(N(N(N(Zt, mn, Rn), hn, zn), gn, Bn), _n, Vn), vn, Hn), yn, Un), bn, Wn), xn, Gn), Sn, Kn), Cn, qn), N(N(N(N(Zt, wn, Jn), Tn, Yn), En, Xn), Dn, Zn);
var $n = {
	classic: {
		900: "fas",
		400: "far",
		normal: "far",
		300: "fal",
		100: "fat"
	},
	duotone: {
		900: "fad",
		400: "fadr",
		300: "fadl",
		100: "fadt"
	},
	sharp: {
		900: "fass",
		400: "fasr",
		300: "fasl",
		100: "fast"
	},
	"sharp-duotone": {
		900: "fasds",
		400: "fasdr",
		300: "fasdl",
		100: "fasdt"
	},
	slab: { 400: "faslr" },
	"slab-press": { 400: "faslpr" },
	"slab-duo": { 400: "fasldr" },
	"slab-press-duo": { 400: "faslpdr" },
	vellum: { 900: "favs" },
	mosaic: { 900: "fams" },
	pixel: { 400: "fapr" },
	whiteboard: { 600: "fawsb" },
	thumbprint: { 300: "fatl" },
	notdog: { 900: "fans" },
	"notdog-duo": { 900: "fands" },
	etch: { 900: "faes" },
	graphite: { 100: "fagt" },
	chisel: { 400: "facr" },
	jelly: { 400: "fajr" },
	"jelly-fill": { 400: "fajfr" },
	"jelly-duo": { 400: "fajdr" },
	utility: { 600: "fausb" },
	"utility-duo": { 600: "faudsb" },
	"utility-fill": { 600: "faufsb" }
}, er = {
	"Font Awesome 7 Free": {
		900: "fas",
		400: "far"
	},
	"Font Awesome 7 Pro": {
		900: "fas",
		400: "far",
		normal: "far",
		300: "fal",
		100: "fat"
	},
	"Font Awesome 7 Brands": {
		400: "fab",
		normal: "fab"
	},
	"Font Awesome 7 Duotone": {
		900: "fad",
		400: "fadr",
		normal: "fadr",
		300: "fadl",
		100: "fadt"
	},
	"Font Awesome 7 Sharp": {
		900: "fass",
		400: "fasr",
		normal: "fasr",
		300: "fasl",
		100: "fast"
	},
	"Font Awesome 7 Sharp Duotone": {
		900: "fasds",
		400: "fasdr",
		normal: "fasdr",
		300: "fasdl",
		100: "fasdt"
	},
	"Font Awesome 7 Jelly": {
		400: "fajr",
		normal: "fajr"
	},
	"Font Awesome 7 Jelly Fill": {
		400: "fajfr",
		normal: "fajfr"
	},
	"Font Awesome 7 Jelly Duo": {
		400: "fajdr",
		normal: "fajdr"
	},
	"Font Awesome 7 Slab": {
		400: "faslr",
		normal: "faslr"
	},
	"Font Awesome 7 Slab Press": {
		400: "faslpr",
		normal: "faslpr"
	},
	"Font Awesome 7 Slab Duo": {
		400: "fasldr",
		normal: "fasldr"
	},
	"Font Awesome 7 Slab Press Duo": {
		400: "faslpdr",
		normal: "faslpdr"
	},
	"Font Awesome 7 Pixel": {
		400: "fapr",
		normal: "fapr"
	},
	"Font Awesome 7 Mosaic": {
		900: "fams",
		normal: "fams"
	},
	"Font Awesome 7 Vellum": {
		900: "favs",
		normal: "favs"
	},
	"Font Awesome 7 Thumbprint": {
		300: "fatl",
		normal: "fatl"
	},
	"Font Awesome 7 Notdog": {
		900: "fans",
		normal: "fans"
	},
	"Font Awesome 7 Notdog Duo": {
		900: "fands",
		normal: "fands"
	},
	"Font Awesome 7 Etch": {
		900: "faes",
		normal: "faes"
	},
	"Font Awesome 7 Graphite": {
		100: "fagt",
		normal: "fagt"
	},
	"Font Awesome 7 Chisel": {
		400: "facr",
		normal: "facr"
	},
	"Font Awesome 7 Whiteboard": {
		600: "fawsb",
		normal: "fawsb"
	},
	"Font Awesome 7 Utility": {
		600: "fausb",
		normal: "fausb"
	},
	"Font Awesome 7 Utility Duo": {
		600: "faudsb",
		normal: "faudsb"
	},
	"Font Awesome 7 Utility Fill": {
		600: "faufsb",
		normal: "faufsb"
	}
}, tr = /* @__PURE__ */ new Map([
	["classic", {
		defaultShortPrefixId: "fas",
		defaultStyleId: "solid",
		styleIds: [
			"solid",
			"regular",
			"light",
			"thin",
			"brands"
		],
		futureStyleIds: [],
		defaultFontWeight: 900
	}],
	["duotone", {
		defaultShortPrefixId: "fad",
		defaultStyleId: "solid",
		styleIds: [
			"solid",
			"regular",
			"light",
			"thin"
		],
		futureStyleIds: [],
		defaultFontWeight: 900
	}],
	["sharp", {
		defaultShortPrefixId: "fass",
		defaultStyleId: "solid",
		styleIds: [
			"solid",
			"regular",
			"light",
			"thin"
		],
		futureStyleIds: [],
		defaultFontWeight: 900
	}],
	["sharp-duotone", {
		defaultShortPrefixId: "fasds",
		defaultStyleId: "solid",
		styleIds: [
			"solid",
			"regular",
			"light",
			"thin"
		],
		futureStyleIds: [],
		defaultFontWeight: 900
	}],
	["chisel", {
		defaultShortPrefixId: "facr",
		defaultStyleId: "regular",
		styleIds: ["regular"],
		futureStyleIds: [],
		defaultFontWeight: 400
	}],
	["etch", {
		defaultShortPrefixId: "faes",
		defaultStyleId: "solid",
		styleIds: ["solid"],
		futureStyleIds: [],
		defaultFontWeight: 900
	}],
	["graphite", {
		defaultShortPrefixId: "fagt",
		defaultStyleId: "thin",
		styleIds: ["thin"],
		futureStyleIds: [],
		defaultFontWeight: 100
	}],
	["jelly", {
		defaultShortPrefixId: "fajr",
		defaultStyleId: "regular",
		styleIds: ["regular"],
		futureStyleIds: [],
		defaultFontWeight: 400
	}],
	["jelly-duo", {
		defaultShortPrefixId: "fajdr",
		defaultStyleId: "regular",
		styleIds: ["regular"],
		futureStyleIds: [],
		defaultFontWeight: 400
	}],
	["jelly-fill", {
		defaultShortPrefixId: "fajfr",
		defaultStyleId: "regular",
		styleIds: ["regular"],
		futureStyleIds: [],
		defaultFontWeight: 400
	}],
	["mosaic", {
		defaultShortPrefixId: "fams",
		defaultStyleId: "solid",
		styleIds: ["solid"],
		futureStyleIds: [],
		defaultFontWeight: 900
	}],
	["notdog", {
		defaultShortPrefixId: "fans",
		defaultStyleId: "solid",
		styleIds: ["solid"],
		futureStyleIds: [],
		defaultFontWeight: 900
	}],
	["notdog-duo", {
		defaultShortPrefixId: "fands",
		defaultStyleId: "solid",
		styleIds: ["solid"],
		futureStyleIds: [],
		defaultFontWeight: 900
	}],
	["pixel", {
		defaultShortPrefixId: "fapr",
		defaultStyleId: "regular",
		styleIds: ["regular"],
		futureStyleIds: [],
		defaultFontWeight: 400
	}],
	["slab", {
		defaultShortPrefixId: "faslr",
		defaultStyleId: "regular",
		styleIds: ["regular"],
		futureStyleIds: [],
		defaultFontWeight: 400
	}],
	["slab-duo", {
		defaultShortPrefixId: "fasldr",
		defaultStyleId: "regular",
		styleIds: ["regular"],
		futureStyleIds: [],
		defaultFontWeight: 400
	}],
	["slab-press", {
		defaultShortPrefixId: "faslpr",
		defaultStyleId: "regular",
		styleIds: ["regular"],
		futureStyleIds: [],
		defaultFontWeight: 400
	}],
	["slab-press-duo", {
		defaultShortPrefixId: "faslpdr",
		defaultStyleId: "regular",
		styleIds: ["regular"],
		futureStyleIds: [],
		defaultFontWeight: 400
	}],
	["thumbprint", {
		defaultShortPrefixId: "fatl",
		defaultStyleId: "light",
		styleIds: ["light"],
		futureStyleIds: [],
		defaultFontWeight: 300
	}],
	["utility", {
		defaultShortPrefixId: "fausb",
		defaultStyleId: "semibold",
		styleIds: ["semibold"],
		futureStyleIds: [],
		defaultFontWeight: 600
	}],
	["utility-duo", {
		defaultShortPrefixId: "faudsb",
		defaultStyleId: "semibold",
		styleIds: ["semibold"],
		futureStyleIds: [],
		defaultFontWeight: 600
	}],
	["utility-fill", {
		defaultShortPrefixId: "faufsb",
		defaultStyleId: "semibold",
		styleIds: ["semibold"],
		futureStyleIds: [],
		defaultFontWeight: 600
	}],
	["vellum", {
		defaultShortPrefixId: "favs",
		defaultStyleId: "solid",
		styleIds: ["solid"],
		futureStyleIds: [],
		defaultFontWeight: 900
	}],
	["whiteboard", {
		defaultShortPrefixId: "fawsb",
		defaultStyleId: "semibold",
		styleIds: ["semibold"],
		futureStyleIds: [],
		defaultFontWeight: 600
	}]
]), nr = {
	chisel: { regular: "facr" },
	classic: {
		brands: "fab",
		light: "fal",
		regular: "far",
		solid: "fas",
		thin: "fat"
	},
	duotone: {
		light: "fadl",
		regular: "fadr",
		solid: "fad",
		thin: "fadt"
	},
	etch: { solid: "faes" },
	graphite: { thin: "fagt" },
	jelly: { regular: "fajr" },
	"jelly-duo": { regular: "fajdr" },
	"jelly-fill": { regular: "fajfr" },
	mosaic: { solid: "fams" },
	notdog: { solid: "fans" },
	"notdog-duo": { solid: "fands" },
	pixel: { regular: "fapr" },
	sharp: {
		light: "fasl",
		regular: "fasr",
		solid: "fass",
		thin: "fast"
	},
	"sharp-duotone": {
		light: "fasdl",
		regular: "fasdr",
		solid: "fasds",
		thin: "fasdt"
	},
	slab: { regular: "faslr" },
	"slab-duo": { regular: "fasldr" },
	"slab-press": { regular: "faslpr" },
	"slab-press-duo": { regular: "faslpdr" },
	thumbprint: { light: "fatl" },
	utility: { semibold: "fausb" },
	"utility-duo": { semibold: "faudsb" },
	"utility-fill": { semibold: "faufsb" },
	vellum: { solid: "favs" },
	whiteboard: { semibold: "fawsb" }
}, rr = [
	"fak",
	"fa-kit",
	"fakd",
	"fa-kit-duotone"
], ir = {
	kit: {
		fak: "kit",
		"fa-kit": "kit"
	},
	"kit-duotone": {
		fakd: "kit-duotone",
		"fa-kit-duotone": "kit-duotone"
	}
}, ar = ["kit"];
N(N({}, "kit", "Kit"), "kit-duotone", "Kit Duotone");
var or = {
	kit: { "fa-kit": "fak" },
	"kit-duotone": { "fa-kit-duotone": "fakd" }
}, sr = {
	"Font Awesome Kit": {
		400: "fak",
		normal: "fak"
	},
	"Font Awesome Kit Duotone": {
		400: "fakd",
		normal: "fakd"
	}
}, cr = {
	kit: { fak: "fa-kit" },
	"kit-duotone": { fakd: "fa-kit-duotone" }
}, lr = {
	kit: { kit: "fak" },
	"kit-duotone": { "kit-duotone": "fakd" }
}, ur, dr = {
	GROUP: "duotone-group",
	SWAP_OPACITY: "swap-opacity",
	PRIMARY: "primary",
	SECONDARY: "secondary"
}, fr = [
	"fa-classic",
	"fa-duotone",
	"fa-sharp",
	"fa-sharp-duotone",
	"fa-thumbprint",
	"fa-whiteboard",
	"fa-notdog",
	"fa-notdog-duo",
	"fa-chisel",
	"fa-etch",
	"fa-graphite",
	"fa-jelly",
	"fa-jelly-fill",
	"fa-jelly-duo",
	"fa-slab",
	"fa-slab-press",
	"fa-slab-press-duo",
	"fa-slab-duo",
	"fa-mosaic",
	"fa-pixel",
	"fa-vellum",
	"fa-utility",
	"fa-utility-duo",
	"fa-utility-fill"
];
ur = {}, N(N(N(N(N(N(N(N(N(N(ur, "classic", "Classic"), "duotone", "Duotone"), "sharp", "Sharp"), "sharp-duotone", "Sharp Duotone"), "chisel", "Chisel"), "etch", "Etch"), "graphite", "Graphite"), "jelly", "Jelly"), "jelly-duo", "Jelly Duo"), "jelly-fill", "Jelly Fill"), N(N(N(N(N(N(N(N(N(N(ur, "mosaic", "Mosaic"), "notdog", "Notdog"), "notdog-duo", "Notdog Duo"), "pixel", "Pixel"), "slab", "Slab"), "slab-duo", "Slab Duo"), "slab-press", "Slab Press"), "slab-press-duo", "Slab Press Duo"), "thumbprint", "Thumbprint"), "utility", "Utility"), N(N(N(N(ur, "utility-duo", "Utility Duo"), "utility-fill", "Utility Fill"), "vellum", "Vellum"), "whiteboard", "Whiteboard"), N(N({}, "kit", "Kit"), "kit-duotone", "Kit Duotone");
var pr = {
	classic: {
		"fa-brands": "fab",
		"fa-duotone": "fad",
		"fa-light": "fal",
		"fa-regular": "far",
		"fa-solid": "fas",
		"fa-thin": "fat"
	},
	duotone: {
		"fa-regular": "fadr",
		"fa-light": "fadl",
		"fa-thin": "fadt"
	},
	sharp: {
		"fa-solid": "fass",
		"fa-regular": "fasr",
		"fa-light": "fasl",
		"fa-thin": "fast"
	},
	"sharp-duotone": {
		"fa-solid": "fasds",
		"fa-regular": "fasdr",
		"fa-light": "fasdl",
		"fa-thin": "fasdt"
	},
	slab: { "fa-regular": "faslr" },
	"slab-press": { "fa-regular": "faslpr" },
	"slab-duo": { "fa-regular": "fasldr" },
	"slab-press-duo": { "fa-regular": "faslpdr" },
	pixel: { "fa-regular": "fapr" },
	mosaic: { "fa-solid": "fams" },
	vellum: { "fa-solid": "favs" },
	whiteboard: { "fa-semibold": "fawsb" },
	thumbprint: { "fa-light": "fatl" },
	notdog: { "fa-solid": "fans" },
	"notdog-duo": { "fa-solid": "fands" },
	etch: { "fa-solid": "faes" },
	graphite: { "fa-thin": "fagt" },
	jelly: { "fa-regular": "fajr" },
	"jelly-fill": { "fa-regular": "fajfr" },
	"jelly-duo": { "fa-regular": "fajdr" },
	chisel: { "fa-regular": "facr" },
	utility: { "fa-semibold": "fausb" },
	"utility-duo": { "fa-semibold": "faudsb" },
	"utility-fill": { "fa-semibold": "faufsb" }
}, mr = {
	classic: [
		"fas",
		"far",
		"fal",
		"fat",
		"fad"
	],
	duotone: [
		"fadr",
		"fadl",
		"fadt"
	],
	sharp: [
		"fass",
		"fasr",
		"fasl",
		"fast"
	],
	"sharp-duotone": [
		"fasds",
		"fasdr",
		"fasdl",
		"fasdt"
	],
	slab: ["faslr"],
	"slab-press": ["faslpr"],
	"slab-duo": ["fasldr"],
	"slab-press-duo": ["faslpdr"],
	pixel: ["fapr"],
	mosaic: ["fams"],
	vellum: ["favs"],
	whiteboard: ["fawsb"],
	thumbprint: ["fatl"],
	notdog: ["fans"],
	"notdog-duo": ["fands"],
	etch: ["faes"],
	graphite: ["fagt"],
	jelly: ["fajr"],
	"jelly-fill": ["fajfr"],
	"jelly-duo": ["fajdr"],
	chisel: ["facr"],
	utility: ["fausb"],
	"utility-duo": ["faudsb"],
	"utility-fill": ["faufsb"]
}, hr = {
	classic: {
		fab: "fa-brands",
		fad: "fa-duotone",
		fal: "fa-light",
		far: "fa-regular",
		fas: "fa-solid",
		fat: "fa-thin"
	},
	duotone: {
		fadr: "fa-regular",
		fadl: "fa-light",
		fadt: "fa-thin"
	},
	sharp: {
		fass: "fa-solid",
		fasr: "fa-regular",
		fasl: "fa-light",
		fast: "fa-thin"
	},
	"sharp-duotone": {
		fasds: "fa-solid",
		fasdr: "fa-regular",
		fasdl: "fa-light",
		fasdt: "fa-thin"
	},
	slab: { faslr: "fa-regular" },
	"slab-press": { faslpr: "fa-regular" },
	"slab-duo": { fasldr: "fa-regular" },
	"slab-press-duo": { faslpdr: "fa-regular" },
	pixel: { fapr: "fa-regular" },
	mosaic: { fams: "fa-solid" },
	vellum: { favs: "fa-solid" },
	whiteboard: { fawsb: "fa-semibold" },
	thumbprint: { fatl: "fa-light" },
	notdog: { fans: "fa-solid" },
	"notdog-duo": { fands: "fa-solid" },
	etch: { faes: "fa-solid" },
	graphite: { fagt: "fa-thin" },
	jelly: { fajr: "fa-regular" },
	"jelly-fill": { fajfr: "fa-regular" },
	"jelly-duo": { fajdr: "fa-regular" },
	chisel: { facr: "fa-regular" },
	utility: { fausb: "fa-semibold" },
	"utility-duo": { faudsb: "fa-semibold" },
	"utility-fill": { faufsb: "fa-semibold" }
}, gr = (/* @__PURE__ */ "fa.fas.far.fal.fat.fad.fadr.fadl.fadt.fab.fass.fasr.fasl.fast.fasds.fasdr.fasdl.fasdt.faslr.faslpr.fasldr.faslpdr.fapr.fams.favs.fawsb.fatl.fans.fands.faes.fagt.fajr.fajfr.fajdr.facr.fausb.faudsb.faufsb".split(".")).concat(fr, [
	"fa-solid",
	"fa-regular",
	"fa-light",
	"fa-thin",
	"fa-duotone",
	"fa-brands",
	"fa-semibold"
]), _r = [
	"solid",
	"regular",
	"light",
	"thin",
	"duotone",
	"brands",
	"semibold"
], vr = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9,
	10
], yr = vr.concat([
	11,
	12,
	13,
	14,
	15,
	16,
	17,
	18,
	19,
	20
]), br = [].concat(Ft(Object.keys(mr)), _r, [
	"aw",
	"fw",
	"pull-left",
	"pull-right"
], [
	"2xs",
	"xs",
	"sm",
	"lg",
	"xl",
	"2xl",
	"beat",
	"beat-fade",
	"border",
	"bounce",
	"buzz",
	"canvas-square",
	"canvas-roomy",
	"fade",
	"flip-360",
	"flip-both",
	"flip-horizontal",
	"flip-vertical",
	"flip",
	"float",
	"inverse",
	"jello",
	"layers",
	"layers-bottom-left",
	"layers-bottom-right",
	"layers-counter",
	"layers-text",
	"layers-top-left",
	"layers-top-right",
	"li",
	"pull-end",
	"pull-start",
	"pulse",
	"rotate-180",
	"rotate-270",
	"rotate-90",
	"rotate-by",
	"shake",
	"spin-pulse",
	"spin-reverse",
	"spin",
	"spin-snap",
	"spin-snap-4",
	"spin-snap-8",
	"stack-1x",
	"stack-2x",
	"stack",
	"swing",
	"ul",
	"wag",
	"width-auto",
	"width-fixed",
	dr.GROUP,
	dr.SWAP_OPACITY,
	dr.PRIMARY,
	dr.SECONDARY
]).concat(vr.map(function(e) {
	return `${e}x`;
})).concat(yr.map(function(e) {
	return `w-${e}`;
})), xr = {
	"Font Awesome 5 Free": {
		900: "fas",
		400: "far"
	},
	"Font Awesome 5 Pro": {
		900: "fas",
		400: "far",
		normal: "far",
		300: "fal"
	},
	"Font Awesome 5 Brands": {
		400: "fab",
		normal: "fab"
	},
	"Font Awesome 5 Duotone": { 900: "fad" }
}, Sr = "___FONT_AWESOME___", Cr = 16, wr = "fa", Tr = "svg-inline--fa", Er = "data-fa-i2svg", Dr = "data-fa-pseudo-element", Or = "data-fa-pseudo-element-pending", kr = "data-prefix", Ar = "data-icon", jr = "fontawesome-i2svg", Mr = "async", Nr = [
	"HTML",
	"HEAD",
	"STYLE",
	"SCRIPT"
], Pr = [
	"::before",
	"::after",
	":before",
	":after"
], Fr = function() {
	try {
		return !0;
	} catch {
		return !1;
	}
}();
function Ir(e) {
	return new Proxy(e, { get: function(e, t) {
		return t in e ? e[t] : e[rn];
	} });
}
var Lr = P({}, en);
Lr[rn] = P(P(P(P({}, { "fa-duotone": "duotone" }), en[rn]), ir.kit), ir["kit-duotone"]);
var Rr = Ir(Lr), zr = P({}, nr);
zr[rn] = P(P(P(P({}, { duotone: "fad" }), zr[rn]), lr.kit), lr["kit-duotone"]);
var Br = Ir(zr), Vr = P({}, hr);
Vr[rn] = P(P({}, Vr[rn]), cr.kit);
var Hr = Ir(Vr), Ur = P({}, pr);
Ur[rn] = P(P({}, Ur[rn]), or.kit), Ir(Ur);
var Wr = Qt, Gr = "fa-layers-text", Kr = $t;
Ir(P({}, $n));
var qr = [
	"class",
	"data-prefix",
	"data-icon",
	"data-fa-transform",
	"data-fa-mask"
], Jr = tn, Yr = [].concat(Ft(ar), Ft(br)), Xr = qt.FontAwesomeConfig || {};
function Zr(e) {
	var t = F.querySelector("script[" + e + "]");
	if (t) return t.getAttribute(e);
}
function Qr(e) {
	return e === "" ? !0 : e === "false" ? !1 : e === "true" || e;
}
F && typeof F.querySelector == "function" && [
	["data-family-prefix", "familyPrefix"],
	["data-css-prefix", "cssPrefix"],
	["data-family-default", "familyDefault"],
	["data-style-default", "styleDefault"],
	["data-replacement-class", "replacementClass"],
	["data-auto-replace-svg", "autoReplaceSvg"],
	["data-auto-add-css", "autoAddCss"],
	["data-search-pseudo-elements", "searchPseudoElements"],
	["data-search-pseudo-elements-warnings", "searchPseudoElementsWarnings"],
	["data-search-pseudo-elements-full-scan", "searchPseudoElementsFullScan"],
	["data-observe-mutations", "observeMutations"],
	["data-mutate-approach", "mutateApproach"],
	["data-keep-original-source", "keepOriginalSource"],
	["data-measure-performance", "measurePerformance"],
	["data-show-missing-icons", "showMissingIcons"]
].forEach(function(e) {
	var t = Pt(e, 2), n = t[0], r = t[1], i = Qr(Zr(n));
	i != null && (Xr[r] = i);
});
var $r = {
	styleDefault: "solid",
	familyDefault: rn,
	cssPrefix: wr,
	replacementClass: Tr,
	autoReplaceSvg: !0,
	autoAddCss: !0,
	searchPseudoElements: !1,
	searchPseudoElementsWarnings: !0,
	searchPseudoElementsFullScan: !1,
	observeMutations: !0,
	mutateApproach: "async",
	keepOriginalSource: !0,
	measurePerformance: !1,
	showMissingIcons: !0
};
Xr.familyPrefix && (Xr.cssPrefix = Xr.familyPrefix);
var ei = P(P({}, $r), Xr);
ei.autoReplaceSvg || (ei.observeMutations = !1);
var L = {};
Object.keys($r).forEach(function(e) {
	Object.defineProperty(L, e, {
		enumerable: !0,
		set: function(t) {
			ei[e] = t, ti.forEach(function(e) {
				return e(L);
			});
		},
		get: function() {
			return ei[e];
		}
	});
}), Object.defineProperty(L, "familyPrefix", {
	enumerable: !0,
	set: function(e) {
		ei.cssPrefix = e, ti.forEach(function(e) {
			return e(L);
		});
	},
	get: function() {
		return ei.cssPrefix;
	}
}), qt.FontAwesomeConfig = L;
var ti = [];
function ni(e) {
	return ti.push(e), function() {
		ti.splice(ti.indexOf(e), 1);
	};
}
var ri = Cr, ii = {
	size: 16,
	x: 0,
	y: 0,
	rotate: 0,
	flipX: !1,
	flipY: !1
};
function ai(e) {
	if (e && Yt) {
		var t = F.createElement("style");
		t.setAttribute("type", "text/css"), t.innerHTML = e;
		for (var n = F.head.childNodes, r = null, i = n.length - 1; i > -1; i--) {
			var a = n[i], o = (a.tagName || "").toUpperCase();
			["STYLE", "LINK"].indexOf(o) > -1 && (r = a);
		}
		return F.head.insertBefore(t, r), e;
	}
}
var oi = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function si() {
	for (var e = 12, t = ""; e-- > 0;) t += oi[Math.random() * 62 | 0];
	return t;
}
function ci(e) {
	for (var t = [], n = (e || []).length >>> 0; n--;) t[n] = e[n];
	return t;
}
function li(e) {
	return e.classList ? ci(e.classList) : (e.getAttribute("class") || "").split(" ").filter(function(e) {
		return e;
	});
}
function di(e) {
	return `${e}`.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function fi(e) {
	return Object.keys(e || {}).reduce(function(t, n) {
		return t + `${n}="${di(e[n])}" `;
	}, "").trim();
}
function pi(e) {
	return Object.keys(e || {}).reduce(function(t, n) {
		return t + `${n}: ${e[n].trim()};`;
	}, "");
}
function mi(e) {
	return e.size !== ii.size || e.x !== ii.x || e.y !== ii.y || e.rotate !== ii.rotate || e.flipX || e.flipY;
}
function hi(e) {
	var t = e.transform, n = e.containerWidth, r = e.iconWidth;
	return {
		outer: { transform: `translate(${n / 2} 256)` },
		inner: { transform: `translate(${t.x * 32}, ${t.y * 32})  scale(${t.size / 16 * (t.flipX ? -1 : 1)}, ${t.size / 16 * (t.flipY ? -1 : 1)})  rotate(${t.rotate} 0 0)` },
		path: { transform: `translate(${r / 2 * -1} -256)` }
	};
}
function gi(e) {
	var t = e.transform, n = e.width, r = n === void 0 ? Cr : n, i = e.height, a = i === void 0 ? Cr : i, o = e.startCentered, s = o !== void 0 && o, c = "";
	return c += s && Xt ? `translate(${t.x / ri - r / 2}em, ${t.y / ri - a / 2}em) ` : s ? `translate(calc(-50% + ${t.x / ri}em), calc(-50% + ${t.y / ri}em)) ` : `translate(${t.x / ri}em, ${t.y / ri}em) `, c += `scale(${t.size / ri * (t.flipX ? -1 : 1)}, ${t.size / ri * (t.flipY ? -1 : 1)}) `, c += `rotate(${t.rotate}deg) `, c;
}
var _i = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';\n  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';\n  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';\n  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';\n  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';\n  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';\n  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';\n  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';\n  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';\n  --fa-font-slab-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Duo';\n  --fa-font-slab-press-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Press Duo';\n  --fa-font-pixel-regular: normal 400 1em/1 'Font Awesome 7 Pixel';\n  --fa-font-mosaic-solid: normal 900 1em/1 'Font Awesome 7 Mosaic';\n  --fa-font-vellum-solid: normal 900 1em/1 'Font Awesome 7 Vellum';\n  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';\n  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';\n  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';\n  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';\n  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';\n  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';\n  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';\n  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';\n  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';\n  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';\n  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';\n  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';\n  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';\n}\n\n.svg-inline--fa {\n  box-sizing: content-box;\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285714em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left,\n.svg-inline--fa .fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-pull-right,\n.svg-inline--fa .fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: var(--fa-width, 1.25em);\n}\n.fa-layers .svg-inline--fa {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xs {\n  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-sm {\n  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-lg {\n  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-xl {\n  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-2xl {\n  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */\n  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */\n  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */\n}\n\n.fa-width-auto {\n  --fa-width: auto;\n}\n\n.fa-fw,\n.fa-width-fixed {\n  --fa-width: 1.25em;\n}\n\n.fa-canvas-square {\n  padding-block: 0.125em;\n  margin-block-end: -0.125em;\n}\n\n.fa-canvas-roomy {\n  padding-block: 0.25em;\n  padding-inline: 0.125em;\n  margin-block-end: -0.25em;\n  box-sizing: content-box;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-inline-start: var(--fa-li-margin, 2.5em);\n  padding-inline-start: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n/* Heads Up: Bordered Icons will not be supported in the future!\n  - This feature will be deprecated in the next major release of Font Awesome (v8)!\n  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.\n*/\n/* Notes:\n* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)\n* --@{v.$css-prefix}-border-padding =\n  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)\n  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)\n*/\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.0625em);\n  box-sizing: var(--fa-border-box-sizing, content-box);\n  padding: var(--fa-border-padding, 0.1875em 0.25em);\n}\n\n.fa-pull-left,\n.fa-pull-start {\n  float: inline-start;\n  margin-inline-end: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right,\n.fa-pull-end {\n  float: inline-end;\n  margin-inline-start: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1.5s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-flip-360 {\n  animation-name: fa-flip-360;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 0.75s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n.fa-spin-snap {\n  animation-name: fa-spin-snap;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 3s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-snap-4 {\n  animation-name: fa-spin-snap-4;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2.4s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-snap-8 {\n  animation-name: fa-spin-snap-8;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 4s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-buzz {\n  animation-name: fa-buzz;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 0.6s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-wag {\n  animation-name: fa-wag;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 0.9s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-out);\n  transform-origin: bottom center;\n}\n\n.fa-float {\n  animation-name: fa-float;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 3s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n  will-change: transform;\n}\n\n.fa-swing {\n  animation-name: fa-swing;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1.2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-out);\n  transform-origin: top center;\n}\n\n.fa-jello {\n  animation-name: fa-jello;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 0.9s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-out);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n  .fa-bounce,\n  .fa-fade,\n  .fa-beat-fade,\n  .fa-flip,\n  .fa-flip-360,\n  .fa-pulse,\n  .fa-shake,\n  .fa-spin,\n  .fa-spin-pulse,\n  .fa-buzz,\n  .fa-float,\n  .fa-jello,\n  .fa-spin-snap,\n  .fa-spin-snap-4,\n  .fa-spin-snap-8,\n  .fa-swing,\n  .fa-wag {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n@keyframes fa-beat {\n  0% {\n    transform: scale(1);\n  }\n  25% {\n    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));\n  }\n  45% {\n    transform: scale(calc(1.22 * var(--fa-beat-scale, 1.22)));\n  }\n  65% {\n    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));\n  }\n  90% {\n    transform: scale(1);\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n    animation-timing-function: var(--fa-animation-timing);\n  }\n  14% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.06), var(--fa-bounce-start-scale-y, 0.94)) translateY(var(--fa-bounce-anticipation, 3px));\n    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);\n  }\n  32% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.94), var(--fa-bounce-jump-scale-y, 1.12)) translateY(calc(-1 * var(--fa-bounce-height, 0.5em)));\n    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);\n  }\n  52% {\n    transform: scale(1, 1) translateY(calc(-1 * var(--fa-bounce-height, 0.5em) * 1.1));\n    animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);\n  }\n  70% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.06), var(--fa-bounce-land-scale-y, 0.92)) translateY(0);\n    animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);\n  }\n  85% {\n    transform: scale(0.98, 1.04) translateY(calc(-2px * var(--fa-bounce-rebound, 1)));\n    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  0% {\n    opacity: 1;\n    transform: scale(1);\n    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);\n  }\n  40% {\n    opacity: var(--fa-fade-opacity, 0.4);\n    transform: scale(0.98);\n    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes fa-beat-fade {\n  0% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);\n  }\n  25% {\n    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);\n    transform: scale(var(--fa-beat-fade-scale, 1.28));\n    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);\n  }\n  45% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.25));\n    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  }\n  65% {\n    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);\n    transform: scale(var(--fa-beat-fade-scale, 1.28));\n    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);\n  }\n  100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n}\n@keyframes fa-flip {\n  0% {\n    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);\n    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);\n  }\n  8% {\n    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);\n    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);\n  }\n  35% {\n    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));\n    animation-timing-function: linear;\n  }\n  65% {\n    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.5));\n    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);\n  }\n  92% {\n    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));\n    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);\n  }\n  100% {\n    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));\n  }\n}\n@keyframes fa-flip-360 {\n  0% {\n    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);\n    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);\n  }\n  8% {\n    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);\n    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);\n  }\n  50% {\n    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));\n    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);\n  }\n  80% {\n    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));\n    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);\n  }\n  100% {\n    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(0deg);\n    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);\n  }\n  8% {\n    transform: rotate(35deg) translateX(1px);\n    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);\n  }\n  20% {\n    transform: rotate(-22deg) translateX(-1px);\n    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);\n  }\n  35% {\n    transform: rotate(15deg) translateX(1px);\n    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);\n  }\n  50% {\n    transform: rotate(-9deg);\n    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);\n  }\n  65% {\n    transform: rotate(5deg);\n    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);\n  }\n  78% {\n    transform: rotate(-3deg);\n    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);\n  }\n  90% {\n    transform: rotate(1deg);\n    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  }\n  100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n@keyframes fa-spin-snap {\n  0% {\n    transform: rotate(0deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  12% {\n    transform: rotate(60deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  16.67% {\n    transform: rotate(60deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  28.67% {\n    transform: rotate(120deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  33.33% {\n    transform: rotate(120deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  45.33% {\n    transform: rotate(180deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  50% {\n    transform: rotate(180deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  62% {\n    transform: rotate(240deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  66.67% {\n    transform: rotate(240deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  78.67% {\n    transform: rotate(300deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  83.33% {\n    transform: rotate(300deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  95.33% {\n    transform: rotate(360deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n@keyframes fa-spin-snap-4 {\n  0% {\n    transform: rotate(0deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  15% {\n    transform: rotate(90deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  25% {\n    transform: rotate(90deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  40% {\n    transform: rotate(180deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  50% {\n    transform: rotate(180deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  65% {\n    transform: rotate(270deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  75% {\n    transform: rotate(270deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  90% {\n    transform: rotate(360deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n@keyframes fa-spin-snap-8 {\n  0% {\n    transform: rotate(0deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  9% {\n    transform: rotate(45deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  12.5% {\n    transform: rotate(45deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  21.5% {\n    transform: rotate(90deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  25% {\n    transform: rotate(90deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  34% {\n    transform: rotate(135deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  37.5% {\n    transform: rotate(135deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  46.5% {\n    transform: rotate(180deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  50% {\n    transform: rotate(180deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  59% {\n    transform: rotate(225deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  62.5% {\n    transform: rotate(225deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  71.5% {\n    transform: rotate(270deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  75% {\n    transform: rotate(270deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  84% {\n    transform: rotate(315deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  87.5% {\n    transform: rotate(315deg);\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  96.5% {\n    transform: rotate(360deg);\n    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n@keyframes fa-buzz {\n  0% {\n    transform: translateX(0) rotate(0deg);\n    animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);\n  }\n  5% {\n    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.5deg);\n  }\n  10% {\n    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.5deg);\n  }\n  15% {\n    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.3deg);\n  }\n  20% {\n    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.3deg);\n  }\n  25% {\n    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.7)) rotate(0.2deg);\n  }\n  30% {\n    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px) * 0.7)) rotate(-0.2deg);\n  }\n  35% {\n    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.4)) rotate(0.1deg);\n  }\n  40% {\n    transform: translateX(0) rotate(0deg);\n  }\n  100% {\n    transform: translateX(0) rotate(0deg);\n  }\n}\n@keyframes fa-wag {\n  0% {\n    transform: rotate(0deg);\n    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);\n  }\n  12% {\n    transform: rotate(var(--fa-wag-angle, 12deg));\n    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  }\n  24% {\n    transform: rotate(2deg);\n    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);\n  }\n  36% {\n    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.85));\n    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  }\n  48% {\n    transform: rotate(1deg);\n    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);\n  }\n  58% {\n    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.6));\n    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  }\n  68% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-float {\n  0% {\n    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));\n    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);\n  }\n  15% {\n    transform: translateY(calc(-0.4 * var(--fa-float-height, 6px))) translateX(var(--fa-float-drift, 1px)) rotate(var(--fa-float-tilt, 1deg)) scale(1, 1);\n    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);\n  }\n  35% {\n    transform: translateY(calc(-1 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-stretch-x, 0.98), var(--fa-float-stretch-y, 1.03));\n    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);\n  }\n  50% {\n    transform: translateY(calc(-0.92 * var(--fa-float-height, 6px))) translateX(calc(-0.5 * var(--fa-float-drift, 1px))) rotate(calc(-0.5 * var(--fa-float-tilt, 1deg))) scale(0.995, 1.01);\n    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);\n  }\n  70% {\n    transform: translateY(calc(-0.3 * var(--fa-float-height, 6px))) translateX(calc(-1 * var(--fa-float-drift, 1px))) rotate(calc(-1 * var(--fa-float-tilt, 1deg))) scale(1, 1);\n    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);\n  }\n  90% {\n    transform: translateY(calc(0.05 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));\n    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);\n  }\n  100% {\n    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));\n  }\n}\n@keyframes fa-swing {\n  0% {\n    transform: rotate(0deg);\n    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);\n  }\n  8% {\n    transform: rotate(var(--fa-swing-angle, 22deg));\n    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);\n  }\n  18% {\n    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.85));\n    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);\n  }\n  28% {\n    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.65));\n    animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);\n  }\n  38% {\n    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.45));\n    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);\n  }\n  48% {\n    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.25));\n    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);\n  }\n  56% {\n    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.1));\n    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);\n  }\n  64% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-jello {\n  0% {\n    transform: scale(1, 1);\n    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);\n  }\n  12% {\n    transform: scale(var(--fa-jello-scale-x, 1.15), calc(2 - var(--fa-jello-scale-x, 1.15)));\n    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);\n  }\n  24% {\n    transform: scale(calc(2 - var(--fa-jello-scale-y, 1.12)), var(--fa-jello-scale-y, 1.12));\n    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);\n  }\n  36% {\n    transform: scale(calc(1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5), calc(2 - (1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5)));\n    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);\n  }\n  48% {\n    transform: scale(calc(2 - (1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3)), calc(1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3));\n    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);\n  }\n  58% {\n    transform: scale(1.02, 0.98);\n    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  }\n  68% {\n    transform: scale(1, 1);\n  }\n  100% {\n    transform: scale(1, 1);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.svg-inline--fa.fa-inverse {\n  fill: var(--fa-inverse, #fff);\n}\n\n.fa-stack {\n  display: inline-block;\n  height: 2em;\n  line-height: 2em;\n  position: relative;\n  vertical-align: middle;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  --fa-width: 1.25em;\n  height: 1em;\n  width: var(--fa-width);\n}\n.svg-inline--fa.fa-stack-2x {\n  --fa-width: 2.5em;\n  height: 2em;\n  width: var(--fa-width);\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  inset: 0;\n  margin: auto;\n  position: absolute;\n  z-index: var(--fa-stack-z-index, auto);\n}";
function vi() {
	var e = wr, t = Tr, n = L.cssPrefix, r = L.replacementClass, i = _i;
	if (n !== e || r !== t) {
		var a = RegExp(`\\.${e}\\-`, "g"), o = RegExp(`\\--${e}\\-`, "g"), s = RegExp(`\\.${t}`, "g");
		i = i.replace(a, `.${n}-`).replace(o, `--${n}-`).replace(s, `.${r}`);
	}
	return i;
}
var yi = !1;
function bi() {
	L.autoAddCss && !yi && (ai(vi()), yi = !0);
}
var xi = {
	mixout: function() {
		return { dom: {
			css: vi,
			insertCss: bi
		} };
	},
	hooks: function() {
		return {
			beforeDOMElementCreation: function() {
				bi();
			},
			beforeI2svg: function() {
				bi();
			}
		};
	}
}, Si = qt || {};
Si[Sr] || (Si[Sr] = {}), Si[Sr].styles || (Si[Sr].styles = {}), Si[Sr].hooks || (Si[Sr].hooks = {}), Si[Sr].shims || (Si[Sr].shims = []);
var Ci = Si[Sr], wi = [], Ti = function() {
	F.removeEventListener("DOMContentLoaded", Ti), Ei = 1, wi.map(function(e) {
		return e();
	});
}, Ei = !1;
Yt && (Ei = (F.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(F.readyState), Ei || F.addEventListener("DOMContentLoaded", Ti));
function Di(e) {
	Yt && (Ei ? setTimeout(e, 0) : wi.push(e));
}
function Oi(e) {
	var t = e.tag, n = e.attributes, r = n === void 0 ? {} : n, i = e.children, a = i === void 0 ? [] : i;
	return typeof e == "string" ? di(e) : `<${t} ${fi(r)}>${a.map(Oi).join("")}</${t}>`;
}
function ki(e, t, n) {
	if (e && e[t] && e[t][n]) return {
		prefix: t,
		iconName: n,
		icon: e[t][n]
	};
}
var Ai = function(e, t) {
	return function(n, r, i, a) {
		return e.call(t, n, r, i, a);
	};
}, ji = function(e, t, n, r) {
	var i = Object.keys(e), a = i.length, o = r === void 0 ? t : Ai(t, r), s, c, l;
	for (n === void 0 ? (s = 1, l = e[i[0]]) : (s = 0, l = n); s < a; s++) c = i[s], l = o(l, e[c], c, e);
	return l;
};
function Mi(e) {
	return Ft(e).length === 1 ? e.codePointAt(0).toString(16) : null;
}
function Ni(e) {
	return Object.keys(e).reduce(function(t, n) {
		var r = e[n];
		return r.icon ? t[r.iconName] = r.icon : t[n] = r, t;
	}, {});
}
function Pi(e, t) {
	var n = (arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}).skipHooks, r = n !== void 0 && n, i = Ni(t);
	typeof Ci.hooks.addPack == "function" && !r ? Ci.hooks.addPack(e, Ni(t)) : Ci.styles[e] = P(P({}, Ci.styles[e] || {}), i), e === "fas" && Pi("fa", t);
}
var Fi = Ci.styles, Ii = Ci.shims, Li = Object.keys(Hr), Ri = Li.reduce(function(e, t) {
	return e[t] = Object.keys(Hr[t]), e;
}, {}), zi = null, Bi = {}, Vi = {}, Hi = {}, Ui = {}, Wi = {};
function Gi(e) {
	return ~Yr.indexOf(e);
}
function Ki(e, t) {
	var n = t.split("-"), r = n[0], i = n.slice(1).join("-");
	return r === e && i !== "" && !Gi(i) ? i : null;
}
var qi = function() {
	var e = function(e) {
		return ji(Fi, function(t, n, r) {
			return t[r] = ji(n, e, {}), t;
		}, {});
	};
	Bi = e(function(e, t, n) {
		return t[3] && (e[t[3]] = n), t[2] && t[2].filter(function(e) {
			return typeof e == "number";
		}).forEach(function(t) {
			e[t.toString(16)] = n;
		}), e;
	}), Vi = e(function(e, t, n) {
		return e[n] = n, t[2] && t[2].filter(function(e) {
			return typeof e == "string";
		}).forEach(function(t) {
			e[t] = n;
		}), e;
	}), Wi = e(function(e, t, n) {
		var r = t[2];
		return e[n] = n, r.forEach(function(t) {
			e[t] = n;
		}), e;
	});
	var t = "far" in Fi || L.autoFetchSvg, n = ji(Ii, function(e, n) {
		var r = n[0], i = n[1], a = n[2];
		return i === "far" && !t && (i = "fas"), typeof r == "string" && (e.names[r] = {
			prefix: i,
			iconName: a
		}), typeof r == "number" && (e.unicodes[r.toString(16)] = {
			prefix: i,
			iconName: a
		}), e;
	}, {
		names: {},
		unicodes: {}
	});
	Hi = n.names, Ui = n.unicodes, zi = na(L.styleDefault, { family: L.familyDefault });
};
ni(function(e) {
	zi = na(e.styleDefault, { family: L.familyDefault });
}), qi();
function Ji(e, t) {
	return (Bi[e] || {})[t];
}
function Yi(e, t) {
	return (Vi[e] || {})[t];
}
function Xi(e, t) {
	return (Wi[e] || {})[t];
}
function Zi(e) {
	return Hi[e] || {
		prefix: null,
		iconName: null
	};
}
function Qi(e) {
	var t = Ui[e], n = Ji("fas", e);
	return t || (n ? {
		prefix: "fas",
		iconName: n
	} : null) || {
		prefix: null,
		iconName: null
	};
}
function $i() {
	return zi;
}
var ea = function() {
	return {
		prefix: null,
		iconName: null,
		rest: []
	};
};
function ta(e) {
	var t = rn, n = Li.reduce(function(e, t) {
		return e[t] = `${L.cssPrefix}-${t}`, e;
	}, {});
	return Qn.forEach(function(r) {
		(e.includes(n[r]) || e.some(function(e) {
			return Ri[r].includes(e);
		})) && (t = r);
	}), t;
}
function na(e) {
	var t = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}).family, n = t === void 0 ? rn : t, r = Rr[n][e];
	if (n === an && !e) return "fad";
	var i = Br[n][e] || Br[n][r], a = e in Ci.styles ? e : null;
	return i || a || null;
}
function ra(e) {
	var t = [], n = null;
	return e.forEach(function(e) {
		var r = Ki(L.cssPrefix, e);
		r ? n = r : e && t.push(e);
	}), {
		iconName: n,
		rest: t
	};
}
function ia(e) {
	return e.sort().filter(function(e, t, n) {
		return n.indexOf(e) === t;
	});
}
var aa = gr.concat(rr);
function oa(e) {
	var t = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}).skipLookups, n = t !== void 0 && t, r = null, i = ia(e.filter(function(e) {
		return aa.includes(e);
	})), a = ia(e.filter(function(e) {
		return !aa.includes(e);
	})), o = Pt(i.filter(function(e) {
		return r = e, !nn.includes(e);
	}), 1)[0], s = o === void 0 ? null : o, c = ta(i), l = P(P({}, ra(a)), {}, { prefix: na(s, { family: c }) });
	return P(P(P({}, l), ca({
		values: e,
		family: c,
		styles: Fi,
		config: L,
		canonical: l,
		givenPrefix: r
	})), R(n, r, l));
}
function R(e, t, n) {
	var r = n.prefix, i = n.iconName;
	if (e || !r || !i) return {
		prefix: r,
		iconName: i
	};
	var a = t === "fa" ? Zi(i) : {}, o = Xi(r, i);
	return i = a.iconName || o || i, r = a.prefix || r, r === "far" && !Fi.far && Fi.fas && !L.autoFetchSvg && (r = "fas"), {
		prefix: r,
		iconName: i
	};
}
var z = Qn.filter(function(e) {
	return e !== rn || e !== an;
}), sa = Object.keys(hr).filter(function(e) {
	return e !== rn;
}).map(function(e) {
	return Object.keys(hr[e]);
}).flat();
function ca(e) {
	var t = e.values, n = e.family, r = e.canonical, i = e.givenPrefix, a = i === void 0 ? "" : i, o = e.styles, s = o === void 0 ? {} : o, c = e.config, l = c === void 0 ? {} : c, u = n === an, d = t.includes("fa-duotone") || t.includes("fad"), f = l.familyDefault === "duotone", p = r.prefix === "fad" || r.prefix === "fa-duotone";
	return !u && (d || f || p) && (r.prefix = "fad"), (t.includes("fa-brands") || t.includes("fab")) && (r.prefix = "fab"), !r.prefix && z.includes(n) && (Object.keys(s).find(function(e) {
		return sa.includes(e);
	}) || l.autoFetchSvg) && (r.prefix = tr.get(n).defaultShortPrefixId, r.iconName = Xi(r.prefix, r.iconName) || r.iconName), (r.prefix === "fa" || a === "fa") && (r.prefix = $i() || "fas"), r;
}
var la = /*#__PURE__*/ function() {
	function e() {
		Tt(this, e), this.definitions = {};
	}
	return Dt(e, [
		{
			key: "add",
			value: function() {
				var e = this, t = [...arguments].reduce(this._pullDefinitions, {});
				Object.keys(t).forEach(function(n) {
					e.definitions[n] = P(P({}, e.definitions[n] || {}), t[n]), Pi(n, t[n]);
					var r = Hr[rn][n];
					r && Pi(r, t[n]), qi();
				});
			}
		},
		{
			key: "reset",
			value: function() {
				this.definitions = {};
			}
		},
		{
			key: "_pullDefinitions",
			value: function(e, t) {
				var n = t.prefix && t.iconName && t.icon ? { 0: t } : t;
				return Object.keys(n).map(function(t) {
					var r = n[t], i = r.prefix, a = r.iconName, o = r.icon, s = o[2];
					e[i] || (e[i] = {}), s.length > 0 && s.forEach(function(t) {
						typeof t == "string" && (e[i][t] = o);
					}), e[i][a] = o;
				}), e;
			}
		}
	]);
}(), ua = [], da = {}, fa = {}, pa = Object.keys(fa);
function ma(e, t) {
	var n = t.mixoutsTo;
	return ua = e, da = {}, Object.keys(fa).forEach(function(e) {
		pa.indexOf(e) === -1 && delete fa[e];
	}), ua.forEach(function(e) {
		var t = e.mixout ? e.mixout() : {};
		if (Object.keys(t).forEach(function(e) {
			typeof t[e] == "function" && (n[e] = t[e]), Rt(t[e]) === "object" && Object.keys(t[e]).forEach(function(r) {
				n[e] || (n[e] = {}), n[e][r] = t[e][r];
			});
		}), e.hooks) {
			var r = e.hooks();
			Object.keys(r).forEach(function(e) {
				da[e] || (da[e] = []), da[e].push(r[e]);
			});
		}
		e.provides && e.provides(fa);
	}), n;
}
function ha(e, t) {
	var n = [...arguments].slice(2);
	return (da[e] || []).forEach(function(e) {
		t = e.apply(null, [t].concat(n));
	}), t;
}
function ga(e) {
	var t = [...arguments].slice(1);
	(da[e] || []).forEach(function(e) {
		e.apply(null, t);
	});
}
function _a() {
	var e = arguments[0], t = Array.prototype.slice.call(arguments, 1);
	return fa[e] ? fa[e].apply(null, t) : void 0;
}
function va(e) {
	e.prefix === "fa" && (e.prefix = "fas");
	var t = e.iconName, n = e.prefix || $i();
	if (t) return t = Xi(n, t) || t, ki(ya.definitions, n, t) || ki(Ci.styles, n, t);
}
var ya = new la(), ba = {
	noAuto: function() {
		L.autoReplaceSvg = !1, L.observeMutations = !1, ga("noAuto");
	},
	config: L,
	dom: {
		i2svg: function() {
			var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
			return Yt ? (ga("beforeI2svg", e), _a("pseudoElements2svg", e), _a("i2svg", e)) : Promise.reject(/* @__PURE__ */ Error("Operation requires a DOM of some kind."));
		},
		watch: function() {
			var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = e.autoReplaceSvgRoot;
			L.autoReplaceSvg === !1 && (L.autoReplaceSvg = !0), L.observeMutations = !0, Di(function() {
				xa({ autoReplaceSvgRoot: t }), ga("watch", e);
			});
		}
	},
	parse: { icon: function(e) {
		if (e === null) return null;
		if (Rt(e) === "object" && e.prefix && e.iconName) return {
			prefix: e.prefix,
			iconName: Xi(e.prefix, e.iconName) || e.iconName
		};
		if (Array.isArray(e) && e.length === 2) {
			var t = e[1].indexOf("fa-") === 0 ? e[1].slice(3) : e[1], n = na(e[0]);
			return {
				prefix: n,
				iconName: Xi(n, t) || t
			};
		}
		if (typeof e == "string" && (e.indexOf(`${L.cssPrefix}-`) > -1 || e.match(Wr))) {
			var r = oa(e.split(" "), { skipLookups: !0 });
			return {
				prefix: r.prefix || $i(),
				iconName: Xi(r.prefix, r.iconName) || r.iconName
			};
		}
		if (typeof e == "string") {
			var i = $i();
			return {
				prefix: i,
				iconName: Xi(i, e) || e
			};
		}
	} },
	library: ya,
	findIconDefinition: va,
	toHtml: Oi
}, xa = function() {
	var e = (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}).autoReplaceSvgRoot, t = e === void 0 ? F : e;
	(Object.keys(Ci.styles).length > 0 || L.autoFetchSvg) && Yt && L.autoReplaceSvg && ba.dom.i2svg({ node: t });
};
function Sa(e, t) {
	return Object.defineProperty(e, "abstract", { get: t }), Object.defineProperty(e, "html", { get: function() {
		return e.abstract.map(function(e) {
			return Oi(e);
		});
	} }), Object.defineProperty(e, "node", { get: function() {
		if (Yt) {
			var t = F.createElement("div");
			return t.innerHTML = e.html, t.children;
		}
	} }), e;
}
function Ca(e) {
	var t = e.children, n = e.main, r = e.mask, i = e.attributes, a = e.styles, o = e.transform;
	if (mi(o) && n.found && !r.found) {
		var s = {
			x: n.width / n.height / 2,
			y: .5
		};
		i.style = pi(P(P({}, a), {}, { "transform-origin": `${s.x + o.x / 16}em ${s.y + o.y / 16}em` }));
	}
	return [{
		tag: "svg",
		attributes: i,
		children: t
	}];
}
function wa(e) {
	var t = e.prefix, n = e.iconName, r = e.children, i = e.attributes, a = e.symbol, o = a === !0 ? `${t}-${L.cssPrefix}-${n}` : a;
	return [{
		tag: "svg",
		attributes: { style: "display: none;" },
		children: [{
			tag: "symbol",
			attributes: P(P({}, i), {}, { id: o }),
			children: r
		}]
	}];
}
function Ta(e) {
	return [
		"aria-label",
		"aria-labelledby",
		"title",
		"role"
	].some(function(t) {
		return t in e;
	});
}
function Ea(e) {
	var t = e.icons, n = t.main, r = t.mask, i = e.prefix, a = e.iconName, o = e.transform, s = e.symbol, c = e.maskId, l = e.extra, u = e.watchable, d = u !== void 0 && u, f = r.found ? r : n, p = f.width, m = f.height, h = [L.replacementClass, a ? `${L.cssPrefix}-${a}` : ""].filter(function(e) {
		return l.classes.indexOf(e) === -1;
	}).filter(function(e) {
		return e !== "" || !!e;
	}).concat(l.classes).join(" "), g = {
		children: [],
		attributes: P(P({}, l.attributes), {}, {
			"data-prefix": i,
			"data-icon": a,
			class: h,
			role: l.attributes.role || "img",
			viewBox: `0 0 ${p} ${m}`
		})
	};
	!Ta(l.attributes) && !l.attributes["aria-hidden"] && (g.attributes["aria-hidden"] = "true"), d && (g.attributes[Er] = "");
	var _ = P(P({}, g), {}, {
		prefix: i,
		iconName: a,
		main: n,
		mask: r,
		maskId: c,
		transform: o,
		symbol: s,
		styles: P({}, l.styles)
	}), v = r.found && n.found ? _a("generateAbstractMask", _) || {
		children: [],
		attributes: {}
	} : _a("generateAbstractIcon", _) || {
		children: [],
		attributes: {}
	}, y = v.children, b = v.attributes;
	return _.children = y, _.attributes = b, s ? wa(_) : Ca(_);
}
function Da(e) {
	var t = e.content, n = e.width, r = e.height, i = e.transform, a = e.extra, o = e.watchable, s = o !== void 0 && o, c = P(P({}, a.attributes), {}, { class: a.classes.join(" ") });
	s && (c[Er] = "");
	var l = P({}, a.styles);
	mi(i) && (l.transform = gi({
		transform: i,
		startCentered: !0,
		width: n,
		height: r
	}), l["-webkit-transform"] = l.transform);
	var u = pi(l);
	u.length > 0 && (c.style = u);
	var d = [];
	return d.push({
		tag: "span",
		attributes: c,
		children: [t]
	}), d;
}
function Oa(e) {
	var t = e.content, n = e.extra, r = P(P({}, n.attributes), {}, { class: n.classes.join(" ") }), i = pi(n.styles);
	i.length > 0 && (r.style = i);
	var a = [];
	return a.push({
		tag: "span",
		attributes: r,
		children: [t]
	}), a;
}
var ka = Ci.styles;
function Aa(e) {
	var t = e[0], n = e[1], r = Pt(e.slice(4), 1)[0], i = null;
	return i = Array.isArray(r) ? {
		tag: "g",
		attributes: { class: `${L.cssPrefix}-${Jr.GROUP}` },
		children: [{
			tag: "path",
			attributes: {
				class: `${L.cssPrefix}-${Jr.SECONDARY}`,
				fill: "currentColor",
				d: r[0]
			}
		}, {
			tag: "path",
			attributes: {
				class: `${L.cssPrefix}-${Jr.PRIMARY}`,
				fill: "currentColor",
				d: r[1]
			}
		}]
	} : {
		tag: "path",
		attributes: {
			fill: "currentColor",
			d: r
		}
	}, {
		found: !0,
		width: t,
		height: n,
		icon: i
	};
}
var ja = {
	found: !1,
	width: 512,
	height: 512
};
function Ma(e, t) {
	!Fr && !L.showMissingIcons && e && console.error(`Icon with name "${e}" and prefix "${t}" is missing.`);
}
function Na(e, t) {
	var n = t;
	return t === "fa" && L.styleDefault !== null && (t = $i()), new Promise(function(r, i) {
		if (n === "fa") {
			var a = Zi(e) || {};
			e = a.iconName || e, t = a.prefix || t;
		}
		if (e && t && ka[t] && ka[t][e]) return r(Aa(ka[t][e]));
		Ma(e, t), r(P(P({}, ja), {}, { icon: L.showMissingIcons && e && _a("missingIconAbstract") || {} }));
	});
}
var Pa = function() {}, Fa = L.measurePerformance && I && I.mark && I.measure ? I : {
	mark: Pa,
	measure: Pa
}, Ia = "FA \"7.3.1\"", La = function(e) {
	return Fa.mark(`${Ia} ${e} begins`), function() {
		return Ra(e);
	};
}, Ra = function(e) {
	Fa.mark(`${Ia} ${e} ends`), Fa.measure(`${Ia} ${e}`, `${Ia} ${e} begins`, `${Ia} ${e} ends`);
}, za = {
	begin: La,
	end: Ra
}, Ba = function() {};
function Va(e) {
	return typeof (e.getAttribute ? e.getAttribute(Er) : null) == "string";
}
function Ha(e) {
	var t = e.getAttribute ? e.getAttribute(kr) : null, n = e.getAttribute ? e.getAttribute(Ar) : null;
	return t && n;
}
function Ua(e) {
	return e && e.classList && e.classList.contains && e.classList.contains(L.replacementClass);
}
function Wa() {
	return L.autoReplaceSvg === !0 ? Ya.replace : Ya[L.autoReplaceSvg] || Ya.replace;
}
function Ga(e) {
	return F.createElementNS("http://www.w3.org/2000/svg", e);
}
function Ka(e) {
	return F.createElement(e);
}
function qa(e) {
	var t = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}).ceFn, n = t === void 0 ? e.tag === "svg" ? Ga : Ka : t;
	if (typeof e == "string") return F.createTextNode(e);
	var r = n(e.tag);
	return Object.keys(e.attributes || []).forEach(function(t) {
		r.setAttribute(t, e.attributes[t]);
	}), (e.children || []).forEach(function(e) {
		r.appendChild(qa(e, { ceFn: n }));
	}), r;
}
function Ja(e) {
	var t = ` ${e.outerHTML} `;
	return t = `${t}Font Awesome fontawesome.com `, t;
}
var Ya = {
	replace: function(e) {
		var t = e[0];
		if (t.parentNode) {
			if (e[1].forEach(function(e) {
				t.parentNode.insertBefore(qa(e), t);
			}), t.getAttribute(Er) === null && L.keepOriginalSource) {
				var n = F.createComment(Ja(t));
				t.parentNode.replaceChild(n, t);
			} else t.remove();
		}
	},
	nest: function(e) {
		var t = e[0], n = e[1];
		if (~li(t).indexOf(L.replacementClass)) return Ya.replace(e);
		var r = RegExp(`${L.cssPrefix}-.*`);
		if (delete n[0].attributes.id, n[0].attributes.class) {
			var i = n[0].attributes.class.split(" ").reduce(function(e, t) {
				return t === L.replacementClass || t.match(r) ? e.toSvg.push(t) : e.toNode.push(t), e;
			}, {
				toNode: [],
				toSvg: []
			});
			n[0].attributes.class = i.toSvg.join(" "), i.toNode.length === 0 ? t.removeAttribute("class") : t.setAttribute("class", i.toNode.join(" "));
		}
		var a = n.map(function(e) {
			return Oi(e);
		}).join("\n");
		t.setAttribute(Er, ""), t.innerHTML = a;
	}
};
function Xa(e) {
	e();
}
function Za(e, t) {
	var n = typeof t == "function" ? t : Ba;
	if (e.length === 0) n();
	else {
		var r = Xa;
		L.mutateApproach === Mr && (r = qt.requestAnimationFrame || Xa), r(function() {
			var t = Wa(), r = za.begin("mutate");
			e.map(t), r(), n();
		});
	}
}
var Qa = !1;
function $a() {
	Qa = !0;
}
function eo() {
	Qa = !1;
}
var to = null;
function no(e) {
	if (Jt && L.observeMutations) {
		var t = e.treeCallback, n = t === void 0 ? Ba : t, r = e.nodeCallback, i = r === void 0 ? Ba : r, a = e.pseudoElementsCallback, o = a === void 0 ? Ba : a, s = e.observeMutationsRoot, c = s === void 0 ? F : s;
		to = new Jt(function(e) {
			if (!Qa) {
				var t = $i();
				ci(e).forEach(function(e) {
					if (e.type === "childList" && e.addedNodes.length > 0 && !Va(e.addedNodes[0]) && (L.searchPseudoElements && o(e.target), n(e.target)), e.type === "attributes" && e.target.parentNode && L.searchPseudoElements && o([e.target], !0), e.type === "attributes" && Va(e.target) && ~qr.indexOf(e.attributeName)) {
						if (e.attributeName === "class" && Ha(e.target)) {
							var r = oa(li(e.target)), a = r.prefix, s = r.iconName;
							e.target.setAttribute(kr, a || t), s && e.target.setAttribute(Ar, s);
						} else Ua(e.target) && i(e.target);
					}
				});
			}
		}), Yt && to.observe(c, {
			childList: !0,
			attributes: !0,
			characterData: !0,
			subtree: !0
		});
	}
}
function ro() {
	to && to.disconnect();
}
function io(e) {
	var t = e.getAttribute("style"), n = [];
	return t && (n = t.split(";").reduce(function(e, t) {
		var n = t.split(":"), r = n[0], i = n.slice(1);
		return r && i.length > 0 && (e[r] = i.join(":").trim()), e;
	}, {})), n;
}
function ao(e) {
	var t = e.getAttribute("data-prefix"), n = e.getAttribute("data-icon"), r = e.innerText === void 0 ? "" : e.innerText.trim(), i = oa(li(e));
	return i.prefix ||= $i(), t && n && (i.prefix = t, i.iconName = n), i.iconName && i.prefix || (i.prefix && r.length > 0 && (i.iconName = Yi(i.prefix, e.innerText) || Ji(i.prefix, Mi(e.innerText))), !i.iconName && L.autoFetchSvg && e.firstChild && e.firstChild.nodeType === Node.TEXT_NODE && (i.iconName = e.firstChild.data)), i;
}
function oo(e) {
	return ci(e.attributes).reduce(function(e, t) {
		return e.name !== "class" && e.name !== "style" && (e[t.name] = t.value), e;
	}, {});
}
function so() {
	return {
		iconName: null,
		prefix: null,
		transform: ii,
		symbol: !1,
		mask: {
			iconName: null,
			prefix: null,
			rest: []
		},
		maskId: null,
		extra: {
			classes: [],
			styles: {},
			attributes: {}
		}
	};
}
function co(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : { styleParser: !0 }, n = ao(e), r = n.iconName, i = n.prefix, a = n.rest, o = oo(e), s = ha("parseNodeAttributes", {}, e);
	return P({
		iconName: r,
		prefix: i,
		transform: ii,
		mask: {
			iconName: null,
			prefix: null,
			rest: []
		},
		maskId: null,
		symbol: !1,
		extra: {
			classes: a,
			styles: t.styleParser ? io(e) : [],
			attributes: o
		}
	}, s);
}
var lo = Ci.styles;
function uo(e) {
	var t = L.autoReplaceSvg === "nest" ? co(e, { styleParser: !1 }) : co(e);
	return ~t.extra.classes.indexOf(Gr) ? _a("generateLayersText", e, t) : _a("generateSvgReplacementMutation", e, t);
}
function fo() {
	return [].concat(Ft(rr), Ft(gr));
}
function po(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
	if (!Yt) return Promise.resolve();
	var n = F.documentElement.classList, r = function(e) {
		return n.add(`${jr}-${e}`);
	}, i = function(e) {
		return n.remove(`${jr}-${e}`);
	}, a = L.autoFetchSvg ? fo() : nn.concat(Object.keys(lo));
	a.includes("fa") || a.push("fa");
	var o = [`.${Gr}:not([${Er}])`].concat(a.map(function(e) {
		return `.${e}:not([${Er}])`;
	})).join(", ");
	if (o.length === 0) return Promise.resolve();
	var s = [];
	try {
		s = ci(e.querySelectorAll(o));
	} catch {}
	if (s.length > 0) r("pending"), i("complete");
	else return Promise.resolve();
	var c = za.begin("onTree"), l = s.reduce(function(e, t) {
		try {
			var n = uo(t);
			n && e.push(n);
		} catch (e) {
			Fr || e.name === "MissingIcon" && console.error(e);
		}
		return e;
	}, []);
	return new Promise(function(e, n) {
		Promise.all(l).then(function(n) {
			Za(n, function() {
				r("active"), r("complete"), i("pending"), typeof t == "function" && t(), c(), e();
			});
		}).catch(function(e) {
			c(), n(e);
		});
	});
}
function mo(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
	uo(e).then(function(e) {
		e && Za([e], t);
	});
}
function ho(e) {
	return function(t) {
		var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = (t || {}).icon ? t : va(t || {}), i = n.mask;
		return i &&= (i || {}).icon ? i : va(i || {}), e(r, P(P({}, n), {}, { mask: i }));
	};
}
var go = function(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = t.transform, r = n === void 0 ? ii : n, i = t.symbol, a = i !== void 0 && i, o = t.mask, s = o === void 0 ? null : o, c = t.maskId, l = c === void 0 ? null : c, u = t.classes, d = u === void 0 ? [] : u, f = t.attributes, p = f === void 0 ? {} : f, m = t.styles, h = m === void 0 ? {} : m;
	if (e) {
		var g = e.prefix, _ = e.iconName, v = e.icon;
		return Sa(P({ type: "icon" }, e), function() {
			return ga("beforeDOMElementCreation", {
				iconDefinition: e,
				params: t
			}), Ea({
				icons: {
					main: Aa(v),
					mask: s ? Aa(s.icon) : {
						found: !1,
						width: null,
						height: null,
						icon: {}
					}
				},
				prefix: g,
				iconName: _,
				transform: P(P({}, ii), r),
				symbol: a,
				maskId: l,
				extra: {
					attributes: p,
					styles: h,
					classes: d
				}
			});
		});
	}
}, _o = {
	mixout: function() {
		return { icon: ho(go) };
	},
	hooks: function() {
		return { mutationObserverCallbacks: function(e) {
			return e.treeCallback = po, e.nodeCallback = mo, e;
		} };
	},
	provides: function(e) {
		e.i2svg = function(e) {
			var t = e.node, n = t === void 0 ? F : t, r = e.callback;
			return po(n, r === void 0 ? function() {} : r);
		}, e.generateSvgReplacementMutation = function(e, t) {
			var n = t.iconName, r = t.prefix, i = t.transform, a = t.symbol, o = t.mask, s = t.maskId, c = t.extra;
			return new Promise(function(t, l) {
				Promise.all([Na(n, r), o.iconName ? Na(o.iconName, o.prefix) : Promise.resolve({
					found: !1,
					width: 512,
					height: 512,
					icon: {}
				})]).then(function(o) {
					var l = Pt(o, 2);
					t([e, Ea({
						icons: {
							main: l[0],
							mask: l[1]
						},
						prefix: r,
						iconName: n,
						transform: i,
						symbol: a,
						maskId: s,
						extra: c,
						watchable: !0
					})]);
				}).catch(l);
			});
		}, e.generateAbstractIcon = function(e) {
			var t = e.children, n = e.attributes, r = e.main, i = e.transform, a = pi(e.styles);
			a.length > 0 && (n.style = a);
			var o;
			return mi(i) && (o = _a("generateAbstractTransformGrouping", {
				main: r,
				transform: i,
				containerWidth: r.width,
				iconWidth: r.width
			})), t.push(o || r.icon), {
				children: t,
				attributes: n
			};
		};
	}
}, vo = { mixout: function() {
	return { layer: function(e) {
		var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = t.classes, r = n === void 0 ? [] : n;
		return Sa({ type: "layer" }, function() {
			ga("beforeDOMElementCreation", {
				assembler: e,
				params: t
			});
			var n = [];
			return e(function(e) {
				Array.isArray(e) ? e.map(function(e) {
					n = n.concat(e.abstract);
				}) : n = n.concat(e.abstract);
			}), [{
				tag: "span",
				attributes: { class: [`${L.cssPrefix}-layers`].concat(Ft(r)).join(" ") },
				children: n
			}];
		});
	} };
} }, yo = { mixout: function() {
	return { counter: function(e) {
		var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = t.title, r = n === void 0 ? null : n, i = t.classes, a = i === void 0 ? [] : i, o = t.attributes, s = o === void 0 ? {} : o, c = t.styles, l = c === void 0 ? {} : c;
		return Sa({
			type: "counter",
			content: e
		}, function() {
			return ga("beforeDOMElementCreation", {
				content: e,
				params: t
			}), Oa({
				content: e.toString(),
				title: r,
				extra: {
					attributes: s,
					styles: l,
					classes: [`${L.cssPrefix}-layers-counter`].concat(Ft(a))
				}
			});
		});
	} };
} }, bo = {
	mixout: function() {
		return { text: function(e) {
			var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = t.transform, r = n === void 0 ? ii : n, i = t.classes, a = i === void 0 ? [] : i, o = t.attributes, s = o === void 0 ? {} : o, c = t.styles, l = c === void 0 ? {} : c;
			return Sa({
				type: "text",
				content: e
			}, function() {
				return ga("beforeDOMElementCreation", {
					content: e,
					params: t
				}), Da({
					content: e,
					transform: P(P({}, ii), r),
					extra: {
						attributes: s,
						styles: l,
						classes: [`${L.cssPrefix}-layers-text`].concat(Ft(a))
					}
				});
			});
		} };
	},
	provides: function(e) {
		e.generateLayersText = function(e, t) {
			var n = t.transform, r = t.extra, i = null, a = null;
			if (Xt) {
				var o = parseInt(getComputedStyle(e).fontSize, 10), s = e.getBoundingClientRect();
				i = s.width / o, a = s.height / o;
			}
			return Promise.resolve([e, Da({
				content: e.innerHTML,
				width: i,
				height: a,
				transform: n,
				extra: r,
				watchable: !0
			})]);
		};
	}
}, xo = /* @__PURE__ */ RegExp("\"", "ug"), So = [1105920, 1112319], Co = P(P(P(P({}, { FontAwesome: {
	normal: "fas",
	400: "fas"
} }), er), xr), sr), wo = Object.keys(Co).reduce(function(e, t) {
	return e[t.toLowerCase()] = Co[t], e;
}, {}), To = Object.keys(wo).reduce(function(e, t) {
	var n = wo[t];
	return e[t] = n[900] || Ft(Object.entries(n))[0][1], e;
}, {});
function Eo(e) {
	return Mi(Ft(e.replace(xo, ""))[0] || "");
}
function Do(e) {
	var t = e.getPropertyValue("font-feature-settings").includes("ss01"), n = e.getPropertyValue("content").replace(xo, ""), r = n.codePointAt(0), i = r >= So[0] && r <= So[1], a = n.length === 2 && n[0] === n[1];
	return i || a || t;
}
function Oo(e, t) {
	var n = e.replace(/^['"]|['"]$/g, "").toLowerCase(), r = parseInt(t), i = isNaN(r) ? "normal" : r;
	return (wo[n] || {})[i] || To[n];
}
function ko(e, t) {
	var n = `${Or}${t.replace(":", "-")}`;
	return new Promise(function(r, i) {
		if (e.getAttribute(n) !== null) return r();
		var a = ci(e.children).filter(function(e) {
			return e.getAttribute(Dr) === t;
		})[0], o = qt.getComputedStyle(e, t), s = o.getPropertyValue("font-family"), c = s.match(Kr), l = o.getPropertyValue("font-weight"), u = o.getPropertyValue("content");
		if (a && !c) return e.removeChild(a), r();
		if (c && u !== "none" && u !== "") {
			var d = o.getPropertyValue("content"), f = Oo(s, l), p = Eo(d), m = c[0].startsWith("FontAwesome"), h = Do(o), g = Ji(f, p), _ = g;
			if (m) {
				var v = Qi(p);
				v.iconName && v.prefix && (g = v.iconName, f = v.prefix);
			}
			if (g && !h && (!a || a.getAttribute(kr) !== f || a.getAttribute(Ar) !== _)) {
				e.setAttribute(n, _), a && e.removeChild(a);
				var y = so(), b = y.extra;
				b.attributes[Dr] = t, Na(g, f).then(function(i) {
					var a = Ea(P(P({}, y), {}, {
						icons: {
							main: i,
							mask: ea()
						},
						prefix: f,
						iconName: _,
						extra: b,
						watchable: !0
					})), o = F.createElementNS("http://www.w3.org/2000/svg", "svg");
					t === "::before" ? e.insertBefore(o, e.firstChild) : e.appendChild(o), o.outerHTML = a.map(function(e) {
						return Oi(e);
					}).join("\n"), e.removeAttribute(n), r();
				}).catch(i);
			} else r();
		} else r();
	});
}
function Ao(e) {
	return Promise.all([ko(e, "::before"), ko(e, "::after")]);
}
function jo(e) {
	return e.parentNode !== document.head && !~Nr.indexOf(e.tagName.toUpperCase()) && !e.getAttribute(Dr) && (!e.parentNode || e.parentNode.tagName !== "svg");
}
var Mo = function(e) {
	return !!e && Pr.some(function(t) {
		return e.includes(t);
	});
}, No = function(e) {
	if (!e) return [];
	var t = /* @__PURE__ */ new Set(), n = e.split(/,(?![^()]*\))/).map(function(e) {
		return e.trim();
	});
	n = n.flatMap(function(e) {
		return e.includes("(") ? e : e.split(",").map(function(e) {
			return e.trim();
		});
	});
	var r = Ot(n), i;
	try {
		for (r.s(); !(i = r.n()).done;) {
			var a = i.value;
			if (Mo(a)) {
				var o = Pr.reduce(function(e, t) {
					return e.replace(t, "");
				}, a);
				o !== "" && o !== "*" && t.add(o);
			}
		}
	} catch (e) {
		r.e(e);
	} finally {
		r.f();
	}
	return t;
};
function Po(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1];
	if (Yt) {
		var n;
		if (t) n = e;
		else if (L.searchPseudoElementsFullScan) n = e.querySelectorAll("*");
		else {
			var r = /* @__PURE__ */ new Set(), i = Ot(document.styleSheets), a;
			try {
				for (i.s(); !(a = i.n()).done;) {
					var o = a.value;
					try {
						var s = Ot(o.cssRules), c;
						try {
							for (s.s(); !(c = s.n()).done;) {
								var l = Ot(No(c.value.selectorText)), u;
								try {
									for (l.s(); !(u = l.n()).done;) {
										var d = u.value;
										r.add(d);
									}
								} catch (e) {
									l.e(e);
								} finally {
									l.f();
								}
							}
						} catch (e) {
							s.e(e);
						} finally {
							s.f();
						}
					} catch (e) {
						L.searchPseudoElementsWarnings && console.warn(`Font Awesome: cannot parse stylesheet: ${o.href} (${e.message})
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`);
					}
				}
			} catch (e) {
				i.e(e);
			} finally {
				i.f();
			}
			if (!r.size) return;
			var f = Array.from(r).join(", ");
			try {
				n = e.querySelectorAll(f);
			} catch {}
		}
		return new Promise(function(e, t) {
			var r = ci(n).filter(jo).map(Ao), i = za.begin("searchPseudoElements");
			$a(), Promise.all(r).then(function() {
				i(), eo(), e();
			}).catch(function() {
				i(), eo(), t();
			});
		});
	}
}
var Fo = {
	hooks: function() {
		return { mutationObserverCallbacks: function(e) {
			return e.pseudoElementsCallback = Po, e;
		} };
	},
	provides: function(e) {
		e.pseudoElements2svg = function(e) {
			var t = e.node, n = t === void 0 ? F : t;
			L.searchPseudoElements && Po(n);
		};
	}
}, Io = !1, Lo = {
	mixout: function() {
		return { dom: { unwatch: function() {
			$a(), Io = !0;
		} } };
	},
	hooks: function() {
		return {
			bootstrap: function() {
				no(ha("mutationObserverCallbacks", {}));
			},
			noAuto: function() {
				ro();
			},
			watch: function(e) {
				var t = e.observeMutationsRoot;
				Io ? eo() : no(ha("mutationObserverCallbacks", { observeMutationsRoot: t }));
			}
		};
	}
}, Ro = function(e) {
	return e.toLowerCase().split(" ").reduce(function(e, t) {
		var n = t.toLowerCase().split("-"), r = n[0], i = n.slice(1).join("-");
		if (r && i === "h") return e.flipX = !0, e;
		if (r && i === "v") return e.flipY = !0, e;
		if (i = parseFloat(i), isNaN(i)) return e;
		switch (r) {
			case "grow":
				e.size += i;
				break;
			case "shrink":
				e.size -= i;
				break;
			case "left":
				e.x -= i;
				break;
			case "right":
				e.x += i;
				break;
			case "up":
				e.y -= i;
				break;
			case "down":
				e.y += i;
				break;
			case "rotate": e.rotate += i;
		}
		return e;
	}, {
		size: 16,
		x: 0,
		y: 0,
		flipX: !1,
		flipY: !1,
		rotate: 0
	});
}, zo = {
	mixout: function() {
		return { parse: { transform: function(e) {
			return Ro(e);
		} } };
	},
	hooks: function() {
		return { parseNodeAttributes: function(e, t) {
			var n = t.getAttribute("data-fa-transform");
			return n && (e.transform = Ro(n)), e;
		} };
	},
	provides: function(e) {
		e.generateAbstractTransformGrouping = function(e) {
			var t = e.main, n = e.transform, r = e.containerWidth, i = e.iconWidth, a = {
				outer: { transform: `translate(${r / 2} 256)` },
				inner: { transform: `translate(${n.x * 32}, ${n.y * 32})  scale(${n.size / 16 * (n.flipX ? -1 : 1)}, ${n.size / 16 * (n.flipY ? -1 : 1)})  rotate(${n.rotate} 0 0)` },
				path: { transform: `translate(${i / 2 * -1} -256)` }
			};
			return {
				tag: "g",
				attributes: P({}, a.outer),
				children: [{
					tag: "g",
					attributes: P({}, a.inner),
					children: [{
						tag: t.icon.tag,
						children: t.icon.children,
						attributes: P(P({}, t.icon.attributes), a.path)
					}]
				}]
			};
		};
	}
}, Bo = {
	x: 0,
	y: 0,
	width: "100%",
	height: "100%"
};
function Vo(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
	return e.attributes && (e.attributes.fill || t) && (e.attributes.fill = "black"), e;
}
function Ho(e) {
	return e.tag === "g" ? e.children : [e];
}
ma([
	xi,
	_o,
	vo,
	yo,
	bo,
	Fo,
	Lo,
	zo,
	{
		hooks: function() {
			return { parseNodeAttributes: function(e, t) {
				var n = t.getAttribute("data-fa-mask"), r = n ? oa(n.split(" ").map(function(e) {
					return e.trim();
				})) : ea();
				return r.prefix ||= $i(), e.mask = r, e.maskId = t.getAttribute("data-fa-mask-id"), e;
			} };
		},
		provides: function(e) {
			e.generateAbstractMask = function(e) {
				var t = e.children, n = e.attributes, r = e.main, i = e.mask, a = e.maskId, o = e.transform, s = r.width, c = r.icon, l = i.width, u = i.icon, d = hi({
					transform: o,
					containerWidth: l,
					iconWidth: s
				}), f = {
					tag: "rect",
					attributes: P(P({}, Bo), {}, { fill: "white" })
				}, p = c.children ? { children: c.children.map(Vo) } : {}, m = {
					tag: "g",
					attributes: P({}, d.inner),
					children: [Vo(P({
						tag: c.tag,
						attributes: P(P({}, c.attributes), d.path)
					}, p))]
				}, h = {
					tag: "g",
					attributes: P({}, d.outer),
					children: [m]
				}, g = `mask-${a || si()}`, _ = `clip-${a || si()}`, v = {
					tag: "mask",
					attributes: P(P({}, Bo), {}, {
						id: g,
						maskUnits: "userSpaceOnUse",
						maskContentUnits: "userSpaceOnUse"
					}),
					children: [f, h]
				}, y = {
					tag: "defs",
					children: [{
						tag: "clipPath",
						attributes: { id: _ },
						children: Ho(u)
					}, v]
				};
				return t.push(y, {
					tag: "rect",
					attributes: P({
						fill: "currentColor",
						"clip-path": `url(#${_})`,
						mask: `url(#${g})`
					}, Bo)
				}), {
					children: t,
					attributes: n
				};
			};
		}
	},
	{ provides: function(e) {
		var t = !1;
		qt.matchMedia && (t = qt.matchMedia("(prefers-reduced-motion: reduce)").matches), e.missingIconAbstract = function() {
			var e = [], n = { fill: "currentColor" }, r = {
				attributeType: "XML",
				repeatCount: "indefinite",
				dur: "2s"
			};
			e.push({
				tag: "path",
				attributes: P(P({}, n), {}, { d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z" })
			});
			var i = P(P({}, r), {}, { attributeName: "opacity" }), a = {
				tag: "circle",
				attributes: P(P({}, n), {}, {
					cx: "256",
					cy: "364",
					r: "28"
				}),
				children: []
			};
			return t || a.children.push({
				tag: "animate",
				attributes: P(P({}, r), {}, {
					attributeName: "r",
					values: "28;14;28;28;14;28;"
				})
			}, {
				tag: "animate",
				attributes: P(P({}, i), {}, { values: "1;0;1;1;0;1;" })
			}), e.push(a), e.push({
				tag: "path",
				attributes: P(P({}, n), {}, {
					opacity: "1",
					d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
				}),
				children: t ? [] : [{
					tag: "animate",
					attributes: P(P({}, i), {}, { values: "1;0;0;0;0;1;" })
				}]
			}), t || e.push({
				tag: "path",
				attributes: P(P({}, n), {}, {
					opacity: "0",
					d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
				}),
				children: [{
					tag: "animate",
					attributes: P(P({}, i), {}, { values: "0;0;1;1;0;0;" })
				}]
			}), {
				tag: "g",
				attributes: { class: "missing" },
				children: e
			};
		};
	} },
	{ hooks: function() {
		return { parseNodeAttributes: function(e, t) {
			var n = t.getAttribute("data-fa-symbol");
			return e.symbol = n === null ? !1 : n === "" || n, e;
		} };
	} }
], { mixoutsTo: ba }), ba.noAuto;
var Uo = ba.config;
ba.library, ba.dom;
var Wo = ba.parse;
ba.findIconDefinition, ba.toHtml;
var B = ba.icon;
ba.layer, ba.text, ba.counter;
// node_modules/@fortawesome/react-fontawesome/dist/index.js
function V(e) {
	return e = +e, e === e;
}
function Go(e) {
	return V(e) ? e : (e = e.replace(/[_-]+(.)?/g, (e, t) => t ? t.toUpperCase() : ""), e.charAt(0).toLowerCase() + e.slice(1));
}
var Ko = (e, t) => C.createElement("stop", {
	key: `${t}-${e.offset}`,
	offset: e.offset,
	stopColor: e.color,
	...e.opacity !== void 0 && { stopOpacity: e.opacity }
});
function qo(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
var Jo = /* @__PURE__ */ new Map(), Yo = 1e3;
function Xo(e) {
	if (Jo.has(e)) return Jo.get(e);
	let t = {}, n = 0, r = e.length;
	for (; n < r;) {
		let i = e.indexOf(";", n), a = i === -1 ? r : i, o = e.slice(n, a).trim();
		if (o) {
			let e = o.indexOf(":");
			if (e > 0) {
				let n = o.slice(0, e).trim(), r = o.slice(e + 1).trim();
				if (n && r) {
					let e = Go(n);
					t[e.startsWith("webkit") ? qo(e) : e] = r;
				}
			}
		}
		n = a + 1;
	}
	if (Jo.size === Yo) {
		let e = Jo.keys().next().value;
		e && Jo.delete(e);
	}
	return Jo.set(e, t), t;
}
function Zo(e, t, n = {}) {
	if (typeof t == "string") return t;
	let r = (t.children || []).map((t) => {
		let r = t;
		return ("fill" in n || n.gradientFill) && t.tag === "path" && "fill" in t.attributes && (r = {
			...t,
			attributes: {
				...t.attributes,
				fill: void 0
			}
		}), Zo(e, r);
	}), i = t.attributes || {}, a = {};
	for (let [e, t] of Object.entries(i)) switch (!0) {
		case e === "class":
			a.className = t;
			break;
		case e === "style":
			a.style = Xo(String(t));
			break;
		case e.startsWith("aria-"):
		case e.startsWith("data-"):
			a[e.toLowerCase()] = t;
			break;
		default: a[Go(e)] = t;
	}
	let { style: o, role: s, "aria-label": c, gradientFill: l, ...u } = n;
	if (o && (a.style = a.style ? {
		...a.style,
		...o
	} : o), s && (a.role = s), c && (a["aria-label"] = c, a["aria-hidden"] = "false"), l) {
		a.fill = `url(#${l.id})`;
		let { type: t, stops: n = [], ...i } = l;
		r.unshift(e(t === "linear" ? "linearGradient" : "radialGradient", {
			...i,
			id: l.id
		}, n.map(Ko)));
	}
	return e(t.tag, {
		...a,
		...u
	}, ...r);
}
var Qo = Zo.bind(null, C.createElement), $o = (e, t) => {
	let n = (0, C.useId)();
	return e || (t ? n : void 0);
}, es = class {
	constructor(e = "react-fontawesome") {
		this.enabled = !1;
		let t = !1;
		try {
			t = typeof process < "u" && !1;
		} catch {}
		this.scope = e, this.enabled = t;
	}
	log(...e) {
		this.enabled && console.log(`[${this.scope}]`, ...e);
	}
	warn(...e) {
		this.enabled && console.warn(`[${this.scope}]`, ...e);
	}
	error(...e) {
		this.enabled && console.error(`[${this.scope}]`, ...e);
	}
};
typeof process < "u" && process.env?.FA_VERSION;
var ts = "searchPseudoElementsFullScan" in Uo && typeof Uo.searchPseudoElementsFullScan == "boolean" ? "7.0.0" : "6.0.0", ns = Number.parseInt(ts) >= 7, rs = () => ns, is = "fa", as = {
	beat: "fa-beat",
	fade: "fa-fade",
	beatFade: "fa-beat-fade",
	bounce: "fa-bounce",
	shake: "fa-shake",
	spin: "fa-spin",
	spinPulse: "fa-spin-pulse",
	spinReverse: "fa-spin-reverse",
	pulse: "fa-pulse",
	flip360: "fa-flip-360",
	buzz: "fa-buzz",
	float: "fa-float",
	jello: "fa-jello",
	spinSnap: "fa-spin-snap",
	spinSnap4: "fa-spin-snap-4",
	spinSnap8: "fa-spin-snap-8",
	swing: "fa-swing",
	wag: "fa-wag"
}, os = {
	left: "fa-pull-left",
	right: "fa-pull-right"
}, ss = {
	90: "fa-rotate-90",
	180: "fa-rotate-180",
	270: "fa-rotate-270"
}, cs = {
	"2xs": "fa-2xs",
	xs: "fa-xs",
	sm: "fa-sm",
	lg: "fa-lg",
	xl: "fa-xl",
	"2xl": "fa-2xl",
	"1x": "fa-1x",
	"2x": "fa-2x",
	"3x": "fa-3x",
	"4x": "fa-4x",
	"5x": "fa-5x",
	"6x": "fa-6x",
	"7x": "fa-7x",
	"8x": "fa-8x",
	"9x": "fa-9x",
	"10x": "fa-10x"
}, H = {
	border: "fa-border",
	fixedWidth: "fa-fw",
	flip: "fa-flip",
	flipHorizontal: "fa-flip-horizontal",
	flipVertical: "fa-flip-vertical",
	inverse: "fa-inverse",
	rotateBy: "fa-rotate-by",
	swapOpacity: "fa-swap-opacity",
	widthAuto: "fa-width-auto",
	canvasSquare: "fa-canvas-square",
	canvasRoomy: "fa-canvas-roomy"
}, ls = { default: "fa-layers" };
function us(e) {
	let t = Uo.cssPrefix || Uo.familyPrefix || is;
	return t === is ? e : e.replace(new RegExp(String.raw`(?<=^|\s)${is}-`, "g"), `${t}-`);
}
function ds(e) {
	let { beat: t, fade: n, beatFade: r, bounce: i, shake: a, spin: o, spinPulse: s, spinReverse: c, pulse: l, fixedWidth: u, inverse: d, border: f, flip: p, size: m, rotation: h, pull: g, swapOpacity: _, rotateBy: v, widthAuto: y, canvasSquare: b, canvasRoomy: ee, flip360: te, buzz: ne, float: re, jello: x, spinSnap: S, spinSnap4: ie, spinSnap8: ae, swing: oe, wag: C, className: se } = e, w = [];
	return se && w.push(...se.split(" ")), t && w.push(as.beat), n && w.push(as.fade), r && w.push(as.beatFade), i && w.push(as.bounce), a && w.push(as.shake), o && w.push(as.spin), c && w.push(as.spinReverse), s && w.push(as.spinPulse), l && w.push(as.pulse), u && w.push(H.fixedWidth), d && w.push(H.inverse), f && w.push(H.border), p === !0 && w.push(H.flip), (p === "horizontal" || p === "both") && w.push(H.flipHorizontal), (p === "vertical" || p === "both") && w.push(H.flipVertical), m != null && w.push(cs[m]), h != null && h !== 0 && w.push(ss[h]), g != null && w.push(os[g]), _ && w.push(H.swapOpacity), rs() ? (v && w.push(H.rotateBy), y && w.push(H.widthAuto), b && w.push(H.canvasSquare), ee && w.push(H.canvasRoomy), te && w.push(as.flip360), ne && w.push(as.buzz), re && w.push(as.float), x && w.push(as.jello), S && w.push(as.spinSnap), ie && w.push(as.spinSnap4), ae && w.push(as.spinSnap8), oe && w.push(as.swing), C && w.push(as.wag), (Uo.cssPrefix || Uo.familyPrefix || is) === is ? w : w.map(us)) : w;
}
var fs = (e) => typeof e == "object" && "icon" in e && !!e.icon;
function ps(e) {
	if (e) return fs(e) ? e : Wo.icon(e);
}
function ms(e) {
	return Object.keys(e);
}
var hs = new es("FontAwesomeIcon"), gs = {
	border: !1,
	className: "",
	mask: void 0,
	maskId: void 0,
	fixedWidth: !1,
	inverse: !1,
	flip: !1,
	icon: void 0,
	listItem: !1,
	pull: void 0,
	pulse: !1,
	rotation: void 0,
	rotateBy: !1,
	size: void 0,
	spin: !1,
	spinPulse: !1,
	spinReverse: !1,
	beat: !1,
	fade: !1,
	beatFade: !1,
	bounce: !1,
	shake: !1,
	symbol: !1,
	title: "",
	titleId: void 0,
	transform: void 0,
	swapOpacity: !1,
	widthAuto: !1,
	canvasSquare: !1,
	canvasRoomy: !1,
	flip360: !1,
	buzz: !1,
	float: !1,
	jello: !1,
	spinSnap: !1,
	spinSnap4: !1,
	spinSnap8: !1,
	swing: !1,
	wag: !1
}, _s = new Set(Object.keys(gs)), vs = C.forwardRef((e, t) => {
	let n = {
		...gs,
		...e
	}, { icon: r, mask: i, symbol: a, title: o, titleId: s, maskId: c, transform: l } = n, u = $o(c, !!i), d = $o(s, !!o), f = ps(r);
	if (!f) return hs.error("Icon lookup is undefined", r), null;
	let p = ds(n), m = typeof l == "string" ? Wo.transform(l) : l, h = ps(i), g = B(f, {
		...p.length > 0 && { classes: p },
		...m && { transform: m },
		...h && { mask: h },
		symbol: a,
		title: o,
		titleId: d,
		maskId: u
	});
	if (!g) return hs.error("Could not find icon", f), null;
	let { abstract: _ } = g, v = { ref: t };
	for (let e of ms(n)) _s.has(e) || (v[e] = n[e]);
	return Qo(_[0], v);
});
vs.displayName = "FontAwesomeIcon", `${ls.default}${H.fixedWidth}`;
var ys = {
	prefix: "fas",
	iconName: "floppy-disk",
	icon: [
		448,
		512,
		[
			128190,
			128426,
			"save"
		],
		"f0c7",
		"M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-242.7c0-17-6.7-33.3-18.7-45.3L352 50.7C340 38.7 323.7 32 306.7 32L64 32zm32 96c0-17.7 14.3-32 32-32l160 0c17.7 0 32 14.3 32 32l0 64c0 17.7-14.3 32-32 32l-160 0c-17.7 0-32-14.3-32-32l0-64zM224 288a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"
	]
}, bs = {
	prefix: "fas",
	iconName: "pen-to-square",
	icon: [
		512,
		512,
		["edit"],
		"f044",
		"M471.6 21.7c-21.9-21.9-57.3-21.9-79.2 0L368 46.1 465.9 144 490.3 119.6c21.9-21.9 21.9-57.3 0-79.2L471.6 21.7zm-299.2 220c-6.1 6.1-10.8 13.6-13.5 21.9l-29.6 88.8c-2.9 8.6-.6 18.1 5.8 24.6s15.9 8.7 24.6 5.8l88.8-29.6c8.2-2.7 15.7-7.4 21.9-13.5L432 177.9 334.1 80 172.4 241.7zM96 64C43 64 0 107 0 160L0 416c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-96c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7-14.3 32-32 32L96 448c-17.7 0-32-14.3-32-32l0-256c0-17.7 14.3-32 32-32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L96 64z"
	]
}, xs = {
	prefix: "fas",
	iconName: "dice",
	icon: [
		512,
		512,
		[127922],
		"f522",
		"M141.4 2.3C103-8 63.5 14.8 53.3 53.2L2.5 242.7C-7.8 281.1 15 320.6 53.4 330.9l189.5 50.8c38.4 10.3 77.9-12.5 88.2-50.9l50.8-189.5c10.3-38.4-12.5-77.9-50.9-88.2L141.4 2.3zm23 205.7a32 32 0 1 1 55.4-32 32 32 0 1 1 -55.4 32zM79.2 220.3a32 32 0 1 1 32 55.4 32 32 0 1 1 -32-55.4zm185 96.4a32 32 0 1 1 -32-55.4 32 32 0 1 1 32 55.4zm9-208.4a32 32 0 1 1 32 55.4 32 32 0 1 1 -32-55.4zm-121 14.4a32 32 0 1 1 -32-55.4 32 32 0 1 1 32 55.4zM418 192L377.4 343.2c-17.2 64-83 102-147 84.9l-38.3-10.3 0 30.2c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-192c0-35.3-28.7-64-64-64L418 192z"
	]
}, Ss = ({ onRollDiceClick: e }) => {
	let { actor: t } = (0, C.useContext)(pe);
	return /* @__PURE__ */ (0, D.jsx)(Le, {
		actor: t,
		required: E.Owner,
		children: /* @__PURE__ */ (0, D.jsx)("div", {
			className: xt.container,
			children: /* @__PURE__ */ (0, D.jsx)(O, {
				variant: "primary",
				title: "Roll Dice",
				onClick: e,
				className: xt.rollDiceButton,
				children: /* @__PURE__ */ (0, D.jsx)(vs, { icon: xs })
			})
		})
	});
}, Cs = !1;
window.enableDebug = () => {
	Cs = !0, console.log("Debug mode on");
}, window.disableDebug = () => {
	Cs = !1, console.log("Debug mode off");
};
function ws(...e) {
	Cs && console.log(...e);
}
// src/hooks/useDraftValue.ts
function Ts({ value: e, onCommit: t, normalize: n, autoSave: r = !0, commitTrigger: i }) {
	let [a, o] = (0, C.useState)(e), [s, c] = (0, C.useState)(!1), [l, u] = (0, C.useState)(e);
	e !== l && (u(e), s || o(e));
	let d = () => {
		let r = n ? n(a) : a;
		r === null ? o(e) : (r !== a && o(r), r !== e && t(r));
	}, f = (0, C.useRef)({
		editing: s,
		commit: d
	});
	(0, C.useLayoutEffect)(() => {
		f.current = {
			editing: s,
			commit: d
		};
	}), (0, C.useLayoutEffect)(() => () => {
		f.current.editing && f.current.commit();
	}, []);
	let p = (0, C.useRef)(i);
	return (0, C.useEffect)(() => {
		!r && p.current !== i && i !== void 0 && (p.current = i, f.current.commit());
	}), {
		value: a,
		onChange: (e) => o(e.target.value),
		onFocus: () => c(!0),
		onBlur: () => {
			c(!1), r && d();
		},
		onKeyDown: (t) => {
			t.key === "Enter" && r ? (t.preventDefault(), d()) : t.key === "Escape" && o(e);
		}
	};
}
// src/elements/NumberInput/NumberInput.tsx
function Es(e, { min: t, max: n, allowEmpty: r = !1 }) {
	let i = e.trim();
	if (i === "") return r ? "empty" : null;
	let a = Number(i);
	if (!Number.isFinite(a)) return null;
	let o = Math.trunc(a);
	return t !== void 0 && (o = Math.max(t, o)), n !== void 0 && (o = Math.min(n, o)), o;
}
function Ds({ value: e, onCommit: t, min: n, max: r, allowEmpty: i = !1, onFocus: a, onBlur: o, onKeyDown: s, permissionToEdit: c, ...l }) {
	let { actor: u } = (0, C.useContext)(pe) || {}, d = he({ actor: u }), f = Ts({
		value: e == null ? "" : String(e),
		onCommit: (e) => t(e === "" ? null : Number(e)),
		normalize: (e) => {
			let t = Es(e, {
				min: n,
				max: r,
				allowEmpty: i
			});
			return t === "empty" ? "" : t === null ? null : String(t);
		}
	});
	return /* @__PURE__ */ (0, D.jsx)("input", {
		...l,
		type: "number",
		inputMode: "numeric",
		min: n,
		max: r,
		value: f.value,
		onChange: f.onChange,
		onFocus: (e) => {
			f.onFocus(), a?.(e);
		},
		onBlur: (e) => {
			f.onBlur(), o?.(e);
		},
		onKeyDown: (e) => {
			f.onKeyDown(e), s?.(e);
		},
		disabled: d < (c ?? E.Owner)
	});
}
var Os = {
	statsRow: "_statsRow_19nkv_2",
	statBox: "_statBox_19nkv_10",
	statPair: "_statPair_19nkv_22"
};
// src/components/character/StatsTab/CharacterStats/CharacterStats.tsx
function ks({ title: e, fields: t, onUpdateField: n }) {
	return /* @__PURE__ */ (0, D.jsx)(Qe, {
		title: e,
		level: 3,
		className: Os.statBox,
		bodyClassName: Os.statPair,
		children: t.map(({ id: e, label: t, value: r, fieldPath: i, readonly: a }) => /* @__PURE__ */ (0, D.jsx)(M, {
			label: t,
			children: /* @__PURE__ */ (0, D.jsx)(Ds, {
				id: e,
				value: r,
				min: 0,
				onCommit: (e) => n({
					fieldPath: i,
					value: e
				}),
				disabled: a
			})
		}, e))
	});
}
function As({ soakValue: e, wounds: t, strain: n, defense: r, brawn: i, willpower: a, onUpdateField: o }) {
	let s = t.threshold + i, c = n.threshold + a;
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: Os.statsRow,
		children: [
			/* @__PURE__ */ (0, D.jsx)(Qe, {
				title: "Soak Value",
				level: 3,
				className: Os.statBox,
				children: /* @__PURE__ */ (0, D.jsx)(Ds, {
					"aria-label": "Soak Value",
					value: e,
					min: 0,
					onCommit: (e) => o({
						fieldPath: "system.soakValue",
						value: e
					})
				})
			}),
			/* @__PURE__ */ (0, D.jsx)(ks, {
				title: "Wounds",
				onUpdateField: o,
				fields: [{
					id: "wounds-threshold",
					label: "Threshold",
					value: s,
					fieldPath: "system.wounds.threshold",
					readonly: !0
				}, {
					id: "wounds-current",
					label: "Current",
					value: t.current,
					fieldPath: "system.wounds.current"
				}]
			}),
			/* @__PURE__ */ (0, D.jsx)(ks, {
				title: "Strain",
				onUpdateField: o,
				fields: [{
					id: "strain-threshold",
					label: "Threshold",
					value: c,
					fieldPath: "system.strain.threshold",
					readonly: !0
				}, {
					id: "strain-current",
					label: "Current",
					value: n.current,
					fieldPath: "system.strain.current"
				}]
			}),
			/* @__PURE__ */ (0, D.jsx)(ks, {
				title: "Defense",
				onUpdateField: o,
				fields: [{
					id: "defense-ranged",
					label: "Ranged",
					value: r.ranged,
					fieldPath: "system.defense.ranged"
				}, {
					id: "defense-melee",
					label: "Melee",
					value: r.melee,
					fieldPath: "system.defense.melee"
				}]
			})
		]
	});
}
var js = {
	characteristicsSection: "_characteristicsSection_90w10_2",
	characteristicsGrid: "_characteristicsGrid_90w10_6",
	characteristic: "_characteristic_90w10_2",
	characteristicControls: "_characteristicControls_90w10_33",
	ratingDisplay: "_ratingDisplay_90w10_44"
};
// src/components/character/StatsTab/CharacterCharacteristics/CharacterCharacteristics.tsx
function Ms({ characteristics: e, characteristicNames: t, onUpdateField: n, availableXp: r }) {
	let i = (t) => {
		let r = (e[t] || 0) + 1;
		n({
			fieldPath: `system.characteristics.${t}`,
			value: r
		});
	}, a = (t) => {
		let i = e[t] || 0;
		if (i > 0) {
			let e = i - 1, a = Oe(i);
			n({
				fieldPath: `system.characteristics.${t}`,
				value: e
			}), n({
				fieldPath: "system.experience.availableXp",
				value: r + a
			});
		}
	}, o = (t) => {
		let n = e[t] || 0;
		return n >= 5 ? 0 : Oe(n + 1);
	}, s = (t) => (e[t] || 0) >= 5 ? !1 : o(t) <= r, c = (t) => {
		let n = e[t] || 0;
		if (n >= 5) return "Max rating reached";
		let i = o(t);
		return i > r ? `Insufficient XP (need ${i}, have ${r})` : `Increase to ${n + 1}: ${i} XP`;
	}, l = (t) => {
		let n = e[t] || 0;
		if (n <= 0) return "Already at minimum";
		let r = Oe(n);
		return `Decrease to ${n - 1}: refund ${r} XP`;
	};
	return /* @__PURE__ */ (0, D.jsx)(Qe, {
		title: "Characteristics",
		className: js.characteristicsSection,
		bodyClassName: js.characteristicsGrid,
		children: t.map((t) => /* @__PURE__ */ (0, D.jsxs)("div", {
			className: js.characteristic,
			children: [/* @__PURE__ */ (0, D.jsx)("label", { children: et(t) }), /* @__PURE__ */ (0, D.jsxs)("div", {
				className: js.characteristicControls,
				children: [
					/* @__PURE__ */ (0, D.jsx)(O, {
						square: !0,
						onClick: () => a(t),
						disabled: !e[t] || e[t] <= 0,
						title: l(t),
						children: "▼"
					}),
					/* @__PURE__ */ (0, D.jsx)("span", {
						className: js.ratingDisplay,
						children: e[t] || 0
					}),
					/* @__PURE__ */ (0, D.jsx)(O, {
						square: !0,
						onClick: () => i(t),
						disabled: !s(t),
						title: c(t),
						children: "▲"
					})
				]
			})]
		}, t))
	});
}
var Ns = {
	skillTable: "_skillTable_1tglm_2",
	skillTableHeader: "_skillTableHeader_1tglm_9",
	skillName: "_skillName_1tglm_31",
	skillTableBody: "_skillTableBody_1tglm_35",
	skillNameClickable: "_skillNameClickable_1tglm_40",
	skillRemoveDialogLabel: "_skillRemoveDialogLabel_1tglm_52",
	skillRemoveDialogSelect: "_skillRemoveDialogSelect_1tglm_56",
	skillRow: "_skillRow_1tglm_74"
};
// src/components/skills/SkillTableHeader.tsx
function Ps({ isCustomKnowledge: e = !1 }) {
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: Ns.skillTableHeader,
		children: [
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: Ns.skillName,
				children: e ? "Skill Name" : "Skill"
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: Ns.skillChar,
				children: "Char"
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: Ns.skillDice,
				children: "Dice Pool"
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: Ns.skillCareer,
				children: "Career?"
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: Ns.skillRank,
				children: "Rank"
			})
		]
	});
}
var Fs = {
	dicePool: "_dicePool_c4i7h_2",
	die: "_die_c4i7h_11",
	proficiencyDie: "_proficiencyDie_c4i7h_21",
	abilityDie: "_abilityDie_c4i7h_27"
};
// src/components/dice/DicePool.tsx
function Is({ proficiencyDice: e, abilityDice: t }) {
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: Fs.dicePool,
		children: [Array.from({ length: e }).map((e, t) => /* @__PURE__ */ (0, D.jsx)("div", {
			className: (0, T.default)(Fs.die, Fs.proficiencyDie),
			title: "Proficiency",
			children: "⬢"
		}, `prof-${t}`)), Array.from({ length: t }).map((e, t) => /* @__PURE__ */ (0, D.jsx)("div", {
			className: (0, T.default)(Fs.die, Fs.abilityDie),
			title: "Ability",
			children: "◆"
		}, `abil-${t}`))]
	});
}
var Ls = {
	skillRank: "_skillRank_7qirc_1",
	skillNameInput: "_skillNameInput_7qirc_13",
	skillCharacteristicSelect: "_skillCharacteristicSelect_7qirc_23",
	skillRankBox: "_skillRankBox_7qirc_35",
	marked: "_marked_7qirc_69",
	disabled: "_disabled_7qirc_97"
};
// src/components/skills/RankSelector.tsx
function Rs({ rank: e, skillKey: t, category: n, isCareer: r, disabledSkillRanks: i, onRankToggle: a, userPermission: o }) {
	let s = (t) => {
		let n = t + 1;
		return `Rank ${n}: ${Ae(e, n, r)} XP`;
	}, c = (e) => {
		e >= i && o >= E.Owner && a(t, e, n);
	};
	return /* @__PURE__ */ (0, D.jsx)("div", {
		className: Ls.skillRank,
		children: Array.from({ length: 5 }).map((t, n) => /* @__PURE__ */ (0, D.jsx)("div", {
			className: (0, T.default)(Ls.skillRankBox, { [Ls.marked]: n < e }, { [Ls.disabled]: n < i || o < E.Owner }),
			onClick: () => c(n),
			title: s(n)
		}, n))
	});
}
// src/elements/Select/Select.tsx
function zs({ value: e, onCommit: t, options: n, permissionToEdit: r, ...i }) {
	let { actor: a } = (0, C.useContext)(pe) || {}, o = he({ actor: a });
	return /* @__PURE__ */ (0, D.jsx)("select", {
		...i,
		value: e,
		onChange: (n) => {
			n.target.value !== e && t(n.target.value);
		},
		disabled: o < (r ?? E.Owner),
		children: n.map((e) => /* @__PURE__ */ (0, D.jsx)("option", {
			value: e.value,
			children: e.label
		}, e.value))
	});
}
var Bs = {
	skillRow: "_skillRow_gt7mw_2",
	skillName: "_skillName_gt7mw_25",
	editMode: "_editMode_gt7mw_29",
	skillNameClickable: "_skillNameClickable_gt7mw_34",
	disabled: "_disabled_gt7mw_37",
	skillChar: "_skillChar_gt7mw_42",
	skillDice: "_skillDice_gt7mw_49",
	skillCareer: "_skillCareer_gt7mw_53"
}, Vs = {
	brawn: "Brawn",
	agility: "Agility",
	intellect: "Intellect",
	cunning: "Cunning",
	willpower: "Willpower",
	presence: "Presence"
};
function Hs({ characteristic: e, characteristics: t, isEditable: n = !1, onChange: r, fieldPath: i }) {
	return n && r && i ? /* @__PURE__ */ (0, D.jsx)(zs, {
		"aria-label": "Characteristic",
		className: Bs.skillCharacteristicSelect,
		value: e,
		options: t.map((e) => ({
			value: e,
			label: Vs[e] || e.substring(0, 3)
		})),
		onCommit: (e) => r(i, e)
	}) : /* @__PURE__ */ (0, D.jsx)("span", {
		title: e,
		children: Vs[e] || e.substring(0, 3)
	});
}
// src/components/skills/SkillRow.tsx
function Us({ skill: e, skillKey: t, category: n, characteristics: r, isCustom: i = !1, isCustomKnowledge: a = !1, customCategory: o = null, editMode: s = !1, onExitEditMode: c, onUpdateField: l, onRankToggle: u, onOpenRoller: d }) {
	let [f, p] = (0, C.useState)(e.name);
	(0, C.useEffect)(() => {
		!s && f !== e.name && c?.(f);
	}, [
		f,
		s,
		c,
		e.name
	]);
	let m = o || n, h = e.proficiencyDice || 0, g = e.abilityDice || 0, { actor: _, career: v, chosenCareerSkills: y, chosenArchetypeSkills: b } = (0, C.useContext)(pe) || {}, ee = he({ actor: _ }), te = ee >= E.Owner, ne = v && v.system.careerSkills.includes(e.name), re = (y || []).filter((t) => t === e.name).length + (b?.filter((t) => t === e.name).length || 0);
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: Bs.skillRow,
		children: [
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: (0, T.default)(Bs.skillName, { [Bs.editMode]: s }),
				children: s ? /* @__PURE__ */ (0, D.jsx)(qe, {
					value: f,
					onChange: p
				}) : /* @__PURE__ */ (0, D.jsx)("span", {
					className: (0, T.default)(Bs.skillNameClickable, { [Bs.disabled]: !te }),
					onClick: () => te && d(e, t, n, o),
					children: e.name
				})
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: Bs.skillChar,
				children: /* @__PURE__ */ (0, D.jsx)(Hs, {
					characteristic: e.characteristic,
					characteristics: r,
					isEditable: i || a,
					onChange: (e, t) => l({
						fieldPath: e,
						value: t
					}),
					fieldPath: `system.skills.${m}.${t}.characteristic`
				})
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: Bs.skillDice,
				children: /* @__PURE__ */ (0, D.jsx)(Is, {
					proficiencyDice: h,
					abilityDice: g
				})
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: Bs.skillCareer,
				children: /* @__PURE__ */ (0, D.jsx)("input", {
					type: "checkbox",
					checked: e.career || !1,
					onChange: (e) => l({
						fieldPath: `system.skills.${m}.${t}.career`,
						value: e.target.checked
					}),
					disabled: ne || !te
				})
			}),
			/* @__PURE__ */ (0, D.jsx)(Rs, {
				rank: e.rank || 0,
				skillKey: t,
				category: m,
				isCareer: e.career || !1,
				onRankToggle: u,
				disabledSkillRanks: re,
				userPermission: ee
			})
		]
	});
}
// src/components/skills/SkillTableBody.tsx
function Ws({ skills: e, customSkills: t = {}, category: n, customCategory: r = null, characteristics: i, isCustom: a = !1, isCustomKnowledge: o = !1, editMode: s = !1, onExitEditMode: c, onUpdateField: l, onRankToggle: u, onOpenRoller: d }) {
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: Ns.skillTableBody,
		children: [Object.entries(e).map(([e, t]) => /* @__PURE__ */ (0, D.jsx)(Us, {
			skill: t,
			skillKey: e,
			category: n,
			characteristics: i,
			isCustom: a,
			isCustomKnowledge: o,
			customCategory: r,
			editMode: s,
			onExitEditMode: (t) => c?.(e, t),
			onUpdateField: l,
			onRankToggle: u,
			onOpenRoller: d
		}, e)), Object.entries(t).map(([e, t]) => /* @__PURE__ */ (0, D.jsx)(Us, {
			skill: t,
			skillKey: e,
			category: r || n,
			characteristics: i,
			isCustom: a,
			isCustomKnowledge: o,
			customCategory: r,
			editMode: s,
			onExitEditMode: (t) => c?.(e, t),
			onUpdateField: l,
			onRankToggle: u,
			onOpenRoller: d
		}, `custom-${e}`))]
	});
}
// src/components/skills/SkillsTable.tsx
function Gs({ title: e, skills: t, customSkills: n = {}, category: r, customCategory: i = null, characteristics: a, isCustom: o = !1, isCustomKnowledge: s = !1, onUpdateField: c, onRankToggle: l, onOpenRoller: u, onAddSkill: d, onRemoveSkill: f }) {
	let [p, m] = (0, C.useState)(!1), h = (e, t) => {
		c({
			fieldPath: `system.skills.${i || r}.${e}.name`,
			value: t
		});
	}, g = () => {
		d && d(i || r, `custom_${Date.now()}`, {
			name: "New Skill",
			characteristic: a[0],
			rank: 0,
			career: !1
		});
	}, _ = async () => {
		if (!f) return;
		let e = i || r, a = Object.entries(s ? n : t).filter(([e, t]) => t);
		if (a.length === 0) return;
		let { DialogV2: o } = foundry.applications.api;
		if (a.length === 1) {
			let [t, n] = a[0];
			await o.confirm({
				window: { title: "Remove Skill" },
				content: `<p>Remove skill "${nt(n.name || "Unnamed")}"?</p>`,
				rejectClose: !1
			}) === !0 && f(e, t);
			return;
		}
		let c = a.map(([e, t]) => `<option value="${nt(e)}">${nt(t.name || "Unnamed")}</option>`).join(""), l = await o.wait({
			window: { title: "Remove Skill" },
			position: { width: 400 },
			content: `
        <div>
          <label class="${Ns.skillRemoveDialogLabel}">Select skill to remove:</label>
          <select name="skillToRemove" class="${Ns.skillRemoveDialogSelect}">
            ${c}
          </select>
        </div>
      `,
			buttons: [{
				action: "remove",
				label: "Remove",
				icon: "fa-solid fa-trash",
				default: !0,
				callback: (e, t) => {
					let n = t.form?.elements.namedItem("skillToRemove");
					return n instanceof HTMLSelectElement ? n.value : null;
				}
			}, {
				action: "cancel",
				label: "Cancel",
				icon: "fa-solid fa-times"
			}],
			rejectClose: !1
		}), u = a.find(([e]) => e === l)?.[0];
		u && f(e, u);
	}, v = o || s, y = Object.keys(s ? n : t).length > 0;
	return /* @__PURE__ */ (0, D.jsxs)(Qe, {
		title: o ? /* @__PURE__ */ (0, D.jsxs)(D.Fragment, { children: [
			e,
			" ",
			/* @__PURE__ */ (0, D.jsx)(O, {
				square: !0,
				size: "sm",
				onClick: () => m(!p),
				title: "Toggle edit mode",
				children: /* @__PURE__ */ (0, D.jsx)(vs, { icon: p ? ys : bs })
			})
		] }) : e,
		level: 3,
		bodyClassName: Ns.skillTable,
		actions: v && /* @__PURE__ */ (0, D.jsxs)(D.Fragment, { children: [/* @__PURE__ */ (0, D.jsx)(O, {
			square: !0,
			size: "sm",
			onClick: g,
			title: "Add skill",
			children: "+"
		}), /* @__PURE__ */ (0, D.jsx)(O, {
			square: !0,
			size: "sm",
			onClick: _,
			title: "Remove last skill",
			disabled: !y,
			children: "−"
		})] }),
		children: [/* @__PURE__ */ (0, D.jsx)(Ps, { isCustomKnowledge: s }), /* @__PURE__ */ (0, D.jsx)(Ws, {
			skills: t,
			customSkills: n,
			category: r,
			customCategory: i,
			characteristics: a,
			isCustom: o,
			isCustomKnowledge: s,
			editMode: p,
			onExitEditMode: h,
			onUpdateField: c,
			onRankToggle: l,
			onOpenRoller: u
		})]
	});
}
var Ks = {
	skillsSection: "_skillsSection_1de9e_2",
	skillsColumns: "_skillsColumns_1de9e_18",
	skillsColumn: "_skillsColumn_1de9e_18"
};
// src/components/skills/SkillsContainer.tsx
function qs({ skillsWithDice: e, characteristics: t, onUpdateField: n, onRankToggle: r, onOpenRoller: i, onAddSkill: a, onRemoveSkill: o }) {
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: Ks.skillsSection,
		children: [/* @__PURE__ */ (0, D.jsx)("h2", { children: "Skills" }), /* @__PURE__ */ (0, D.jsxs)("div", {
			className: Ks.skillsColumns,
			children: [/* @__PURE__ */ (0, D.jsxs)("div", {
				className: Ks.skillsColumn,
				children: [/* @__PURE__ */ (0, D.jsx)(Gs, {
					title: "General Skills",
					skills: e.general,
					category: "general",
					characteristics: t,
					onUpdateField: n,
					onRankToggle: r,
					onOpenRoller: i
				}), /* @__PURE__ */ (0, D.jsx)(Gs, {
					title: "Magic Skills",
					skills: e.magic,
					category: "magic",
					characteristics: t,
					onUpdateField: n,
					onRankToggle: r,
					onOpenRoller: i
				})]
			}), /* @__PURE__ */ (0, D.jsxs)("div", {
				className: Ks.skillsColumn,
				children: [
					/* @__PURE__ */ (0, D.jsx)(Gs, {
						title: "Combat Skills",
						skills: e.combat,
						category: "combat",
						characteristics: t,
						onUpdateField: n,
						onRankToggle: r,
						onOpenRoller: i
					}),
					/* @__PURE__ */ (0, D.jsx)(Gs, {
						title: "Social Skills",
						skills: e.social,
						category: "social",
						characteristics: t,
						onUpdateField: n,
						onRankToggle: r,
						onOpenRoller: i
					}),
					/* @__PURE__ */ (0, D.jsx)(Gs, {
						title: "Knowledge Skills",
						skills: {},
						customSkills: e.customKnowledge,
						category: "knowledge",
						isCustom: !0,
						customCategory: "customKnowledge",
						isCustomKnowledge: !0,
						characteristics: t,
						onUpdateField: n,
						onRankToggle: r,
						onOpenRoller: i,
						onAddSkill: a,
						onRemoveSkill: o
					}),
					/* @__PURE__ */ (0, D.jsx)(Gs, {
						title: "Custom Skills",
						skills: e.custom,
						category: "custom",
						isCustom: !0,
						characteristics: t,
						onUpdateField: n,
						onRankToggle: r,
						onOpenRoller: i,
						onAddSkill: a,
						onRemoveSkill: o
					})
				]
			})]
		})]
	});
}
var Js = {
	weaponsSection: "_weaponsSection_mxcui_2",
	weaponList: "_weaponList_mxcui_7",
	weaponListHeader: "_weaponListHeader_mxcui_13",
	weaponField: "_weaponField_mxcui_18",
	weaponSkill: "_weaponSkill_mxcui_27",
	attackButton: "_attackButton_mxcui_31"
};
// src/components/character/StatsTab/CharacterWeapons/CharacterWeapons.tsx
function Ys(e) {
	let t = e.trim();
	if (t === "" || t === "+") return "0";
	if (/^(\+)?\d+$/.test(t)) return t;
	let n = t.match(/^(\+)?(\d+)/);
	return n ? (n[1] || "") + n[2] : "0";
}
function Xs(e) {
	let t = parseInt(e, 10);
	return Number.isNaN(t) ? null : t;
}
function Zs({ weapons: e, combatSkills: t, brawn: n, onUpdateField: r, onOpenRoller: i }) {
	let [a, o] = (0, C.useState)(() => ({})), s = (t, n) => {
		let r = `${t}-${n}`;
		return a[r] ?? e[t]?.[n] ?? "";
	}, c = (e, t, n) => {
		o((r) => ({
			...r,
			[`${e}-${t}`]: n
		}));
	}, l = (e) => {
		if (i) {
			let r = t[e.skill];
			r && i({
				weaponName: e.name,
				skillName: e.skill,
				proficiencyDice: r.proficiencyDice,
				abilityDice: r.abilityDice,
				damageFormula: e.damage,
				brawn: n,
				critThreshold: parseInt(e.crit) || 0
			});
		}
	}, u = (e, t, n) => r({
		fieldPath: `weapons.${e}.${t}`,
		value: n
	}), d = Object.keys(t).map((e) => ({
		value: e,
		label: p(e)
	}));
	return /* @__PURE__ */ (0, D.jsxs)(Qe, {
		title: "Weapons",
		className: Js.weaponsSection,
		bodyClassName: Js.weaponList,
		actions: /* @__PURE__ */ (0, D.jsxs)(D.Fragment, { children: [/* @__PURE__ */ (0, D.jsx)(O, {
			square: !0,
			size: "sm",
			name: "addWeapon",
			title: "Add weapon",
			onClick: () => r({
				fieldPath: `weapons.${e.length}`,
				value: {
					name: `Weapon ${e.length + 1}`,
					skill: "",
					damage: "",
					crit: "",
					range: "",
					special: ""
				}
			}),
			children: "+"
		}), /* @__PURE__ */ (0, D.jsx)(O, {
			square: !0,
			size: "sm",
			name: "removeWeapon",
			title: "Remove last weapon",
			onClick: () => r({
				fieldPath: "weapons",
				value: e.slice(0, -1)
			}),
			children: "-"
		})] }),
		children: [
			/* @__PURE__ */ (0, D.jsx)("h3", {
				className: Js.weaponListHeader,
				children: "Weapon"
			}),
			/* @__PURE__ */ (0, D.jsx)("h3", {
				className: Js.weaponListHeader,
				children: "Skill"
			}),
			/* @__PURE__ */ (0, D.jsx)("h3", {
				className: Js.weaponListHeader,
				children: "Damage"
			}),
			/* @__PURE__ */ (0, D.jsx)("h3", {
				className: Js.weaponListHeader,
				children: "Crit"
			}),
			/* @__PURE__ */ (0, D.jsx)("h3", {
				className: Js.weaponListHeader,
				children: "Range"
			}),
			/* @__PURE__ */ (0, D.jsx)("h3", {
				className: Js.weaponListHeader,
				children: "Special"
			}),
			/* @__PURE__ */ (0, D.jsx)("h3", { className: Js.weaponListHeader }),
			e.map((e, t) => /* @__PURE__ */ (0, D.jsxs)(D.Fragment, { children: [
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: Js.weaponField,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						"aria-label": "Weapon name",
						value: s(t, "name"),
						onChange: (e) => c(t, "name", e),
						onCommit: (e) => u(t, "name", e),
						placeholder: "Weapon name"
					})
				}),
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: Js.weaponField,
					children: /* @__PURE__ */ (0, D.jsx)(zs, {
						"aria-label": "Weapon skill",
						className: Js.weaponSkill,
						value: e.skill,
						options: d,
						onCommit: (e) => u(t, "skill", e)
					})
				}),
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: Js.weaponField,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						"aria-label": "Damage",
						value: s(t, "damage"),
						onChange: (e) => c(t, "damage", e),
						normalize: Ys,
						onCommit: (e) => u(t, "damage", e),
						placeholder: "5 or +3"
					})
				}),
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: Js.weaponField,
					children: /* @__PURE__ */ (0, D.jsx)(Ds, {
						"aria-label": "Crit",
						value: Xs(e.crit),
						min: 0,
						allowEmpty: !0,
						onCommit: (e) => u(t, "crit", e === null ? "" : String(e))
					})
				}),
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: Js.weaponField,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						"aria-label": "Range",
						value: s(t, "range"),
						onChange: (e) => c(t, "range", e),
						onCommit: (e) => u(t, "range", e)
					})
				}),
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: Js.weaponField,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						"aria-label": "Special",
						value: s(t, "special"),
						onChange: (e) => c(t, "special", e),
						onCommit: (e) => u(t, "special", e)
					})
				}),
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: Js.weaponField,
					children: /* @__PURE__ */ (0, D.jsx)(O, {
						variant: "primary",
						className: Js.attackButton,
						onClick: () => l(e),
						children: "Attack"
					})
				})
			] }, t))
		]
	});
}
var Qs = {
	experienceSection: "_experienceSection_42lt8_2",
	experienceBoxes: "_experienceBoxes_42lt8_6",
	experienceBox: "_experienceBox_42lt8_6",
	experienceBoxBody: "_experienceBoxBody_42lt8_17",
	experienceValue: "_experienceValue_42lt8_34",
	availableXpBox: "_availableXpBox_42lt8_40",
	addXpSection: "_addXpSection_42lt8_44"
};
// src/components/character/StatsTab/CharacterExperience/CharacterExperience.tsx
function $s({ experience: e, onAddXp: t }) {
	let { actor: n } = (0, C.useContext)(pe) || {}, r = he({ actor: n }), [i, a] = (0, C.useState)(""), o = e.totalXp - e.availableXp, s = () => {
		let e = Number(i);
		e > 0 && (t(e), a(""));
	};
	return /* @__PURE__ */ (0, D.jsxs)(Qe, {
		className: Qs.experienceSection,
		bodyClassName: Qs.experienceBoxes,
		children: [
			/* @__PURE__ */ (0, D.jsxs)(Qe, {
				variant: "inset",
				className: Qs.experienceBox,
				bodyClassName: Qs.experienceBoxBody,
				children: [/* @__PURE__ */ (0, D.jsx)("label", { children: "Total Experience" }), /* @__PURE__ */ (0, D.jsx)("div", {
					className: Qs.experienceValue,
					children: e.totalXp
				})]
			}),
			/* @__PURE__ */ (0, D.jsxs)(Qe, {
				variant: "inset",
				className: Qs.experienceBox,
				bodyClassName: Qs.experienceBoxBody,
				children: [/* @__PURE__ */ (0, D.jsxs)("div", {
					className: Qs.availableXpBox,
					children: [/* @__PURE__ */ (0, D.jsx)("label", { children: "Available Experience" }), /* @__PURE__ */ (0, D.jsx)("div", {
						className: Qs.experienceValue,
						children: e.availableXp
					})]
				}), /* @__PURE__ */ (0, D.jsxs)("div", {
					className: Qs.addXpSection,
					children: [/* @__PURE__ */ (0, D.jsx)("input", {
						type: "number",
						"aria-label": "XP to add",
						value: i,
						onChange: (e) => a(e.target.value),
						onKeyPress: (e) => {
							e.key === "Enter" && s();
						},
						placeholder: "XP to add",
						min: "0",
						disabled: r < E.Owner
					}), /* @__PURE__ */ (0, D.jsx)(O, {
						variant: "primary",
						onClick: s,
						children: "Add XP"
					})]
				})]
			}),
			/* @__PURE__ */ (0, D.jsxs)(Qe, {
				variant: "inset",
				className: Qs.experienceBox,
				bodyClassName: Qs.experienceBoxBody,
				children: [/* @__PURE__ */ (0, D.jsx)("label", { children: "Spent Experience" }), /* @__PURE__ */ (0, D.jsx)("div", {
					className: Qs.experienceValue,
					children: o
				})]
			})
		]
	});
}
// src/components/character/StatsTab/StatsTab.tsx
function ec({ handleUpdateField: e, handleRankToggle: t, handleOpenRoller: n, handleOpenWeaponRoller: r, handleAddSkill: i, handleRemoveSkill: a, skillsWithDice: o, characteristicNames: s, allDicePools: c }) {
	let { actor: l } = (0, C.useContext)(pe) || {}, u = l?.system || {};
	return !l || !u ? null : /* @__PURE__ */ (0, D.jsxs)("div", { children: [/* @__PURE__ */ (0, D.jsx)(Le, {
		actor: l,
		required: E.Limited,
		children: /* @__PURE__ */ (0, D.jsx)(As, {
			soakValue: u.soakValue || 0,
			wounds: u.wounds || {
				threshold: 0,
				current: 0
			},
			strain: u.strain || {
				threshold: 0,
				current: 0
			},
			defense: u.defense || {
				ranged: 0,
				melee: 0
			},
			brawn: u.characteristics?.brawn || 0,
			willpower: u.characteristics?.willpower || 0,
			onUpdateField: e
		})
	}), /* @__PURE__ */ (0, D.jsxs)(Le, {
		actor: l,
		required: E.Observer,
		children: [
			/* @__PURE__ */ (0, D.jsx)(Ms, {
				characteristics: u.characteristics || {},
				characteristicNames: s,
				onUpdateField: e,
				availableXp: u.experience?.availableXp || 0
			}),
			/* @__PURE__ */ (0, D.jsx)(qs, {
				skillsWithDice: o,
				characteristics: s,
				onUpdateField: e,
				onRankToggle: t,
				onOpenRoller: n,
				onAddSkill: i,
				onRemoveSkill: a
			}),
			/* @__PURE__ */ (0, D.jsx)(Zs, {
				weapons: u.weapons || [],
				combatSkills: c.combat || {},
				brawn: u.characteristics?.brawn || 0,
				onUpdateField: e,
				onOpenRoller: r
			}),
			/* @__PURE__ */ (0, D.jsx)($s, {
				experience: u.experience || {
					totalXp: 0,
					availableXp: 0
				},
				onAddXp: (t) => {
					let n = (u.experience?.availableXp || 0) + t;
					e({
						fieldPath: "system.experience.availableXp",
						value: n
					}), (u.experience?.totalXp || 0) < n && e({
						fieldPath: "system.experience.totalXp",
						value: n
					});
				}
			})
		]
	})] }, "stats-tab");
}
var tc = {
	tabNavigation: "_tabNavigation_fxf88_3",
	tabButton: "_tabButton_fxf88_21",
	active: "_active_fxf88_45"
};
// src/components/character/TabNavigation.tsx
function nc({ updateCurrentTab: e }) {
	let [t, n] = (0, C.useState)(() => localStorage.getItem("characterSheetActiveTab") || "stats"), r = (t) => {
		n(t), localStorage.setItem("characterSheetActiveTab", t), e(t);
	}, { actor: i } = (0, C.useContext)(pe) || {}, a = he({ actor: i });
	return (0, C.useEffect)(() => {
		i && a < E.Observer && n("stats");
	}, [i, a]), i ? /* @__PURE__ */ (0, D.jsx)(Le, {
		actor: i,
		required: E.Observer,
		children: /* @__PURE__ */ (0, D.jsxs)("div", {
			className: tc.tabNavigation,
			children: [
				/* @__PURE__ */ (0, D.jsx)(O, {
					variant: "ghost",
					size: "lg",
					className: (0, T.default)(tc.tabButton, { [tc.active]: t === "stats" }),
					onClick: () => r("stats"),
					permissionToEdit: E.Observer,
					children: "Stats & Skills"
				}),
				/* @__PURE__ */ (0, D.jsx)(O, {
					variant: "ghost",
					size: "lg",
					className: (0, T.default)(tc.tabButton, { [tc.active]: t === "biography" }),
					onClick: () => r("biography"),
					permissionToEdit: E.Observer,
					children: "Biography & Equipment"
				}),
				/* @__PURE__ */ (0, D.jsx)(O, {
					variant: "ghost",
					size: "lg",
					className: (0, T.default)(tc.tabButton, { [tc.active]: t === "talents" }),
					onClick: () => r("talents"),
					permissionToEdit: E.Observer,
					children: "Talents"
				})
			]
		})
	}) : null;
}
// src/components/character/CharacterSheet.tsx
function rc({ actor: e, onUpdateField: t, onOpenRoller: n, onAddSkill: r, onRemoveSkill: i, onEditImage: a, onRemoveCareer: o, onRemoveArchetype: s, onRollDiceClick: c }) {
	let [l, u] = (0, C.useState)("stats");
	ws("Actor", e);
	let d = [
		"brawn",
		"agility",
		"intellect",
		"cunning",
		"willpower",
		"presence"
	], f = e.system || {}, p = e.items?.contents.find((e) => e.type === "career"), m = e.items?.contents.find((e) => e.type === "archetype");
	yt({
		characteristics: f.characteristics || {},
		skills: f.skills || {},
		talents: f.talents || [],
		availableXp: f.experience?.availableXp || 0,
		currentTotalXp: f.experience?.totalXp || 0,
		onUpdateField: t,
		archetype: m,
		chosenCareerSkills: e.system.chosenCareerSkills,
		chosenArchetypeSkills: e.system.chosenArchetypeSkills
	});
	let h = vt(f.skills || {}, f.characteristics || {}), g = {
		general: h.general || {},
		magic: h.magic || {},
		combat: h.combat || {},
		social: h.social || {},
		customKnowledge: h.customKnowledge || {},
		custom: h.custom || {}
	}, _ = (e) => {
		t(e);
	};
	return /* @__PURE__ */ (0, D.jsx)(pe.Provider, {
		value: {
			actor: e,
			career: p,
			archetype: m,
			chosenCareerSkills: e.system.chosenCareerSkills,
			chosenArchetypeSkills: e.system.chosenArchetypeSkills,
			currentTab: "stats"
		},
		children: /* @__PURE__ */ (0, D.jsxs)("form", {
			className: bt.genesysCharacterSheet,
			autoComplete: "off",
			children: [
				/* @__PURE__ */ (0, D.jsx)(Ss, { onRollDiceClick: c }),
				/* @__PURE__ */ (0, D.jsx)(Ye, {
					actor: e,
					onUpdateField: _,
					onRemoveCareer: o,
					onRemoveArchetype: s
				}),
				/* @__PURE__ */ (0, D.jsx)(nc, { updateCurrentTab: u }),
				/* @__PURE__ */ (0, D.jsxs)("div", {
					className: bt.sheetBody,
					children: [
						l === "stats" && /* @__PURE__ */ (0, D.jsx)(ec, {
							allDicePools: h,
							handleUpdateField: _,
							handleRankToggle: (e, n, r) => {
								let i = `system.skills.${r}.${e}.rank`, a = f.skills?.[r]?.[e]?.rank || 0, o = f.skills?.[r]?.[e]?.career || !1, s = n < a ? n : n + 1;
								if (t({
									fieldPath: i,
									value: s,
									isRankToggle: !0
								}), s < a) {
									let e = 0;
									for (let t = s + 1; t <= a; t++) e += ke(t, o);
									t({
										fieldPath: "system.experience.availableXp",
										value: (f.experience?.availableXp || 0) + e
									});
								}
							},
							handleOpenRoller: (e, t, r, i) => {
								let a = i || r;
								n({
									skillName: e.name,
									skillPath: `${a}.${t}`,
									proficiencyDice: e.proficiencyDice,
									abilityDice: e.abilityDice
								});
							},
							handleOpenWeaponRoller: (e) => {
								n(e);
							},
							handleAddSkill: (e, t, n) => {
								r({
									category: e,
									skillKey: t,
									skillData: n
								});
							},
							handleRemoveSkill: (e, t) => {
								i({ fieldPath: `system.skills.${e}.${t}` });
							},
							skillsWithDice: g,
							characteristicNames: d
						}),
						l === "biography" && /* @__PURE__ */ (0, D.jsx)(_t, {
							actor: e,
							onUpdateField: _,
							onEditImage: a
						}),
						l === "talents" && /* @__PURE__ */ (0, D.jsx)(Ke, {
							talents: f.talents || [],
							availableXp: f.experience?.availableXp || 0,
							onUpdateField: _
						})
					]
				})
			]
		})
	});
}
// src/components/ErrorBoundary.tsx
var ic = class extends C.Component {
	constructor(e) {
		super(e), this.state = {
			hasError: !1,
			error: null
		};
	}
	static getDerivedStateFromError(e) {
		return {
			hasError: !0,
			error: e
		};
	}
	componentDidCatch(e) {
		console.error("CharacterSheet render error:", e);
	}
	render() {
		return this.state.hasError ? /* @__PURE__ */ (0, D.jsxs)("div", { children: ["Error rendering character sheet: ", this.state.error?.message] }) : this.props.children;
	}
};
// src/utils/careerUtils.ts
function ac(e, t, n) {
	let r = t.system.careerSkills || [], i = { "system.career": t.name }, a = e.skills || {};
	return Object.keys(a).forEach((e) => {
		typeof a[e] == "object" && a[e] !== null && Object.keys(a[e]).forEach((t) => {
			let o = a[e][t];
			if (typeof o != "object" || !o) return;
			let s = o.name;
			r.includes(s) && (i[`system.skills.${e}.${t}.career`] = !0), n.includes(s) && (i[`system.skills.${e}.${t}.rank`] = o.rank + 1);
		});
	}), i["system.chosenCareerSkills"] = n, i;
}
function oc(e, t) {
	let n = {
		"system.career": "",
		"system.chosenCareerSkills": []
	}, r = e.skills || {}, i = e.chosenCareerSkills || [], a = t?.system.careerSkills || [];
	return Object.keys(r).forEach((e) => {
		typeof r[e] == "object" && r[e] !== null && Object.keys(r[e]).forEach((t) => {
			let o = r[e][t], s = o.name;
			a.includes(s) && (n[`system.skills.${e}.${t}.career`] = !1), i.includes(s) && (n[`system.skills.${e}.${t}.rank`] = o.rank - 1 || 0);
		});
	}), n;
}
// src/utils/archetypeUtils.ts
function sc(e, t, n) {
	let r = t.system, i = { "system.species": t.name }, a = r.characteristics;
	a && Object.entries(a).forEach(([e, t]) => {
		i[`system.characteristics.${e}`] = t;
	});
	let o = a?.brawn;
	o !== void 0 && (i["system.soakValue"] = o);
	let s = r.woundThresholdBase, c = r.strainThresholdBase;
	s !== void 0 && (i["system.wounds.threshold"] = s), c !== void 0 && (i["system.strain.threshold"] = c);
	let l = r.startingExperience;
	l !== void 0 && (i["system.experience.availableXp"] = l, i["system.experience.totalXp"] = l);
	let u = r.startingSkills;
	if (u) {
		let t = u.skills || [], r = u.ranksEach || 1, a = n || t, o = e.skills || {};
		Object.keys(o).forEach((e) => {
			typeof o[e] == "object" && o[e] !== null && Object.keys(o[e]).forEach((t) => {
				let n = o[e][t];
				if (typeof n != "object" || !n) return;
				let s = n.name;
				a.includes(s) && (i[`system.skills.${e}.${t}.rank`] = r);
			});
		}), i["system.chosenArchetypeSkills"] = a;
	}
	let d = r.ability;
	return d && d.name && (i["system.biography.archetypeAbilities"] = `${d.name}: ${d.description || ""}`.trim()), i;
}
function cc(e, t) {
	let n = t?.system.startingExperience, r = e.chosenArchetypeSkills, i = t?.system.startingSkills?.ranksEach || 1, a = e.skills || {}, o = t?.system.characteristics?.brawn, s = (e.soakValue || 0) - (o || 0), c = {
		"system.species": "",
		"system.biography.archetypeAbilities": "",
		"system.chosenArchetypeSkills": [],
		"system.experience.availableXp": (e.experience?.availableXp || 0) - (n || 0),
		"system.experience.totalXp": (e.experience?.totalXp || 0) - (n || 0),
		"system.wounds.threshold": 0,
		"system.strain.threshold": 0,
		"system.characteristics.brawn": 2,
		"system.characteristics.agility": 2,
		"system.characteristics.intellect": 2,
		"system.characteristics.cunning": 2,
		"system.characteristics.willpower": 2,
		"system.characteristics.presence": 2,
		"system.soakValue": s < 0 ? 0 : s
	};
	return Object.keys(a).forEach((e) => {
		typeof a[e] == "object" && a[e] !== null && Object.keys(a[e]).forEach((t) => {
			let n = a[e][t], o = n.name;
			r?.includes(o) && (c[`system.skills.${e}.${t}.rank`] = n.rank - i || 0);
		});
	}), c;
}
// src/js/sheets/character-sheet.ts
var lc = class extends foundry.applications.sheets.ActorSheetV2 {
	static DEFAULT_OPTIONS = {
		classes: [
			"genesys",
			"sheet",
			"actor",
			"player"
		],
		window: { resizable: !0 },
		form: {
			submitOnChange: !1,
			closeOnSubmit: !1
		}
	};
	reactRoot = null;
	get title() {
		return `${this.actor.name} - Character`;
	}
	async _renderHTML() {
		return null;
	}
	_replaceHTML(e, t) {
		if (!this.reactRoot) {
			let e = document.createElement("div");
			e.className = "genesys-character-sheet", t.replaceChildren(e), this.reactRoot = (0, w.createRoot)(e);
		}
		this.reactRoot.render(C.createElement(ic, null, C.createElement(rc, {
			actor: this.actor,
			onUpdateField: this.handleUpdateField.bind(this),
			onOpenRoller: this.handleOpenRoller.bind(this),
			onAddSkill: this.handleAddSkill.bind(this),
			onRemoveSkill: this.handleRemoveSkill.bind(this),
			onEditImage: this.handleEditImage,
			onRemoveCareer: this.handleRemoveCareer.bind(this),
			onRemoveArchetype: this.handleRemoveArchetype.bind(this),
			onRollDiceClick: this.handleRollDiceClick.bind(this)
		})));
	}
	_onClose(e) {
		this.reactRoot?.unmount(), this.reactRoot = null, super._onClose(e);
	}
	handleUpdateField(e) {
		let { fieldPath: t, value: n, isRankToggle: r } = e, i = this.actor.system, a = {};
		if (r) {
			let e = t.split("."), r = 0;
			if (e.length === 5) {
				let [, , t, n] = e;
				r = i.skills?.[t]?.[n]?.rank || 0;
			}
			let o = r === n ? Math.max(0, n - 1) : n;
			if (o > r) {
				let [, , e, n] = t.split("."), s = i.skills?.[e]?.[n], c = s?.career || !1, l = Ae(r, o, c), u = i.experience?.availableXp || 0, d = i.experience?.totalXp || 0;
				if (u >= l) a[t] = o, a["system.experience.availableXp"] = u - l, a["system.experience.totalXp"] = d - l;
				else {
					console.warn(`Character Sheet | Not enough XP to increase ${s?.name} to rank ${o}. Required: ${l}, Available: ${u}`);
					return;
				}
			} else a[t] = o;
		} else if (t === "weapons" || t.startsWith("weapons.")) {
			if (t === "weapons") a["system.weapons"] = n;
			else {
				let e = t.split("."), r = parseInt(e[1], 10);
				if (!isNaN(r)) {
					let t = [...i.weapons || []];
					if (e.length === 2) t[r] = n;
					else if (e.length > 2) {
						let i = e[2];
						t[r] = {
							...t[r],
							[i]: n
						};
					}
					a["system.weapons"] = t;
				}
			}
		} else if (t === "talents" || t.startsWith("talents.")) {
			if (t === "talents") a["system.talents"] = n;
			else {
				let e = t.split("."), r = parseInt(e[1], 10);
				if (!isNaN(r)) {
					let t = [...i.talents || []], o = t.length;
					if (e.length === 2) {
						if (t[r] = n, r >= o && n.tier) {
							let e = 5 * n.tier, t = i.experience?.availableXp || 0, r = i.experience?.totalXp || 0;
							if (t >= e) a["system.experience.availableXp"] = t - e, a["system.experience.totalXp"] = r - e;
							else {
								console.warn(`Character Sheet | Not enough XP to purchase talent. Required: ${e}, Available: ${t}`);
								return;
							}
						}
					} else if (e.length > 2) {
						let i = e[2];
						t[r] = {
							...t[r],
							[i]: n
						};
					}
					a["system.talents"] = t;
				}
			}
		} else if (t.startsWith("system.characteristics.")) {
			let e = t.split(".")[2], r = n;
			if (r > (i.characteristics?.[e] || 0)) {
				let n = Oe(r), o = i.experience?.availableXp || 0, s = i.experience?.totalXp || 0;
				if (o >= n) a[t] = r, a["system.experience.availableXp"] = o - n, a["system.experience.totalXp"] = s - n;
				else {
					console.warn(`Character Sheet | Not enough XP to increase ${e} to ${r}. Required: ${n}, Available: ${o}`);
					return;
				}
			} else a[t] = r;
		} else a[t] = n, t === "system.biography.illustration" && (a.img = n);
		this.actor.update(a);
	}
	handleOpenRoller(e) {
		e.weaponName ? new we(e.weaponName, e.skillName, e.proficiencyDice, e.abilityDice, e.damageFormula, e.brawn, e.critThreshold).render(!0) : new A(e.skillName, e.abilityDice, e.proficiencyDice).render(!0);
	}
	handleAddSkill(e) {
		let { category: t, skillKey: n, skillData: r } = e, i = `system.skills.${t}.${n}`;
		this.actor.update({ [i]: r });
	}
	handleRemoveSkill(e) {
		let { fieldPath: t } = e;
		this.actor.update({ [t]: null }).catch((e) => {
			console.error("Character Sheet | skill removal update failed:", e);
		});
	}
	handleEditImage = async (e) => {
		let t = this.actor._source, n = foundry.utils.getProperty(t, e);
		await new foundry.applications.apps.FilePicker.implementation({
			current: typeof n == "string" ? n : void 0,
			type: "image",
			callback: (t) => {
				let n = { [e]: t };
				e === "system.biography.illustration" && (n.img = t), this.actor.update(n);
			},
			position: {
				top: this.position.top + 40,
				left: this.position.left + 10
			},
			document: this.actor
		}).browse();
	};
	async handleApplyCareer(e) {
		let t = e.system.careerSkills || [];
		if (t.length === 0) {
			ui.notifications?.warn("This career has no skills available to select.");
			return;
		}
		let n = t.map((e) => `<option value="${e}">${e}</option>`).join(""), r = Math.min(4, t.length), i = await foundry.applications.api.DialogV2.wait({
			window: { title: "Select Career Skills" },
			content: `
        <div style="padding: 12px;">
          <p>Select ${r} skills for your career (${e.name}):</p>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px;">
            ${Array.from({ length: r }).map((e, t) => `<div>
                <label for="skill-${t}" style="display: block; margin-bottom: 4px;">Skill ${t + 1}:</label>
                <select id="skill-${t}" name="skill-${t}" style="width: 100%; padding: 6px; border-radius: 3px; border: 1px solid #505050; background-color: #2a2a2a; color: #fff;">
                  <option value="">-- Select --</option>
                  ${n}
                </select>
              </div>`).join("")}
          </div>
        </div>
      `,
			buttons: [{
				action: "apply",
				label: "Apply Career",
				icon: "fa-solid fa-check",
				default: !0,
				callback: (e, t) => {
					let n = t.form;
					if (!n) return null;
					let i = Array.from({ length: r }).map((e, t) => {
						let r = n.elements.namedItem(`skill-${t}`);
						return r instanceof HTMLSelectElement ? r.value : null;
					}).filter((e) => e !== null && e.length > 0);
					return i.length === r ? new Set(i).size === r ? i : (ui.notifications?.error("Please select different skills for each slot."), !1) : (ui.notifications?.error(`Please select ${r} different skills.`), !1);
				}
			}, {
				action: "cancel",
				label: "Cancel",
				icon: "fa-solid fa-times"
			}],
			rejectClose: !1
		});
		if (Array.isArray(i)) {
			let t = ac(this.actor.system, e, i);
			await this.actor.update(t), ui.notifications?.info(`Career "${e.name}" applied successfully!`);
		}
	}
	async handleRemoveCareer() {
		let e = this.actor.system.career || "Career", t = await foundry.applications.api.DialogV2.confirm({
			window: { title: "Remove Career" },
			content: `<p>Are you sure you want to remove your ${e}?</p>`
		}), n = this.actor.items?.find((e) => e.type === "career");
		if (t) {
			let e = oc(this.actor.system, n);
			await this.actor.deleteEmbeddedDocuments("Item", [n?.id || ""]), await this.actor.update(e), ui.notifications?.info("Career removed.");
		}
	}
	async handleApplyArchetype(e) {
		let t = e.system.startingSkills, n = t?.skills || [], r = t?.skillOptions || [], i = t?.ranksEach || 1, a = t?.chooseFromNonCareerSkills || 0;
		if (r.length > 0) {
			let t = r.map((e) => `<option value="${e}">${e}</option>`).join(""), n = await foundry.applications.api.DialogV2.wait({
				window: { title: "Select Archetype Skill" },
				content: `
          <div style="padding: 12px;">
            <p>Select a skill to gain ${i} rank(s) in:</p>
            <div style="margin-top: 12px;">
              <label for="skill-select" style="display: block; margin-bottom: 8px;">Skill:</label>
              <select id="skill-select" name="skill" style="width: 100%; padding: 6px; border-radius: 3px; border: 1px solid #505050; background-color: #2a2a2a; color: #fff;">
                <option value="">-- Select a skill --</option>
                ${t}
              </select>
            </div>
          </div>
        `,
				buttons: [{
					action: "apply",
					label: "Apply Archetype",
					icon: "fa-solid fa-check",
					default: !0,
					callback: (e, t) => {
						let n = t.form;
						if (!n) return null;
						let r = n.elements.namedItem("skill"), i = r instanceof HTMLSelectElement ? r.value : null;
						return !i || i.length === 0 ? (ui.notifications?.error("Please select a skill."), !1) : [i];
					}
				}, {
					action: "cancel",
					label: "Cancel",
					icon: "fa-solid fa-times"
				}],
				rejectClose: !1
			});
			if (Array.isArray(n)) {
				let t = sc(this.actor.system, e, n);
				await this.actor.update(t), ui.notifications?.info(`Archetype "${e.name}" applied successfully!`);
			}
		} else if (e.name === "Average Human" && a > 0) {
			let t = this.actor.system, n = [], r = t.skills || {};
			if (Object.entries(r).forEach(([e, t]) => {
				typeof t == "object" && t && Object.entries(t).forEach(([e, t]) => {
					if (typeof t == "object" && t && !t.career) {
						let e = t.name;
						e && n.push(e);
					}
				});
			}), n.length === 0) {
				ui.notifications?.warn("No non-career skills available to select.");
				return;
			}
			let i = n.map((e) => `<option value="${e}">${e}</option>`).join(""), o = await foundry.applications.api.DialogV2.wait({
				window: { title: "Select Starting Skills" },
				content: `
          <div style="padding: 12px;">
            <p>Select ${a} non-career skill(s) to gain a rank in:</p>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px;">
              ${Array.from({ length: a }).map((e, t) => `
              <div>
                <label for="skill-${t}" style="display: block; margin-bottom: 4px;">Skill ${t + 1}:</label>
                <select id="skill-${t}" name="skill-${t}" style="width: 100%; padding: 6px; border-radius: 3px; border: 1px solid #505050; background-color: #2a2a2a; color: #fff;">
                  <option value="">-- Select --</option>
                  ${i}
                </select>
              </div>
              `).join("")}
            </div>
          </div>
        `,
				buttons: [{
					action: "apply",
					label: "Apply Archetype",
					icon: "fa-solid fa-check",
					default: !0,
					callback: (e, t) => {
						let n = t.form;
						if (!n) return null;
						let r = Array.from({ length: a }).map((e, t) => {
							let r = n.elements.namedItem(`skill-${t}`);
							return r instanceof HTMLSelectElement ? r.value : null;
						}).filter((e) => e !== null && e.length > 0);
						return r.length === a ? new Set(r).size === a ? r : (ui.notifications?.error("Please select different skills for each slot."), !1) : (ui.notifications?.error(`Please select ${a} different skills.`), !1);
					}
				}, {
					action: "cancel",
					label: "Cancel",
					icon: "fa-solid fa-times"
				}],
				rejectClose: !1
			});
			if (Array.isArray(o)) {
				let t = sc(this.actor.system, e, o);
				await this.actor.update(t), ui.notifications?.info(`Archetype "${e.name}" applied successfully!`);
			}
		} else if (n.length > 0) {
			let t = sc(this.actor.system, e);
			await this.actor.update(t), ui.notifications?.info(`Archetype "${e.name}" applied successfully!`);
		} else {
			let t = sc(this.actor.system, e);
			await this.actor.update(t), ui.notifications?.info(`Archetype "${e.name}" applied successfully!`);
		}
	}
	async handleRemoveArchetype() {
		let e = this.actor.system.species || "Archetype", t = await foundry.applications.api.DialogV2.confirm({
			window: { title: "Remove Archetype" },
			content: `<p>Are you sure you want to remove your ${e}?</p>`
		}), n = this.actor.items?.find((e) => e.type === "archetype");
		if (t) {
			let e = cc(this.actor.system, n);
			await this.actor.deleteEmbeddedDocuments("Item", [n?.id || ""]), await this.actor.update(e), ui.notifications?.info("Archetype removed.");
		}
	}
	async handleRollDiceClick() {
		new A("Custom", 0, 0, !0).render(!0);
	}
	async _onDrop(e) {
		let t = e.dataTransfer?.getData("text/plain");
		if (t) try {
			let e = JSON.parse(t);
			if (e.type === "Item" && e.uuid) {
				let t = await fromUuid(e.uuid);
				if (t && t.type === "career") return await this.handleApplyCareer(t), await this.actor.createEmbeddedDocuments("Item", [t.toObject()]), !0;
				if (t && t.type === "archetype") return await this.handleApplyArchetype(t), await this.actor.createEmbeddedDocuments("Item", [t.toObject()]), !0;
			}
		} catch (e) {
			console.error("Character Sheet | Drop error:", e);
		}
		return await super._onDrop(e);
	}
}, uc = {
	careerSheet: "_careerSheet_18ms9_1",
	section: "_section_18ms9_13",
	label: "_label_18ms9_17",
	textarea: "_textarea_18ms9_28",
	grid: "_grid_18ms9_46",
	characteristicsGrid: "_characteristicsGrid_18ms9_53",
	characteristic: "_characteristic_18ms9_53",
	numberInput: "_numberInput_18ms9_77"
};
// src/components/career/CareerSheet.tsx
function dc({ item: e }) {
	let t = e.system;
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: uc.careerSheet,
		children: [
			/* @__PURE__ */ (0, D.jsx)("h2", { children: e.name }),
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: uc.section,
				children: [/* @__PURE__ */ (0, D.jsx)("label", {
					className: uc.label,
					children: /* @__PURE__ */ (0, D.jsx)("strong", { children: "Description:" })
				}), /* @__PURE__ */ (0, D.jsx)("p", {
					className: uc.textarea,
					children: t.description || ""
				})]
			}),
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: uc.section,
				children: [/* @__PURE__ */ (0, D.jsx)("label", {
					className: uc.label,
					children: /* @__PURE__ */ (0, D.jsx)("strong", { children: "Career Skills: (choose four)" })
				}), /* @__PURE__ */ (0, D.jsx)("p", {
					className: uc.textarea,
					children: (t.careerSkills || []).join(", ")
				})]
			})
		]
	});
}
// src/js/sheets/career-sheet.tsx
var fc = class extends foundry.applications.sheets.ItemSheetV2 {
	static DEFAULT_OPTIONS = {
		classes: [
			"genesys",
			"sheet",
			"item",
			"career"
		],
		position: {
			width: 800,
			height: "auto"
		},
		window: { resizable: !0 },
		form: {
			submitOnChange: !1,
			closeOnSubmit: !1
		}
	};
	reactRoot = null;
	get title() {
		return `${this.item.name} - Career`;
	}
	async _renderHTML() {
		return null;
	}
	_replaceHTML(e, t) {
		if (!this.reactRoot) {
			let e = document.createElement("div");
			e.className = "genesys-career-sheet", t.replaceChildren(e), this.reactRoot = (0, w.createRoot)(e);
		}
		this.reactRoot.render(C.createElement(ic, null, C.createElement(dc, { item: this.item })));
	}
	_onClose(e) {
		this.reactRoot?.unmount(), this.reactRoot = null, super._onClose(e);
	}
}, U = {
	archetypeSheet: "_archetypeSheet_1joqz_1",
	section: "_section_1joqz_13",
	label: "_label_1joqz_17",
	textarea: "_textarea_1joqz_28",
	abilityName: "_abilityName_1joqz_41"
};
// src/components/archetype/ArchetypeSheet.tsx
function pc({ item: e }) {
	let t = e.system, n = t.startingSkills, r = n.skills, i = n.skillOptions;
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: U.archetypeSheet,
		children: [
			/* @__PURE__ */ (0, D.jsx)("h2", { children: e.name }),
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: U.section,
				children: [/* @__PURE__ */ (0, D.jsx)("label", {
					className: U.label,
					children: /* @__PURE__ */ (0, D.jsx)("strong", { children: "Description:" })
				}), /* @__PURE__ */ (0, D.jsx)("p", {
					className: U.textarea,
					children: String(t.description || "")
				})]
			}),
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: U.section,
				children: [/* @__PURE__ */ (0, D.jsx)("label", {
					className: U.label,
					children: /* @__PURE__ */ (0, D.jsx)("strong", { children: "Characteristics:" })
				}), /* @__PURE__ */ (0, D.jsx)("p", {
					className: U.textarea,
					children: Object.entries(t.characteristics || {}).map(([e, t]) => `${e.charAt(0).toUpperCase() + e.slice(1)}: ${t}`).join(", ")
				})]
			}),
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: U.section,
				children: [/* @__PURE__ */ (0, D.jsx)("label", {
					className: U.label,
					children: /* @__PURE__ */ (0, D.jsx)("strong", { children: "Wound Threshold:" })
				}), /* @__PURE__ */ (0, D.jsx)("p", {
					className: U.textarea,
					children: String(t.woundThresholdBase || 0)
				})]
			}),
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: U.section,
				children: [/* @__PURE__ */ (0, D.jsx)("label", {
					className: U.label,
					children: /* @__PURE__ */ (0, D.jsx)("strong", { children: "Strain Threshold:" })
				}), /* @__PURE__ */ (0, D.jsx)("p", {
					className: U.textarea,
					children: String(t.strainThresholdBase || 0)
				})]
			}),
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: U.section,
				children: [/* @__PURE__ */ (0, D.jsx)("label", {
					className: U.label,
					children: /* @__PURE__ */ (0, D.jsx)("strong", { children: "Starting Experience:" })
				}), /* @__PURE__ */ (0, D.jsx)("p", {
					className: U.textarea,
					children: String(t.startingExperience || 0)
				})]
			}),
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: U.section,
				children: [
					/* @__PURE__ */ (0, D.jsx)("label", {
						className: U.label,
						children: /* @__PURE__ */ (0, D.jsx)("strong", { children: "Starting Skills:" })
					}),
					/* @__PURE__ */ (0, D.jsx)("p", { children: String(t.startingSkills?.description || "") }),
					r.length > 0 && /* @__PURE__ */ (0, D.jsx)("p", {
						className: U.textarea,
						children: (r || []).join(", ")
					}),
					i.length > 0 && /* @__PURE__ */ (0, D.jsx)("p", {
						className: U.textarea,
						children: (i || []).join(", ")
					})
				]
			}),
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: U.section,
				children: [/* @__PURE__ */ (0, D.jsx)("label", {
					className: U.label,
					children: /* @__PURE__ */ (0, D.jsx)("strong", { children: "Ability:" })
				}), /* @__PURE__ */ (0, D.jsxs)("p", {
					className: U.textarea,
					children: [
						/* @__PURE__ */ (0, D.jsx)("span", {
							className: U.abilityName,
							children: t.ability.name
						}),
						/* @__PURE__ */ (0, D.jsx)("br", {}),
						t.ability.description
					]
				})]
			})
		]
	});
}
// src/js/sheets/archetype-sheet.tsx
var mc = class extends foundry.applications.sheets.ItemSheetV2 {
	static DEFAULT_OPTIONS = {
		classes: [
			"genesys",
			"sheet",
			"item",
			"archetype"
		],
		position: {
			width: 800,
			height: "auto"
		},
		window: { resizable: !0 },
		form: {
			submitOnChange: !1,
			closeOnSubmit: !1
		}
	};
	reactRoot = null;
	get title() {
		return `${this.item.name} - Archetype`;
	}
	async _renderHTML() {
		return null;
	}
	_replaceHTML(e, t) {
		if (!this.reactRoot) {
			let e = document.createElement("div");
			e.className = "genesys-archetype-sheet", t.replaceChildren(e), this.reactRoot = (0, w.createRoot)(e);
		}
		this.reactRoot.render(C.createElement(ic, null, C.createElement(pc, { item: this.item })));
	}
	_onClose(e) {
		this.reactRoot?.unmount(), this.reactRoot = null, super._onClose(e);
	}
}, hc = {
	"genesys-character-sheet": "_genesys-character-sheet_10ha8_80",
	"sheet-body": "_sheet-body_10ha8_80",
	"header-row": "_header-row_10ha8_80",
	"stats-row": "_stats-row_10ha8_80",
	"characteristics-grid": "_characteristics-grid_10ha8_80",
	"skill-table": "_skill-table_10ha8_80",
	"skill-row": "_skill-row_10ha8_80",
	"skill-rank-box": "_skill-rank-box_10ha8_80",
	die: "_die_10ha8_80",
	genesys: "_genesys_10ha8_7",
	actor: "_actor_10ha8_80",
	minimized: "_minimized_10ha8_80",
	minimizing: "_minimizing_10ha8_80",
	maximizing: "_maximizing_10ha8_80",
	"dice-roller-dialog": "_dice-roller-dialog_10ha8_80",
	"weapon-roller-dialog": "_weapon-roller-dialog_10ha8_80",
	application: "_application_10ha8_80",
	"window-content": "_window-content_10ha8_80",
	damaged: "_damaged_10ha8_80",
	"damaged-pulse": "_damaged-pulse_10ha8_80",
	genesysVehicleSheet: "_genesysVehicleSheet_10ha8_7",
	twoColumnSection: "_twoColumnSection_10ha8_27",
	aboutPanel: "_aboutPanel_10ha8_47",
	aboutPanelBody: "_aboutPanelBody_10ha8_53",
	descriptionSection: "_descriptionSection_10ha8_67",
	descriptionInput: "_descriptionInput_10ha8_75"
}, gc = {
	"genesys-character-sheet": "_genesys-character-sheet_a323t_102",
	"sheet-body": "_sheet-body_a323t_102",
	"header-row": "_header-row_a323t_102",
	"stats-row": "_stats-row_a323t_102",
	"characteristics-grid": "_characteristics-grid_a323t_102",
	"skill-table": "_skill-table_a323t_102",
	"skill-row": "_skill-row_a323t_102",
	"skill-rank-box": "_skill-rank-box_a323t_102",
	die: "_die_a323t_102",
	genesys: "_genesys_a323t_102",
	actor: "_actor_a323t_102",
	minimized: "_minimized_a323t_102",
	minimizing: "_minimizing_a323t_102",
	maximizing: "_maximizing_a323t_102",
	"dice-roller-dialog": "_dice-roller-dialog_a323t_102",
	"weapon-roller-dialog": "_weapon-roller-dialog_a323t_102",
	application: "_application_a323t_102",
	"window-content": "_window-content_a323t_102",
	damaged: "_damaged_a323t_102",
	"damaged-pulse": "_damaged-pulse_a323t_102",
	row: "_row_a323t_5",
	fieldColumn: "_fieldColumn_a323t_19",
	numberContainer: "_numberContainer_a323t_41",
	diceContainer: "_diceContainer_a323t_53",
	diceDisplay: "_diceDisplay_a323t_71",
	boost: "_boost_a323t_89",
	setback: "_setback_a323t_95"
}, _c = ({ actor: e, onUpdateField: t }) => {
	let { handling: n, maxSpeed: r } = e.system.general, { navigation: i } = e.system.components, a = (n) => {
		let r = e.system.general?.[n] ?? 0;
		t({
			fieldPath: `system.general.${n}`,
			value: r + 1
		});
	}, o = (n) => {
		let r = e.system.general?.[n] || 0;
		t({
			fieldPath: `system.general.${n}`,
			value: r - 1
		});
	}, s = (t, n) => !((e.system.general?.[t] || 0) >= n), c = (t, n) => !((e.system.general?.[t] || 0) <= n), l = i ? n - 3 : n, u = " j ".repeat(Math.abs(l));
	return /* @__PURE__ */ (0, D.jsxs)(Qe, {
		title: "General",
		bodyClassName: gc.row,
		children: [
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: gc.fieldColumn,
				children: [/* @__PURE__ */ (0, D.jsx)(M, {
					label: "Handling",
					name: "handling",
					hint: "Enter the vehicle's handling",
					className: (0, T.default)({ [gc.damaged]: i }),
					children: /* @__PURE__ */ (0, D.jsxs)("div", {
						className: gc.numberContainer,
						children: [
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => o("handling"),
								disabled: !c("handling", -4),
								children: "▼"
							}),
							/* @__PURE__ */ (0, D.jsx)(Ds, {
								value: l,
								onCommit: (e) => t({
									fieldPath: "system.general.handling",
									value: e
								}),
								placeholder: "Enter handling",
								permissionToEdit: E.Owner,
								min: -4,
								max: 4,
								readOnly: i
							}),
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => a("handling"),
								disabled: !s("handling", 4),
								children: "▲"
							})
						]
					})
				}), u.length > 0 && /* @__PURE__ */ (0, D.jsxs)("p", {
					className: gc.diceContainer,
					children: [/* @__PURE__ */ (0, D.jsx)("span", {
						className: (0, T.default)(gc.diceDisplay, {
							[gc.boost]: l > 0,
							[gc.setback]: l < 0
						}),
						children: u
					}), "Add to piloting checks"]
				})]
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: (0, T.default)(gc.fieldColumn, {
					[gc.boost]: e.system.general?.maxSpeed && e.system.general?.maxSpeed > 0,
					[gc.setback]: e.system.general?.maxSpeed && e.system.general?.maxSpeed < 0
				}),
				children: /* @__PURE__ */ (0, D.jsx)(M, {
					label: "Max speed",
					name: "maxSpeed",
					hint: "Enter the vehicle's max speed",
					children: /* @__PURE__ */ (0, D.jsxs)("div", {
						className: gc.numberContainer,
						children: [
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => o("maxSpeed"),
								disabled: !c("maxSpeed", 0),
								children: "▼"
							}),
							/* @__PURE__ */ (0, D.jsx)(Ds, {
								value: r,
								onCommit: (e) => t({
									fieldPath: "system.general.maxSpeed",
									value: e
								}),
								placeholder: "Enter max speed",
								permissionToEdit: E.Owner,
								min: 0
							}),
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => a("maxSpeed"),
								disabled: !s("maxSpeed", 999),
								children: "▲"
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: (0, T.default)(gc.fieldColumn, {
					[gc.boost]: e.system.general?.silhouette && e.system.general?.silhouette > 0,
					[gc.setback]: e.system.general?.silhouette && e.system.general?.silhouette < 0
				}),
				children: /* @__PURE__ */ (0, D.jsx)(M, {
					label: "Silhouette",
					name: "silhouette",
					hint: "Enter the vehicle's silhouette",
					children: /* @__PURE__ */ (0, D.jsxs)("div", {
						className: gc.numberContainer,
						children: [
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => o("silhouette"),
								disabled: !c("silhouette", 0),
								children: "▼"
							}),
							/* @__PURE__ */ (0, D.jsx)(Ds, {
								value: e.system.general?.silhouette,
								onCommit: (e) => t({
									fieldPath: "system.general.silhouette",
									value: e
								}),
								placeholder: "Enter silhouette",
								permissionToEdit: E.Owner,
								min: 0
							}),
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => a("silhouette"),
								disabled: !s("silhouette", 999),
								children: "▲"
							})
						]
					})
				})
			})
		]
	});
}, vc = {
	"genesys-character-sheet": "_genesys-character-sheet_avwbt_96",
	"sheet-body": "_sheet-body_avwbt_96",
	"header-row": "_header-row_avwbt_96",
	"stats-row": "_stats-row_avwbt_96",
	"characteristics-grid": "_characteristics-grid_avwbt_96",
	"skill-table": "_skill-table_avwbt_96",
	"skill-row": "_skill-row_avwbt_96",
	"skill-rank-box": "_skill-rank-box_avwbt_96",
	die: "_die_avwbt_96",
	genesys: "_genesys_avwbt_96",
	actor: "_actor_avwbt_96",
	minimized: "_minimized_avwbt_96",
	minimizing: "_minimizing_avwbt_96",
	maximizing: "_maximizing_avwbt_96",
	"dice-roller-dialog": "_dice-roller-dialog_avwbt_96",
	"weapon-roller-dialog": "_weapon-roller-dialog_avwbt_96",
	application: "_application_avwbt_96",
	"window-content": "_window-content_avwbt_96",
	damaged: "_damaged_avwbt_96",
	"damaged-pulse": "_damaged-pulse_avwbt_96",
	row: "_row_avwbt_5",
	fieldColumn: "_fieldColumn_avwbt_19",
	numberContainer: "_numberContainer_avwbt_41",
	diceContainer: "_diceContainer_avwbt_53",
	diceDisplay: "_diceDisplay_avwbt_71",
	setback: "_setback_avwbt_89"
}, yc = ({ actor: e, onUpdateField: t }) => {
	let { defense: n, armor: r, hullTraumaThreshold: i, systemStrainThreshold: a } = e.system.defense || {}, { defenses: o, hull: s } = e.system.components, c = (n) => {
		let r = e.system.defense?.[n] ?? 0;
		t({
			fieldPath: `system.defense.${n}`,
			value: r + 1
		});
	}, l = (n) => {
		let r = e.system.defense?.[n] || 0;
		t({
			fieldPath: `system.defense.${n}`,
			value: r - 1
		});
	}, u = (t, n) => !((e.system.defense?.[t] || 0) >= n), d = (t, n) => !((e.system.defense?.[t] || 0) <= n), f = o ? 0 : n, p = " j ".repeat(Math.abs(f ?? 0)), m = s ? 0 : r;
	return /* @__PURE__ */ (0, D.jsxs)(Qe, {
		title: "Defense",
		bodyClassName: vc.row,
		children: [
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: vc.fieldColumn,
				children: [/* @__PURE__ */ (0, D.jsx)(M, {
					label: "Defense",
					name: "defense",
					hint: "Enter the vehicle's defense",
					className: (0, T.default)({ [vc.damaged]: o }),
					children: /* @__PURE__ */ (0, D.jsxs)("div", {
						className: vc.numberContainer,
						children: [
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => l("defense"),
								disabled: !d("defense", 0),
								children: "▼"
							}),
							/* @__PURE__ */ (0, D.jsx)(Ds, {
								value: f,
								onCommit: (e) => t({
									fieldPath: "system.defense.defense",
									value: e
								}),
								placeholder: "Enter defense",
								permissionToEdit: E.Owner,
								min: 0,
								max: 999
							}),
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => c("defense"),
								disabled: !u("defense", 999),
								children: "▲"
							})
						]
					})
				}), p.length > 0 && /* @__PURE__ */ (0, D.jsxs)("p", {
					className: vc.diceContainer,
					children: [/* @__PURE__ */ (0, D.jsx)("span", {
						className: (0, T.default)(vc.diceDisplay, { [vc.setback]: f > 0 }),
						children: p
					}), "Opponent adds to attacks against this vehicle"]
				})]
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: (0, T.default)(vc.fieldColumn),
				children: /* @__PURE__ */ (0, D.jsx)(M, {
					label: "Armor",
					name: "armor",
					hint: "Enter the vehicle's armor",
					className: (0, T.default)({ [vc.damaged]: s }),
					children: /* @__PURE__ */ (0, D.jsxs)("div", {
						className: vc.numberContainer,
						children: [
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => l("armor"),
								disabled: !d("armor", 0),
								children: "▼"
							}),
							/* @__PURE__ */ (0, D.jsx)(Ds, {
								value: m,
								onCommit: (e) => t({
									fieldPath: "system.defense.armor",
									value: e
								}),
								placeholder: "Enter armor",
								permissionToEdit: E.Owner,
								min: 0
							}),
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => c("armor"),
								disabled: !u("armor", 999),
								children: "▲"
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: (0, T.default)(vc.fieldColumn),
				children: /* @__PURE__ */ (0, D.jsx)(M, {
					label: "Hull trauma threshold",
					name: "hullTraumaThreshold",
					hint: "Enter the vehicle's hull trauma threshold",
					children: /* @__PURE__ */ (0, D.jsxs)("div", {
						className: vc.numberContainer,
						children: [
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => l("hullTraumaThreshold"),
								disabled: !d("hullTraumaThreshold", 0),
								children: "▼"
							}),
							/* @__PURE__ */ (0, D.jsx)(Ds, {
								value: i,
								onCommit: (e) => t({
									fieldPath: "system.defense.hullTraumaThreshold",
									value: e
								}),
								placeholder: "Enter hull trauma threshold",
								permissionToEdit: E.Owner,
								min: 0
							}),
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => c("hullTraumaThreshold"),
								disabled: !u("hullTraumaThreshold", 999),
								children: "▲"
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: (0, T.default)(vc.fieldColumn),
				children: /* @__PURE__ */ (0, D.jsx)(M, {
					label: "System strain threshold",
					name: "systemStrainThreshold",
					hint: "Enter the vehicle's system strain threshold",
					children: /* @__PURE__ */ (0, D.jsxs)("div", {
						className: vc.numberContainer,
						children: [
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => l("systemStrainThreshold"),
								disabled: !d("systemStrainThreshold", 0),
								children: "▼"
							}),
							/* @__PURE__ */ (0, D.jsx)(Ds, {
								value: a,
								onCommit: (e) => t({
									fieldPath: "system.defense.systemStrainThreshold",
									value: e
								}),
								placeholder: "Enter system strain threshold",
								permissionToEdit: E.Owner,
								min: 0
							}),
							/* @__PURE__ */ (0, D.jsx)(O, {
								square: !0,
								onClick: () => c("systemStrainThreshold"),
								disabled: !u("systemStrainThreshold", 999),
								children: "▲"
							})
						]
					})
				})
			})
		]
	});
}, bc = {
	"genesys-character-sheet": "_genesys-character-sheet_qpnfy_60",
	"sheet-body": "_sheet-body_qpnfy_60",
	"header-row": "_header-row_qpnfy_60",
	"stats-row": "_stats-row_qpnfy_60",
	"characteristics-grid": "_characteristics-grid_qpnfy_60",
	"skill-table": "_skill-table_qpnfy_60",
	"skill-row": "_skill-row_qpnfy_60",
	"skill-rank-box": "_skill-rank-box_qpnfy_60",
	die: "_die_qpnfy_60",
	genesys: "_genesys_qpnfy_60",
	actor: "_actor_qpnfy_60",
	minimized: "_minimized_qpnfy_60",
	minimizing: "_minimizing_qpnfy_60",
	maximizing: "_maximizing_qpnfy_60",
	"dice-roller-dialog": "_dice-roller-dialog_qpnfy_60",
	"weapon-roller-dialog": "_weapon-roller-dialog_qpnfy_60",
	application: "_application_qpnfy_60",
	"window-content": "_window-content_qpnfy_60",
	damaged: "_damaged_qpnfy_60",
	"damaged-pulse": "_damaged-pulse_qpnfy_60",
	weaponList: "_weaponList_qpnfy_5",
	weaponListHeader: "_weaponListHeader_qpnfy_17",
	weaponField: "_weaponField_qpnfy_27",
	weaponSkill: "_weaponSkill_qpnfy_47",
	attackButton: "_attackButton_qpnfy_55"
}, xc = ({ actor: e, onUpdateField: t }) => {
	let { weapons: n } = e.system.offense || { weapons: [] }, { weapons: r } = e.system.components, i = n?.length || 0;
	return /* @__PURE__ */ (0, D.jsxs)(Qe, {
		title: "Weapons",
		className: (0, T.default)({ [bc.damaged]: r }),
		bodyClassName: bc.weaponList,
		actions: /* @__PURE__ */ (0, D.jsxs)(D.Fragment, { children: [/* @__PURE__ */ (0, D.jsx)(O, {
			square: !0,
			size: "sm",
			name: "addWeapon",
			title: "Add weapon",
			onClick: () => t({
				fieldPath: `system.offense.weapons.${i}`,
				value: {
					name: `Weapon ${i + 1}`,
					damage: "",
					crit: "",
					range: "",
					fireArc: "",
					special: ""
				}
			}),
			children: "+"
		}), /* @__PURE__ */ (0, D.jsx)(O, {
			square: !0,
			size: "sm",
			name: "removeWeapon",
			title: "Remove last weapon",
			onClick: () => t({
				fieldPath: "system.offense.weapons",
				value: n?.slice(0, -1)
			}),
			disabled: i === 0,
			children: "-"
		})] }),
		children: [
			/* @__PURE__ */ (0, D.jsx)("h3", {
				className: bc.weaponListHeader,
				children: "Weapon"
			}),
			/* @__PURE__ */ (0, D.jsx)("h3", {
				className: bc.weaponListHeader,
				children: "Damage"
			}),
			/* @__PURE__ */ (0, D.jsx)("h3", {
				className: bc.weaponListHeader,
				children: "Crit"
			}),
			/* @__PURE__ */ (0, D.jsx)("h3", {
				className: bc.weaponListHeader,
				children: "Range"
			}),
			/* @__PURE__ */ (0, D.jsx)("h3", {
				className: bc.weaponListHeader,
				children: "Fire Arc"
			}),
			/* @__PURE__ */ (0, D.jsx)("h3", {
				className: bc.weaponListHeader,
				children: "Special"
			}),
			(n ?? []).map((e, n) => /* @__PURE__ */ (0, D.jsxs)(D.Fragment, { children: [
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: bc.weaponField,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						"aria-label": "Weapon name",
						value: e.name || "",
						onChange: (e) => t({
							fieldPath: `system.offense.weapons.${n}.name`,
							value: e
						}),
						onCommit: (e) => t({
							fieldPath: `system.offense.weapons.${n}.name`,
							value: e
						}),
						placeholder: "Weapon name"
					})
				}),
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: bc.weaponField,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						"aria-label": "Damage",
						value: e.damage || "",
						normalize: Ys,
						onChange: (e) => t({
							fieldPath: `system.offense.weapons.${n}.damage`,
							value: e
						}),
						onCommit: (e) => t({
							fieldPath: `system.offense.weapons.${n}.damage`,
							value: e
						}),
						placeholder: "5 or +3"
					})
				}),
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: bc.weaponField,
					children: /* @__PURE__ */ (0, D.jsx)(Ds, {
						"aria-label": "Crit",
						value: Xs(e.crit || ""),
						min: 0,
						allowEmpty: !0,
						onCommit: (e) => t({
							fieldPath: `system.offense.weapons.${n}.crit`,
							value: e === null ? "" : String(e)
						})
					})
				}),
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: bc.weaponField,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						"aria-label": "Range",
						value: e.range || "",
						onChange: (e) => t({
							fieldPath: `system.offense.weapons.${n}.range`,
							value: e
						}),
						onCommit: (e) => t({
							fieldPath: `system.offense.weapons.${n}.range`,
							value: e
						})
					})
				}),
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: bc.weaponField,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						"aria-label": "Fire arc",
						value: e.fireArc || "",
						onChange: (e) => t({
							fieldPath: `system.offense.weapons.${n}.fireArc`,
							value: e
						}),
						onCommit: (e) => t({
							fieldPath: `system.offense.weapons.${n}.fireArc`,
							value: e
						})
					})
				}),
				/* @__PURE__ */ (0, D.jsx)("div", {
					className: bc.weaponField,
					children: /* @__PURE__ */ (0, D.jsx)(qe, {
						"aria-label": "Special",
						value: e.special || "",
						onChange: (e) => t({
							fieldPath: `system.offense.weapons.${n}.special`,
							value: e
						}),
						onCommit: (e) => t({
							fieldPath: `system.offense.weapons.${n}.special`,
							value: e
						})
					})
				})
			] }, n))
		]
	});
}, Sc = {
	componentsPanel: "_componentsPanel_15d3q_1",
	componentGroup: "_componentGroup_15d3q_15",
	field: "_field_15d3q_27"
}, Cc = ({ components: e, onChange: t }) => {
	let { brakes: n, defenses: r, hull: i, navigation: a, propulsion: o, weapons: s } = e;
	return /* @__PURE__ */ (0, D.jsxs)(Qe, {
		title: "Damaged Components",
		bodyClassName: Sc.componentsPanel,
		children: [/* @__PURE__ */ (0, D.jsxs)("div", {
			className: Sc.componentGroup,
			children: [
				/* @__PURE__ */ (0, D.jsx)(M, {
					label: "Brakes",
					className: Sc.field,
					children: /* @__PURE__ */ (0, D.jsx)("input", {
						type: "checkbox",
						checked: n,
						readOnly: !t,
						onChange: (e) => t?.("brakes", e.target.checked)
					})
				}),
				/* @__PURE__ */ (0, D.jsx)(M, {
					label: "Defenses",
					className: Sc.field,
					children: /* @__PURE__ */ (0, D.jsx)("input", {
						type: "checkbox",
						checked: r,
						readOnly: !t,
						onChange: (e) => t?.("defenses", e.target.checked)
					})
				}),
				/* @__PURE__ */ (0, D.jsx)(M, {
					label: "Hull",
					className: Sc.field,
					children: /* @__PURE__ */ (0, D.jsx)("input", {
						type: "checkbox",
						checked: i,
						readOnly: !t,
						onChange: (e) => t?.("hull", e.target.checked)
					})
				})
			]
		}), /* @__PURE__ */ (0, D.jsxs)("div", {
			className: Sc.componentGroup,
			children: [
				/* @__PURE__ */ (0, D.jsx)(M, {
					label: "Navigation",
					className: Sc.field,
					children: /* @__PURE__ */ (0, D.jsx)("input", {
						type: "checkbox",
						checked: a,
						readOnly: !t,
						onChange: (e) => t?.("navigation", e.target.checked)
					})
				}),
				/* @__PURE__ */ (0, D.jsx)(M, {
					label: "Propulsion",
					className: Sc.field,
					children: /* @__PURE__ */ (0, D.jsx)("input", {
						type: "checkbox",
						checked: o,
						readOnly: !t,
						onChange: (e) => t?.("propulsion", e.target.checked)
					})
				}),
				/* @__PURE__ */ (0, D.jsx)(M, {
					label: "Weapons",
					className: Sc.field,
					children: /* @__PURE__ */ (0, D.jsx)("input", {
						type: "checkbox",
						checked: s,
						readOnly: !t,
						onChange: (e) => t?.("weapons", e.target.checked)
					})
				})
			]
		})]
	});
}, wc = ({ actor: e, onUpdateField: t, onEditImage: n }) => {
	let r = e.system.components, i = Object.values(r).every((e) => e);
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		className: (0, T.default)(hc.genesysVehicleSheet, { [hc.damaged]: i }),
		children: [
			/* @__PURE__ */ (0, D.jsxs)("div", {
				className: hc.twoColumnSection,
				children: [/* @__PURE__ */ (0, D.jsxs)(Qe, {
					title: "About",
					className: hc.aboutPanel,
					bodyClassName: hc.aboutPanelBody,
					children: [/* @__PURE__ */ (0, D.jsx)(M, {
						label: "Name",
						name: "name",
						hint: "Enter the vehicle's name",
						children: /* @__PURE__ */ (0, D.jsx)(qe, {
							value: e.name,
							onChange: (e) => t({
								fieldPath: "name",
								value: e
							}),
							onCommit: (e) => t({
								fieldPath: "name",
								value: e
							}),
							placeholder: "Enter vehicle name",
							permissionToEdit: E.Owner
						})
					}), /* @__PURE__ */ (0, D.jsx)(M, {
						label: "Description",
						name: "system.description",
						hint: "Enter the vehicle's description",
						className: hc.descriptionSection,
						children: /* @__PURE__ */ (0, D.jsx)($e, {
							value: e.system.description || "",
							onChange: (e) => t({
								fieldPath: "system.description",
								value: e
							}),
							onCommit: (e) => t({
								fieldPath: "system.description",
								value: e
							}),
							placeholder: "Enter vehicle description",
							permissionToEdit: E.Owner,
							className: hc.descriptionInput
						})
					})]
				}), /* @__PURE__ */ (0, D.jsx)(st, {
					fieldPath: "img",
					illustration: e.img || "icons/svg/mystery-man.svg",
					onEditImage: n
				})]
			}),
			/* @__PURE__ */ (0, D.jsx)(_c, {
				actor: e,
				onUpdateField: t
			}),
			/* @__PURE__ */ (0, D.jsx)(yc, {
				actor: e,
				onUpdateField: t
			}),
			/* @__PURE__ */ (0, D.jsx)(xc, {
				actor: e,
				onUpdateField: t
			}),
			/* @__PURE__ */ (0, D.jsx)(Cc, {
				components: e.system.components,
				onChange: (e, n) => t({
					fieldPath: `system.components.${e}`,
					value: n
				})
			})
		]
	});
}, Tc = class extends foundry.applications.sheets.ActorSheetV2 {
	static DEFAULT_OPTIONS = {
		classes: [
			"genesys",
			"sheet",
			"actor",
			"vehicle"
		],
		window: { resizable: !0 },
		form: {
			submitOnChange: !1,
			closeOnSubmit: !1
		}
	};
	reactRoot = null;
	get title() {
		return `${this.actor.name} - Vehicle`;
	}
	async _renderHTML() {
		return null;
	}
	_replaceHTML(e, t) {
		if (!this.reactRoot) {
			let e = document.createElement("div");
			e.className = "genesys-vehicle-sheet", t.replaceChildren(e), this.reactRoot = (0, w.createRoot)(e);
		}
		this.reactRoot.render(C.createElement(ic, null, C.createElement(wc, {
			actor: this.actor,
			onUpdateField: this.handleUpdateField.bind(this),
			onEditImage: this.handleEditImage
		})));
	}
	_onClose(e) {
		this.reactRoot?.unmount(), this.reactRoot = null, super._onClose(e);
	}
	handleUpdateField(e) {
		let { fieldPath: t, value: n } = e, r = {};
		if (t.startsWith("system.offense.weapons")) {
			if (t === "system.offense.weapons") r["system.offense.weapons"] = n;
			else {
				let e = t.split("."), i = parseInt(e[3], 10);
				if (!isNaN(i)) {
					let t = this.actor.system.offense.weapons;
					if (e.length < 5) t[i] = n;
					else {
						let r = e[4];
						t[i] = {
							...t[i],
							[r]: n
						};
					}
					r["system.offense.weapons"] = t;
				}
			}
		} else r[t] = n;
		this.actor.update(r);
	}
	handleEditImage = async (e) => {
		let t = this.actor._source, n = foundry.utils.getProperty(t, e);
		await new foundry.applications.apps.FilePicker.implementation({
			current: typeof n == "string" ? n : void 0,
			type: "image",
			callback: (t) => {
				let n = { [e]: t };
				this.actor.update(n);
			},
			position: {
				top: this.position.top + 40,
				left: this.position.left + 10
			},
			document: this.actor
		}).browse();
	};
}, W = [
	{
		range: "01–05",
		severity: "Easy",
		name: "Minor Nick",
		description: "The target suffers 1 strain."
	},
	{
		range: "06–10",
		severity: "Easy",
		name: "Slowed Down",
		description: "The target can only act during the last allied Initiative slot on their next turn."
	},
	{
		range: "11–15",
		severity: "Easy",
		name: "Sudden Jolt",
		description: "The target drops whatever is in hand."
	},
	{
		range: "16–20",
		severity: "Easy",
		name: "Distracted",
		description: "The target cannot perform a free maneuver during their next turn."
	},
	{
		range: "21–25",
		severity: "Easy",
		name: "Off-Balance",
		description: "Add <span style=\"font-family: Genesys; color: #6c2a84;\">k</span> to the target's next skill check."
	},
	{
		range: "26–30",
		severity: "Easy",
		name: "Discouraging Wound",
		description: "Move one player pool Story Point to the Game Master pool (reverse if NPC)."
	},
	{
		range: "31–35",
		severity: "Easy",
		name: "Stunned",
		description: "The target is staggered until the end of their next turn."
	},
	{
		range: "36–40",
		severity: "Easy",
		name: "Stinger",
		description: "Increase the difficulty of the target's next check by one."
	},
	{
		range: "41–45",
		severity: "Average",
		name: "Bowled Over",
		description: "The target is knocked prone and suffers 1 strain."
	},
	{
		range: "46–50",
		severity: "Average",
		name: "Head Ringer",
		description: "The target increases the difficulty of all Intellect and Cunning checks by one until this Critical Injury is healed."
	},
	{
		range: "51–55",
		severity: "Average",
		name: "Fearsome Wound",
		description: "The target increases the difficulty of all Presence and Willpower checks by one until this Critical Injury is healed."
	},
	{
		range: "56–60",
		severity: "Average",
		name: "Agonizing Wound",
		description: "The target increases the difficulty of all Brawn and Agility checks by one until this Critical Injury is healed."
	},
	{
		range: "61–65",
		severity: "Average",
		name: "Slightly Dazed",
		description: "The target is disoriented until this Critical Injury is healed."
	},
	{
		range: "66–70",
		severity: "Average",
		name: "Scattered Senses",
		description: "The target removes all <span style=\"font-family: Genesys; color: #3b82f6;\">j</span> from skill checks until this Critical Injury is healed."
	},
	{
		range: "71–75",
		severity: "Average",
		name: "Hamstrung",
		description: "The target loses their free maneuver until this Critical Injury is healed."
	},
	{
		range: "76–80",
		severity: "Average",
		name: "Overpowered",
		description: "The target leaves themself open, and the attacker may immediately attempt another attack against them as an incidental, using the exact same pool as the original attack."
	},
	{
		range: "81–85",
		severity: "Average",
		name: "Winded",
		description: "The target cannot voluntarily suffer strain to activate any abilities or gain additional maneuvers until this Critical Injury is healed."
	},
	{
		range: "86–90",
		severity: "Average",
		name: "Compromised",
		description: "Increase difficulty of all skill checks by one until this Critical Injury is healed."
	},
	{
		range: "91–95",
		severity: "Hard",
		name: "At the Brink",
		description: "The target suffers 2 strain each time they perform an action until this Critical Injury is healed."
	},
	{
		range: "96–100",
		severity: "Hard",
		name: "Crippled",
		description: "One of the target's limbs (selected by the GM) is impaired until this Critical Injury is healed. Increase difficulty of all checks that require use of that limb by one."
	},
	{
		range: "101–105",
		severity: "Hard",
		name: "Maimed",
		description: "One of the target's limbs (selected by the GM) is permanently lost. Unless the target has a cybernetic or prosthetic replacement, the target cannot perform actions that would require the use of that limb. All other actions gain <span style=\"font-family: Genesys; color: #3b82f6;\">j</span> until this Critical Injury is healed."
	},
	{
		range: "106–110",
		severity: "Hard",
		name: "Horrific Injury",
		description: "Roll 1d10 to determine which of the target's characteristics is affected: 1–3 for Brawn, 4–6 for Agility, 7 for Intellect, 8 for Cunning, 9 for Presence, 10 for Willpower. Until this Critical Injury is healed, treat that characteristic as one point lower."
	},
	{
		range: "111–115",
		severity: "Hard",
		name: "Temporarily Disabled",
		description: "The target is immobilized until this Critical Injury is healed."
	},
	{
		range: "116–120",
		severity: "Hard",
		name: "Blinded",
		description: "The target can no longer see. Upgrade the difficulty of all checks twice, and upgrade the difficulty of Perception and Vigilance checks three times, until this Critical Injury is healed."
	},
	{
		range: "121–125",
		severity: "Hard",
		name: "Knocked Senseless",
		description: "The target is staggered until this Critical Injury is healed."
	},
	{
		range: "126–130",
		severity: "Daunting",
		name: "Gruesome Injury",
		description: "Roll 1d10 to determine which of the target's characteristics is affected: 1–3 for Brawn, 4–6 for Agility, 7 for Intellect, 8 for Cunning, 9 for Presence, 10 for Willpower. That characteristic is permanently reduced by one, to a minimum of 1."
	},
	{
		range: "131–140",
		severity: "Daunting",
		name: "Bleeding Out",
		description: "Until this Critical Injury is healed, every round, the target suffers 1 wound and 1 strain at the beginning of their turn. For every 5 wounds they suffer beyond their wound threshold, they suffer one additional Critical Injury. Roll on the chart, suffering the injury (if they suffer this result a second time due to this, roll again)."
	},
	{
		range: "141–150",
		severity: "Daunting",
		name: "The End Is Nigh",
		description: "The target dies after the last Initiative slot during the next round unless this Critical Injury is healed."
	},
	{
		range: "151+",
		severity: "—",
		name: "Dead",
		description: "Complete, obliterated death"
	}
];
function Ec(e) {
	let t = {
		Easy: 1,
		Average: 2,
		Hard: 3,
		Daunting: 4,
		"—": 0
	}[e] || 0, n = "";
	for (let e = 0; e < t; e++) n += "<span style=\"font-family: Genesys; font-size: 16px; color: #522381; margin-right: 2px;\">k</span>";
	return n;
}
function Dc(e) {
	return e <= 5 ? W[0] : e <= 10 ? W[1] : e <= 15 ? W[2] : e <= 20 ? W[3] : e <= 25 ? W[4] : e <= 30 ? W[5] : e <= 35 ? W[6] : e <= 40 ? W[7] : e <= 45 ? W[8] : e <= 50 ? W[9] : e <= 55 ? W[10] : e <= 60 ? W[11] : e <= 65 ? W[12] : e <= 70 ? W[13] : e <= 75 ? W[14] : e <= 80 ? W[15] : e <= 85 ? W[16] : e <= 90 ? W[17] : e <= 95 ? W[18] : e <= 100 ? W[19] : e <= 105 ? W[20] : e <= 110 ? W[21] : e <= 115 ? W[22] : e <= 120 ? W[23] : e <= 125 ? W[24] : e <= 130 ? W[25] : e <= 140 ? W[26] : e <= 150 ? W[27] : W[28];
}
console.log("Genesys | Loading system"), Hooks.once("init", () => {
	console.log("Genesys | Initializing"), CONFIG.Actor.dataModels.player = v, CONFIG.Actor.dataModels.vehicle = y, CONFIG.Actor.typeLabels = {
		player: "Character",
		vehicle: "Vehicle"
	}, CONFIG.Item.dataModels.career = b, CONFIG.Item.dataModels.archetype = ee, CONFIG.Item.typeLabels = {
		item: "Item",
		career: "Career",
		archetype: "Archetype"
	};
	let { Actors: e } = foundry.documents.collections;
	e.unregisterSheet("core", foundry.appv1.sheets.ActorSheet), e.registerSheet("blargh-genesys", lc, {
		types: ["player"],
		makeDefault: !0
	}), e.registerSheet("blargh-genesys", Tc, {
		types: ["vehicle"],
		makeDefault: !0
	});
	let { Items: t } = foundry.documents.collections;
	t.registerSheet("blargh-genesys", fc, {
		types: ["career"],
		makeDefault: !0
	}), t.registerSheet("blargh-genesys", mc, {
		types: ["archetype"],
		makeDefault: !0
	}), Object.assign(game.system, { api: Se });
});
var Oc = [
	0,
	10,
	20,
	30,
	40,
	50,
	60,
	70,
	80,
	90,
	100
];
async function kc() {
	let e = Oc.map((e) => `<option value="${e}"${e === 0 ? " selected" : ""}>${e}</option>`).join(""), t = await foundry.applications.api.DialogV2.wait({
		window: { title: "Critical Injury Roll" },
		content: `
      <div style="padding: 12px;">
        <label for="prior-injuries" style="display: block; margin-bottom: 8px;">
          <strong>Prior Critical Injuries on Target:</strong>
        </label>
        <select id="prior-injuries" name="priorInjuries" style="width: 100%; padding: 6px; border-radius: 3px; border: 1px solid #505050;">
          ${e}
        </select>
      </div>
    `,
		buttons: [{
			action: "roll",
			label: "Roll",
			icon: "fa-solid fa-dice-d20",
			default: !0,
			callback: (e, t) => {
				let n = t.form?.elements.namedItem("priorInjuries");
				return n instanceof HTMLSelectElement ? parseInt(n.value || "0", 10) : 0;
			}
		}, {
			action: "cancel",
			label: "Cancel",
			icon: "fa-solid fa-times"
		}],
		rejectClose: !1
	});
	return typeof t == "number" ? t : null;
}
function Ac(e, t) {
	let n = e + t, r = Dc(n);
	return `<div style="padding: 8px; background: #3a3a3a; border-radius: 3px; border: 1px solid #505050; margin-top: 8px;">
    <div style="font-size: 14px; margin-bottom: 8px;">
      <strong style="color: #d4af37;">d100 Roll:</strong> ${e}${t > 0 ? ` + ${t} (prior injuries) = <strong style="color: #d4af37;">${n}</strong>` : ""}
    </div>
    <div style="border-top: 1px solid #505050; padding-top: 8px;">
      <div style="font-size: 13px; margin-bottom: 4px;">
        <strong style="color: #d4af37;">${r.range}</strong> — <strong>${r.severity}</strong> ${Ec(r.severity)}
      </div>
      <div style="font-size: 14px; font-weight: bold; color: #fff; margin-bottom: 4px;">
        ${r.name}
      </div>
      <div style="font-size: 13px; color: #ccc; line-height: 1.4;">
        ${r.description}
      </div>
    </div>
  </div>`;
}
Hooks.on("renderChatMessageHTML", (e, t) => {
	t.querySelectorAll(".d100-crit-roll").forEach((t) => {
		t.addEventListener("click", async () => {
			let n = await kc();
			if (n === null) return;
			let r = Ac(Math.floor(Math.random() * 100) + 1, n);
			e.update({ content: e.content + r }), t.remove();
		});
	});
}), Hooks.once("ready", () => {
	console.log("Genesys | System Ready");
});

//# sourceMappingURL=blargh-genesys.js.map