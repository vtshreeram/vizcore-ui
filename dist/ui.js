import * as e from "react";
import t, { createContext as n, createElement as r, forwardRef as i, useContext as a, useEffect as o, useLayoutEffect as s, useState as c } from "react";
import * as l from "react-dom";
import u from "react-dom";
//#region \0rolldown/runtime.js
var d = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), f = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
//#endregion
//#region node_modules/clsx/dist/clsx.mjs
function p(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") if (Array.isArray(e)) {
		var i = e.length;
		for (t = 0; t < i; t++) e[t] && (n = p(e[t])) && (r && (r += " "), r += n);
	} else for (n in e) e[n] && (r && (r += " "), r += n);
	return r;
}
function m() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = p(e)) && (r && (r += " "), r += t);
	return r;
}
//#endregion
//#region node_modules/tailwind-merge/dist/bundle-mjs.mjs
var h = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, g = (e, t) => ({
	classGroupId: e,
	validator: t
}), _ = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), v = "-", y = [], b = "arbitrary..", x = (e) => {
	let t = w(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return C(e);
			let n = e.split(v);
			return S(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? h(i, t) : t : i || y;
			}
			return n[e] || y;
		}
	};
}, S = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = S(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(v) : e.slice(t).join(v), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, C = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? b + r : void 0;
})(), w = (e) => {
	let { theme: t, classGroups: n } = e;
	return T(n, t);
}, T = (e, t) => {
	let n = _();
	for (let r in e) {
		let i = e[r];
		E(i, n, r, t);
	}
	return n;
}, E = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		D(i, t, n, r);
	}
}, D = (e, t, n, r) => {
	if (typeof e == "string") {
		O(e, t, n);
		return;
	}
	if (typeof e == "function") {
		k(e, t, n, r);
		return;
	}
	A(e, t, n, r);
}, O = (e, t, n) => {
	let r = e === "" ? t : j(t, e);
	r.classGroupId = n;
}, k = (e, t, n, r) => {
	if (M(e)) {
		E(e(r), t, n, r);
		return;
	}
	t.validators === null && (t.validators = []), t.validators.push(g(n, e));
}, A = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		E(o, j(t, a), n, r);
	}
}, j = (e, t) => {
	let n = e, r = t.split(v), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = _(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, M = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, N = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, P = "!", F = ":", I = [], L = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), ee = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === F) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (o === "/") {
					a = s;
					continue;
				}
			}
			o === "[" ? n++ : o === "]" ? n-- : o === "(" ? r++ : o === ")" && r--;
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(P) ? (c = s.slice(0, -1), l = !0) : s.startsWith(P) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return L(t, l, c, u);
	};
	if (t) {
		let e = t + F, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : L(I, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, te = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, ne = (e) => ({
	cache: N(e.cacheSize),
	parseClassName: ee(e),
	sortModifiers: te(e),
	postfixLookupClassGroupIds: R(e),
	...x(e)
}), R = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, z = /\s+/, re = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(z), l = "";
	for (let e = c.length - 1; e >= 0; --e) {
		let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
		if (u) {
			l = t + (l.length > 0 ? " " + l : l);
			continue;
		}
		let h = !!m, g;
		if (h) {
			g = r(p.substring(0, m));
			let e = g && o[g] ? r(p) : void 0;
			e && e !== g && (g = e, h = !1);
		} else g = r(p);
		if (!g) {
			if (!h) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			if (g = r(p), !g) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + P : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let b = i(g, h);
		for (let e = 0; e < b.length; ++e) {
			let t = b[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, ie = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = B(n)) && (i && (i += " "), i += r);
	return i;
}, B = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = B(e[r])) && (n && (n += " "), n += t);
	return n;
}, ae = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = ne(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = re(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(ie(...e));
}, oe = [], V = (e) => {
	let t = (t) => t[e] || oe;
	return t.isThemeGetter = !0, t;
}, se = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, H = /^\((?:(\w[\w-]*):)?(.+)\)$/i, ce = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, le = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, ue = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, de = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, fe = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, pe = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, me = (e) => ce.test(e), U = (e) => !!e && !Number.isNaN(Number(e)), he = (e) => !!e && Number.isInteger(Number(e)), ge = (e) => e.endsWith("%") && U(e.slice(0, -1)), _e = (e) => le.test(e), ve = () => !0, ye = (e) => ue.test(e) && !de.test(e), be = () => !1, xe = (e) => fe.test(e), Se = (e) => pe.test(e), Ce = (e) => !W(e) && !G(e), we = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Te = (e) => Be(e, We, be), W = (e) => se.test(e), Ee = (e) => Be(e, Ge, ye), De = (e) => Be(e, Ke, U), Oe = (e) => Be(e, Je, ve), ke = (e) => Be(e, qe, be), Ae = (e) => Be(e, He, be), je = (e) => Be(e, Ue, Se), Me = (e) => Be(e, Ye, xe), G = (e) => H.test(e), Ne = (e) => Ve(e, Ge), Pe = (e) => Ve(e, qe), Fe = (e) => Ve(e, He), Ie = (e) => Ve(e, We), Le = (e) => Ve(e, Ue), Re = (e) => Ve(e, Ye, !0), ze = (e) => Ve(e, Je, !0), Be = (e, t, n) => {
	let r = se.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Ve = (e, t, n = !1) => {
	let r = H.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, He = (e) => e === "position" || e === "percentage", Ue = (e) => e === "image" || e === "url", We = (e) => e === "length" || e === "size" || e === "bg-size", Ge = (e) => e === "length", Ke = (e) => e === "number", qe = (e) => e === "family-name", Je = (e) => e === "number" || e === "weight", Ye = (e) => e === "shadow", Xe = /*#__PURE__*/ ae(() => {
	let e = V("color"), t = V("font"), n = V("text"), r = V("font-weight"), i = V("tracking"), a = V("leading"), o = V("breakpoint"), s = V("container"), c = V("spacing"), l = V("radius"), u = V("shadow"), d = V("inset-shadow"), f = V("text-shadow"), p = V("drop-shadow"), m = V("blur"), h = V("perspective"), g = V("aspect"), _ = V("ease"), v = V("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		G,
		W
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		G,
		W,
		c
	], T = () => [
		me,
		"full",
		"auto",
		...w()
	], E = () => [
		he,
		"none",
		"subgrid",
		G,
		W
	], D = () => [
		"auto",
		{ span: [
			"full",
			he,
			G,
			W
		] },
		he,
		G,
		W
	], O = () => [
		he,
		"auto",
		G,
		W
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		G,
		W
	], A = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], j = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], M = () => ["auto", ...w()], N = () => [
		me,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], P = () => [
		me,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], F = () => [
		me,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], I = () => [
		e,
		G,
		W
	], L = () => [
		...b(),
		Fe,
		Ae,
		{ position: [G, W] }
	], ee = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], te = () => [
		"auto",
		"cover",
		"contain",
		Ie,
		Te,
		{ size: [G, W] }
	], ne = () => [
		ge,
		Ne,
		Ee
	], R = () => [
		"",
		"none",
		"full",
		l,
		G,
		W
	], z = () => [
		"",
		U,
		Ne,
		Ee
	], re = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ie = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], B = () => [
		U,
		ge,
		Fe,
		Ae
	], ae = () => [
		"",
		"none",
		m,
		G,
		W
	], oe = () => [
		"none",
		U,
		G,
		W
	], se = () => [
		"none",
		U,
		G,
		W
	], H = () => [
		U,
		G,
		W
	], ce = () => [
		me,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [_e],
			breakpoint: [_e],
			color: [ve],
			container: [_e],
			"drop-shadow": [_e],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Ce],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [_e],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [_e],
			shadow: [_e],
			spacing: ["px", U],
			text: [_e],
			"text-shadow": [_e],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				me,
				W,
				G,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				G,
				W
			] }],
			"container-named": [we],
			columns: [{ columns: [
				U,
				W,
				G,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				he,
				"auto",
				G,
				W
			] }],
			basis: [{ basis: [
				me,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				U,
				me,
				"auto",
				"initial",
				"none",
				W
			] }],
			grow: [{ grow: [
				"",
				U,
				G,
				W
			] }],
			shrink: [{ shrink: [
				"",
				U,
				G,
				W
			] }],
			order: [{ order: [
				he,
				"first",
				"last",
				"none",
				G,
				W
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...A(), "normal"] }],
			"justify-items": [{ "justify-items": [...j(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...j()] }],
			"align-content": [{ content: ["normal", ...A()] }],
			"align-items": [{ items: [...j(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...j(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": A() }],
			"place-items": [{ "place-items": [...j(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...j()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: M() }],
			mx: [{ mx: M() }],
			my: [{ my: M() }],
			ms: [{ ms: M() }],
			me: [{ me: M() }],
			mbs: [{ mbs: M() }],
			mbe: [{ mbe: M() }],
			mt: [{ mt: M() }],
			mr: [{ mr: M() }],
			mb: [{ mb: M() }],
			ml: [{ ml: M() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: N() }],
			"inline-size": [{ inline: ["auto", ...P()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...P()] }],
			"max-inline-size": [{ "max-inline": ["none", ...P()] }],
			"block-size": [{ block: ["auto", ...F()] }],
			"min-block-size": [{ "min-block": ["auto", ...F()] }],
			"max-block-size": [{ "max-block": ["none", ...F()] }],
			w: [{ w: [
				s,
				"screen",
				...N()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...N()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...N()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...N()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...N()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Ne,
				Ee
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				ze,
				Oe
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				ge,
				W
			] }],
			"font-family": [{ font: [
				Pe,
				ke,
				t
			] }],
			"font-features": [{ "font-features": [W] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				G,
				W
			] }],
			"line-clamp": [{ "line-clamp": [
				U,
				"none",
				G,
				De
			] }],
			leading: [{ leading: [a, ...w()] }],
			"list-image": [{ "list-image": [
				"none",
				G,
				W
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				G,
				W
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: I() }],
			"text-color": [{ text: I() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...re(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				U,
				"from-font",
				"auto",
				G,
				Ee
			] }],
			"text-decoration-color": [{ decoration: I() }],
			"underline-offset": [{ "underline-offset": [
				U,
				"auto",
				G,
				W
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				he,
				G,
				W
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				G,
				W
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				G,
				W
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: L() }],
			"bg-repeat": [{ bg: ee() }],
			"bg-size": [{ bg: te() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						he,
						G,
						W
					],
					radial: [
						"",
						G,
						W
					],
					conic: [
						he,
						G,
						W
					]
				},
				Le,
				je
			] }],
			"bg-color": [{ bg: I() }],
			"gradient-from-pos": [{ from: ne() }],
			"gradient-via-pos": [{ via: ne() }],
			"gradient-to-pos": [{ to: ne() }],
			"gradient-from": [{ from: I() }],
			"gradient-via": [{ via: I() }],
			"gradient-to": [{ to: I() }],
			rounded: [{ rounded: R() }],
			"rounded-s": [{ "rounded-s": R() }],
			"rounded-e": [{ "rounded-e": R() }],
			"rounded-t": [{ "rounded-t": R() }],
			"rounded-r": [{ "rounded-r": R() }],
			"rounded-b": [{ "rounded-b": R() }],
			"rounded-l": [{ "rounded-l": R() }],
			"rounded-ss": [{ "rounded-ss": R() }],
			"rounded-se": [{ "rounded-se": R() }],
			"rounded-ee": [{ "rounded-ee": R() }],
			"rounded-es": [{ "rounded-es": R() }],
			"rounded-tl": [{ "rounded-tl": R() }],
			"rounded-tr": [{ "rounded-tr": R() }],
			"rounded-br": [{ "rounded-br": R() }],
			"rounded-bl": [{ "rounded-bl": R() }],
			"border-w": [{ border: z() }],
			"border-w-x": [{ "border-x": z() }],
			"border-w-y": [{ "border-y": z() }],
			"border-w-s": [{ "border-s": z() }],
			"border-w-e": [{ "border-e": z() }],
			"border-w-bs": [{ "border-bs": z() }],
			"border-w-be": [{ "border-be": z() }],
			"border-w-t": [{ "border-t": z() }],
			"border-w-r": [{ "border-r": z() }],
			"border-w-b": [{ "border-b": z() }],
			"border-w-l": [{ "border-l": z() }],
			"divide-x": [{ "divide-x": z() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": z() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...re(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...re(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: I() }],
			"border-color-x": [{ "border-x": I() }],
			"border-color-y": [{ "border-y": I() }],
			"border-color-s": [{ "border-s": I() }],
			"border-color-e": [{ "border-e": I() }],
			"border-color-bs": [{ "border-bs": I() }],
			"border-color-be": [{ "border-be": I() }],
			"border-color-t": [{ "border-t": I() }],
			"border-color-r": [{ "border-r": I() }],
			"border-color-b": [{ "border-b": I() }],
			"border-color-l": [{ "border-l": I() }],
			"divide-color": [{ divide: I() }],
			"outline-style": [{ outline: [
				...re(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				U,
				G,
				W
			] }],
			"outline-w": [{ outline: [
				"",
				U,
				Ne,
				Ee
			] }],
			"outline-color": [{ outline: I() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				Re,
				Me
			] }],
			"shadow-color": [{ shadow: I() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Re,
				Me
			] }],
			"inset-shadow-color": [{ "inset-shadow": I() }],
			"ring-w": [{ ring: z() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: I() }],
			"ring-offset-w": [{ "ring-offset": [U, Ee] }],
			"ring-offset-color": [{ "ring-offset": I() }],
			"inset-ring-w": [{ "inset-ring": z() }],
			"inset-ring-color": [{ "inset-ring": I() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Re,
				Me
			] }],
			"text-shadow-color": [{ "text-shadow": I() }],
			opacity: [{ opacity: [
				U,
				G,
				W
			] }],
			"mix-blend": [{ "mix-blend": [
				...ie(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ie() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [U] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": B() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": B() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": I() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": I() }],
			"mask-image-t-from-pos": [{ "mask-t-from": B() }],
			"mask-image-t-to-pos": [{ "mask-t-to": B() }],
			"mask-image-t-from-color": [{ "mask-t-from": I() }],
			"mask-image-t-to-color": [{ "mask-t-to": I() }],
			"mask-image-r-from-pos": [{ "mask-r-from": B() }],
			"mask-image-r-to-pos": [{ "mask-r-to": B() }],
			"mask-image-r-from-color": [{ "mask-r-from": I() }],
			"mask-image-r-to-color": [{ "mask-r-to": I() }],
			"mask-image-b-from-pos": [{ "mask-b-from": B() }],
			"mask-image-b-to-pos": [{ "mask-b-to": B() }],
			"mask-image-b-from-color": [{ "mask-b-from": I() }],
			"mask-image-b-to-color": [{ "mask-b-to": I() }],
			"mask-image-l-from-pos": [{ "mask-l-from": B() }],
			"mask-image-l-to-pos": [{ "mask-l-to": B() }],
			"mask-image-l-from-color": [{ "mask-l-from": I() }],
			"mask-image-l-to-color": [{ "mask-l-to": I() }],
			"mask-image-x-from-pos": [{ "mask-x-from": B() }],
			"mask-image-x-to-pos": [{ "mask-x-to": B() }],
			"mask-image-x-from-color": [{ "mask-x-from": I() }],
			"mask-image-x-to-color": [{ "mask-x-to": I() }],
			"mask-image-y-from-pos": [{ "mask-y-from": B() }],
			"mask-image-y-to-pos": [{ "mask-y-to": B() }],
			"mask-image-y-from-color": [{ "mask-y-from": I() }],
			"mask-image-y-to-color": [{ "mask-y-to": I() }],
			"mask-image-radial": [{ "mask-radial": [G, W] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": B() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": B() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": I() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": I() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [U] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": B() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": B() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": I() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": I() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: L() }],
			"mask-repeat": [{ mask: ee() }],
			"mask-size": [{ mask: te() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				G,
				W
			] }],
			filter: [{ filter: [
				"",
				"none",
				G,
				W
			] }],
			blur: [{ blur: ae() }],
			brightness: [{ brightness: [
				U,
				G,
				W
			] }],
			contrast: [{ contrast: [
				U,
				G,
				W
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				Re,
				Me
			] }],
			"drop-shadow-color": [{ "drop-shadow": I() }],
			grayscale: [{ grayscale: [
				"",
				U,
				G,
				W
			] }],
			"hue-rotate": [{ "hue-rotate": [
				U,
				G,
				W
			] }],
			invert: [{ invert: [
				"",
				U,
				G,
				W
			] }],
			saturate: [{ saturate: [
				U,
				G,
				W
			] }],
			sepia: [{ sepia: [
				"",
				U,
				G,
				W
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				G,
				W
			] }],
			"backdrop-blur": [{ "backdrop-blur": ae() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				U,
				G,
				W
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				U,
				G,
				W
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				U,
				G,
				W
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				U,
				G,
				W
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				U,
				G,
				W
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				U,
				G,
				W
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				U,
				G,
				W
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				U,
				G,
				W
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				G,
				W
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				U,
				"initial",
				G,
				W
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				G,
				W
			] }],
			delay: [{ delay: [
				U,
				G,
				W
			] }],
			animate: [{ animate: [
				"none",
				v,
				G,
				W
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				G,
				W
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: oe() }],
			"rotate-x": [{ "rotate-x": oe() }],
			"rotate-y": [{ "rotate-y": oe() }],
			"rotate-z": [{ "rotate-z": oe() }],
			scale: [{ scale: se() }],
			"scale-x": [{ "scale-x": se() }],
			"scale-y": [{ "scale-y": se() }],
			"scale-z": [{ "scale-z": se() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: H() }],
			"skew-x": [{ "skew-x": H() }],
			"skew-y": [{ "skew-y": H() }],
			transform: [{ transform: [
				G,
				W,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: ce() }],
			"translate-x": [{ "translate-x": ce() }],
			"translate-y": [{ "translate-y": ce() }],
			"translate-z": [{ "translate-z": ce() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				he,
				G,
				W
			] }],
			accent: [{ accent: I() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: I() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				G,
				W
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": I() }],
			"scrollbar-track-color": [{ "scrollbar-track": I() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				G,
				W
			] }],
			fill: [{ fill: ["none", ...I()] }],
			"stroke-w": [{ stroke: [
				U,
				Ne,
				Ee,
				De
			] }],
			stroke: [{ stroke: ["none", ...I()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": ["right", "left"],
			"inset-y": ["top", "bottom"],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: ["pr", "pl"],
			py: ["pt", "pb"],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: ["mr", "ml"],
			my: ["mt", "mb"],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": ["border-w-r", "border-w-l"],
			"border-w-y": ["border-w-t", "border-w-b"],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": ["border-color-r", "border-color-l"],
			"border-color-y": ["border-color-t", "border-color-b"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": ["scroll-mr", "scroll-ml"],
			"scroll-my": ["scroll-mt", "scroll-mb"],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": ["scroll-pr", "scroll-pl"],
			"scroll-py": ["scroll-pt", "scroll-pb"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
//#endregion
//#region src/lib/utils.ts
function K(...e) {
	return Xe(m(e));
}
//#endregion
//#region node_modules/@radix-ui/react-compose-refs/dist/index.mjs
function Ze(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
function Qe(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = Ze(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : Ze(e[t], null);
			}
		};
	};
}
function q(...t) {
	return e.useCallback(Qe(...t), t);
}
//#endregion
//#region node_modules/@radix-ui/react-slot/dist/index.mjs
// @__NO_SIDE_EFFECTS__
function $e(t) {
	let n = e.forwardRef((n, r) => {
		let { children: i, ...a } = n, o = null, s = !1, c = [];
		st(i) && typeof dt == "function" && (i = dt(i._payload)), e.Children.forEach(i, (e) => {
			if (at(e)) {
				s = !0;
				let t = e, n = "child" in t.props ? t.props.child : t.props.children;
				st(n) && typeof dt == "function" && (n = dt(n._payload)), o = nt(t, n), c.push(o?.props?.children);
			} else c.push(e);
		}), o ? o = e.cloneElement(o, void 0, c) : !s && e.Children.count(i) === 1 && e.isValidElement(i) && (o = i);
		let l = o ? it(o) : void 0, u = q(r, l);
		if (!o) {
			if (i || i === 0) throw Error(s ? ut(t) : lt(t));
			return i;
		}
		let d = rt(a, o.props ?? {});
		return o.type !== e.Fragment && (d.ref = r ? u : l), e.cloneElement(o, d);
	});
	return n.displayName = `${t}.Slot`, n;
}
var et = /* @__PURE__ */ $e("Slot"), tt = Symbol.for("radix.slottable"), nt = (t, n) => {
	if ("child" in t.props) {
		let n = t.props.child;
		return e.isValidElement(n) ? e.cloneElement(n, void 0, t.props.children(n.props.children)) : null;
	}
	return e.isValidElement(n) ? n : null;
};
function rt(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
function it(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
function at(t) {
	return e.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === tt;
}
var ot = Symbol.for("react.lazy");
function st(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === ot && "_payload" in e && ct(e._payload);
}
function ct(e) {
	return typeof e == "object" && !!e && "then" in e;
}
var lt = (e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, ut = (e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, dt = e.use, ft = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, pt = m, mt = (e, t) => (n) => {
	if (t?.variants == null) return pt(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = ft(t) || ft(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return pt(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
}, ht = /* @__PURE__ */ d(((e) => {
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
})), gt = /* @__PURE__ */ d(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === k ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case v: return "Fragment";
				case b: return "Profiler";
				case y: return "StrictMode";
				case w: return "Suspense";
				case T: return "SuspenseList";
				case O: return "Activity";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case _: return "Portal";
				case S: return e.displayName || "Context";
				case x: return (e._context.displayName || "Context") + ".Consumer";
				case C:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case E: return n = e.displayName || null, n === null ? t(e.type) || "Memo" : n;
				case D:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function n(e) {
			return "" + e;
		}
		function r(e) {
			try {
				n(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var r = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return r.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), n(e);
			}
		}
		function i(e) {
			if (e === v) return "<>";
			if (typeof e == "object" && e && e.$$typeof === D) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			var e = A.A;
			return e === null ? null : e.getOwner();
		}
		function o() {
			return Error("react-stack-top-frame");
		}
		function s(e) {
			if (j.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function c(e, t) {
			function n() {
				P || (P = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function l() {
			var e = t(this.type);
			return F[e] || (F[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function u(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: g,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: l
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function d(e, n, i, o, l, d) {
			var f = n.children;
			if (f !== void 0) if (o) if (M(f)) {
				for (o = 0; o < f.length; o++) p(f[o]);
				Object.freeze && Object.freeze(f);
			} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
			else p(f);
			if (j.call(n, "key")) {
				f = t(e);
				var m = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				o = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", ee[f + o] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", o, f, m, f), ee[f + o] = !0);
			}
			if (f = null, i !== void 0 && (r(i), f = "" + i), s(n) && (r(n.key), f = "" + n.key), "key" in n) for (var h in i = {}, n) h !== "key" && (i[h] = n[h]);
			else i = n;
			return f && c(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), u(e, f, i, a(), l, d);
		}
		function p(e) {
			m(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === D && (e._payload.status === "fulfilled" ? m(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function m(e) {
			return typeof e == "object" && !!e && e.$$typeof === g;
		}
		var h = f("react"), g = Symbol.for("react.transitional.element"), _ = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), y = Symbol.for("react.strict_mode"), b = Symbol.for("react.profiler"), x = Symbol.for("react.consumer"), S = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), T = Symbol.for("react.suspense_list"), E = Symbol.for("react.memo"), D = Symbol.for("react.lazy"), O = Symbol.for("react.activity"), k = Symbol.for("react.client.reference"), A = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = Object.prototype.hasOwnProperty, M = Array.isArray, N = console.createTask ? console.createTask : function() {
			return null;
		};
		h = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var P, F = {}, I = h.react_stack_bottom_frame.bind(h, o)(), L = N(i(o)), ee = {};
		e.Fragment = v, e.jsx = function(e, t, n) {
			var r = 1e4 > A.recentlyCreatedOwnerStacks++;
			return d(e, t, n, !1, r ? Error("react-stack-top-frame") : I, r ? N(i(e)) : L);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > A.recentlyCreatedOwnerStacks++;
			return d(e, t, n, !0, r ? Error("react-stack-top-frame") : I, r ? N(i(e)) : L);
		};
	})();
})), J = (/* @__PURE__ */ d(((e, t) => {
	process.env.NODE_ENV === "production" ? t.exports = ht() : t.exports = gt();
})))(), _t = mt("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring-foreground",
			destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
			outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-10 px-4 py-2",
			sm: "h-9 rounded-md px-3",
			lg: "h-11 rounded-md px-8",
			icon: "h-10 w-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
}), vt = e.forwardRef(({ className: e, variant: t, size: n, asChild: r = !1, ...i }, a) => /* @__PURE__ */ (0, J.jsx)(r ? et : "button", {
	className: K(_t({
		variant: t,
		size: n,
		className: e
	})),
	ref: a,
	...i
}));
vt.displayName = "Button";
//#endregion
//#region src/components/ui/card.tsx
var yt = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("div", {
	ref: n,
	className: K("rounded-[var(--radius)] border bg-card text-card-foreground shadow-sm", e),
	...t
}));
yt.displayName = "Card";
var bt = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("div", {
	ref: n,
	className: K("flex flex-col space-y-1.5 p-6", e),
	...t
}));
bt.displayName = "CardHeader";
var xt = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("div", {
	ref: n,
	className: K("text-2xl font-semibold leading-none tracking-tight", e),
	...t
}));
xt.displayName = "CardTitle";
var St = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("div", {
	ref: n,
	className: K("text-sm text-muted-foreground", e),
	...t
}));
St.displayName = "CardDescription";
var Ct = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("div", {
	ref: n,
	className: K("p-6 pt-0", e),
	...t
}));
Ct.displayName = "CardContent";
var wt = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("div", {
	ref: n,
	className: K("flex items-center p-6 pt-0", e),
	...t
}));
wt.displayName = "CardFooter";
//#endregion
//#region src/components/ui/input.tsx
var Tt = e.forwardRef(({ className: e, type: t, ...n }, r) => /* @__PURE__ */ (0, J.jsx)("input", {
	type: t,
	className: K("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", e),
	ref: r,
	...n
}));
Tt.displayName = "Input";
//#endregion
//#region node_modules/@radix-ui/react-primitive/dist/index.mjs
var Y = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((t, n) => {
	let r = /* @__PURE__ */ $e(`Primitive.${n}`), i = e.forwardRef((e, t) => {
		let { asChild: i, ...a } = e, o = i ? r : n;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ (0, J.jsx)(o, {
			...a,
			ref: t
		});
	});
	return i.displayName = `Primitive.${n}`, {
		...t,
		[n]: i
	};
}, {});
function Et(e, t) {
	e && l.flushSync(() => e.dispatchEvent(t));
}
//#endregion
//#region node_modules/@radix-ui/react-label/dist/index.mjs
var Dt = "Label", Ot = e.forwardRef((e, t) => /* @__PURE__ */ (0, J.jsx)(Y.label, {
	...e,
	ref: t,
	onMouseDown: (t) => {
		t.target.closest("button, input, select, textarea") || (e.onMouseDown?.(t), !t.defaultPrevented && t.detail > 1 && t.preventDefault());
	}
}));
Ot.displayName = Dt;
var kt = Ot, At = mt("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"), jt = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(kt, {
	ref: n,
	className: K(At(), e),
	...t
}));
jt.displayName = kt.displayName;
//#endregion
//#region src/components/ui/badge.tsx
var Mt = mt("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
	variants: { variant: {
		default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
		secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
		destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
		outline: "text-foreground"
	} },
	defaultVariants: { variant: "default" }
});
function Nt({ className: e, variant: t, ...n }) {
	return /* @__PURE__ */ (0, J.jsx)("div", {
		className: K(Mt({ variant: t }), e),
		...n
	});
}
typeof window < "u" && window.document && window.document.createElement;
function X(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
	return function(r) {
		if (e?.(r), n === !1 || !r.defaultPrevented) return t?.(r);
	};
}
//#endregion
//#region node_modules/@radix-ui/react-context/dist/index.mjs
function Pt(t, n) {
	let r = e.createContext(n);
	r.displayName = t + "Context";
	let i = (t) => {
		let { children: n, ...i } = t, a = e.useMemo(() => i, Object.values(i));
		return /* @__PURE__ */ (0, J.jsx)(r.Provider, {
			value: a,
			children: n
		});
	};
	i.displayName = t + "Provider";
	function a(i) {
		let a = e.useContext(r);
		if (a) return a;
		if (n !== void 0) return n;
		throw Error(`\`${i}\` must be used within \`${t}\``);
	}
	return [i, a];
}
function Ft(t, n = []) {
	let r = [];
	function i(n, i) {
		let a = e.createContext(i);
		a.displayName = n + "Context";
		let o = r.length;
		r = [...r, i];
		let s = (n) => {
			let { scope: r, children: i, ...s } = n, c = r?.[t]?.[o] || a, l = e.useMemo(() => s, Object.values(s));
			return /* @__PURE__ */ (0, J.jsx)(c.Provider, {
				value: l,
				children: i
			});
		};
		s.displayName = n + "Provider";
		function c(r, s) {
			let c = s?.[t]?.[o] || a, l = e.useContext(c);
			if (l) return l;
			if (i !== void 0) return i;
			throw Error(`\`${r}\` must be used within \`${n}\``);
		}
		return [s, c];
	}
	let a = () => {
		let n = r.map((t) => e.createContext(t));
		return function(r) {
			let i = r?.[t] || n;
			return e.useMemo(() => ({ [`__scope${t}`]: {
				...r,
				[t]: i
			} }), [r, i]);
		};
	};
	return a.scopeName = t, [i, It(a, ...n)];
}
function It(...t) {
	let n = t[0];
	if (t.length === 1) return n;
	let r = () => {
		let r = t.map((e) => ({
			useScope: e(),
			scopeName: e.scopeName
		}));
		return function(t) {
			let i = r.reduce((e, { useScope: n, scopeName: r }) => {
				let i = n(t)[`__scope${r}`];
				return {
					...e,
					...i
				};
			}, {});
			return e.useMemo(() => ({ [`__scope${n.scopeName}`]: i }), [i]);
		};
	};
	return r.scopeName = n.scopeName, r;
}
//#endregion
//#region node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
var Z = globalThis?.document ? e.useLayoutEffect : () => {}, Lt = e.useId || (() => void 0), Rt = 0;
function zt(t) {
	let [n, r] = e.useState(Lt());
	return Z(() => {
		t || r((e) => e ?? String(Rt++));
	}, [t]), t || (n ? `radix-${n}` : "");
}
//#endregion
//#region node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
var Bt = e.useInsertionEffect || Z;
function Vt({ prop: t, defaultProp: n, onChange: r = () => {}, caller: i }) {
	let [a, o, s] = Ht({
		defaultProp: n,
		onChange: r
	}), c = t !== void 0, l = c ? t : a;
	{
		let n = e.useRef(t !== void 0);
		e.useEffect(() => {
			let e = n.current;
			e !== c && console.warn(`${i} is changing from ${e ? "controlled" : "uncontrolled"} to ${c ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), n.current = c;
		}, [c, i]);
	}
	return [l, e.useCallback((e) => {
		if (c) {
			let n = Ut(e) ? e(t) : e;
			n !== t && s.current?.(n);
		} else o(e);
	}, [
		c,
		t,
		o,
		s
	])];
}
function Ht({ defaultProp: t, onChange: n }) {
	let [r, i] = e.useState(t), a = e.useRef(r), o = e.useRef(n);
	return Bt(() => {
		o.current = n;
	}, [n]), e.useEffect(() => {
		a.current !== r && (o.current?.(r), a.current = r);
	}, [r, a]), [
		r,
		i,
		o
	];
}
function Ut(e) {
	return typeof e == "function";
}
//#endregion
//#region node_modules/@radix-ui/react-use-callback-ref/dist/index.mjs
function Wt(t) {
	let n = e.useRef(t);
	return e.useEffect(() => {
		n.current = t;
	}), e.useMemo(() => ((...e) => n.current?.(...e)), []);
}
//#endregion
//#region node_modules/@radix-ui/react-use-escape-keydown/dist/index.mjs
function Gt(t, n = globalThis?.document) {
	let r = Wt(t);
	e.useEffect(() => {
		let e = (e) => {
			e.key === "Escape" && r(e);
		};
		return n.addEventListener("keydown", e, { capture: !0 }), () => n.removeEventListener("keydown", e, { capture: !0 });
	}, [r, n]);
}
//#endregion
//#region node_modules/@radix-ui/react-dismissable-layer/dist/index.mjs
var Kt = "DismissableLayer", qt = "dismissableLayer.update", Jt = "dismissableLayer.pointerDownOutside", Yt = "dismissableLayer.focusOutside", Xt, Zt = e.createContext({
	layers: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	branches: /* @__PURE__ */ new Set()
}), Qt = e.forwardRef((t, n) => {
	let { disableOutsidePointerEvents: r = !1, onEscapeKeyDown: i, onPointerDownOutside: a, onFocusOutside: o, onInteractOutside: s, onDismiss: c, ...l } = t, u = e.useContext(Zt), [d, f] = e.useState(null), p = d?.ownerDocument ?? globalThis?.document, [, m] = e.useState({}), h = q(n, (e) => f(e)), g = Array.from(u.layers), [_] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1), v = g.indexOf(_), y = d ? g.indexOf(d) : -1, b = u.layersWithOutsidePointerEventsDisabled.size > 0, x = y >= v, S = tn((e) => {
		let t = e.target, n = [...u.branches].some((e) => e.contains(t));
		!x || n || (a?.(e), s?.(e), e.defaultPrevented || c?.());
	}, p), C = nn((e) => {
		let t = e.target;
		[...u.branches].some((e) => e.contains(t)) || (o?.(e), s?.(e), e.defaultPrevented || c?.());
	}, p);
	return Gt((e) => {
		y === u.layers.size - 1 && (i?.(e), !e.defaultPrevented && c && (e.preventDefault(), c()));
	}, p), e.useEffect(() => {
		if (d) return r && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (Xt = p.body.style.pointerEvents, p.body.style.pointerEvents = "none"), u.layersWithOutsidePointerEventsDisabled.add(d)), u.layers.add(d), rn(), () => {
			r && (u.layersWithOutsidePointerEventsDisabled.delete(d), u.layersWithOutsidePointerEventsDisabled.size === 0 && (p.body.style.pointerEvents = Xt));
		};
	}, [
		d,
		p,
		r,
		u
	]), e.useEffect(() => () => {
		d && (u.layers.delete(d), u.layersWithOutsidePointerEventsDisabled.delete(d), rn());
	}, [d, u]), e.useEffect(() => {
		let e = () => m({});
		return document.addEventListener(qt, e), () => document.removeEventListener(qt, e);
	}, []), /* @__PURE__ */ (0, J.jsx)(Y.div, {
		...l,
		ref: h,
		style: {
			pointerEvents: b ? x ? "auto" : "none" : void 0,
			...t.style
		},
		onFocusCapture: X(t.onFocusCapture, C.onFocusCapture),
		onBlurCapture: X(t.onBlurCapture, C.onBlurCapture),
		onPointerDownCapture: X(t.onPointerDownCapture, S.onPointerDownCapture)
	});
});
Qt.displayName = Kt;
var $t = "DismissableLayerBranch", en = e.forwardRef((t, n) => {
	let r = e.useContext(Zt), i = e.useRef(null), a = q(n, i);
	return e.useEffect(() => {
		let e = i.current;
		if (e) return r.branches.add(e), () => {
			r.branches.delete(e);
		};
	}, [r.branches]), /* @__PURE__ */ (0, J.jsx)(Y.div, {
		...t,
		ref: a
	});
});
en.displayName = $t;
function tn(t, n = globalThis?.document) {
	let r = Wt(t), i = e.useRef(!1), a = e.useRef(() => {});
	return e.useEffect(() => {
		let e = (e) => {
			if (e.target && !i.current) {
				let t = function() {
					an(Jt, r, i, { discrete: !0 });
				}, i = { originalEvent: e };
				e.pointerType === "touch" ? (n.removeEventListener("click", a.current), a.current = t, n.addEventListener("click", a.current, { once: !0 })) : t();
			} else n.removeEventListener("click", a.current);
			i.current = !1;
		}, t = window.setTimeout(() => {
			n.addEventListener("pointerdown", e);
		}, 0);
		return () => {
			window.clearTimeout(t), n.removeEventListener("pointerdown", e), n.removeEventListener("click", a.current);
		};
	}, [n, r]), { onPointerDownCapture: () => i.current = !0 };
}
function nn(t, n = globalThis?.document) {
	let r = Wt(t), i = e.useRef(!1);
	return e.useEffect(() => {
		let e = (e) => {
			e.target && !i.current && an(Yt, r, { originalEvent: e }, { discrete: !1 });
		};
		return n.addEventListener("focusin", e), () => n.removeEventListener("focusin", e);
	}, [n, r]), {
		onFocusCapture: () => i.current = !0,
		onBlurCapture: () => i.current = !1
	};
}
function rn() {
	let e = new CustomEvent(qt);
	document.dispatchEvent(e);
}
function an(e, t, n, { discrete: r }) {
	let i = n.originalEvent.target, a = new CustomEvent(e, {
		bubbles: !1,
		cancelable: !0,
		detail: n
	});
	t && i.addEventListener(e, t, { once: !0 }), r ? Et(i, a) : i.dispatchEvent(a);
}
//#endregion
//#region node_modules/@radix-ui/react-focus-scope/dist/index.mjs
var on = "focusScope.autoFocusOnMount", sn = "focusScope.autoFocusOnUnmount", cn = {
	bubbles: !1,
	cancelable: !0
}, ln = "FocusScope", un = e.forwardRef((t, n) => {
	let { loop: r = !1, trapped: i = !1, onMountAutoFocus: a, onUnmountAutoFocus: o, ...s } = t, [c, l] = e.useState(null), u = Wt(a), d = Wt(o), f = e.useRef(null), p = q(n, (e) => l(e)), m = e.useRef({
		paused: !1,
		pause() {
			this.paused = !0;
		},
		resume() {
			this.paused = !1;
		}
	}).current;
	e.useEffect(() => {
		if (i) {
			let e = function(e) {
				if (m.paused || !c) return;
				let t = e.target;
				c.contains(t) ? f.current = t : _n(f.current, { select: !0 });
			}, t = function(e) {
				if (m.paused || !c) return;
				let t = e.relatedTarget;
				t !== null && (c.contains(t) || _n(f.current, { select: !0 }));
			}, n = function(e) {
				if (document.activeElement === document.body) for (let t of e) t.removedNodes.length > 0 && _n(c);
			};
			document.addEventListener("focusin", e), document.addEventListener("focusout", t);
			let r = new MutationObserver(n);
			return c && r.observe(c, {
				childList: !0,
				subtree: !0
			}), () => {
				document.removeEventListener("focusin", e), document.removeEventListener("focusout", t), r.disconnect();
			};
		}
	}, [
		i,
		c,
		m.paused
	]), e.useEffect(() => {
		if (c) {
			vn.add(m);
			let e = document.activeElement;
			if (!c.contains(e)) {
				let t = new CustomEvent(on, cn);
				c.addEventListener(on, u), c.dispatchEvent(t), t.defaultPrevented || (dn(xn(pn(c)), { select: !0 }), document.activeElement === e && _n(c));
			}
			return () => {
				c.removeEventListener(on, u), setTimeout(() => {
					let t = new CustomEvent(sn, cn);
					c.addEventListener(sn, d), c.dispatchEvent(t), t.defaultPrevented || _n(e ?? document.body, { select: !0 }), c.removeEventListener(sn, d), vn.remove(m);
				}, 0);
			};
		}
	}, [
		c,
		u,
		d,
		m
	]);
	let h = e.useCallback((e) => {
		if (!r && !i || m.paused) return;
		let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, n = document.activeElement;
		if (t && n) {
			let t = e.currentTarget, [i, a] = fn(t);
			i && a ? !e.shiftKey && n === a ? (e.preventDefault(), r && _n(i, { select: !0 })) : e.shiftKey && n === i && (e.preventDefault(), r && _n(a, { select: !0 })) : n === t && e.preventDefault();
		}
	}, [
		r,
		i,
		m.paused
	]);
	return /* @__PURE__ */ (0, J.jsx)(Y.div, {
		tabIndex: -1,
		...s,
		ref: p,
		onKeyDown: h
	});
});
un.displayName = ln;
function dn(e, { select: t = !1 } = {}) {
	let n = document.activeElement;
	for (let r of e) if (_n(r, { select: t }), document.activeElement !== n) return;
}
function fn(e) {
	let t = pn(e);
	return [mn(t, e), mn(t.reverse(), e)];
}
function pn(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	for (; n.nextNode();) t.push(n.currentNode);
	return t;
}
function mn(e, t) {
	for (let n of e) if (!hn(n, { upTo: t })) return n;
}
function hn(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
function gn(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
function _n(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = document.activeElement;
		e.focus({ preventScroll: !0 }), e !== n && gn(e) && t && e.select();
	}
}
var vn = yn();
function yn() {
	let e = [];
	return {
		add(t) {
			let n = e[0];
			t !== n && n?.pause(), e = bn(e, t), e.unshift(t);
		},
		remove(t) {
			e = bn(e, t), e[0]?.resume();
		}
	};
}
function bn(e, t) {
	let n = [...e], r = n.indexOf(t);
	return r !== -1 && n.splice(r, 1), n;
}
function xn(e) {
	return e.filter((e) => e.tagName !== "A");
}
//#endregion
//#region node_modules/@radix-ui/react-portal/dist/index.mjs
var Sn = "Portal", Cn = e.forwardRef((t, n) => {
	let { container: r, ...i } = t, [a, o] = e.useState(!1);
	Z(() => o(!0), []);
	let s = r || a && globalThis?.document?.body;
	return s ? l.createPortal(/* @__PURE__ */ (0, J.jsx)(Y.div, {
		...i,
		ref: n
	}), s) : null;
});
Cn.displayName = Sn;
//#endregion
//#region node_modules/@radix-ui/react-presence/dist/index.mjs
function wn(t, n) {
	return e.useReducer((e, t) => n[e][t] ?? e, t);
}
var Tn = (t) => {
	let { present: n, children: r } = t, i = En(n), a = typeof r == "function" ? r({ present: i.isPresent }) : e.Children.only(r), o = On(i.ref, An(a));
	return typeof r == "function" || i.isPresent ? e.cloneElement(a, { ref: o }) : null;
};
Tn.displayName = "Presence";
function En(t) {
	let [n, r] = e.useState(), i = e.useRef(null), a = e.useRef(t), o = e.useRef("none"), [s, c] = wn(t ? "mounted" : "unmounted", {
		mounted: {
			UNMOUNT: "unmounted",
			ANIMATION_OUT: "unmountSuspended"
		},
		unmountSuspended: {
			MOUNT: "mounted",
			ANIMATION_END: "unmounted"
		},
		unmounted: { MOUNT: "mounted" }
	});
	return e.useEffect(() => {
		let e = kn(i.current);
		o.current = s === "mounted" ? e : "none";
	}, [s]), Z(() => {
		let e = i.current, n = a.current;
		if (n !== t) {
			let r = o.current, i = kn(e);
			t ? c("MOUNT") : i === "none" || e?.display === "none" ? c("UNMOUNT") : c(n && r !== i ? "ANIMATION_OUT" : "UNMOUNT"), a.current = t;
		}
	}, [t, c]), Z(() => {
		if (n) {
			let e, t = n.ownerDocument.defaultView ?? window, r = (r) => {
				let o = kn(i.current).includes(CSS.escape(r.animationName));
				if (r.target === n && o && (c("ANIMATION_END"), !a.current)) {
					let r = n.style.animationFillMode;
					n.style.animationFillMode = "forwards", e = t.setTimeout(() => {
						n.style.animationFillMode === "forwards" && (n.style.animationFillMode = r);
					});
				}
			}, s = (e) => {
				e.target === n && (o.current = kn(i.current));
			};
			return n.addEventListener("animationstart", s), n.addEventListener("animationcancel", r), n.addEventListener("animationend", r), () => {
				t.clearTimeout(e), n.removeEventListener("animationstart", s), n.removeEventListener("animationcancel", r), n.removeEventListener("animationend", r);
			};
		} else c("ANIMATION_END");
	}, [n, c]), {
		isPresent: ["mounted", "unmountSuspended"].includes(s),
		ref: e.useCallback((e) => {
			i.current = e ? getComputedStyle(e) : null, r(e);
		}, [])
	};
}
function Dn(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
function On(...t) {
	let n = e.useRef(t);
	return n.current = t, e.useCallback((e) => {
		let t = n.current, r = !1, i = t.map((t) => {
			let n = Dn(t, e);
			return !r && typeof n == "function" && (r = !0), n;
		});
		if (r) return () => {
			for (let e = 0; e < i.length; e++) {
				let n = i[e];
				typeof n == "function" ? n() : Dn(t[e], null);
			}
		};
	}, []);
}
function kn(e) {
	return e?.animationName || "none";
}
function An(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region node_modules/@radix-ui/react-focus-guards/dist/index.mjs
var jn = 0, Mn = null;
function Nn() {
	e.useEffect(() => {
		Mn ||= {
			start: Pn(),
			end: Pn()
		};
		let { start: e, end: t } = Mn;
		return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), jn++, () => {
			jn === 1 && (Mn?.start.remove(), Mn?.end.remove(), Mn = null), jn = Math.max(0, jn - 1);
		};
	}, []);
}
function Pn() {
	let e = document.createElement("span");
	return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
//#endregion
//#region node_modules/tslib/tslib.es6.mjs
var Fn = function() {
	return Fn = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n], t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}, Fn.apply(this, arguments);
};
function In(e, t) {
	var n = {};
	for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
	return n;
}
function Ln(e, t, n) {
	if (n || arguments.length === 2) for (var r = 0, i = t.length, a; r < i; r++) (a || !(r in t)) && (a ||= Array.prototype.slice.call(t, 0, r), a[r] = t[r]);
	return e.concat(a || Array.prototype.slice.call(t));
}
//#endregion
//#region node_modules/react-remove-scroll-bar/dist/es2015/constants.js
var Rn = "right-scroll-bar-position", zn = "width-before-scroll-bar", Bn = "with-scroll-bars-hidden", Vn = "--removed-body-scroll-bar-size";
//#endregion
//#region node_modules/use-callback-ref/dist/es2015/assignRef.js
function Hn(e, t) {
	return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
//#endregion
//#region node_modules/use-callback-ref/dist/es2015/useRef.js
function Un(e, t) {
	var n = c(function() {
		return {
			value: e,
			callback: t,
			facade: {
				get current() {
					return n.value;
				},
				set current(e) {
					var t = n.value;
					t !== e && (n.value = e, n.callback(e, t));
				}
			}
		};
	})[0];
	return n.callback = t, n.facade;
}
//#endregion
//#region node_modules/use-callback-ref/dist/es2015/useMergeRef.js
var Wn = typeof window < "u" ? e.useLayoutEffect : e.useEffect, Gn = /* @__PURE__ */ new WeakMap();
function Kn(e, t) {
	var n = Un(t || null, function(t) {
		return e.forEach(function(e) {
			return Hn(e, t);
		});
	});
	return Wn(function() {
		var t = Gn.get(n);
		if (t) {
			var r = new Set(t), i = new Set(e), a = n.current;
			r.forEach(function(e) {
				i.has(e) || Hn(e, null);
			}), i.forEach(function(e) {
				r.has(e) || Hn(e, a);
			});
		}
		Gn.set(n, e);
	}, [e]), n;
}
//#endregion
//#region node_modules/use-sidecar/dist/es2015/medium.js
function qn(e) {
	return e;
}
function Jn(e, t) {
	t === void 0 && (t = qn);
	var n = [], r = !1;
	return {
		read: function() {
			if (r) throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
			return n.length ? n[n.length - 1] : e;
		},
		useMedium: function(e) {
			var i = t(e, r);
			return n.push(i), function() {
				n = n.filter(function(e) {
					return e !== i;
				});
			};
		},
		assignSyncMedium: function(e) {
			for (r = !0; n.length;) {
				var t = n;
				n = [], t.forEach(e);
			}
			n = {
				push: function(t) {
					return e(t);
				},
				filter: function() {
					return n;
				}
			};
		},
		assignMedium: function(e) {
			r = !0;
			var t = [];
			if (n.length) {
				var i = n;
				n = [], i.forEach(e), t = n;
			}
			var a = function() {
				var n = t;
				t = [], n.forEach(e);
			}, o = function() {
				return Promise.resolve().then(a);
			};
			o(), n = {
				push: function(e) {
					t.push(e), o();
				},
				filter: function(e) {
					return t = t.filter(e), n;
				}
			};
		}
	};
}
function Yn(e) {
	e === void 0 && (e = {});
	var t = Jn(null);
	return t.options = Fn({
		async: !0,
		ssr: !1
	}, e), t;
}
//#endregion
//#region node_modules/use-sidecar/dist/es2015/exports.js
var Xn = function(t) {
	var n = t.sideCar, r = In(t, ["sideCar"]);
	if (!n) throw Error("Sidecar: please provide `sideCar` property to import the right car");
	var i = n.read();
	if (!i) throw Error("Sidecar medium not found");
	return e.createElement(i, Fn({}, r));
};
Xn.isSideCarExport = !0;
function Zn(e, t) {
	return e.useMedium(t), Xn;
}
//#endregion
//#region node_modules/react-remove-scroll/dist/es2015/medium.js
var Qn = Yn(), $n = function() {}, er = e.forwardRef(function(t, n) {
	var r = e.useRef(null), i = e.useState({
		onScrollCapture: $n,
		onWheelCapture: $n,
		onTouchMoveCapture: $n
	}), a = i[0], o = i[1], s = t.forwardProps, c = t.children, l = t.className, u = t.removeScrollBar, d = t.enabled, f = t.shards, p = t.sideCar, m = t.noRelative, h = t.noIsolation, g = t.inert, _ = t.allowPinchZoom, v = t.as, y = v === void 0 ? "div" : v, b = t.gapMode, x = In(t, [
		"forwardProps",
		"children",
		"className",
		"removeScrollBar",
		"enabled",
		"shards",
		"sideCar",
		"noRelative",
		"noIsolation",
		"inert",
		"allowPinchZoom",
		"as",
		"gapMode"
	]), S = p, C = Kn([r, n]), w = Fn(Fn({}, x), a);
	return e.createElement(e.Fragment, null, d && e.createElement(S, {
		sideCar: Qn,
		removeScrollBar: u,
		shards: f,
		noRelative: m,
		noIsolation: h,
		inert: g,
		setCallbacks: o,
		allowPinchZoom: !!_,
		lockRef: r,
		gapMode: b
	}), s ? e.cloneElement(e.Children.only(c), Fn(Fn({}, w), { ref: C })) : e.createElement(y, Fn({}, w, {
		className: l,
		ref: C
	}), c));
});
er.defaultProps = {
	enabled: !0,
	removeScrollBar: !0,
	inert: !1
}, er.classNames = {
	fullWidth: zn,
	zeroRight: Rn
};
//#endregion
//#region node_modules/get-nonce/dist/es2015/index.js
var tr, nr = function() {
	if (tr) return tr;
	if (typeof __webpack_nonce__ < "u") return __webpack_nonce__;
};
//#endregion
//#region node_modules/react-style-singleton/dist/es2015/singleton.js
function rr() {
	if (!document) return null;
	var e = document.createElement("style");
	e.type = "text/css";
	var t = nr();
	return t && e.setAttribute("nonce", t), e;
}
function ir(e, t) {
	e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function ar(e) {
	(document.head || document.getElementsByTagName("head")[0]).appendChild(e);
}
var or = function() {
	var e = 0, t = null;
	return {
		add: function(n) {
			e == 0 && (t = rr()) && (ir(t, n), ar(t)), e++;
		},
		remove: function() {
			e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
		}
	};
}, sr = function() {
	var t = or();
	return function(n, r) {
		e.useEffect(function() {
			return t.add(n), function() {
				t.remove();
			};
		}, [n && r]);
	};
}, cr = function() {
	var e = sr();
	return function(t) {
		var n = t.styles, r = t.dynamic;
		return e(n, r), null;
	};
}, lr = {
	left: 0,
	top: 0,
	right: 0,
	gap: 0
}, ur = function(e) {
	return parseInt(e || "", 10) || 0;
}, dr = function(e) {
	var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], i = t[e === "padding" ? "paddingRight" : "marginRight"];
	return [
		ur(n),
		ur(r),
		ur(i)
	];
}, fr = function(e) {
	if (e === void 0 && (e = "margin"), typeof window > "u") return lr;
	var t = dr(e), n = document.documentElement.clientWidth, r = window.innerWidth;
	return {
		left: t[0],
		top: t[1],
		right: t[2],
		gap: Math.max(0, r - n + t[2] - t[0])
	};
}, pr = cr(), mr = "data-scroll-locked", hr = function(e, t, n, r) {
	var i = e.left, a = e.top, o = e.right, s = e.gap;
	return n === void 0 && (n = "margin"), `
  .${Bn} {
   overflow: hidden ${r};
   padding-right: ${s}px ${r};
  }
  body[${mr}] {
    overflow: hidden ${r};
    overscroll-behavior: contain;
    ${[
		t && `position: relative ${r};`,
		n === "margin" && `
    padding-left: ${i}px;
    padding-top: ${a}px;
    padding-right: ${o}px;
    margin-left:0;
    margin-top:0;
    margin-right: ${s}px ${r};
    `,
		n === "padding" && `padding-right: ${s}px ${r};`
	].filter(Boolean).join("")}
  }
  
  .${Rn} {
    right: ${s}px ${r};
  }
  
  .${zn} {
    margin-right: ${s}px ${r};
  }
  
  .${Rn} .${Rn} {
    right: 0 ${r};
  }
  
  .${zn} .${zn} {
    margin-right: 0 ${r};
  }
  
  body[${mr}] {
    ${Vn}: ${s}px;
  }
`;
}, gr = function() {
	var e = parseInt(document.body.getAttribute("data-scroll-locked") || "0", 10);
	return isFinite(e) ? e : 0;
}, _r = function() {
	e.useEffect(function() {
		return document.body.setAttribute(mr, (gr() + 1).toString()), function() {
			var e = gr() - 1;
			e <= 0 ? document.body.removeAttribute(mr) : document.body.setAttribute(mr, e.toString());
		};
	}, []);
}, vr = function(t) {
	var n = t.noRelative, r = t.noImportant, i = t.gapMode, a = i === void 0 ? "margin" : i;
	_r();
	var o = e.useMemo(function() {
		return fr(a);
	}, [a]);
	return e.createElement(pr, { styles: hr(o, !n, a, r ? "" : "!important") });
}, yr = !1;
if (typeof window < "u") try {
	var br = Object.defineProperty({}, "passive", { get: function() {
		return yr = !0, !0;
	} });
	window.addEventListener("test", br, br), window.removeEventListener("test", br, br);
} catch {
	yr = !1;
}
var xr = yr ? { passive: !1 } : !1, Sr = function(e) {
	return e.tagName === "TEXTAREA";
}, Cr = function(e, t) {
	if (!(e instanceof Element)) return !1;
	var n = window.getComputedStyle(e);
	return n[t] !== "hidden" && !(n.overflowY === n.overflowX && !Sr(e) && n[t] === "visible");
}, wr = function(e) {
	return Cr(e, "overflowY");
}, Tr = function(e) {
	return Cr(e, "overflowX");
}, Er = function(e, t) {
	var n = t.ownerDocument, r = t;
	do {
		if (typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host), kr(e, r)) {
			var i = Ar(e, r);
			if (i[1] > i[2]) return !0;
		}
		r = r.parentNode;
	} while (r && r !== n.body);
	return !1;
}, Dr = function(e) {
	return [
		e.scrollTop,
		e.scrollHeight,
		e.clientHeight
	];
}, Or = function(e) {
	return [
		e.scrollLeft,
		e.scrollWidth,
		e.clientWidth
	];
}, kr = function(e, t) {
	return e === "v" ? wr(t) : Tr(t);
}, Ar = function(e, t) {
	return e === "v" ? Dr(t) : Or(t);
}, jr = function(e, t) {
	return e === "h" && t === "rtl" ? -1 : 1;
}, Mr = function(e, t, n, r, i) {
	var a = jr(e, window.getComputedStyle(t).direction), o = a * r, s = n.target, c = t.contains(s), l = !1, u = o > 0, d = 0, f = 0;
	do {
		if (!s) break;
		var p = Ar(e, s), m = p[0], h = p[1] - p[2] - a * m;
		(m || h) && kr(e, s) && (d += h, f += m);
		var g = s.parentNode;
		s = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
	} while (!c && s !== document.body || c && (t.contains(s) || t === s));
	return (u && (i && Math.abs(d) < 1 || !i && o > d) || !u && (i && Math.abs(f) < 1 || !i && -o > f)) && (l = !0), l;
}, Nr = function(e) {
	return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Pr = function(e) {
	return [e.deltaX, e.deltaY];
}, Fr = function(e) {
	return e && "current" in e ? e.current : e;
}, Ir = function(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}, Lr = function(e) {
	return `
  .block-interactivity-${e} {pointer-events: none;}
  .allow-interactivity-${e} {pointer-events: all;}
`;
}, Rr = 0, zr = [];
function Br(t) {
	var n = e.useRef([]), r = e.useRef([0, 0]), i = e.useRef(), a = e.useState(Rr++)[0], o = e.useState(cr)[0], s = e.useRef(t);
	e.useEffect(function() {
		s.current = t;
	}, [t]), e.useEffect(function() {
		if (t.inert) {
			document.body.classList.add(`block-interactivity-${a}`);
			var e = Ln([t.lockRef.current], (t.shards || []).map(Fr), !0).filter(Boolean);
			return e.forEach(function(e) {
				return e.classList.add(`allow-interactivity-${a}`);
			}), function() {
				document.body.classList.remove(`block-interactivity-${a}`), e.forEach(function(e) {
					return e.classList.remove(`allow-interactivity-${a}`);
				});
			};
		}
	}, [
		t.inert,
		t.lockRef.current,
		t.shards
	]);
	var c = e.useCallback(function(e, t) {
		if ("touches" in e && e.touches.length === 2 || e.type === "wheel" && e.ctrlKey) return !s.current.allowPinchZoom;
		var n = Nr(e), a = r.current, o = "deltaX" in e ? e.deltaX : a[0] - n[0], c = "deltaY" in e ? e.deltaY : a[1] - n[1], l, u = e.target, d = Math.abs(o) > Math.abs(c) ? "h" : "v";
		if ("touches" in e && d === "h" && u.type === "range") return !1;
		var f = window.getSelection(), p = f && f.anchorNode;
		if (p && (p === u || p.contains(u))) return !1;
		var m = Er(d, u);
		if (!m) return !0;
		if (m ? l = d : (l = d === "v" ? "h" : "v", m = Er(d, u)), !m) return !1;
		if (!i.current && "changedTouches" in e && (o || c) && (i.current = l), !l) return !0;
		var h = i.current || l;
		return Mr(h, t, e, h === "h" ? o : c, !0);
	}, []), l = e.useCallback(function(e) {
		var t = e;
		if (!(!zr.length || zr[zr.length - 1] !== o)) {
			var r = "deltaY" in t ? Pr(t) : Nr(t), i = n.current.filter(function(e) {
				return e.name === t.type && (e.target === t.target || t.target === e.shadowParent) && Ir(e.delta, r);
			})[0];
			if (i && i.should) {
				t.cancelable && t.preventDefault();
				return;
			}
			if (!i) {
				var a = (s.current.shards || []).map(Fr).filter(Boolean).filter(function(e) {
					return e.contains(t.target);
				});
				(a.length > 0 ? c(t, a[0]) : !s.current.noIsolation) && t.cancelable && t.preventDefault();
			}
		}
	}, []), u = e.useCallback(function(e, t, r, i) {
		var a = {
			name: e,
			delta: t,
			target: r,
			should: i,
			shadowParent: Vr(r)
		};
		n.current.push(a), setTimeout(function() {
			n.current = n.current.filter(function(e) {
				return e !== a;
			});
		}, 1);
	}, []), d = e.useCallback(function(e) {
		r.current = Nr(e), i.current = void 0;
	}, []), f = e.useCallback(function(e) {
		u(e.type, Pr(e), e.target, c(e, t.lockRef.current));
	}, []), p = e.useCallback(function(e) {
		u(e.type, Nr(e), e.target, c(e, t.lockRef.current));
	}, []);
	e.useEffect(function() {
		return zr.push(o), t.setCallbacks({
			onScrollCapture: f,
			onWheelCapture: f,
			onTouchMoveCapture: p
		}), document.addEventListener("wheel", l, xr), document.addEventListener("touchmove", l, xr), document.addEventListener("touchstart", d, xr), function() {
			zr = zr.filter(function(e) {
				return e !== o;
			}), document.removeEventListener("wheel", l, xr), document.removeEventListener("touchmove", l, xr), document.removeEventListener("touchstart", d, xr);
		};
	}, []);
	var m = t.removeScrollBar, h = t.inert;
	return e.createElement(e.Fragment, null, h ? e.createElement(o, { styles: Lr(a) }) : null, m ? e.createElement(vr, {
		noRelative: t.noRelative,
		gapMode: t.gapMode
	}) : null);
}
function Vr(e) {
	for (var t = null; e !== null;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
	return t;
}
//#endregion
//#region node_modules/react-remove-scroll/dist/es2015/sidecar.js
var Hr = Zn(Qn, Br), Ur = e.forwardRef(function(t, n) {
	return e.createElement(er, Fn({}, t, {
		ref: n,
		sideCar: Hr
	}));
});
Ur.classNames = er.classNames;
//#endregion
//#region node_modules/aria-hidden/dist/es2015/index.js
var Wr = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, Gr = /* @__PURE__ */ new WeakMap(), Kr = /* @__PURE__ */ new WeakMap(), qr = {}, Jr = 0, Yr = function(e) {
	return e && (e.host || Yr(e.parentNode));
}, Xr = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = Yr(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, Zr = function(e, t, n, r) {
	var i = Xr(t, Array.isArray(e) ? e : [e]);
	qr[n] || (qr[n] = /* @__PURE__ */ new WeakMap());
	var a = qr[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		!e || s.has(e) || (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		!e || c.has(e) || Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (Gr.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				Gr.set(e, c), a.set(e, l), o.push(e), c === 1 && i && Kr.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), Jr++, function() {
		o.forEach(function(e) {
			var t = Gr.get(e) - 1, i = a.get(e) - 1;
			Gr.set(e, t), a.set(e, i), t || (Kr.has(e) || e.removeAttribute(r), Kr.delete(e)), i || e.removeAttribute(n);
		}), Jr--, Jr || (Gr = /* @__PURE__ */ new WeakMap(), Gr = /* @__PURE__ */ new WeakMap(), Kr = /* @__PURE__ */ new WeakMap(), qr = {});
	};
}, Qr = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || Wr(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), Zr(r, i, n, "aria-hidden")) : function() {
		return null;
	};
}, $r = "Dialog", [ei, ti] = Ft($r), [ni, ri] = ei($r), ii = (t) => {
	let { __scopeDialog: n, children: r, open: i, defaultOpen: a, onOpenChange: o, modal: s = !0 } = t, c = e.useRef(null), l = e.useRef(null), [u, d] = Vt({
		prop: i,
		defaultProp: a ?? !1,
		onChange: o,
		caller: $r
	});
	return /* @__PURE__ */ (0, J.jsx)(ni, {
		scope: n,
		triggerRef: c,
		contentRef: l,
		contentId: zt(),
		titleId: zt(),
		descriptionId: zt(),
		open: u,
		onOpenChange: d,
		onOpenToggle: e.useCallback(() => d((e) => !e), [d]),
		modal: s,
		children: r
	});
};
ii.displayName = $r;
var ai = "DialogTrigger", oi = e.forwardRef((e, t) => {
	let { __scopeDialog: n, ...r } = e, i = ri(ai, n), a = q(t, i.triggerRef);
	return /* @__PURE__ */ (0, J.jsx)(Y.button, {
		type: "button",
		"aria-haspopup": "dialog",
		"aria-expanded": i.open,
		"aria-controls": i.open ? i.contentId : void 0,
		"data-state": Ei(i.open),
		...r,
		ref: a,
		onClick: X(e.onClick, i.onOpenToggle)
	});
});
oi.displayName = ai;
var si = "DialogPortal", [ci, li] = ei(si, { forceMount: void 0 }), ui = (t) => {
	let { __scopeDialog: n, forceMount: r, children: i, container: a } = t, o = ri(si, n);
	return /* @__PURE__ */ (0, J.jsx)(ci, {
		scope: n,
		forceMount: r,
		children: e.Children.map(i, (e) => /* @__PURE__ */ (0, J.jsx)(Tn, {
			present: r || o.open,
			children: /* @__PURE__ */ (0, J.jsx)(Cn, {
				asChild: !0,
				container: a,
				children: e
			})
		}))
	});
};
ui.displayName = si;
var di = "DialogOverlay", fi = e.forwardRef((e, t) => {
	let n = li(di, e.__scopeDialog), { forceMount: r = n.forceMount, ...i } = e, a = ri(di, e.__scopeDialog);
	return a.modal ? /* @__PURE__ */ (0, J.jsx)(Tn, {
		present: r || a.open,
		children: /* @__PURE__ */ (0, J.jsx)(mi, {
			...i,
			ref: t
		})
	}) : null;
});
fi.displayName = di;
var pi = /* @__PURE__ */ $e("DialogOverlay.RemoveScroll"), mi = e.forwardRef((e, t) => {
	let { __scopeDialog: n, ...r } = e, i = ri(di, n);
	return /* @__PURE__ */ (0, J.jsx)(Ur, {
		as: pi,
		allowPinchZoom: !0,
		shards: [i.contentRef],
		children: /* @__PURE__ */ (0, J.jsx)(Y.div, {
			"data-state": Ei(i.open),
			...r,
			ref: t,
			style: {
				pointerEvents: "auto",
				...r.style
			}
		})
	});
}), hi = "DialogContent", gi = e.forwardRef((e, t) => {
	let n = li(hi, e.__scopeDialog), { forceMount: r = n.forceMount, ...i } = e, a = ri(hi, e.__scopeDialog);
	return /* @__PURE__ */ (0, J.jsx)(Tn, {
		present: r || a.open,
		children: a.modal ? /* @__PURE__ */ (0, J.jsx)(_i, {
			...i,
			ref: t
		}) : /* @__PURE__ */ (0, J.jsx)(vi, {
			...i,
			ref: t
		})
	});
});
gi.displayName = hi;
var _i = e.forwardRef((t, n) => {
	let r = ri(hi, t.__scopeDialog), i = e.useRef(null), a = q(n, r.contentRef, i);
	return e.useEffect(() => {
		let e = i.current;
		if (e) return Qr(e);
	}, []), /* @__PURE__ */ (0, J.jsx)(yi, {
		...t,
		ref: a,
		trapFocus: r.open,
		disableOutsidePointerEvents: r.open,
		onCloseAutoFocus: X(t.onCloseAutoFocus, (e) => {
			e.preventDefault(), r.triggerRef.current?.focus();
		}),
		onPointerDownOutside: X(t.onPointerDownOutside, (e) => {
			let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0;
			(t.button === 2 || n) && e.preventDefault();
		}),
		onFocusOutside: X(t.onFocusOutside, (e) => e.preventDefault())
	});
}), vi = e.forwardRef((t, n) => {
	let r = ri(hi, t.__scopeDialog), i = e.useRef(!1), a = e.useRef(!1);
	return /* @__PURE__ */ (0, J.jsx)(yi, {
		...t,
		ref: n,
		trapFocus: !1,
		disableOutsidePointerEvents: !1,
		onCloseAutoFocus: (e) => {
			t.onCloseAutoFocus?.(e), e.defaultPrevented || (i.current || r.triggerRef.current?.focus(), e.preventDefault()), i.current = !1, a.current = !1;
		},
		onInteractOutside: (e) => {
			t.onInteractOutside?.(e), e.defaultPrevented || (i.current = !0, e.detail.originalEvent.type === "pointerdown" && (a.current = !0));
			let n = e.target;
			r.triggerRef.current?.contains(n) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && a.current && e.preventDefault();
		}
	});
}), yi = e.forwardRef((t, n) => {
	let { __scopeDialog: r, trapFocus: i, onOpenAutoFocus: a, onCloseAutoFocus: o, ...s } = t, c = ri(hi, r), l = e.useRef(null), u = q(n, l);
	return Nn(), /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(un, {
		asChild: !0,
		loop: !0,
		trapped: i,
		onMountAutoFocus: a,
		onUnmountAutoFocus: o,
		children: /* @__PURE__ */ (0, J.jsx)(Qt, {
			role: "dialog",
			id: c.contentId,
			"aria-describedby": c.descriptionId,
			"aria-labelledby": c.titleId,
			"data-state": Ei(c.open),
			...s,
			ref: u,
			onDismiss: () => c.onOpenChange(!1)
		})
	}), /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(Ai, { titleId: c.titleId }), /* @__PURE__ */ (0, J.jsx)(Mi, {
		contentRef: l,
		descriptionId: c.descriptionId
	})] })] });
}), bi = "DialogTitle", xi = e.forwardRef((e, t) => {
	let { __scopeDialog: n, ...r } = e, i = ri(bi, n);
	return /* @__PURE__ */ (0, J.jsx)(Y.h2, {
		id: i.titleId,
		...r,
		ref: t
	});
});
xi.displayName = bi;
var Si = "DialogDescription", Ci = e.forwardRef((e, t) => {
	let { __scopeDialog: n, ...r } = e, i = ri(Si, n);
	return /* @__PURE__ */ (0, J.jsx)(Y.p, {
		id: i.descriptionId,
		...r,
		ref: t
	});
});
Ci.displayName = Si;
var wi = "DialogClose", Ti = e.forwardRef((e, t) => {
	let { __scopeDialog: n, ...r } = e, i = ri(wi, n);
	return /* @__PURE__ */ (0, J.jsx)(Y.button, {
		type: "button",
		...r,
		ref: t,
		onClick: X(e.onClick, () => i.onOpenChange(!1))
	});
});
Ti.displayName = wi;
function Ei(e) {
	return e ? "open" : "closed";
}
var Di = "DialogTitleWarning", [Oi, ki] = Pt(Di, {
	contentName: hi,
	titleName: bi,
	docsSlug: "dialog"
}), Ai = ({ titleId: t }) => {
	let n = ki(Di), r = `\`${n.contentName}\` requires a \`${n.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${n.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${n.docsSlug}`;
	return e.useEffect(() => {
		t && (document.getElementById(t) || console.error(r));
	}, [r, t]), null;
}, ji = "DialogDescriptionWarning", Mi = ({ contentRef: t, descriptionId: n }) => {
	let r = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${ki(ji).contentName}}.`;
	return e.useEffect(() => {
		let e = t.current?.getAttribute("aria-describedby");
		n && e && (document.getElementById(n) || console.warn(r));
	}, [
		r,
		t,
		n
	]), null;
}, Ni = ii, Pi = oi, Fi = ui, Ii = fi, Li = gi, Ri = xi, zi = Ci, Bi = Ti, Vi = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), Hi = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ui = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), Wi = (e) => {
	let t = Ui(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, Gi = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, Ki = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, qi = n({}), Ji = () => a(qi), Yi = i(({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: i, className: a = "", children: o, iconNode: s, ...c }, l) => {
	let { size: u = 24, strokeWidth: d = 2, absoluteStrokeWidth: f = !1, color: p = "currentColor", className: m = "" } = Ji() ?? {}, h = i ?? f ? Number(n ?? d) * 24 / Number(t ?? u) : n ?? d;
	return r("svg", {
		ref: l,
		...Gi,
		width: t ?? u ?? Gi.width,
		height: t ?? u ?? Gi.height,
		stroke: e ?? p,
		strokeWidth: h,
		className: Vi("lucide", m, a),
		...!o && !Ki(c) && { "aria-hidden": "true" },
		...c
	}, [...s.map(([e, t]) => r(e, t)), ...Array.isArray(o) ? o : [o]]);
}), Xi = (e, t) => {
	let n = i(({ className: n, ...i }, a) => r(Yi, {
		ref: a,
		iconNode: t,
		className: Vi(`lucide-${Hi(Wi(e))}`, `lucide-${e}`, n),
		...i
	}));
	return n.displayName = Wi(e), n;
}, Zi = Xi("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]), Qi = Xi("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]), $i = Xi("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]), ea = Xi("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]), ta = Xi("circle-check", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]), na = Xi("circle", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]), ra = Xi("info", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 16v-4",
		key: "1dtifu"
	}],
	["path", {
		d: "M12 8h.01",
		key: "e9boi3"
	}]
]), ia = Xi("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]), aa = Xi("octagon-x", [
	["path", {
		d: "m15 9-6 6",
		key: "1uzhvr"
	}],
	["path", {
		d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z",
		key: "2d38gg"
	}],
	["path", {
		d: "m9 9 6 6",
		key: "z0biqf"
	}]
]), oa = Xi("triangle-alert", [
	["path", {
		d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
		key: "wmoenq"
	}],
	["path", {
		d: "M12 9v4",
		key: "juzpu7"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]), sa = Xi("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]), ca = Ni, la = Pi, ua = Fi, da = Bi, fa = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(Ii, {
	ref: n,
	className: K("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", e),
	...t
}));
fa.displayName = Ii.displayName;
var pa = e.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ (0, J.jsxs)(ua, { children: [/* @__PURE__ */ (0, J.jsx)(fa, {}), /* @__PURE__ */ (0, J.jsxs)(Li, {
	ref: r,
	className: K("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg", e),
	...n,
	children: [t, /* @__PURE__ */ (0, J.jsxs)(Bi, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, J.jsx)(sa, { className: "h-4 w-4" }), /* @__PURE__ */ (0, J.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
pa.displayName = Li.displayName;
var ma = ({ className: e, ...t }) => /* @__PURE__ */ (0, J.jsx)("div", {
	className: K("flex flex-col space-y-1.5 text-center sm:text-left", e),
	...t
});
ma.displayName = "DialogHeader";
var ha = ({ className: e, ...t }) => /* @__PURE__ */ (0, J.jsx)("div", {
	className: K("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", e),
	...t
});
ha.displayName = "DialogFooter";
var ga = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(Ri, {
	ref: n,
	className: K("text-lg font-semibold leading-none tracking-tight", e),
	...t
}));
ga.displayName = Ri.displayName;
var _a = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(zi, {
	ref: n,
	className: K("text-sm text-muted-foreground", e),
	...t
}));
_a.displayName = zi.displayName;
//#endregion
//#region node_modules/@radix-ui/react-collection/dist/index.mjs
function va(t) {
	let n = t + "CollectionProvider", [r, i] = Ft(n), [a, o] = r(n, {
		collectionRef: { current: null },
		itemMap: /* @__PURE__ */ new Map()
	}), s = (t) => {
		let { scope: n, children: r } = t, i = e.useRef(null), o = e.useRef(/* @__PURE__ */ new Map()).current;
		return /* @__PURE__ */ (0, J.jsx)(a, {
			scope: n,
			itemMap: o,
			collectionRef: i,
			children: r
		});
	};
	s.displayName = n;
	let c = t + "CollectionSlot", l = /* @__PURE__ */ $e(c), u = e.forwardRef((e, t) => {
		let { scope: n, children: r } = e;
		return /* @__PURE__ */ (0, J.jsx)(l, {
			ref: q(t, o(c, n).collectionRef),
			children: r
		});
	});
	u.displayName = c;
	let d = t + "CollectionItemSlot", f = "data-radix-collection-item", p = /* @__PURE__ */ $e(d), m = e.forwardRef((t, n) => {
		let { scope: r, children: i, ...a } = t, s = e.useRef(null), c = q(n, s), l = o(d, r);
		return e.useEffect(() => (l.itemMap.set(s, {
			ref: s,
			...a
		}), () => void l.itemMap.delete(s))), /* @__PURE__ */ (0, J.jsx)(p, {
			[f]: "",
			ref: c,
			children: i
		});
	});
	m.displayName = d;
	function h(n) {
		let r = o(t + "CollectionConsumer", n);
		return e.useCallback(() => {
			let e = r.collectionRef.current;
			if (!e) return [];
			let t = Array.from(e.querySelectorAll(`[${f}]`));
			return Array.from(r.itemMap.values()).sort((e, n) => t.indexOf(e.ref.current) - t.indexOf(n.ref.current));
		}, [r.collectionRef, r.itemMap]);
	}
	return [
		{
			Provider: s,
			Slot: u,
			ItemSlot: m
		},
		h,
		i
	];
}
//#endregion
//#region node_modules/@radix-ui/react-direction/dist/index.mjs
var ya = e.createContext(void 0);
function ba(t) {
	let n = e.useContext(ya);
	return t || n || "ltr";
}
//#endregion
//#region node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var xa = [
	"top",
	"right",
	"bottom",
	"left"
], Sa = Math.min, Ca = Math.max, wa = Math.round, Ta = Math.floor, Ea = (e) => ({
	x: e,
	y: e
}), Da = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function Oa(e, t, n) {
	return Ca(e, Sa(t, n));
}
function ka(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Aa(e) {
	return e.split("-")[0];
}
function ja(e) {
	return e.split("-")[1];
}
function Ma(e) {
	return e === "x" ? "y" : "x";
}
function Na(e) {
	return e === "y" ? "height" : "width";
}
function Pa(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Fa(e) {
	return Ma(Pa(e));
}
function Ia(e, t, n) {
	n === void 0 && (n = !1);
	let r = ja(e), i = Fa(e), a = Na(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Ga(o)), [o, Ga(o)];
}
function La(e) {
	let t = Ga(e);
	return [
		Ra(e),
		t,
		Ra(t)
	];
}
function Ra(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var za = ["left", "right"], Ba = ["right", "left"], Va = ["top", "bottom"], Ha = ["bottom", "top"];
function Ua(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? Ba : za : t ? za : Ba;
		case "left":
		case "right": return t ? Va : Ha;
		default: return [];
	}
}
function Wa(e, t, n, r) {
	let i = ja(e), a = Ua(Aa(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(Ra)))), a;
}
function Ga(e) {
	let t = Aa(e);
	return Da[t] + e.slice(t.length);
}
function Ka(e) {
	return {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		...e
	};
}
function qa(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : Ka(e);
}
function Ja(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
//#endregion
//#region node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function Ya(e, t, n) {
	let { reference: r, floating: i } = e, a = Pa(t), o = Fa(t), s = Na(o), c = Aa(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	switch (ja(t)) {
		case "start":
			p[o] -= f * (n && l ? -1 : 1);
			break;
		case "end":
			p[o] += f * (n && l ? -1 : 1);
			break;
	}
	return p;
}
async function Xa(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = ka(t, e), p = qa(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = Ja(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = Ja(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var Za = 50, Qa = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Xa
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = Ya(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < Za && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = Ya(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, $a = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = ka(e, t) || {};
		if (l == null) return {};
		let d = qa(u), f = {
			x: n,
			y: r
		}, p = Fa(i), m = Na(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		(!C || !await (o.isElement == null ? void 0 : o.isElement(S))) && (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = Sa(d[_], T), D = Sa(d[v], T), O = E, k = C - h[m] - D, A = C / 2 - h[m] / 2 + w, j = Oa(O, A, k), M = !c.arrow && ja(i) != null && A !== j && a.reference[m] / 2 - (A < O ? E : D) - h[m] / 2 < 0, N = M ? A < O ? A - O : A - k : 0;
		return {
			[p]: f[p] + N,
			data: {
				[p]: j,
				centerOffset: A - j - N,
				...M && { alignmentOffset: N }
			},
			reset: M
		};
	}
}), eo = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = ka(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = Aa(r), _ = Pa(o), v = Aa(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Ga(o)] : La(o)), x = p !== "none";
			!d && x && b.push(...Wa(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = Ia(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (!(u === "alignment" && _ !== Pa(t)) || T.every((e) => Pa(e.placement) === _ ? e.overflows[0] > 0 : !0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = Pa(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement":
						n = o;
						break;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
};
function to(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function no(e) {
	return xa.some((t) => e[t] >= 0);
}
var ro = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = ka(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = to(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: no(e)
					} };
				}
				case "escaped": {
					let e = to(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: no(e)
					} };
				}
				default: return {};
			}
		}
	};
}, io = /*#__PURE__*/ new Set(["left", "top"]);
async function ao(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Aa(n), s = ja(n), c = Pa(n) === "y", l = io.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = ka(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var oo = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await ao(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, so = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = ka(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = Pa(Aa(i)), p = Ma(f), m = u[p], h = u[f];
			if (o) {
				let e = p === "y" ? "top" : "left", t = p === "y" ? "bottom" : "right", n = m + d[e], r = m - d[t];
				m = Oa(n, m, r);
			}
			if (s) {
				let e = f === "y" ? "top" : "left", t = f === "y" ? "bottom" : "right", n = h + d[e], r = h - d[t];
				h = Oa(n, h, r);
			}
			let g = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				...g,
				data: {
					x: g.x - n,
					y: g.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, co = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = ka(e, t), u = {
				x: n,
				y: r
			}, d = Pa(i), f = Ma(d), p = u[f], m = u[d], h = ka(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: 0,
				crossAxis: 0,
				...h
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = io.has(Aa(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, lo = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			var n, r;
			let { placement: i, rects: a, platform: o, elements: s } = t, { apply: c = () => {}, ...l } = ka(e, t), u = await o.detectOverflow(t, l), d = Aa(i), f = ja(i), p = Pa(i) === "y", { width: m, height: h } = a.floating, g, _;
			d === "top" || d === "bottom" ? (g = d, _ = f === (await (o.isRTL == null ? void 0 : o.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (_ = d, g = f === "end" ? "top" : "bottom");
			let v = h - u.top - u.bottom, y = m - u.left - u.right, b = Sa(h - u[g], v), x = Sa(m - u[_], y), S = !t.middlewareData.shift, C = b, w = x;
			if ((n = t.middlewareData.shift) != null && n.enabled.x && (w = y), (r = t.middlewareData.shift) != null && r.enabled.y && (C = v), S && !f) {
				let e = Ca(u.left, 0), t = Ca(u.right, 0), n = Ca(u.top, 0), r = Ca(u.bottom, 0);
				p ? w = m - 2 * (e !== 0 || t !== 0 ? e + t : Ca(u.left, u.right)) : C = h - 2 * (n !== 0 || r !== 0 ? n + r : Ca(u.top, u.bottom));
			}
			await c({
				...t,
				availableWidth: w,
				availableHeight: C
			});
			let T = await o.getDimensions(s.floating);
			return m !== T.width || h !== T.height ? { reset: { rects: !0 } } : {};
		}
	};
};
//#endregion
//#region node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function uo() {
	return typeof window < "u";
}
function fo(e) {
	return ho(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function po(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function mo(e) {
	return ((ho(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function ho(e) {
	return uo() ? e instanceof Node || e instanceof po(e).Node : !1;
}
function go(e) {
	return uo() ? e instanceof Element || e instanceof po(e).Element : !1;
}
function _o(e) {
	return uo() ? e instanceof HTMLElement || e instanceof po(e).HTMLElement : !1;
}
function vo(e) {
	return !uo() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof po(e).ShadowRoot;
}
function yo(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Ao(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function bo(e) {
	return /^(table|td|th)$/.test(fo(e));
}
function xo(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var So = /transform|translate|scale|rotate|perspective|filter/, Co = /paint|layout|strict|content/, wo = (e) => !!e && e !== "none", To;
function Eo(e) {
	let t = go(e) ? Ao(e) : e;
	return wo(t.transform) || wo(t.translate) || wo(t.scale) || wo(t.rotate) || wo(t.perspective) || !Oo() && (wo(t.backdropFilter) || wo(t.filter)) || So.test(t.willChange || "") || Co.test(t.contain || "");
}
function Do(e) {
	let t = Mo(e);
	for (; _o(t) && !ko(t);) {
		if (Eo(t)) return t;
		if (xo(t)) return null;
		t = Mo(t);
	}
	return null;
}
function Oo() {
	return To ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), To;
}
function ko(e) {
	return /^(html|body|#document)$/.test(fo(e));
}
function Ao(e) {
	return po(e).getComputedStyle(e);
}
function jo(e) {
	return go(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Mo(e) {
	if (fo(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || vo(e) && e.host || mo(e);
	return vo(t) ? t.host : t;
}
function No(e) {
	let t = Mo(e);
	return ko(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : _o(t) && yo(t) ? t : No(t);
}
function Po(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = No(e), i = r === e.ownerDocument?.body, a = po(r);
	if (i) {
		let e = Fo(a);
		return t.concat(a, a.visualViewport || [], yo(r) ? r : [], e && n ? Po(e) : []);
	} else return t.concat(r, Po(r, [], n));
}
function Fo(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
//#endregion
//#region node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function Io(e) {
	let t = Ao(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = _o(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = wa(n) !== a || wa(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function Lo(e) {
	return go(e) ? e : e.contextElement;
}
function Ro(e) {
	let t = Lo(e);
	if (!_o(t)) return Ea(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = Io(t), o = (a ? wa(n.width) : n.width) / r, s = (a ? wa(n.height) : n.height) / i;
	return (!o || !Number.isFinite(o)) && (o = 1), (!s || !Number.isFinite(s)) && (s = 1), {
		x: o,
		y: s
	};
}
var zo = /*#__PURE__*/ Ea(0);
function Bo(e) {
	let t = po(e);
	return !Oo() || !t.visualViewport ? zo : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function Vo(e, t, n) {
	return t === void 0 && (t = !1), !n || t && n !== po(e) ? !1 : t;
}
function Ho(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = Lo(e), o = Ea(1);
	t && (r ? go(r) && (o = Ro(r)) : o = Ro(e));
	let s = Vo(a, n, r) ? Bo(a) : Ea(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a) {
		let e = po(a), t = r && go(r) ? po(r) : r, n = e, i = Fo(n);
		for (; i && r && t !== n;) {
			let e = Ro(i), t = i.getBoundingClientRect(), r = Ao(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = po(i), i = Fo(n);
		}
	}
	return Ja({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function Uo(e, t) {
	let n = jo(e).scrollLeft;
	return t ? t.left + n : Ho(mo(e)).left + n;
}
function Wo(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - Uo(e, n),
		y: n.top + t.scrollTop
	};
}
function Go(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = mo(r), s = t ? xo(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = Ea(1), u = Ea(0), d = _o(r);
	if ((d || !d && !a) && ((fo(r) !== "body" || yo(o)) && (c = jo(r)), d)) {
		let e = Ho(r);
		l = Ro(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? Wo(o, c) : Ea(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function Ko(e) {
	return Array.from(e.getClientRects());
}
function qo(e) {
	let t = mo(e), n = jo(e), r = e.ownerDocument.body, i = Ca(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth), a = Ca(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight), o = -n.scrollLeft + Uo(e), s = -n.scrollTop;
	return Ao(r).direction === "rtl" && (o += Ca(t.clientWidth, r.clientWidth) - i), {
		width: i,
		height: a,
		x: o,
		y: s
	};
}
var Jo = 25;
function Yo(e, t) {
	let n = po(e), r = mo(e), i = n.visualViewport, a = r.clientWidth, o = r.clientHeight, s = 0, c = 0;
	if (i) {
		a = i.width, o = i.height;
		let e = Oo();
		(!e || e && t === "fixed") && (s = i.offsetLeft, c = i.offsetTop);
	}
	let l = Uo(r);
	if (l <= 0) {
		let e = r.ownerDocument, t = e.body, n = getComputedStyle(t), i = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, o = Math.abs(r.clientWidth - t.clientWidth - i);
		o <= Jo && (a -= o);
	} else l <= Jo && (a += l);
	return {
		width: a,
		height: o,
		x: s,
		y: c
	};
}
function Xo(e, t) {
	let n = Ho(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = _o(e) ? Ro(e) : Ea(1);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function Zo(e, t, n) {
	let r;
	if (t === "viewport") r = Yo(e, n);
	else if (t === "document") r = qo(mo(e));
	else if (go(t)) r = Xo(t, n);
	else {
		let n = Bo(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return Ja(r);
}
function Qo(e, t) {
	let n = Mo(e);
	return n === t || !go(n) || ko(n) ? !1 : Ao(n).position === "fixed" || Qo(n, t);
}
function $o(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Po(e, [], !1).filter((e) => go(e) && fo(e) !== "body"), i = null, a = Ao(e).position === "fixed", o = a ? Mo(e) : e;
	for (; go(o) && !ko(o);) {
		let t = Ao(o), n = Eo(o);
		!n && t.position === "fixed" && (i = null), (a ? !n && !i : !n && t.position === "static" && i && (i.position === "absolute" || i.position === "fixed") || yo(o) && !n && Qo(e, o)) ? r = r.filter((e) => e !== o) : i = t, o = Mo(o);
	}
	return t.set(e, r), r;
}
function es(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? xo(t) ? [] : $o(t, this._c) : [].concat(n), r], o = Zo(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = Zo(t, a[e], i);
		s = Ca(n.top, s), c = Sa(n.right, c), l = Sa(n.bottom, l), u = Ca(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function ts(e) {
	let { width: t, height: n } = Io(e);
	return {
		width: t,
		height: n
	};
}
function ns(e, t, n) {
	let r = _o(t), i = mo(t), a = n === "fixed", o = Ho(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = Ea(0);
	function l() {
		c.x = Uo(i);
	}
	if (r || !r && !a) if ((fo(t) !== "body" || yo(i)) && (s = jo(t)), r) {
		let e = Ho(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	} else i && l();
	a && !r && i && l();
	let u = i && !r && !a ? Wo(i, s) : Ea(0);
	return {
		x: o.left + s.scrollLeft - c.x - u.x,
		y: o.top + s.scrollTop - c.y - u.y,
		width: o.width,
		height: o.height
	};
}
function rs(e) {
	return Ao(e).position === "static";
}
function is(e, t) {
	if (!_o(e) || Ao(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return mo(e) === n && (n = n.ownerDocument.body), n;
}
function as(e, t) {
	let n = po(e);
	if (xo(e)) return n;
	if (!_o(e)) {
		let t = Mo(e);
		for (; t && !ko(t);) {
			if (go(t) && !rs(t)) return t;
			t = Mo(t);
		}
		return n;
	}
	let r = is(e, t);
	for (; r && bo(r) && rs(r);) r = is(r, t);
	return r && ko(r) && rs(r) && !Eo(r) ? n : r || Do(e) || n;
}
var os = async function(e) {
	let t = this.getOffsetParent || as, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: ns(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function ss(e) {
	return Ao(e).direction === "rtl";
}
var cs = {
	convertOffsetParentRelativeRectToViewportRelativeRect: Go,
	getDocumentElement: mo,
	getClippingRect: es,
	getOffsetParent: as,
	getElementRects: os,
	getClientRects: Ko,
	getDimensions: ts,
	getScale: Ro,
	isElement: go,
	isRTL: ss
};
function ls(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function us(e, t) {
	let n = null, r, i = mo(e);
	function a() {
		var e;
		clearTimeout(r), (e = n) == null || e.disconnect(), n = null;
	}
	function o(s, c) {
		s === void 0 && (s = !1), c === void 0 && (c = 1), a();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (s || t(), !f || !p) return;
		let m = Ta(d), h = Ta(i.clientWidth - (u + f)), g = Ta(i.clientHeight - (d + p)), _ = Ta(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: Ca(0, Sa(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (n !== c) {
				if (!y) return o();
				n ? o(!1, n) : r = setTimeout(() => {
					o(!1, 1e-7);
				}, 1e3);
			}
			n === 1 && !ls(l, e.getBoundingClientRect()) && o(), y = !1;
		}
		try {
			n = new IntersectionObserver(b, {
				...v,
				root: i.ownerDocument
			});
		} catch {
			n = new IntersectionObserver(b, v);
		}
		n.observe(e);
	}
	return o(!0), a;
}
function ds(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = Lo(e), u = i || a ? [...l ? Po(l) : [], ...t ? Po(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n, { passive: !0 }), a && e.addEventListener("resize", n);
	});
	let d = l && s ? us(l, n) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? Ho(e) : null;
	c && g();
	function g() {
		let t = Ho(e);
		h && !ls(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var fs = oo, ps = so, ms = eo, hs = lo, gs = ro, _s = $a, vs = co, ys = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = {
		platform: cs,
		...n
	}, a = {
		...i.platform,
		_c: r
	};
	return Qa(e, t, {
		...i,
		platform: a
	});
}, bs = typeof document < "u" ? s : function() {};
function xs(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!xs(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !xs(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function Ss(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Cs(e, t) {
	let n = Ss(e);
	return Math.round(t * n) / n;
}
function ws(t) {
	let n = e.useRef(t);
	return bs(() => {
		n.current = t;
	}), n;
}
function Ts(t) {
	t === void 0 && (t = {});
	let { placement: n = "bottom", strategy: r = "absolute", middleware: i = [], platform: a, elements: { reference: o, floating: s } = {}, transform: c = !0, whileElementsMounted: u, open: d } = t, [f, p] = e.useState({
		x: 0,
		y: 0,
		strategy: r,
		placement: n,
		middlewareData: {},
		isPositioned: !1
	}), [m, h] = e.useState(i);
	xs(m, i) || h(i);
	let [g, _] = e.useState(null), [v, y] = e.useState(null), b = e.useCallback((e) => {
		e !== w.current && (w.current = e, _(e));
	}, []), x = e.useCallback((e) => {
		e !== T.current && (T.current = e, y(e));
	}, []), S = o || g, C = s || v, w = e.useRef(null), T = e.useRef(null), E = e.useRef(f), D = u != null, O = ws(u), k = ws(a), A = ws(d), j = e.useCallback(() => {
		if (!w.current || !T.current) return;
		let e = {
			placement: n,
			strategy: r,
			middleware: m
		};
		k.current && (e.platform = k.current), ys(w.current, T.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: A.current !== !1
			};
			M.current && !xs(E.current, t) && (E.current = t, l.flushSync(() => {
				p(t);
			}));
		});
	}, [
		m,
		n,
		r,
		k,
		A
	]);
	bs(() => {
		d === !1 && E.current.isPositioned && (E.current.isPositioned = !1, p((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [d]);
	let M = e.useRef(!1);
	bs(() => (M.current = !0, () => {
		M.current = !1;
	}), []), bs(() => {
		if (S && (w.current = S), C && (T.current = C), S && C) {
			if (O.current) return O.current(S, C, j);
			j();
		}
	}, [
		S,
		C,
		j,
		O,
		D
	]);
	let N = e.useMemo(() => ({
		reference: w,
		floating: T,
		setReference: b,
		setFloating: x
	}), [b, x]), P = e.useMemo(() => ({
		reference: S,
		floating: C
	}), [S, C]), F = e.useMemo(() => {
		let e = {
			position: r,
			left: 0,
			top: 0
		};
		if (!P.floating) return e;
		let t = Cs(P.floating, f.x), n = Cs(P.floating, f.y);
		return c ? {
			...e,
			transform: "translate(" + t + "px, " + n + "px)",
			...Ss(P.floating) >= 1.5 && { willChange: "transform" }
		} : {
			position: r,
			left: t,
			top: n
		};
	}, [
		r,
		c,
		P.floating,
		f.x,
		f.y
	]);
	return e.useMemo(() => ({
		...f,
		update: j,
		refs: N,
		elements: P,
		floatingStyles: F
	}), [
		f,
		j,
		N,
		P,
		F
	]);
}
var Es = (e) => {
	function t(e) {
		return {}.hasOwnProperty.call(e, "current");
	}
	return {
		name: "arrow",
		options: e,
		fn(n) {
			let { element: r, padding: i } = typeof e == "function" ? e(n) : e;
			return r && t(r) ? r.current == null ? {} : _s({
				element: r.current,
				padding: i
			}).fn(n) : r ? _s({
				element: r,
				padding: i
			}).fn(n) : {};
		}
	};
}, Ds = (e, t) => {
	let n = fs(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Os = (e, t) => {
	let n = ps(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, ks = (e, t) => ({
	fn: vs(e).fn,
	options: [e, t]
}), As = (e, t) => {
	let n = ms(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, js = (e, t) => {
	let n = hs(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Ms = (e, t) => {
	let n = gs(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Ns = (e, t) => {
	let n = Es(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Ps = "Arrow", Fs = e.forwardRef((e, t) => {
	let { children: n, width: r = 10, height: i = 5, ...a } = e;
	return /* @__PURE__ */ (0, J.jsx)(Y.svg, {
		...a,
		ref: t,
		width: r,
		height: i,
		viewBox: "0 0 30 10",
		preserveAspectRatio: "none",
		children: e.asChild ? n : /* @__PURE__ */ (0, J.jsx)("polygon", { points: "0,0 30,0 15,10" })
	});
});
Fs.displayName = Ps;
var Is = Fs;
//#endregion
//#region node_modules/@radix-ui/react-use-size/dist/index.mjs
function Ls(t) {
	let [n, r] = e.useState(void 0);
	return Z(() => {
		if (t) {
			r({
				width: t.offsetWidth,
				height: t.offsetHeight
			});
			let e = new ResizeObserver((e) => {
				if (!Array.isArray(e) || !e.length) return;
				let n = e[0], i, a;
				if ("borderBoxSize" in n) {
					let e = n.borderBoxSize, t = Array.isArray(e) ? e[0] : e;
					i = t.inlineSize, a = t.blockSize;
				} else i = t.offsetWidth, a = t.offsetHeight;
				r({
					width: i,
					height: a
				});
			});
			return e.observe(t, { box: "border-box" }), () => e.unobserve(t);
		} else r(void 0);
	}, [t]), n;
}
//#endregion
//#region node_modules/@radix-ui/react-popper/dist/index.mjs
var Rs = "Popper", [zs, Bs] = Ft(Rs), [Vs, Hs] = zs(Rs), Us = (t) => {
	let { __scopePopper: n, children: r } = t, [i, a] = e.useState(null), [o, s] = e.useState(void 0);
	return /* @__PURE__ */ (0, J.jsx)(Vs, {
		scope: n,
		anchor: i,
		onAnchorChange: a,
		placementState: o,
		setPlacementState: s,
		children: r
	});
};
Us.displayName = Rs;
var Ws = "PopperAnchor", Gs = e.forwardRef((t, n) => {
	let { __scopePopper: r, virtualRef: i, ...a } = t, o = Hs(Ws, r), s = e.useRef(null), c = o.onAnchorChange, l = q(n, e.useCallback((e) => {
		s.current = e, e && c(e);
	}, [c])), u = e.useRef(null);
	e.useEffect(() => {
		if (!i) return;
		let e = u.current;
		u.current = i.current, e !== u.current && c(u.current);
	});
	let d = o.placementState && tc(o.placementState), f = d?.[0], p = d?.[1];
	return i ? null : /* @__PURE__ */ (0, J.jsx)(Y.div, {
		"data-radix-popper-side": f,
		"data-radix-popper-align": p,
		...a,
		ref: l
	});
});
Gs.displayName = Ws;
var Ks = "PopperContent", [qs, Js] = zs(Ks), Ys = e.forwardRef((t, n) => {
	let { __scopePopper: r, side: i = "bottom", sideOffset: a = 0, align: o = "center", alignOffset: s = 0, arrowPadding: c = 0, avoidCollisions: l = !0, collisionBoundary: u, collisionPadding: d = 0, sticky: f = "partial", hideWhenDetached: p = !1, updatePositionStrategy: m = "optimized", onPlaced: h, ...g } = t, _ = Hs(Ks, r), [v, y] = e.useState(null), b = q(n, (e) => y(e)), [x, S] = e.useState(null), C = Ls(x), w = C?.width ?? 0, T = C?.height ?? 0, E = i + (o === "center" ? "" : "-" + o), D = typeof d == "number" ? d : {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		...d
	}, O = u ? Array.isArray(u) ? u : [u] : void 0, k = O !== void 0 && O.length > 0, A = {
		padding: D,
		boundary: O?.filter($s),
		altBoundary: k
	}, { refs: j, floatingStyles: M, placement: N, isPositioned: P, middlewareData: F } = Ts({
		strategy: "fixed",
		placement: E,
		whileElementsMounted: (...e) => ds(...e, { animationFrame: m === "always" }),
		elements: { reference: _.anchor },
		middleware: [
			Ds({
				mainAxis: a + T,
				alignmentAxis: s
			}),
			l && Os({
				mainAxis: !0,
				crossAxis: !1,
				limiter: f === "partial" ? ks() : void 0,
				...A
			}),
			l && As({ ...A }),
			js({
				...A,
				apply: ({ elements: e, rects: t, availableWidth: n, availableHeight: r }) => {
					let { width: i, height: a } = t.reference, o = e.floating.style;
					o.setProperty("--radix-popper-available-width", `${n}px`), o.setProperty("--radix-popper-available-height", `${r}px`), o.setProperty("--radix-popper-anchor-width", `${i}px`), o.setProperty("--radix-popper-anchor-height", `${a}px`);
				}
			}),
			x && Ns({
				element: x,
				padding: c
			}),
			ec({
				arrowWidth: w,
				arrowHeight: T
			}),
			p && Ms({
				strategy: "referenceHidden",
				...A
			})
		]
	}), I = _.setPlacementState;
	Z(() => (I(N), () => {
		I(void 0);
	}), [N, I]);
	let [L, ee] = tc(N), te = Wt(h);
	Z(() => {
		P && te?.();
	}, [P, te]);
	let ne = F.arrow?.x, R = F.arrow?.y, z = F.arrow?.centerOffset !== 0, [re, ie] = e.useState();
	return Z(() => {
		v && ie(window.getComputedStyle(v).zIndex);
	}, [v]), /* @__PURE__ */ (0, J.jsx)("div", {
		ref: j.setFloating,
		"data-radix-popper-content-wrapper": "",
		style: {
			...M,
			transform: P ? M.transform : "translate(0, -200%)",
			minWidth: "max-content",
			zIndex: re,
			"--radix-popper-transform-origin": [F.transformOrigin?.x, F.transformOrigin?.y].join(" "),
			...F.hide?.referenceHidden && {
				visibility: "hidden",
				pointerEvents: "none"
			}
		},
		dir: t.dir,
		children: /* @__PURE__ */ (0, J.jsx)(qs, {
			scope: r,
			placedSide: L,
			placedAlign: ee,
			onArrowChange: S,
			arrowX: ne,
			arrowY: R,
			shouldHideArrow: z,
			children: /* @__PURE__ */ (0, J.jsx)(Y.div, {
				"data-side": L,
				"data-align": ee,
				...g,
				ref: b,
				style: {
					...g.style,
					animation: P ? void 0 : "none"
				}
			})
		})
	});
});
Ys.displayName = Ks;
var Xs = "PopperArrow", Zs = {
	top: "bottom",
	right: "left",
	bottom: "top",
	left: "right"
}, Qs = e.forwardRef(function(e, t) {
	let { __scopePopper: n, ...r } = e, i = Js(Xs, n), a = Zs[i.placedSide];
	return /* @__PURE__ */ (0, J.jsx)("span", {
		ref: i.onArrowChange,
		style: {
			position: "absolute",
			left: i.arrowX,
			top: i.arrowY,
			[a]: 0,
			transformOrigin: {
				top: "",
				right: "0 0",
				bottom: "center 0",
				left: "100% 0"
			}[i.placedSide],
			transform: {
				top: "translateY(100%)",
				right: "translateY(50%) rotate(90deg) translateX(-50%)",
				bottom: "rotate(180deg)",
				left: "translateY(50%) rotate(-90deg) translateX(50%)"
			}[i.placedSide],
			visibility: i.shouldHideArrow ? "hidden" : void 0
		},
		children: /* @__PURE__ */ (0, J.jsx)(Is, {
			...r,
			ref: t,
			style: {
				...r.style,
				display: "block"
			}
		})
	});
});
Qs.displayName = Xs;
function $s(e) {
	return e !== null;
}
var ec = (e) => ({
	name: "transformOrigin",
	options: e,
	fn(t) {
		let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = tc(n), u = {
			start: "0%",
			center: "50%",
			end: "100%"
		}[l], d = (i.arrow?.x ?? 0) + o / 2, f = (i.arrow?.y ?? 0) + s / 2, p = "", m = "";
		return c === "bottom" ? (p = a ? u : `${d}px`, m = `${-s}px`) : c === "top" ? (p = a ? u : `${d}px`, m = `${r.floating.height + s}px`) : c === "right" ? (p = `${-s}px`, m = a ? u : `${f}px`) : c === "left" && (p = `${r.floating.width + s}px`, m = a ? u : `${f}px`), { data: {
			x: p,
			y: m
		} };
	}
});
function tc(e) {
	let [t, n = "center"] = e.split("-");
	return [t, n];
}
var nc = Us, rc = Gs, ic = Ys, ac = Qs, oc = "rovingFocusGroup.onEntryFocus", sc = {
	bubbles: !1,
	cancelable: !0
}, cc = "RovingFocusGroup", [lc, uc, dc] = va(cc), [fc, pc] = Ft(cc, [dc]), [mc, hc] = fc(cc), gc = e.forwardRef((e, t) => /* @__PURE__ */ (0, J.jsx)(lc.Provider, {
	scope: e.__scopeRovingFocusGroup,
	children: /* @__PURE__ */ (0, J.jsx)(lc.Slot, {
		scope: e.__scopeRovingFocusGroup,
		children: /* @__PURE__ */ (0, J.jsx)(_c, {
			...e,
			ref: t
		})
	})
}));
gc.displayName = cc;
var _c = e.forwardRef((t, n) => {
	let { __scopeRovingFocusGroup: r, orientation: i, loop: a = !1, dir: o, currentTabStopId: s, defaultCurrentTabStopId: c, onCurrentTabStopIdChange: l, onEntryFocus: u, preventScrollOnEntryFocus: d = !1, ...f } = t, p = e.useRef(null), m = q(n, p), h = ba(o), [g, _] = Vt({
		prop: s,
		defaultProp: c ?? null,
		onChange: l,
		caller: cc
	}), [v, y] = e.useState(!1), b = Wt(u), x = uc(r), S = e.useRef(!1), [C, w] = e.useState(0);
	return e.useEffect(() => {
		let e = p.current;
		if (e) return e.addEventListener(oc, b), () => e.removeEventListener(oc, b);
	}, [b]), /* @__PURE__ */ (0, J.jsx)(mc, {
		scope: r,
		orientation: i,
		dir: h,
		loop: a,
		currentTabStopId: g,
		onItemFocus: e.useCallback((e) => _(e), [_]),
		onItemShiftTab: e.useCallback(() => y(!0), []),
		onFocusableItemAdd: e.useCallback(() => w((e) => e + 1), []),
		onFocusableItemRemove: e.useCallback(() => w((e) => e - 1), []),
		children: /* @__PURE__ */ (0, J.jsx)(Y.div, {
			tabIndex: v || C === 0 ? -1 : 0,
			"data-orientation": i,
			...f,
			ref: m,
			style: {
				outline: "none",
				...t.style
			},
			onMouseDown: X(t.onMouseDown, () => {
				S.current = !0;
			}),
			onFocus: X(t.onFocus, (e) => {
				let t = !S.current;
				if (e.target === e.currentTarget && t && !v) {
					let t = new CustomEvent(oc, sc);
					if (e.currentTarget.dispatchEvent(t), !t.defaultPrevented) {
						let e = x().filter((e) => e.focusable);
						Cc([
							e.find((e) => e.active),
							e.find((e) => e.id === g),
							...e
						].filter(Boolean).map((e) => e.ref.current), d);
					}
				}
				S.current = !1;
			}),
			onBlur: X(t.onBlur, () => y(!1))
		})
	});
}), vc = "RovingFocusGroupItem", yc = e.forwardRef((t, n) => {
	let { __scopeRovingFocusGroup: r, focusable: i = !0, active: a = !1, tabStopId: o, children: s, ...c } = t, l = zt(), u = o || l, d = hc(vc, r), f = d.currentTabStopId === u, p = uc(r), { onFocusableItemAdd: m, onFocusableItemRemove: h, currentTabStopId: g } = d;
	return e.useEffect(() => {
		if (i) return m(), () => h();
	}, [
		i,
		m,
		h
	]), /* @__PURE__ */ (0, J.jsx)(lc.ItemSlot, {
		scope: r,
		id: u,
		focusable: i,
		active: a,
		children: /* @__PURE__ */ (0, J.jsx)(Y.span, {
			tabIndex: f ? 0 : -1,
			"data-orientation": d.orientation,
			...c,
			ref: n,
			onMouseDown: X(t.onMouseDown, (e) => {
				i ? d.onItemFocus(u) : e.preventDefault();
			}),
			onFocus: X(t.onFocus, () => d.onItemFocus(u)),
			onKeyDown: X(t.onKeyDown, (e) => {
				if (e.key === "Tab" && e.shiftKey) {
					d.onItemShiftTab();
					return;
				}
				if (e.target !== e.currentTarget) return;
				let t = Sc(e, d.orientation, d.dir);
				if (t !== void 0) {
					if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
					e.preventDefault();
					let n = p().filter((e) => e.focusable).map((e) => e.ref.current);
					if (t === "last") n.reverse();
					else if (t === "prev" || t === "next") {
						t === "prev" && n.reverse();
						let r = n.indexOf(e.currentTarget);
						n = d.loop ? wc(n, r + 1) : n.slice(r + 1);
					}
					setTimeout(() => Cc(n));
				}
			}),
			children: typeof s == "function" ? s({
				isCurrentTabStop: f,
				hasTabStop: g != null
			}) : s
		})
	});
});
yc.displayName = vc;
var bc = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last"
};
function xc(e, t) {
	return t === "rtl" ? e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e : e;
}
function Sc(e, t, n) {
	let r = xc(e.key, n);
	if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r))) return bc[r];
}
function Cc(e, t = !1) {
	let n = document.activeElement;
	for (let r of e) if (r === n || (r.focus({ preventScroll: t }), document.activeElement !== n)) return;
}
function wc(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
var Tc = gc, Ec = yc, Dc = ["Enter", " "], Oc = [
	"ArrowDown",
	"PageUp",
	"Home"
], kc = [
	"ArrowUp",
	"PageDown",
	"End"
], Ac = [...Oc, ...kc], jc = {
	ltr: [...Dc, "ArrowRight"],
	rtl: [...Dc, "ArrowLeft"]
}, Mc = {
	ltr: ["ArrowLeft"],
	rtl: ["ArrowRight"]
}, Nc = "Menu", [Pc, Fc, Ic] = va(Nc), [Lc, Rc] = Ft(Nc, [
	Ic,
	Bs,
	pc
]), zc = Bs(), Bc = pc(), [Vc, Hc] = Lc(Nc), [Uc, Wc] = Lc(Nc), Gc = (t) => {
	let { __scopeMenu: n, open: r = !1, children: i, dir: a, onOpenChange: o, modal: s = !0 } = t, c = zc(n), [l, u] = e.useState(null), d = e.useRef(!1), f = Wt(o), p = ba(a);
	return e.useEffect(() => {
		let e = () => {
			d.current = !0, document.addEventListener("pointerdown", t, {
				capture: !0,
				once: !0
			}), document.addEventListener("pointermove", t, {
				capture: !0,
				once: !0
			});
		}, t = () => d.current = !1;
		return document.addEventListener("keydown", e, { capture: !0 }), () => {
			document.removeEventListener("keydown", e, { capture: !0 }), document.removeEventListener("pointerdown", t, { capture: !0 }), document.removeEventListener("pointermove", t, { capture: !0 });
		};
	}, []), /* @__PURE__ */ (0, J.jsx)(nc, {
		...c,
		children: /* @__PURE__ */ (0, J.jsx)(Vc, {
			scope: n,
			open: r,
			onOpenChange: f,
			content: l,
			onContentChange: u,
			children: /* @__PURE__ */ (0, J.jsx)(Uc, {
				scope: n,
				onClose: e.useCallback(() => f(!1), [f]),
				isUsingKeyboardRef: d,
				dir: p,
				modal: s,
				children: i
			})
		})
	});
};
Gc.displayName = Nc;
var Kc = "MenuAnchor", qc = e.forwardRef((e, t) => {
	let { __scopeMenu: n, ...r } = e, i = zc(n);
	return /* @__PURE__ */ (0, J.jsx)(rc, {
		...i,
		...r,
		ref: t
	});
});
qc.displayName = Kc;
var Jc = "MenuPortal", [Yc, Xc] = Lc(Jc, { forceMount: void 0 }), Zc = (e) => {
	let { __scopeMenu: t, forceMount: n, children: r, container: i } = e, a = Hc(Jc, t);
	return /* @__PURE__ */ (0, J.jsx)(Yc, {
		scope: t,
		forceMount: n,
		children: /* @__PURE__ */ (0, J.jsx)(Tn, {
			present: n || a.open,
			children: /* @__PURE__ */ (0, J.jsx)(Cn, {
				asChild: !0,
				container: i,
				children: r
			})
		})
	});
};
Zc.displayName = Jc;
var Qc = "MenuContent", [$c, el] = Lc(Qc), tl = e.forwardRef((e, t) => {
	let n = Xc(Qc, e.__scopeMenu), { forceMount: r = n.forceMount, ...i } = e, a = Hc(Qc, e.__scopeMenu), o = Wc(Qc, e.__scopeMenu);
	return /* @__PURE__ */ (0, J.jsx)(Pc.Provider, {
		scope: e.__scopeMenu,
		children: /* @__PURE__ */ (0, J.jsx)(Tn, {
			present: r || a.open,
			children: /* @__PURE__ */ (0, J.jsx)(Pc.Slot, {
				scope: e.__scopeMenu,
				children: o.modal ? /* @__PURE__ */ (0, J.jsx)(nl, {
					...i,
					ref: t
				}) : /* @__PURE__ */ (0, J.jsx)(rl, {
					...i,
					ref: t
				})
			})
		})
	});
}), nl = e.forwardRef((t, n) => {
	let r = Hc(Qc, t.__scopeMenu), i = e.useRef(null), a = q(n, i);
	return e.useEffect(() => {
		let e = i.current;
		if (e) return Qr(e);
	}, []), /* @__PURE__ */ (0, J.jsx)(al, {
		...t,
		ref: a,
		trapFocus: r.open,
		disableOutsidePointerEvents: r.open,
		disableOutsideScroll: !0,
		onFocusOutside: X(t.onFocusOutside, (e) => e.preventDefault(), { checkForDefaultPrevented: !1 }),
		onDismiss: () => r.onOpenChange(!1)
	});
}), rl = e.forwardRef((e, t) => {
	let n = Hc(Qc, e.__scopeMenu);
	return /* @__PURE__ */ (0, J.jsx)(al, {
		...e,
		ref: t,
		trapFocus: !1,
		disableOutsidePointerEvents: !1,
		disableOutsideScroll: !1,
		onDismiss: () => n.onOpenChange(!1)
	});
}), il = /* @__PURE__ */ $e("MenuContent.ScrollLock"), al = e.forwardRef((t, n) => {
	let { __scopeMenu: r, loop: i = !1, trapFocus: a, onOpenAutoFocus: o, onCloseAutoFocus: s, disableOutsidePointerEvents: c, onEntryFocus: l, onEscapeKeyDown: u, onPointerDownOutside: d, onFocusOutside: f, onInteractOutside: p, onDismiss: m, disableOutsideScroll: h, ...g } = t, _ = Hc(Qc, r), v = Wc(Qc, r), y = zc(r), b = Bc(r), x = Fc(r), [S, C] = e.useState(null), w = e.useRef(null), T = q(n, w, _.onContentChange), E = e.useRef(0), D = e.useRef(""), O = e.useRef(0), k = e.useRef(null), A = e.useRef("right"), j = e.useRef(0), M = h ? Ur : e.Fragment, N = h ? {
		as: il,
		allowPinchZoom: !0
	} : void 0, P = (e) => {
		let t = D.current + e, n = x().filter((e) => !e.disabled), r = document.activeElement, i = n.find((e) => e.ref.current === r)?.textValue, a = Ul(n.map((e) => e.textValue), t, i), o = n.find((e) => e.textValue === a)?.ref.current;
		(function e(t) {
			D.current = t, window.clearTimeout(E.current), t !== "" && (E.current = window.setTimeout(() => e(""), 1e3));
		})(t), o && setTimeout(() => o.focus());
	};
	e.useEffect(() => () => window.clearTimeout(E.current), []), Nn();
	let F = e.useCallback((e) => A.current === k.current?.side && Gl(e, k.current?.area), []);
	return /* @__PURE__ */ (0, J.jsx)($c, {
		scope: r,
		searchRef: D,
		onItemEnter: e.useCallback((e) => {
			F(e) && e.preventDefault();
		}, [F]),
		onItemLeave: e.useCallback((e) => {
			F(e) || (w.current?.focus(), C(null));
		}, [F]),
		onTriggerLeave: e.useCallback((e) => {
			F(e) && e.preventDefault();
		}, [F]),
		pointerGraceTimerRef: O,
		onPointerGraceIntentChange: e.useCallback((e) => {
			k.current = e;
		}, []),
		children: /* @__PURE__ */ (0, J.jsx)(M, {
			...N,
			children: /* @__PURE__ */ (0, J.jsx)(un, {
				asChild: !0,
				trapped: a,
				onMountAutoFocus: X(o, (e) => {
					e.preventDefault(), w.current?.focus({ preventScroll: !0 });
				}),
				onUnmountAutoFocus: s,
				children: /* @__PURE__ */ (0, J.jsx)(Qt, {
					asChild: !0,
					disableOutsidePointerEvents: c,
					onEscapeKeyDown: u,
					onPointerDownOutside: d,
					onFocusOutside: f,
					onInteractOutside: p,
					onDismiss: m,
					children: /* @__PURE__ */ (0, J.jsx)(Tc, {
						asChild: !0,
						...b,
						dir: v.dir,
						orientation: "vertical",
						loop: i,
						currentTabStopId: S,
						onCurrentTabStopIdChange: C,
						onEntryFocus: X(l, (e) => {
							v.isUsingKeyboardRef.current || e.preventDefault();
						}),
						preventScrollOnEntryFocus: !0,
						children: /* @__PURE__ */ (0, J.jsx)(ic, {
							role: "menu",
							"aria-orientation": "vertical",
							"data-state": Rl(_.open),
							"data-radix-menu-content": "",
							dir: v.dir,
							...y,
							...g,
							ref: T,
							style: {
								outline: "none",
								...g.style
							},
							onKeyDown: X(g.onKeyDown, (e) => {
								let t = e.target.closest("[data-radix-menu-content]") === e.currentTarget, n = e.ctrlKey || e.altKey || e.metaKey, r = e.key.length === 1;
								t && (e.key === "Tab" && e.preventDefault(), !n && r && P(e.key));
								let i = w.current;
								if (e.target !== i || !Ac.includes(e.key)) return;
								e.preventDefault();
								let a = x().filter((e) => !e.disabled).map((e) => e.ref.current);
								kc.includes(e.key) && a.reverse(), Vl(a);
							}),
							onBlur: X(t.onBlur, (e) => {
								e.currentTarget.contains(e.target) || (window.clearTimeout(E.current), D.current = "");
							}),
							onPointerMove: X(t.onPointerMove, Kl((e) => {
								let t = e.target, n = j.current !== e.clientX;
								e.currentTarget.contains(t) && n && (A.current = e.clientX > j.current ? "right" : "left", j.current = e.clientX);
							}))
						})
					})
				})
			})
		})
	});
});
tl.displayName = Qc;
var ol = "MenuGroup", sl = e.forwardRef((e, t) => {
	let { __scopeMenu: n, ...r } = e;
	return /* @__PURE__ */ (0, J.jsx)(Y.div, {
		role: "group",
		...r,
		ref: t
	});
});
sl.displayName = ol;
var cl = "MenuLabel", ll = e.forwardRef((e, t) => {
	let { __scopeMenu: n, ...r } = e;
	return /* @__PURE__ */ (0, J.jsx)(Y.div, {
		...r,
		ref: t
	});
});
ll.displayName = cl;
var ul = "MenuItem", dl = "menu.itemSelect", fl = e.forwardRef((t, n) => {
	let { disabled: r = !1, onSelect: i, ...a } = t, o = e.useRef(null), s = Wc(ul, t.__scopeMenu), c = el(ul, t.__scopeMenu), l = q(n, o), u = e.useRef(!1), d = () => {
		let e = o.current;
		if (!r && e) {
			let t = new CustomEvent(dl, {
				bubbles: !0,
				cancelable: !0
			});
			e.addEventListener(dl, (e) => i?.(e), { once: !0 }), Et(e, t), t.defaultPrevented ? u.current = !1 : s.onClose();
		}
	};
	return /* @__PURE__ */ (0, J.jsx)(pl, {
		...a,
		ref: l,
		disabled: r,
		onClick: X(t.onClick, d),
		onPointerDown: (e) => {
			t.onPointerDown?.(e), u.current = !0;
		},
		onPointerUp: X(t.onPointerUp, (e) => {
			u.current || e.currentTarget?.click();
		}),
		onKeyDown: X(t.onKeyDown, (e) => {
			let t = c.searchRef.current !== "";
			r || t && e.key === " " || Dc.includes(e.key) && (e.currentTarget.click(), e.preventDefault());
		})
	});
});
fl.displayName = ul;
var pl = e.forwardRef((t, n) => {
	let { __scopeMenu: r, disabled: i = !1, textValue: a, ...o } = t, s = el(ul, r), c = Bc(r), l = e.useRef(null), u = q(n, l), [d, f] = e.useState(!1), [p, m] = e.useState("");
	return e.useEffect(() => {
		let e = l.current;
		e && m((e.textContent ?? "").trim());
	}, [o.children]), /* @__PURE__ */ (0, J.jsx)(Pc.ItemSlot, {
		scope: r,
		disabled: i,
		textValue: a ?? p,
		children: /* @__PURE__ */ (0, J.jsx)(Ec, {
			asChild: !0,
			...c,
			focusable: !i,
			children: /* @__PURE__ */ (0, J.jsx)(Y.div, {
				role: "menuitem",
				"data-highlighted": d ? "" : void 0,
				"aria-disabled": i || void 0,
				"data-disabled": i ? "" : void 0,
				...o,
				ref: u,
				onPointerMove: X(t.onPointerMove, Kl((e) => {
					i ? s.onItemLeave(e) : (s.onItemEnter(e), e.defaultPrevented || e.currentTarget.focus({ preventScroll: !0 }));
				})),
				onPointerLeave: X(t.onPointerLeave, Kl((e) => s.onItemLeave(e))),
				onFocus: X(t.onFocus, () => f(!0)),
				onBlur: X(t.onBlur, () => f(!1))
			})
		})
	});
}), ml = "MenuCheckboxItem", hl = e.forwardRef((e, t) => {
	let { checked: n = !1, onCheckedChange: r, ...i } = e;
	return /* @__PURE__ */ (0, J.jsx)(Cl, {
		scope: e.__scopeMenu,
		checked: n,
		children: /* @__PURE__ */ (0, J.jsx)(fl, {
			role: "menuitemcheckbox",
			"aria-checked": zl(n) ? "mixed" : n,
			...i,
			ref: t,
			"data-state": Bl(n),
			onSelect: X(i.onSelect, () => r?.(zl(n) ? !0 : !n), { checkForDefaultPrevented: !1 })
		})
	});
});
hl.displayName = ml;
var gl = "MenuRadioGroup", [_l, vl] = Lc(gl, {
	value: void 0,
	onValueChange: () => {}
}), yl = e.forwardRef((e, t) => {
	let { value: n, onValueChange: r, ...i } = e, a = Wt(r);
	return /* @__PURE__ */ (0, J.jsx)(_l, {
		scope: e.__scopeMenu,
		value: n,
		onValueChange: a,
		children: /* @__PURE__ */ (0, J.jsx)(sl, {
			...i,
			ref: t
		})
	});
});
yl.displayName = gl;
var bl = "MenuRadioItem", xl = e.forwardRef((e, t) => {
	let { value: n, ...r } = e, i = vl(bl, e.__scopeMenu), a = n === i.value;
	return /* @__PURE__ */ (0, J.jsx)(Cl, {
		scope: e.__scopeMenu,
		checked: a,
		children: /* @__PURE__ */ (0, J.jsx)(fl, {
			role: "menuitemradio",
			"aria-checked": a,
			...r,
			ref: t,
			"data-state": Bl(a),
			onSelect: X(r.onSelect, () => i.onValueChange?.(n), { checkForDefaultPrevented: !1 })
		})
	});
});
xl.displayName = bl;
var Sl = "MenuItemIndicator", [Cl, wl] = Lc(Sl, { checked: !1 }), Tl = e.forwardRef((e, t) => {
	let { __scopeMenu: n, forceMount: r, ...i } = e, a = wl(Sl, n);
	return /* @__PURE__ */ (0, J.jsx)(Tn, {
		present: r || zl(a.checked) || a.checked === !0,
		children: /* @__PURE__ */ (0, J.jsx)(Y.span, {
			...i,
			ref: t,
			"data-state": Bl(a.checked)
		})
	});
});
Tl.displayName = Sl;
var El = "MenuSeparator", Dl = e.forwardRef((e, t) => {
	let { __scopeMenu: n, ...r } = e;
	return /* @__PURE__ */ (0, J.jsx)(Y.div, {
		role: "separator",
		"aria-orientation": "horizontal",
		...r,
		ref: t
	});
});
Dl.displayName = El;
var Ol = "MenuArrow", kl = e.forwardRef((e, t) => {
	let { __scopeMenu: n, ...r } = e, i = zc(n);
	return /* @__PURE__ */ (0, J.jsx)(ac, {
		...i,
		...r,
		ref: t
	});
});
kl.displayName = Ol;
var Al = "MenuSub", [jl, Ml] = Lc(Al), Nl = (t) => {
	let { __scopeMenu: n, children: r, open: i = !1, onOpenChange: a } = t, o = Hc(Al, n), s = zc(n), [c, l] = e.useState(null), [u, d] = e.useState(null), f = Wt(a);
	return e.useEffect(() => (o.open === !1 && f(!1), () => f(!1)), [o.open, f]), /* @__PURE__ */ (0, J.jsx)(nc, {
		...s,
		children: /* @__PURE__ */ (0, J.jsx)(Vc, {
			scope: n,
			open: i,
			onOpenChange: f,
			content: u,
			onContentChange: d,
			children: /* @__PURE__ */ (0, J.jsx)(jl, {
				scope: n,
				contentId: zt(),
				triggerId: zt(),
				trigger: c,
				onTriggerChange: l,
				children: r
			})
		})
	});
};
Nl.displayName = Al;
var Pl = "MenuSubTrigger", Fl = e.forwardRef((t, n) => {
	let r = Hc(Pl, t.__scopeMenu), i = Wc(Pl, t.__scopeMenu), a = Ml(Pl, t.__scopeMenu), o = el(Pl, t.__scopeMenu), s = e.useRef(null), { pointerGraceTimerRef: c, onPointerGraceIntentChange: l } = o, u = { __scopeMenu: t.__scopeMenu }, d = e.useCallback(() => {
		s.current && window.clearTimeout(s.current), s.current = null;
	}, []);
	return e.useEffect(() => d, [d]), e.useEffect(() => {
		let e = c.current;
		return () => {
			window.clearTimeout(e), l(null);
		};
	}, [c, l]), /* @__PURE__ */ (0, J.jsx)(qc, {
		asChild: !0,
		...u,
		children: /* @__PURE__ */ (0, J.jsx)(pl, {
			id: a.triggerId,
			"aria-haspopup": "menu",
			"aria-expanded": r.open,
			"aria-controls": r.open ? a.contentId : void 0,
			"data-state": Rl(r.open),
			...t,
			ref: Qe(n, a.onTriggerChange),
			onClick: (e) => {
				t.onClick?.(e), !(t.disabled || e.defaultPrevented) && (e.currentTarget.focus(), r.open || r.onOpenChange(!0));
			},
			onPointerMove: X(t.onPointerMove, Kl((e) => {
				o.onItemEnter(e), !e.defaultPrevented && !t.disabled && !r.open && !s.current && (o.onPointerGraceIntentChange(null), s.current = window.setTimeout(() => {
					r.onOpenChange(!0), d();
				}, 100));
			})),
			onPointerLeave: X(t.onPointerLeave, Kl((e) => {
				d();
				let t = r.content?.getBoundingClientRect();
				if (t) {
					let n = r.content?.dataset.side, i = n === "right", a = i ? -5 : 5, s = t[i ? "left" : "right"], l = t[i ? "right" : "left"];
					o.onPointerGraceIntentChange({
						area: [
							{
								x: e.clientX + a,
								y: e.clientY
							},
							{
								x: s,
								y: t.top
							},
							{
								x: l,
								y: t.top
							},
							{
								x: l,
								y: t.bottom
							},
							{
								x: s,
								y: t.bottom
							}
						],
						side: n
					}), window.clearTimeout(c.current), c.current = window.setTimeout(() => o.onPointerGraceIntentChange(null), 300);
				} else {
					if (o.onTriggerLeave(e), e.defaultPrevented) return;
					o.onPointerGraceIntentChange(null);
				}
			})),
			onKeyDown: X(t.onKeyDown, (e) => {
				let n = o.searchRef.current !== "";
				t.disabled || n && e.key === " " || jc[i.dir].includes(e.key) && (r.onOpenChange(!0), r.content?.focus(), e.preventDefault());
			})
		})
	});
});
Fl.displayName = Pl;
var Il = "MenuSubContent", Ll = e.forwardRef((t, n) => {
	let r = Xc(Qc, t.__scopeMenu), { forceMount: i = r.forceMount, align: a = "start", ...o } = t, s = Hc(Qc, t.__scopeMenu), c = Wc(Qc, t.__scopeMenu), l = Ml(Il, t.__scopeMenu), u = e.useRef(null), d = q(n, u);
	return /* @__PURE__ */ (0, J.jsx)(Pc.Provider, {
		scope: t.__scopeMenu,
		children: /* @__PURE__ */ (0, J.jsx)(Tn, {
			present: i || s.open,
			children: /* @__PURE__ */ (0, J.jsx)(Pc.Slot, {
				scope: t.__scopeMenu,
				children: /* @__PURE__ */ (0, J.jsx)(al, {
					id: l.contentId,
					"aria-labelledby": l.triggerId,
					...o,
					ref: d,
					align: a,
					side: c.dir === "rtl" ? "left" : "right",
					disableOutsidePointerEvents: !1,
					disableOutsideScroll: !1,
					trapFocus: !1,
					onOpenAutoFocus: (e) => {
						c.isUsingKeyboardRef.current && u.current?.focus(), e.preventDefault();
					},
					onCloseAutoFocus: (e) => e.preventDefault(),
					onFocusOutside: X(t.onFocusOutside, (e) => {
						e.target !== l.trigger && s.onOpenChange(!1);
					}),
					onEscapeKeyDown: X(t.onEscapeKeyDown, (e) => {
						c.onClose(), e.preventDefault();
					}),
					onKeyDown: X(t.onKeyDown, (e) => {
						let t = e.currentTarget.contains(e.target), n = Mc[c.dir].includes(e.key);
						t && n && (s.onOpenChange(!1), l.trigger?.focus(), e.preventDefault());
					})
				})
			})
		})
	});
});
Ll.displayName = Il;
function Rl(e) {
	return e ? "open" : "closed";
}
function zl(e) {
	return e === "indeterminate";
}
function Bl(e) {
	return zl(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function Vl(e) {
	let t = document.activeElement;
	for (let n of e) if (n === t || (n.focus(), document.activeElement !== t)) return;
}
function Hl(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
function Ul(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = Hl(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
function Wl(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e], s = t[a], c = o.x, l = o.y, u = s.x, d = s.y;
		l > r != d > r && n < (u - c) * (r - l) / (d - l) + c && (i = !i);
	}
	return i;
}
function Gl(e, t) {
	return t ? Wl({
		x: e.clientX,
		y: e.clientY
	}, t) : !1;
}
function Kl(e) {
	return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
var ql = Gc, Jl = qc, Yl = Zc, Xl = tl, Zl = sl, Ql = ll, $l = fl, eu = hl, tu = yl, nu = xl, ru = Tl, iu = Dl, au = kl, ou = Nl, su = Fl, cu = Ll, lu = "DropdownMenu", [uu, du] = Ft(lu, [Rc]), Q = Rc(), [fu, pu] = uu(lu), mu = (t) => {
	let { __scopeDropdownMenu: n, children: r, dir: i, open: a, defaultOpen: o, onOpenChange: s, modal: c = !0 } = t, l = Q(n), u = e.useRef(null), [d, f] = Vt({
		prop: a,
		defaultProp: o ?? !1,
		onChange: s,
		caller: lu
	});
	return /* @__PURE__ */ (0, J.jsx)(fu, {
		scope: n,
		triggerId: zt(),
		triggerRef: u,
		contentId: zt(),
		open: d,
		onOpenChange: f,
		onOpenToggle: e.useCallback(() => f((e) => !e), [f]),
		modal: c,
		children: /* @__PURE__ */ (0, J.jsx)(ql, {
			...l,
			open: d,
			onOpenChange: f,
			dir: i,
			modal: c,
			children: r
		})
	});
};
mu.displayName = lu;
var hu = "DropdownMenuTrigger", gu = e.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, disabled: r = !1, ...i } = e, a = pu(hu, n), o = Q(n);
	return /* @__PURE__ */ (0, J.jsx)(Jl, {
		asChild: !0,
		...o,
		children: /* @__PURE__ */ (0, J.jsx)(Y.button, {
			type: "button",
			id: a.triggerId,
			"aria-haspopup": "menu",
			"aria-expanded": a.open,
			"aria-controls": a.open ? a.contentId : void 0,
			"data-state": a.open ? "open" : "closed",
			"data-disabled": r ? "" : void 0,
			disabled: r,
			...i,
			ref: Qe(t, a.triggerRef),
			onPointerDown: X(e.onPointerDown, (e) => {
				!r && e.button === 0 && e.ctrlKey === !1 && (a.onOpenToggle(), a.open || e.preventDefault());
			}),
			onKeyDown: X(e.onKeyDown, (e) => {
				r || (["Enter", " "].includes(e.key) && a.onOpenToggle(), e.key === "ArrowDown" && a.onOpenChange(!0), [
					"Enter",
					" ",
					"ArrowDown"
				].includes(e.key) && e.preventDefault());
			})
		})
	});
});
gu.displayName = hu;
var _u = "DropdownMenuPortal", vu = (e) => {
	let { __scopeDropdownMenu: t, ...n } = e, r = Q(t);
	return /* @__PURE__ */ (0, J.jsx)(Yl, {
		...r,
		...n
	});
};
vu.displayName = _u;
var yu = "DropdownMenuContent", bu = e.forwardRef((t, n) => {
	let { __scopeDropdownMenu: r, ...i } = t, a = pu(yu, r), o = Q(r), s = e.useRef(!1);
	return /* @__PURE__ */ (0, J.jsx)(Xl, {
		id: a.contentId,
		"aria-labelledby": a.triggerId,
		...o,
		...i,
		ref: n,
		onCloseAutoFocus: X(t.onCloseAutoFocus, (e) => {
			s.current || a.triggerRef.current?.focus(), s.current = !1, e.preventDefault();
		}),
		onInteractOutside: X(t.onInteractOutside, (e) => {
			let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, r = t.button === 2 || n;
			(!a.modal || r) && (s.current = !0);
		}),
		style: {
			...t.style,
			"--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
			"--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
			"--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
			"--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
			"--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
		}
	});
});
bu.displayName = yu;
var xu = "DropdownMenuGroup", Su = e.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Q(n);
	return /* @__PURE__ */ (0, J.jsx)(Zl, {
		...i,
		...r,
		ref: t
	});
});
Su.displayName = xu;
var Cu = "DropdownMenuLabel", wu = e.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Q(n);
	return /* @__PURE__ */ (0, J.jsx)(Ql, {
		...i,
		...r,
		ref: t
	});
});
wu.displayName = Cu;
var Tu = "DropdownMenuItem", Eu = e.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Q(n);
	return /* @__PURE__ */ (0, J.jsx)($l, {
		...i,
		...r,
		ref: t
	});
});
Eu.displayName = Tu;
var Du = "DropdownMenuCheckboxItem", Ou = e.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Q(n);
	return /* @__PURE__ */ (0, J.jsx)(eu, {
		...i,
		...r,
		ref: t
	});
});
Ou.displayName = Du;
var ku = "DropdownMenuRadioGroup", Au = e.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Q(n);
	return /* @__PURE__ */ (0, J.jsx)(tu, {
		...i,
		...r,
		ref: t
	});
});
Au.displayName = ku;
var ju = "DropdownMenuRadioItem", Mu = e.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Q(n);
	return /* @__PURE__ */ (0, J.jsx)(nu, {
		...i,
		...r,
		ref: t
	});
});
Mu.displayName = ju;
var Nu = "DropdownMenuItemIndicator", Pu = e.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Q(n);
	return /* @__PURE__ */ (0, J.jsx)(ru, {
		...i,
		...r,
		ref: t
	});
});
Pu.displayName = Nu;
var Fu = "DropdownMenuSeparator", Iu = e.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Q(n);
	return /* @__PURE__ */ (0, J.jsx)(iu, {
		...i,
		...r,
		ref: t
	});
});
Iu.displayName = Fu;
var Lu = "DropdownMenuArrow", Ru = e.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Q(n);
	return /* @__PURE__ */ (0, J.jsx)(au, {
		...i,
		...r,
		ref: t
	});
});
Ru.displayName = Lu;
var zu = (e) => {
	let { __scopeDropdownMenu: t, children: n, open: r, onOpenChange: i, defaultOpen: a } = e, o = Q(t), [s, c] = Vt({
		prop: r,
		defaultProp: a ?? !1,
		onChange: i,
		caller: "DropdownMenuSub"
	});
	return /* @__PURE__ */ (0, J.jsx)(ou, {
		...o,
		open: s,
		onOpenChange: c,
		children: n
	});
}, Bu = "DropdownMenuSubTrigger", Vu = e.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Q(n);
	return /* @__PURE__ */ (0, J.jsx)(su, {
		...i,
		...r,
		ref: t
	});
});
Vu.displayName = Bu;
var Hu = "DropdownMenuSubContent", Uu = e.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Q(n);
	return /* @__PURE__ */ (0, J.jsx)(cu, {
		...i,
		...r,
		ref: t,
		style: {
			...e.style,
			"--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
			"--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
			"--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
			"--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
			"--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
		}
	});
});
Uu.displayName = Hu;
var Wu = mu, Gu = gu, Ku = vu, qu = bu, Ju = Su, Yu = wu, Xu = Eu, Zu = Ou, Qu = Au, $u = Mu, ed = Pu, td = Iu, nd = zu, rd = Vu, id = Uu, ad = Wu, od = Gu, sd = Ju, cd = Ku, ld = nd, ud = Qu, dd = e.forwardRef(({ className: e, inset: t, children: n, ...r }, i) => /* @__PURE__ */ (0, J.jsxs)(rd, {
	ref: i,
	className: K("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", t && "pl-8", e),
	...r,
	children: [n, /* @__PURE__ */ (0, J.jsx)($i, { className: "ml-auto" })]
}));
dd.displayName = rd.displayName;
var fd = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(id, {
	ref: n,
	className: K("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[--radix-dropdown-menu-content-transform-origin]", e),
	...t
}));
fd.displayName = id.displayName;
var pd = e.forwardRef(({ className: e, sideOffset: t = 4, ...n }, r) => /* @__PURE__ */ (0, J.jsx)(Ku, { children: /* @__PURE__ */ (0, J.jsx)(qu, {
	ref: r,
	sideOffset: t,
	className: K("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[--radix-dropdown-menu-content-transform-origin]", e),
	...n
}) }));
pd.displayName = qu.displayName;
var md = e.forwardRef(({ className: e, inset: t, ...n }, r) => /* @__PURE__ */ (0, J.jsx)(Xu, {
	ref: r,
	className: K("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", t && "pl-8", e),
	...n
}));
md.displayName = Xu.displayName;
var hd = e.forwardRef(({ className: e, children: t, checked: n, ...r }, i) => /* @__PURE__ */ (0, J.jsxs)(Zu, {
	ref: i,
	className: K("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", e),
	checked: n,
	...r,
	children: [/* @__PURE__ */ (0, J.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, J.jsx)(ed, { children: /* @__PURE__ */ (0, J.jsx)(Zi, { className: "h-4 w-4" }) })
	}), t]
}));
hd.displayName = Zu.displayName;
var gd = e.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ (0, J.jsxs)($u, {
	ref: r,
	className: K("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", e),
	...n,
	children: [/* @__PURE__ */ (0, J.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, J.jsx)(ed, { children: /* @__PURE__ */ (0, J.jsx)(na, { className: "h-2 w-2 fill-current" }) })
	}), t]
}));
gd.displayName = $u.displayName;
var _d = e.forwardRef(({ className: e, inset: t, ...n }, r) => /* @__PURE__ */ (0, J.jsx)(Yu, {
	ref: r,
	className: K("px-2 py-1.5 text-sm font-semibold", t && "pl-8", e),
	...n
}));
_d.displayName = Yu.displayName;
var vd = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(td, {
	ref: n,
	className: K("-mx-1 my-1 h-px bg-muted", e),
	...t
}));
vd.displayName = td.displayName;
var yd = ({ className: e, ...t }) => /* @__PURE__ */ (0, J.jsx)("span", {
	className: K("ml-auto text-xs tracking-widest opacity-60", e),
	...t
});
yd.displayName = "DropdownMenuShortcut";
//#endregion
//#region node_modules/@radix-ui/number/dist/index.mjs
function bd(e, [t, n]) {
	return Math.min(n, Math.max(t, e));
}
//#endregion
//#region node_modules/@radix-ui/react-use-previous/dist/index.mjs
function xd(t) {
	let n = e.useRef({
		value: t,
		previous: t
	});
	return e.useMemo(() => (n.current.value !== t && (n.current.previous = n.current.value, n.current.value = t), n.current.previous), [t]);
}
//#endregion
//#region node_modules/@radix-ui/react-visually-hidden/dist/index.mjs
var Sd = Object.freeze({
	position: "absolute",
	border: 0,
	width: 1,
	height: 1,
	padding: 0,
	margin: -1,
	overflow: "hidden",
	clip: "rect(0, 0, 0, 0)",
	whiteSpace: "nowrap",
	wordWrap: "normal"
}), Cd = "VisuallyHidden", wd = e.forwardRef((e, t) => /* @__PURE__ */ (0, J.jsx)(Y.span, {
	...e,
	ref: t,
	style: {
		...Sd,
		...e.style
	}
}));
wd.displayName = Cd;
//#endregion
//#region node_modules/@radix-ui/react-select/dist/index.mjs
var Td = [
	" ",
	"Enter",
	"ArrowUp",
	"ArrowDown"
], Ed = [" ", "Enter"], Dd = "Select", [Od, kd, Ad] = va(Dd), [jd, Md] = Ft(Dd, [Ad, Bs]), Nd = Bs(), [Pd, Fd] = jd(Dd), [Id, Ld] = jd(Dd), Rd = "SelectProvider";
function zd(t) {
	let { __scopeSelect: n, children: r, open: i, defaultOpen: a, onOpenChange: o, value: s, defaultValue: c, onValueChange: l, dir: u, name: d, autoComplete: f, disabled: p, required: m, form: h, internal_do_not_use_render: g } = t, _ = Nd(n), [v, y] = e.useState(null), [b, x] = e.useState(null), [S, C] = e.useState(!1), w = ba(u), [T, E] = Vt({
		prop: i,
		defaultProp: a ?? !1,
		onChange: o,
		caller: Dd
	}), [D, O] = Vt({
		prop: s,
		defaultProp: c,
		onChange: l,
		caller: Dd
	}), k = e.useRef(null), A = v ? !!h || !!v.closest("form") : !0, [j, M] = e.useState(/* @__PURE__ */ new Set()), N = zt(), P = Array.from(j).map((e) => e.props.value).join(";"), F = e.useCallback((e) => {
		M((t) => new Set(t).add(e));
	}, []), I = e.useCallback((e) => {
		M((t) => {
			let n = new Set(t);
			return n.delete(e), n;
		});
	}, []), L = {
		required: m,
		trigger: v,
		onTriggerChange: y,
		valueNode: b,
		onValueNodeChange: x,
		valueNodeHasChildren: S,
		onValueNodeHasChildrenChange: C,
		contentId: N,
		value: D,
		onValueChange: O,
		open: T,
		onOpenChange: E,
		dir: w,
		triggerPointerDownPosRef: k,
		disabled: p,
		name: d,
		autoComplete: f,
		form: h,
		nativeOptions: j,
		nativeSelectKey: P,
		isFormControl: A
	};
	return /* @__PURE__ */ (0, J.jsx)(nc, {
		..._,
		children: /* @__PURE__ */ (0, J.jsx)(Pd, {
			scope: n,
			...L,
			children: /* @__PURE__ */ (0, J.jsx)(Od.Provider, {
				scope: n,
				children: /* @__PURE__ */ (0, J.jsx)(Id, {
					scope: n,
					onNativeOptionAdd: F,
					onNativeOptionRemove: I,
					children: Bf(g) ? g(L) : r
				})
			})
		})
	});
}
zd.displayName = Rd;
var Bd = (e) => {
	let { __scopeSelect: t, children: n, ...r } = e;
	return /* @__PURE__ */ (0, J.jsx)(zd, {
		__scopeSelect: t,
		...r,
		internal_do_not_use_render: ({ isFormControl: e }) => /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [n, e ? /* @__PURE__ */ (0, J.jsx)(zf, { __scopeSelect: t }) : null] })
	});
};
Bd.displayName = Dd;
var Vd = "SelectTrigger", Hd = e.forwardRef((t, n) => {
	let { __scopeSelect: r, disabled: i = !1, ...a } = t, o = Nd(r), s = Fd(Vd, r), c = s.disabled || i, l = q(n, s.onTriggerChange), u = kd(r), d = e.useRef("touch"), [f, p, m] = Hf((e) => {
		let t = u().filter((e) => !e.disabled), n = Uf(t, e, t.find((e) => e.value === s.value));
		n !== void 0 && s.onValueChange(n.value);
	}), h = (e) => {
		c || (s.onOpenChange(!0), m()), e && (s.triggerPointerDownPosRef.current = {
			x: Math.round(e.pageX),
			y: Math.round(e.pageY)
		});
	};
	return /* @__PURE__ */ (0, J.jsx)(rc, {
		asChild: !0,
		...o,
		children: /* @__PURE__ */ (0, J.jsx)(Y.button, {
			type: "button",
			role: "combobox",
			"aria-controls": s.open ? s.contentId : void 0,
			"aria-expanded": s.open,
			"aria-required": s.required,
			"aria-autocomplete": "none",
			dir: s.dir,
			"data-state": s.open ? "open" : "closed",
			disabled: c,
			"data-disabled": c ? "" : void 0,
			"data-placeholder": Vf(s.value) ? "" : void 0,
			...a,
			ref: l,
			onClick: X(a.onClick, (e) => {
				e.currentTarget.focus(), d.current !== "mouse" && h(e);
			}),
			onPointerDown: X(a.onPointerDown, (e) => {
				d.current = e.pointerType;
				let t = e.target;
				t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), e.button === 0 && e.ctrlKey === !1 && e.pointerType === "mouse" && (h(e), e.preventDefault());
			}),
			onKeyDown: X(a.onKeyDown, (e) => {
				let t = f.current !== "";
				!(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && p(e.key), !(t && e.key === " ") && Td.includes(e.key) && (h(), e.preventDefault());
			})
		})
	});
});
Hd.displayName = Vd;
var Ud = "SelectValue", Wd = e.forwardRef((t, n) => {
	let { __scopeSelect: r, className: i, style: a, children: o, placeholder: s = "", ...c } = t, l = Fd(Ud, r), { onValueNodeHasChildrenChange: u } = l, d = o !== void 0, f = q(n, l.onValueNodeChange);
	Z(() => {
		u(d);
	}, [u, d]);
	let p = Vf(l.value);
	return /* @__PURE__ */ (0, J.jsx)(Y.span, {
		...c,
		asChild: p ? !1 : c.asChild,
		ref: f,
		style: { pointerEvents: "none" },
		children: /* @__PURE__ */ (0, J.jsx)(e.Fragment, { children: p ? s : o }, p ? "placeholder" : "value")
	});
});
Wd.displayName = Ud;
var Gd = "SelectIcon", Kd = e.forwardRef((e, t) => {
	let { __scopeSelect: n, children: r, ...i } = e;
	return /* @__PURE__ */ (0, J.jsx)(Y.span, {
		"aria-hidden": !0,
		...i,
		ref: t,
		children: r || "▼"
	});
});
Kd.displayName = Gd;
var qd = "SelectPortal", [Jd, Yd] = jd(qd, { forceMount: void 0 }), Xd = (e) => {
	let { __scopeSelect: t, forceMount: n, ...r } = e;
	return /* @__PURE__ */ (0, J.jsx)(Jd, {
		scope: e.__scopeSelect,
		forceMount: n,
		children: /* @__PURE__ */ (0, J.jsx)(Cn, {
			asChild: !0,
			...r
		})
	});
};
Xd.displayName = qd;
var Zd = "SelectContent", Qd = e.forwardRef((t, n) => {
	let r = Yd(Zd, t.__scopeSelect), { forceMount: i = r.forceMount, ...a } = t, o = Fd(Zd, t.__scopeSelect), [s, c] = e.useState();
	return Z(() => {
		c(new DocumentFragment());
	}, []), /* @__PURE__ */ (0, J.jsx)(Tn, {
		present: i || o.open,
		children: ({ present: e }) => e ? /* @__PURE__ */ (0, J.jsx)(of, {
			...a,
			ref: n
		}) : /* @__PURE__ */ (0, J.jsx)($d, {
			...a,
			fragment: s
		})
	});
});
Qd.displayName = Zd;
var $d = e.forwardRef((e, t) => {
	let { __scopeSelect: n, children: r, fragment: i } = e;
	return i ? l.createPortal(/* @__PURE__ */ (0, J.jsx)(tf, {
		scope: n,
		children: /* @__PURE__ */ (0, J.jsx)(Od.Slot, {
			scope: n,
			children: /* @__PURE__ */ (0, J.jsx)("div", {
				ref: t,
				children: r
			})
		})
	}), i) : null;
});
$d.displayName = "SelectContentFragment";
var ef = 10, [tf, nf] = jd(Zd), rf = "SelectContentImpl", af = /* @__PURE__ */ $e("SelectContent.RemoveScroll"), of = e.forwardRef((t, n) => {
	let { __scopeSelect: r } = t, { position: i = "item-aligned", onCloseAutoFocus: a, onEscapeKeyDown: o, onPointerDownOutside: s, side: c, sideOffset: l, align: u, alignOffset: d, arrowPadding: f, collisionBoundary: p, collisionPadding: m, sticky: h, hideWhenDetached: g, avoidCollisions: _, ...v } = t, y = Fd(Zd, r), [b, x] = e.useState(null), [S, C] = e.useState(null), w = q(n, (e) => x(e)), [T, E] = e.useState(null), [D, O] = e.useState(null), k = kd(r), [A, j] = e.useState(!1), M = e.useRef(!1);
	e.useEffect(() => {
		if (b) return Qr(b);
	}, [b]), Nn();
	let N = e.useCallback((e) => {
		let [t, ...n] = k().map((e) => e.ref.current), [r] = n.slice(-1), i = document.activeElement;
		for (let n of e) if (n === i || (n?.scrollIntoView({ block: "nearest" }), n === t && S && (S.scrollTop = 0), n === r && S && (S.scrollTop = S.scrollHeight), n?.focus(), document.activeElement !== i)) return;
	}, [k, S]), P = e.useCallback(() => N([T, b]), [
		N,
		T,
		b
	]);
	e.useEffect(() => {
		A && P();
	}, [A, P]);
	let { onOpenChange: F, triggerPointerDownPosRef: I } = y;
	e.useEffect(() => {
		if (b) {
			let e = {
				x: 0,
				y: 0
			}, t = (t) => {
				e = {
					x: Math.abs(Math.round(t.pageX) - (I.current?.x ?? 0)),
					y: Math.abs(Math.round(t.pageY) - (I.current?.y ?? 0))
				};
			}, n = (n) => {
				e.x <= 10 && e.y <= 10 ? n.preventDefault() : n.composedPath().includes(b) || F(!1), document.removeEventListener("pointermove", t), I.current = null;
			};
			return I.current !== null && (document.addEventListener("pointermove", t), document.addEventListener("pointerup", n, {
				capture: !0,
				once: !0
			})), () => {
				document.removeEventListener("pointermove", t), document.removeEventListener("pointerup", n, { capture: !0 });
			};
		}
	}, [
		b,
		F,
		I
	]), e.useEffect(() => {
		let e = () => F(!1);
		return window.addEventListener("blur", e), window.addEventListener("resize", e), () => {
			window.removeEventListener("blur", e), window.removeEventListener("resize", e);
		};
	}, [F]);
	let [L, ee] = Hf((e) => {
		let t = k().filter((e) => !e.disabled), n = Uf(t, e, t.find((e) => e.ref.current === document.activeElement));
		n && setTimeout(() => n.ref.current.focus());
	}), te = e.useCallback((e, t, n) => {
		let r = !M.current && !n;
		(y.value !== void 0 && y.value === t || r) && (E(e), r && (M.current = !0));
	}, [y.value]), ne = e.useCallback(() => b?.focus(), [b]), R = e.useCallback((e, t, n) => {
		let r = !M.current && !n;
		(y.value !== void 0 && y.value === t || r) && O(e);
	}, [y.value]), z = i === "popper" ? uf : cf, re = z === uf ? {
		side: c,
		sideOffset: l,
		align: u,
		alignOffset: d,
		arrowPadding: f,
		collisionBoundary: p,
		collisionPadding: m,
		sticky: h,
		hideWhenDetached: g,
		avoidCollisions: _
	} : {};
	return /* @__PURE__ */ (0, J.jsx)(tf, {
		scope: r,
		content: b,
		viewport: S,
		onViewportChange: C,
		itemRefCallback: te,
		selectedItem: T,
		onItemLeave: ne,
		itemTextRefCallback: R,
		focusSelectedItem: P,
		selectedItemText: D,
		position: i,
		isPositioned: A,
		searchRef: L,
		children: /* @__PURE__ */ (0, J.jsx)(Ur, {
			as: af,
			allowPinchZoom: !0,
			children: /* @__PURE__ */ (0, J.jsx)(un, {
				asChild: !0,
				trapped: y.open,
				onMountAutoFocus: (e) => {
					e.preventDefault();
				},
				onUnmountAutoFocus: X(a, (e) => {
					y.trigger?.focus({ preventScroll: !0 }), e.preventDefault();
				}),
				children: /* @__PURE__ */ (0, J.jsx)(Qt, {
					asChild: !0,
					disableOutsidePointerEvents: !0,
					onEscapeKeyDown: o,
					onPointerDownOutside: s,
					onFocusOutside: (e) => e.preventDefault(),
					onDismiss: () => y.onOpenChange(!1),
					children: /* @__PURE__ */ (0, J.jsx)(z, {
						role: "listbox",
						id: y.contentId,
						"data-state": y.open ? "open" : "closed",
						dir: y.dir,
						onContextMenu: (e) => e.preventDefault(),
						...v,
						...re,
						onPlaced: () => j(!0),
						ref: w,
						style: {
							display: "flex",
							flexDirection: "column",
							outline: "none",
							...v.style
						},
						onKeyDown: X(v.onKeyDown, (e) => {
							let t = e.ctrlKey || e.altKey || e.metaKey;
							if (e.key === "Tab" && e.preventDefault(), !t && e.key.length === 1 && ee(e.key), [
								"ArrowUp",
								"ArrowDown",
								"Home",
								"End"
							].includes(e.key)) {
								let t = k().filter((e) => !e.disabled).map((e) => e.ref.current);
								if (["ArrowUp", "End"].includes(e.key) && (t = t.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(e.key)) {
									let n = e.target, r = t.indexOf(n);
									t = t.slice(r + 1);
								}
								setTimeout(() => N(t)), e.preventDefault();
							}
						})
					})
				})
			})
		})
	});
});
of.displayName = rf;
var sf = "SelectItemAlignedPosition", cf = e.forwardRef((t, n) => {
	let { __scopeSelect: r, onPlaced: i, ...a } = t, o = Fd(Zd, r), s = nf(Zd, r), [c, l] = e.useState(null), [u, d] = e.useState(null), f = q(n, (e) => d(e)), p = kd(r), m = e.useRef(!1), h = e.useRef(!0), { viewport: g, selectedItem: _, selectedItemText: v, focusSelectedItem: y } = s, b = e.useCallback(() => {
		if (o.trigger && o.valueNode && c && u && g && _ && v) {
			let e = o.trigger.getBoundingClientRect(), t = u.getBoundingClientRect(), n = o.valueNode.getBoundingClientRect(), r = v.getBoundingClientRect();
			if (o.dir !== "rtl") {
				let i = r.left - t.left, a = n.left - i, o = e.left - a, s = e.width + o, l = Math.max(s, t.width), u = window.innerWidth - ef, d = bd(a, [ef, Math.max(ef, u - l)]);
				c.style.minWidth = s + "px", c.style.left = d + "px";
			} else {
				let i = t.right - r.right, a = window.innerWidth - n.right - i, o = window.innerWidth - e.right - a, s = e.width + o, l = Math.max(s, t.width), u = window.innerWidth - ef, d = bd(a, [ef, Math.max(ef, u - l)]);
				c.style.minWidth = s + "px", c.style.right = d + "px";
			}
			let a = p(), s = window.innerHeight - ef * 2, l = g.scrollHeight, d = window.getComputedStyle(u), f = parseInt(d.borderTopWidth, 10), h = parseInt(d.paddingTop, 10), y = parseInt(d.borderBottomWidth, 10), b = parseInt(d.paddingBottom, 10), x = f + h + l + b + y, S = Math.min(_.offsetHeight * 5, x), C = window.getComputedStyle(g), w = parseInt(C.paddingTop, 10), T = parseInt(C.paddingBottom, 10), E = e.top + e.height / 2 - ef, D = s - E, O = _.offsetHeight / 2, k = _.offsetTop + O, A = f + h + k, j = x - A;
			if (A <= E) {
				let e = a.length > 0 && _ === a[a.length - 1].ref.current;
				c.style.bottom = "0px";
				let t = u.clientHeight - g.offsetTop - g.offsetHeight, n = A + Math.max(D, O + (e ? T : 0) + t + y);
				c.style.height = n + "px";
			} else {
				let e = a.length > 0 && _ === a[0].ref.current;
				c.style.top = "0px";
				let t = Math.max(E, f + g.offsetTop + (e ? w : 0) + O) + j;
				c.style.height = t + "px", g.scrollTop = A - E + g.offsetTop;
			}
			c.style.margin = `${ef}px 0`, c.style.minHeight = S + "px", c.style.maxHeight = s + "px", i?.(), requestAnimationFrame(() => m.current = !0);
		}
	}, [
		p,
		o.trigger,
		o.valueNode,
		c,
		u,
		g,
		_,
		v,
		o.dir,
		i
	]);
	Z(() => b(), [b]);
	let [x, S] = e.useState();
	return Z(() => {
		u && S(window.getComputedStyle(u).zIndex);
	}, [u]), /* @__PURE__ */ (0, J.jsx)(df, {
		scope: r,
		contentWrapper: c,
		shouldExpandOnScrollRef: m,
		onScrollButtonChange: e.useCallback((e) => {
			e && h.current === !0 && (b(), y?.(), h.current = !1);
		}, [b, y]),
		children: /* @__PURE__ */ (0, J.jsx)("div", {
			ref: l,
			style: {
				display: "flex",
				flexDirection: "column",
				position: "fixed",
				zIndex: x
			},
			children: /* @__PURE__ */ (0, J.jsx)(Y.div, {
				...a,
				ref: f,
				style: {
					boxSizing: "border-box",
					maxHeight: "100%",
					...a.style
				}
			})
		})
	});
});
cf.displayName = sf;
var lf = "SelectPopperPosition", uf = e.forwardRef((e, t) => {
	let { __scopeSelect: n, align: r = "start", collisionPadding: i = ef, ...a } = e, o = Nd(n);
	return /* @__PURE__ */ (0, J.jsx)(ic, {
		...o,
		...a,
		ref: t,
		align: r,
		collisionPadding: i,
		style: {
			boxSizing: "border-box",
			...a.style,
			"--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
			"--radix-select-content-available-width": "var(--radix-popper-available-width)",
			"--radix-select-content-available-height": "var(--radix-popper-available-height)",
			"--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
			"--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
		}
	});
});
uf.displayName = lf;
var [df, ff] = jd(Zd, {}), pf = "SelectViewport", mf = e.forwardRef((t, n) => {
	let { __scopeSelect: r, nonce: i, ...a } = t, o = nf(pf, r), s = ff(pf, r), c = q(n, o.onViewportChange), l = e.useRef(0);
	return /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)("style", {
		dangerouslySetInnerHTML: { __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}" },
		nonce: i
	}), /* @__PURE__ */ (0, J.jsx)(Od.Slot, {
		scope: r,
		children: /* @__PURE__ */ (0, J.jsx)(Y.div, {
			"data-radix-select-viewport": "",
			role: "presentation",
			...a,
			ref: c,
			style: {
				position: "relative",
				flex: 1,
				overflow: "hidden auto",
				...a.style
			},
			onScroll: X(a.onScroll, (e) => {
				let t = e.currentTarget, { contentWrapper: n, shouldExpandOnScrollRef: r } = s;
				if (r?.current && n) {
					let e = Math.abs(l.current - t.scrollTop);
					if (e > 0) {
						let r = window.innerHeight - ef * 2, i = parseFloat(n.style.minHeight), a = parseFloat(n.style.height), o = Math.max(i, a);
						if (o < r) {
							let i = o + e, a = Math.min(r, i), s = i - a;
							n.style.height = a + "px", n.style.bottom === "0px" && (t.scrollTop = s > 0 ? s : 0, n.style.justifyContent = "flex-end");
						}
					}
				}
				l.current = t.scrollTop;
			})
		})
	})] });
});
mf.displayName = pf;
var hf = "SelectGroup", [gf, _f] = jd(hf), vf = e.forwardRef((e, t) => {
	let { __scopeSelect: n, ...r } = e, i = zt();
	return /* @__PURE__ */ (0, J.jsx)(gf, {
		scope: n,
		id: i,
		children: /* @__PURE__ */ (0, J.jsx)(Y.div, {
			role: "group",
			"aria-labelledby": i,
			...r,
			ref: t
		})
	});
});
vf.displayName = hf;
var yf = "SelectLabel", bf = e.forwardRef((e, t) => {
	let { __scopeSelect: n, ...r } = e, i = _f(yf, n);
	return /* @__PURE__ */ (0, J.jsx)(Y.div, {
		id: i.id,
		...r,
		ref: t
	});
});
bf.displayName = yf;
var xf = "SelectItem", [Sf, Cf] = jd(xf), wf = e.forwardRef((t, n) => {
	let { __scopeSelect: r, value: i, disabled: a = !1, textValue: o, ...s } = t, c = Fd(xf, r), l = nf(xf, r), u = c.value === i, [d, f] = e.useState(o ?? ""), [p, m] = e.useState(!1), h = q(n, (e) => l.itemRefCallback?.(e, i, a)), g = zt(), _ = e.useRef("touch"), v = () => {
		a || (c.onValueChange(i), c.onOpenChange(!1));
	};
	if (i === "") throw Error("A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
	return /* @__PURE__ */ (0, J.jsx)(Sf, {
		scope: r,
		value: i,
		disabled: a,
		textId: g,
		isSelected: u,
		onItemTextChange: e.useCallback((e) => {
			f((t) => t || (e?.textContent ?? "").trim());
		}, []),
		children: /* @__PURE__ */ (0, J.jsx)(Od.ItemSlot, {
			scope: r,
			value: i,
			disabled: a,
			textValue: d,
			children: /* @__PURE__ */ (0, J.jsx)(Y.div, {
				role: "option",
				"aria-labelledby": g,
				"data-highlighted": p ? "" : void 0,
				"aria-selected": u && p,
				"data-state": u ? "checked" : "unchecked",
				"aria-disabled": a || void 0,
				"data-disabled": a ? "" : void 0,
				tabIndex: a ? void 0 : -1,
				...s,
				ref: h,
				onFocus: X(s.onFocus, () => m(!0)),
				onBlur: X(s.onBlur, () => m(!1)),
				onClick: X(s.onClick, () => {
					_.current !== "mouse" && v();
				}),
				onPointerUp: X(s.onPointerUp, () => {
					_.current === "mouse" && v();
				}),
				onPointerDown: X(s.onPointerDown, (e) => {
					_.current = e.pointerType;
				}),
				onPointerMove: X(s.onPointerMove, (e) => {
					_.current = e.pointerType, a ? l.onItemLeave?.() : _.current === "mouse" && e.currentTarget.focus({ preventScroll: !0 });
				}),
				onPointerLeave: X(s.onPointerLeave, (e) => {
					e.currentTarget === document.activeElement && l.onItemLeave?.();
				}),
				onKeyDown: X(s.onKeyDown, (e) => {
					l.searchRef?.current !== "" && e.key === " " || (Ed.includes(e.key) && v(), e.key === " " && e.preventDefault());
				})
			})
		})
	});
});
wf.displayName = xf;
var Tf = "SelectItemText", Ef = e.forwardRef((t, n) => {
	let { __scopeSelect: r, className: i, style: a, ...o } = t, s = Fd(Tf, r), c = nf(Tf, r), u = Cf(Tf, r), d = Ld(Tf, r), [f, p] = e.useState(null), m = q(n, (e) => p(e), u.onItemTextChange, (e) => c.itemTextRefCallback?.(e, u.value, u.disabled)), h = f?.textContent, g = e.useMemo(() => /* @__PURE__ */ (0, J.jsx)("option", {
		value: u.value,
		disabled: u.disabled,
		children: h
	}, u.value), [
		u.disabled,
		u.value,
		h
	]), { onNativeOptionAdd: _, onNativeOptionRemove: v } = d;
	return Z(() => (_(g), () => v(g)), [
		_,
		v,
		g
	]), /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(Y.span, {
		id: u.textId,
		...o,
		ref: m
	}), u.isSelected && s.valueNode && !s.valueNodeHasChildren ? l.createPortal(o.children, s.valueNode) : null] });
});
Ef.displayName = Tf;
var Df = "SelectItemIndicator", Of = e.forwardRef((e, t) => {
	let { __scopeSelect: n, ...r } = e;
	return Cf(Df, n).isSelected ? /* @__PURE__ */ (0, J.jsx)(Y.span, {
		"aria-hidden": !0,
		...r,
		ref: t
	}) : null;
});
Of.displayName = Df;
var kf = "SelectScrollUpButton", Af = e.forwardRef((t, n) => {
	let r = nf(kf, t.__scopeSelect), i = ff(kf, t.__scopeSelect), [a, o] = e.useState(!1), s = q(n, i.onScrollButtonChange);
	return Z(() => {
		if (r.viewport && r.isPositioned) {
			let e = function() {
				o(t.scrollTop > 0);
			}, t = r.viewport;
			return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e);
		}
	}, [r.viewport, r.isPositioned]), a ? /* @__PURE__ */ (0, J.jsx)(Nf, {
		...t,
		ref: s,
		onAutoScroll: () => {
			let { viewport: e, selectedItem: t } = r;
			e && t && (e.scrollTop -= t.offsetHeight);
		}
	}) : null;
});
Af.displayName = kf;
var jf = "SelectScrollDownButton", Mf = e.forwardRef((t, n) => {
	let r = nf(jf, t.__scopeSelect), i = ff(jf, t.__scopeSelect), [a, o] = e.useState(!1), s = q(n, i.onScrollButtonChange);
	return Z(() => {
		if (r.viewport && r.isPositioned) {
			let e = function() {
				let e = t.scrollHeight - t.clientHeight;
				o(Math.ceil(t.scrollTop) < e);
			}, t = r.viewport;
			return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e);
		}
	}, [r.viewport, r.isPositioned]), a ? /* @__PURE__ */ (0, J.jsx)(Nf, {
		...t,
		ref: s,
		onAutoScroll: () => {
			let { viewport: e, selectedItem: t } = r;
			e && t && (e.scrollTop += t.offsetHeight);
		}
	}) : null;
});
Mf.displayName = jf;
var Nf = e.forwardRef((t, n) => {
	let { __scopeSelect: r, onAutoScroll: i, ...a } = t, o = nf("SelectScrollButton", r), s = e.useRef(null), c = kd(r), l = e.useCallback(() => {
		s.current !== null && (window.clearInterval(s.current), s.current = null);
	}, []);
	return e.useEffect(() => () => l(), [l]), Z(() => {
		c().find((e) => e.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: "nearest" });
	}, [c]), /* @__PURE__ */ (0, J.jsx)(Y.div, {
		"aria-hidden": !0,
		...a,
		ref: n,
		style: {
			flexShrink: 0,
			...a.style
		},
		onPointerDown: X(a.onPointerDown, () => {
			s.current === null && (s.current = window.setInterval(i, 50));
		}),
		onPointerMove: X(a.onPointerMove, () => {
			o.onItemLeave?.(), s.current === null && (s.current = window.setInterval(i, 50));
		}),
		onPointerLeave: X(a.onPointerLeave, () => {
			l();
		})
	});
}), Pf = "SelectSeparator", Ff = e.forwardRef((e, t) => {
	let { __scopeSelect: n, ...r } = e;
	return /* @__PURE__ */ (0, J.jsx)(Y.div, {
		"aria-hidden": !0,
		...r,
		ref: t
	});
});
Ff.displayName = Pf;
var If = "SelectArrow", Lf = e.forwardRef((e, t) => {
	let { __scopeSelect: n, ...r } = e, i = Nd(n);
	return nf(If, n).position === "popper" ? /* @__PURE__ */ (0, J.jsx)(ac, {
		...i,
		...r,
		ref: t
	}) : null;
});
Lf.displayName = If;
var Rf = "SelectBubbleInput", zf = e.forwardRef(({ __scopeSelect: t, ...n }, r) => {
	let i = Fd(Rf, t), { value: a, onValueChange: o, required: s, disabled: c, name: l, autoComplete: u, form: d } = i, { nativeOptions: f, nativeSelectKey: p } = i, m = e.useRef(null), h = q(r, m), g = a ?? "", _ = xd(g);
	return e.useEffect(() => {
		let e = m.current;
		if (!e) return;
		let t = window.HTMLSelectElement.prototype, n = Object.getOwnPropertyDescriptor(t, "value").set;
		if (_ !== g && n) {
			let t = new Event("change", { bubbles: !0 });
			n.call(e, g), e.dispatchEvent(t);
		}
	}, [_, g]), /* @__PURE__ */ (0, J.jsxs)(Y.select, {
		"aria-hidden": !0,
		required: s,
		tabIndex: -1,
		name: l,
		autoComplete: u,
		disabled: c,
		form: d,
		onChange: (e) => o(e.target.value),
		...n,
		style: {
			...Sd,
			...n.style
		},
		ref: h,
		defaultValue: g,
		children: [Vf(a) ? /* @__PURE__ */ (0, J.jsx)("option", { value: "" }) : null, Array.from(f)]
	}, p);
});
zf.displayName = Rf;
function Bf(e) {
	return typeof e == "function";
}
function Vf(e) {
	return e === "" || e === void 0;
}
function Hf(t) {
	let n = Wt(t), r = e.useRef(""), i = e.useRef(0), a = e.useCallback((e) => {
		let t = r.current + e;
		n(t), (function e(t) {
			r.current = t, window.clearTimeout(i.current), t !== "" && (i.current = window.setTimeout(() => e(""), 1e3));
		})(t);
	}, [n]), o = e.useCallback(() => {
		r.current = "", window.clearTimeout(i.current);
	}, []);
	return e.useEffect(() => () => window.clearTimeout(i.current), []), [
		r,
		a,
		o
	];
}
function Uf(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = Wf(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.textValue.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
function Wf(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
//#endregion
//#region src/components/ui/select.tsx
var Gf = Bd, Kf = vf, qf = Wd, Jf = e.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ (0, J.jsxs)(Hd, {
	ref: r,
	className: K("flex h-10 w-full items-center justify-between rounded-md border border-input bg-canvas px-3 py-2 text-sm ring-offset-background data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 has-[[data-placeholder]]:bg-surface-1 data-[state=open]:bg-canvas", e),
	...n,
	children: [t, /* @__PURE__ */ (0, J.jsx)(Kd, {
		asChild: !0,
		children: /* @__PURE__ */ (0, J.jsx)(Qi, { className: "h-4 w-4 opacity-50" })
	})]
}));
Jf.displayName = Hd.displayName;
var Yf = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(Af, {
	ref: n,
	className: K("flex cursor-default items-center justify-center py-1", e),
	...t,
	children: /* @__PURE__ */ (0, J.jsx)(ea, { className: "h-4 w-4" })
}));
Yf.displayName = Af.displayName;
var Xf = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(Mf, {
	ref: n,
	className: K("flex cursor-default items-center justify-center py-1", e),
	...t,
	children: /* @__PURE__ */ (0, J.jsx)(Qi, { className: "h-4 w-4" })
}));
Xf.displayName = Mf.displayName;
var Zf = e.forwardRef(({ className: e, children: t, position: n = "popper", ...r }, i) => /* @__PURE__ */ (0, J.jsx)(Xd, { children: /* @__PURE__ */ (0, J.jsxs)(Qd, {
	ref: i,
	className: K("relative z-50 max-h-[--radix-select-content-available-height] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[--radix-select-content-transform-origin]", n === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", e),
	position: n,
	...r,
	children: [
		/* @__PURE__ */ (0, J.jsx)(Yf, {}),
		/* @__PURE__ */ (0, J.jsx)(mf, {
			className: K("p-1", n === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children: t
		}),
		/* @__PURE__ */ (0, J.jsx)(Xf, {})
	]
}) }));
Zf.displayName = Qd.displayName;
var Qf = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(bf, {
	ref: n,
	className: K("py-1.5 pl-8 pr-2 text-sm font-semibold", e),
	...t
}));
Qf.displayName = bf.displayName;
var $f = e.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ (0, J.jsxs)(wf, {
	ref: r,
	className: K("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", e),
	...n,
	children: [/* @__PURE__ */ (0, J.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, J.jsx)(Of, { children: /* @__PURE__ */ (0, J.jsx)(Zi, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, J.jsx)(Ef, { children: t })]
}));
$f.displayName = wf.displayName;
var ep = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(Ff, {
	ref: n,
	className: K("-mx-1 my-1 h-px bg-muted", e),
	...t
}));
ep.displayName = Ff.displayName;
//#endregion
//#region node_modules/@radix-ui/react-tabs/dist/index.mjs
var tp = "Tabs", [np, rp] = Ft(tp, [pc]), ip = pc(), [ap, op] = np(tp), sp = e.forwardRef((e, t) => {
	let { __scopeTabs: n, value: r, onValueChange: i, defaultValue: a, orientation: o = "horizontal", dir: s, activationMode: c = "automatic", ...l } = e, u = ba(s), [d, f] = Vt({
		prop: r,
		onChange: i,
		defaultProp: a ?? "",
		caller: tp
	});
	return /* @__PURE__ */ (0, J.jsx)(ap, {
		scope: n,
		baseId: zt(),
		value: d,
		onValueChange: f,
		orientation: o,
		dir: u,
		activationMode: c,
		children: /* @__PURE__ */ (0, J.jsx)(Y.div, {
			dir: u,
			"data-orientation": o,
			...l,
			ref: t
		})
	});
});
sp.displayName = tp;
var cp = "TabsList", lp = e.forwardRef((e, t) => {
	let { __scopeTabs: n, loop: r = !0, ...i } = e, a = op(cp, n), o = ip(n);
	return /* @__PURE__ */ (0, J.jsx)(Tc, {
		asChild: !0,
		...o,
		orientation: a.orientation,
		dir: a.dir,
		loop: r,
		children: /* @__PURE__ */ (0, J.jsx)(Y.div, {
			role: "tablist",
			"aria-orientation": a.orientation,
			...i,
			ref: t
		})
	});
});
lp.displayName = cp;
var up = "TabsTrigger", dp = e.forwardRef((e, t) => {
	let { __scopeTabs: n, value: r, disabled: i = !1, ...a } = e, o = op(up, n), s = ip(n), c = mp(o.baseId, r), l = hp(o.baseId, r), u = r === o.value;
	return /* @__PURE__ */ (0, J.jsx)(Ec, {
		asChild: !0,
		...s,
		focusable: !i,
		active: u,
		children: /* @__PURE__ */ (0, J.jsx)(Y.button, {
			type: "button",
			role: "tab",
			"aria-selected": u,
			"aria-controls": l,
			"data-state": u ? "active" : "inactive",
			"data-disabled": i ? "" : void 0,
			disabled: i,
			id: c,
			...a,
			ref: t,
			onMouseDown: X(e.onMouseDown, (e) => {
				!i && e.button === 0 && e.ctrlKey === !1 ? o.onValueChange(r) : e.preventDefault();
			}),
			onKeyDown: X(e.onKeyDown, (e) => {
				[" ", "Enter"].includes(e.key) && o.onValueChange(r);
			}),
			onFocus: X(e.onFocus, () => {
				let e = o.activationMode !== "manual";
				!u && !i && e && o.onValueChange(r);
			})
		})
	});
});
dp.displayName = up;
var fp = "TabsContent", pp = e.forwardRef((t, n) => {
	let { __scopeTabs: r, value: i, forceMount: a, children: o, ...s } = t, c = op(fp, r), l = mp(c.baseId, i), u = hp(c.baseId, i), d = i === c.value, f = e.useRef(d);
	return e.useEffect(() => {
		let e = requestAnimationFrame(() => f.current = !1);
		return () => cancelAnimationFrame(e);
	}, []), /* @__PURE__ */ (0, J.jsx)(Tn, {
		present: a || d,
		children: ({ present: e }) => /* @__PURE__ */ (0, J.jsx)(Y.div, {
			"data-state": d ? "active" : "inactive",
			"data-orientation": c.orientation,
			role: "tabpanel",
			"aria-labelledby": l,
			hidden: !e,
			id: u,
			tabIndex: 0,
			...s,
			ref: n,
			style: {
				...t.style,
				animationDuration: f.current ? "0s" : void 0
			},
			children: e && o
		})
	});
});
pp.displayName = fp;
function mp(e, t) {
	return `${e}-trigger-${t}`;
}
function hp(e, t) {
	return `${e}-content-${t}`;
}
var gp = sp, _p = lp, vp = dp, yp = pp, bp = gp, xp = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(_p, {
	ref: n,
	className: K("inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground", e),
	...t
}));
xp.displayName = _p.displayName;
var Sp = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(vp, {
	ref: n,
	className: K("inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm", e),
	...t
}));
Sp.displayName = vp.displayName;
var Cp = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(yp, {
	ref: n,
	className: K("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", e),
	...t
}));
Cp.displayName = yp.displayName;
//#endregion
//#region src/components/ui/textarea.tsx
var wp = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("textarea", {
	className: K("flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", e),
	ref: n,
	...t
}));
wp.displayName = "Textarea";
//#endregion
//#region node_modules/@radix-ui/react-checkbox/dist/index.mjs
var Tp = "Checkbox", [Ep, Dp] = Ft(Tp), [Op, kp] = Ep(Tp);
function Ap(t) {
	let { __scopeCheckbox: n, checked: r, children: i, defaultChecked: a, disabled: o, form: s, name: c, onCheckedChange: l, required: u, value: d = "on", internal_do_not_use_render: f } = t, [p, m] = Vt({
		prop: r,
		defaultProp: a ?? !1,
		onChange: l,
		caller: Tp
	}), [h, g] = e.useState(null), [_, v] = e.useState(null), y = e.useRef(!1), b = h ? !!s || !!h.closest("form") : !0, x = {
		checked: p,
		disabled: o,
		setChecked: m,
		control: h,
		setControl: g,
		name: c,
		form: s,
		value: d,
		hasConsumerStoppedPropagationRef: y,
		required: u,
		defaultChecked: zp(a) ? !1 : a,
		isFormControl: b,
		bubbleInput: _,
		setBubbleInput: v
	};
	return /* @__PURE__ */ (0, J.jsx)(Op, {
		scope: n,
		...x,
		children: Rp(f) ? f(x) : i
	});
}
var jp = "CheckboxTrigger", Mp = e.forwardRef(({ __scopeCheckbox: t, onKeyDown: n, onClick: r, ...i }, a) => {
	let { control: o, value: s, disabled: c, checked: l, required: u, setControl: d, setChecked: f, hasConsumerStoppedPropagationRef: p, isFormControl: m, bubbleInput: h } = kp(jp, t), g = q(a, d), _ = e.useRef(l);
	return e.useEffect(() => {
		let e = o?.form;
		if (e) {
			let t = () => f(_.current);
			return e.addEventListener("reset", t), () => e.removeEventListener("reset", t);
		}
	}, [o, f]), /* @__PURE__ */ (0, J.jsx)(Y.button, {
		type: "button",
		role: "checkbox",
		"aria-checked": zp(l) ? "mixed" : l,
		"aria-required": u,
		"data-state": Bp(l),
		"data-disabled": c ? "" : void 0,
		disabled: c,
		value: s,
		...i,
		ref: g,
		onKeyDown: X(n, (e) => {
			e.key === "Enter" && e.preventDefault();
		}),
		onClick: X(r, (e) => {
			f((e) => zp(e) ? !0 : !e), h && m && (p.current = e.isPropagationStopped(), p.current || e.stopPropagation());
		})
	});
});
Mp.displayName = jp;
var Np = e.forwardRef((e, t) => {
	let { __scopeCheckbox: n, name: r, checked: i, defaultChecked: a, required: o, disabled: s, value: c, onCheckedChange: l, form: u, ...d } = e;
	return /* @__PURE__ */ (0, J.jsx)(Ap, {
		__scopeCheckbox: n,
		checked: i,
		defaultChecked: a,
		disabled: s,
		required: o,
		onCheckedChange: l,
		name: r,
		form: u,
		value: c,
		internal_do_not_use_render: ({ isFormControl: e }) => /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(Mp, {
			...d,
			ref: t,
			__scopeCheckbox: n
		}), e && /* @__PURE__ */ (0, J.jsx)(Lp, { __scopeCheckbox: n })] })
	});
});
Np.displayName = Tp;
var Pp = "CheckboxIndicator", Fp = e.forwardRef((e, t) => {
	let { __scopeCheckbox: n, forceMount: r, ...i } = e, a = kp(Pp, n);
	return /* @__PURE__ */ (0, J.jsx)(Tn, {
		present: r || zp(a.checked) || a.checked === !0,
		children: /* @__PURE__ */ (0, J.jsx)(Y.span, {
			"data-state": Bp(a.checked),
			"data-disabled": a.disabled ? "" : void 0,
			...i,
			ref: t,
			style: {
				pointerEvents: "none",
				...e.style
			}
		})
	});
});
Fp.displayName = Pp;
var Ip = "CheckboxBubbleInput", Lp = e.forwardRef(({ __scopeCheckbox: t, ...n }, r) => {
	let { control: i, hasConsumerStoppedPropagationRef: a, checked: o, defaultChecked: s, required: c, disabled: l, name: u, value: d, form: f, bubbleInput: p, setBubbleInput: m } = kp(Ip, t), h = q(r, m), g = xd(o), _ = Ls(i);
	e.useEffect(() => {
		let e = p;
		if (!e) return;
		let t = window.HTMLInputElement.prototype, n = Object.getOwnPropertyDescriptor(t, "checked").set, r = !a.current;
		if (g !== o && n) {
			let t = new Event("click", { bubbles: r });
			e.indeterminate = zp(o), n.call(e, zp(o) ? !1 : o), e.dispatchEvent(t);
		}
	}, [
		p,
		g,
		o,
		a
	]);
	let v = e.useRef(zp(o) ? !1 : o);
	return /* @__PURE__ */ (0, J.jsx)(Y.input, {
		type: "checkbox",
		"aria-hidden": !0,
		defaultChecked: s ?? v.current,
		required: c,
		disabled: l,
		name: u,
		value: d,
		form: f,
		...n,
		tabIndex: -1,
		ref: h,
		style: {
			...n.style,
			..._,
			position: "absolute",
			pointerEvents: "none",
			opacity: 0,
			margin: 0,
			transform: "translateX(-100%)"
		}
	});
});
Lp.displayName = Ip;
function Rp(e) {
	return typeof e == "function";
}
function zp(e) {
	return e === "indeterminate";
}
function Bp(e) {
	return zp(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
//#endregion
//#region src/components/ui/checkbox.tsx
var Vp = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(Np, {
	ref: n,
	className: K("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", e),
	...t,
	children: /* @__PURE__ */ (0, J.jsx)(Fp, {
		className: K("grid place-content-center text-current"),
		children: /* @__PURE__ */ (0, J.jsx)(Zi, { className: "h-4 w-4" })
	})
}));
Vp.displayName = Np.displayName;
//#endregion
//#region node_modules/@radix-ui/react-radio-group/dist/index.mjs
var Hp = "Radio", [Up, Wp] = Ft(Hp), [Gp, Kp] = Up(Hp);
function qp(t) {
	let { __scopeRadio: n, checked: r = !1, children: i, disabled: a, form: o, name: s, onCheck: c, required: l, value: u = "on", internal_do_not_use_render: d } = t, [f, p] = e.useState(null), [m, h] = e.useState(null), g = {
		checked: r,
		disabled: a,
		required: l,
		name: s,
		form: o,
		value: u,
		control: f,
		setControl: p,
		hasConsumerStoppedPropagationRef: e.useRef(!1),
		isFormControl: f ? !!o || !!f.closest("form") : !0,
		bubbleInput: m,
		setBubbleInput: h,
		onCheck: () => c?.()
	};
	return /* @__PURE__ */ (0, J.jsx)(Gp, {
		scope: n,
		...g,
		children: tm(d) ? d(g) : i
	});
}
var Jp = "RadioTrigger", Yp = e.forwardRef(({ __scopeRadio: e, onClick: t, ...n }, r) => {
	let { checked: i, disabled: a, value: o, setControl: s, onCheck: c, hasConsumerStoppedPropagationRef: l, isFormControl: u, bubbleInput: d } = Kp(Jp, e), f = q(r, s);
	return /* @__PURE__ */ (0, J.jsx)(Y.button, {
		type: "button",
		role: "radio",
		"aria-checked": i,
		"data-state": nm(i),
		"data-disabled": a ? "" : void 0,
		disabled: a,
		value: o,
		...n,
		ref: f,
		onClick: X(t, (e) => {
			i || c(), d && u && (l.current = e.isPropagationStopped(), l.current || e.stopPropagation());
		})
	});
});
Yp.displayName = Jp;
var Xp = e.forwardRef((e, t) => {
	let { __scopeRadio: n, name: r, checked: i, required: a, disabled: o, value: s, onCheck: c, form: l, ...u } = e;
	return /* @__PURE__ */ (0, J.jsx)(qp, {
		__scopeRadio: n,
		checked: i,
		disabled: o,
		required: a,
		onCheck: c,
		name: r,
		form: l,
		value: s,
		internal_do_not_use_render: ({ isFormControl: e }) => /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(Yp, {
			...u,
			ref: t,
			__scopeRadio: n
		}), e && /* @__PURE__ */ (0, J.jsx)(em, { __scopeRadio: n })] })
	});
});
Xp.displayName = Hp;
var Zp = "RadioIndicator", Qp = e.forwardRef((e, t) => {
	let { __scopeRadio: n, forceMount: r, ...i } = e, a = Kp(Zp, n);
	return /* @__PURE__ */ (0, J.jsx)(Tn, {
		present: r || a.checked,
		children: /* @__PURE__ */ (0, J.jsx)(Y.span, {
			"data-state": nm(a.checked),
			"data-disabled": a.disabled ? "" : void 0,
			...i,
			ref: t
		})
	});
});
Qp.displayName = Zp;
var $p = "RadioBubbleInput", em = e.forwardRef(({ __scopeRadio: t, ...n }, r) => {
	let { control: i, checked: a, required: o, disabled: s, name: c, value: l, form: u, bubbleInput: d, setBubbleInput: f, hasConsumerStoppedPropagationRef: p } = Kp($p, t), m = q(r, f), h = xd(a), g = Ls(i);
	e.useEffect(() => {
		let e = d;
		if (!e) return;
		let t = window.HTMLInputElement.prototype, n = Object.getOwnPropertyDescriptor(t, "checked").set, r = !p.current;
		if (h !== a && n) {
			let t = new Event("click", { bubbles: r });
			n.call(e, a), e.dispatchEvent(t);
		}
	}, [
		d,
		h,
		a,
		p
	]);
	let _ = e.useRef(a);
	return /* @__PURE__ */ (0, J.jsx)(Y.input, {
		type: "radio",
		"aria-hidden": !0,
		defaultChecked: _.current,
		required: o,
		disabled: s,
		name: c,
		value: l,
		form: u,
		...n,
		tabIndex: -1,
		ref: m,
		style: {
			...n.style,
			...g,
			position: "absolute",
			pointerEvents: "none",
			opacity: 0,
			margin: 0,
			transform: "translateX(-100%)"
		}
	});
});
em.displayName = $p;
function tm(e) {
	return typeof e == "function";
}
function nm(e) {
	return e ? "checked" : "unchecked";
}
var rm = [
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight"
], im = "RadioGroup", [am, om] = Ft(im, [pc, Wp]), sm = pc(), cm = Wp(), [lm, um] = am(im), dm = e.forwardRef((e, t) => {
	let { __scopeRadioGroup: n, name: r, defaultValue: i, value: a, required: o = !1, disabled: s = !1, orientation: c, dir: l, loop: u = !0, onValueChange: d, ...f } = e, p = sm(n), m = ba(l), [h, g] = Vt({
		prop: a,
		defaultProp: i ?? null,
		onChange: d,
		caller: im
	});
	return /* @__PURE__ */ (0, J.jsx)(lm, {
		scope: n,
		name: r,
		required: o,
		disabled: s,
		value: h,
		onValueChange: g,
		children: /* @__PURE__ */ (0, J.jsx)(Tc, {
			asChild: !0,
			...p,
			orientation: c,
			dir: m,
			loop: u,
			children: /* @__PURE__ */ (0, J.jsx)(Y.div, {
				role: "radiogroup",
				"aria-required": o,
				"aria-orientation": c,
				"data-disabled": s ? "" : void 0,
				dir: m,
				...f,
				ref: t
			})
		})
	});
});
dm.displayName = im;
var fm = "RadioGroupItem", pm = "RadioGroupItemProvider", mm = "RadioGroupItemTrigger", hm = "RadioGroupItemBubbleInput";
function gm(e) {
	let { __scopeRadioGroup: t, value: n, disabled: r, children: i, internal_do_not_use_render: a } = e, o = um(pm, t), s = cm(t), c = o.disabled || r;
	return /* @__PURE__ */ (0, J.jsx)(qp, {
		...s,
		checked: o.value === n,
		disabled: c,
		required: o.required,
		name: o.name,
		value: n,
		onCheck: () => o.onValueChange(n),
		internal_do_not_use_render: a,
		children: i
	});
}
var _m = e.forwardRef((t, n) => {
	let { __scopeRadioGroup: r, ...i } = t, a = sm(r), o = cm(r), { checked: s, disabled: c } = Kp(mm, o.__scopeRadio), l = e.useRef(null), u = q(n, l), d = e.useRef(!1);
	return e.useEffect(() => {
		let e = (e) => {
			rm.includes(e.key) && (d.current = !0);
		}, t = () => d.current = !1;
		return document.addEventListener("keydown", e), document.addEventListener("keyup", t), () => {
			document.removeEventListener("keydown", e), document.removeEventListener("keyup", t);
		};
	}, []), /* @__PURE__ */ (0, J.jsx)(Ec, {
		asChild: !0,
		...a,
		focusable: !c,
		active: s,
		children: /* @__PURE__ */ (0, J.jsx)(Yp, {
			...o,
			...i,
			ref: u,
			onKeyDown: X(i.onKeyDown, (e) => {
				e.key === "Enter" && e.preventDefault();
			}),
			onFocus: X(i.onFocus, () => {
				d.current && l.current?.click();
			})
		})
	});
});
_m.displayName = mm;
var vm = e.forwardRef((e, t) => {
	let { __scopeRadioGroup: n, value: r, disabled: i, ...a } = e;
	return /* @__PURE__ */ (0, J.jsx)(gm, {
		__scopeRadioGroup: n,
		value: r,
		disabled: i,
		internal_do_not_use_render: ({ isFormControl: e }) => /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(_m, {
			...a,
			ref: t,
			__scopeRadioGroup: n
		}), e && /* @__PURE__ */ (0, J.jsx)(ym, { __scopeRadioGroup: n })] })
	});
});
vm.displayName = fm;
var ym = e.forwardRef((e, t) => {
	let { __scopeRadioGroup: n, ...r } = e;
	return /* @__PURE__ */ (0, J.jsx)(em, {
		...cm(n),
		...r,
		ref: t
	});
});
ym.displayName = hm;
var bm = "RadioGroupIndicator", xm = e.forwardRef((e, t) => {
	let { __scopeRadioGroup: n, ...r } = e;
	return /* @__PURE__ */ (0, J.jsx)(Qp, {
		...cm(n),
		...r,
		ref: t
	});
});
xm.displayName = bm;
//#endregion
//#region src/components/ui/radio-group.tsx
var Sm = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(dm, {
	className: K("grid gap-2", e),
	...t,
	ref: n
}));
Sm.displayName = dm.displayName;
var Cm = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)(vm, {
	ref: n,
	className: K("aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", e),
	...t,
	children: /* @__PURE__ */ (0, J.jsx)(xm, {
		className: "flex items-center justify-center",
		children: /* @__PURE__ */ (0, J.jsx)(na, { className: "h-2.5 w-2.5 fill-current text-current" })
	})
}));
Cm.displayName = vm.displayName;
//#endregion
//#region src/components/ui/table.tsx
var wm = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("div", {
	className: "relative w-full overflow-auto",
	children: /* @__PURE__ */ (0, J.jsx)("table", {
		ref: n,
		className: K("w-full caption-bottom text-sm", e),
		...t
	})
}));
wm.displayName = "Table";
var Tm = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("thead", {
	ref: n,
	className: K("[&_tr]:border-b", e),
	...t
}));
Tm.displayName = "TableHeader";
var Em = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("tbody", {
	ref: n,
	className: K("[&_tr:last-child]:border-0", e),
	...t
}));
Em.displayName = "TableBody";
var Dm = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("tfoot", {
	ref: n,
	className: K("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", e),
	...t
}));
Dm.displayName = "TableFooter";
var Om = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("tr", {
	ref: n,
	className: K("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", e),
	...t
}));
Om.displayName = "TableRow";
var km = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("th", {
	ref: n,
	className: K("h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0", e),
	...t
}));
km.displayName = "TableHead";
var Am = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("td", {
	ref: n,
	className: K("p-4 align-middle [&:has([role=checkbox])]:pr-0", e),
	...t
}));
Am.displayName = "TableCell";
var jm = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ (0, J.jsx)("caption", {
	ref: n,
	className: K("mt-4 text-sm text-muted-foreground", e),
	...t
}));
jm.displayName = "TableCaption";
//#endregion
//#region src/components/ui/alert.tsx
var Mm = mt("relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current", {
	variants: { variant: {
		default: "bg-card text-card-foreground",
		destructive: "text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90"
	} },
	defaultVariants: { variant: "default" }
});
function Nm({ className: e, variant: t, ...n }) {
	return /* @__PURE__ */ (0, J.jsx)("div", {
		"data-slot": "alert",
		role: "alert",
		className: K(Mm({ variant: t }), e),
		...n
	});
}
function Pm({ className: e, ...t }) {
	return /* @__PURE__ */ (0, J.jsx)("div", {
		"data-slot": "alert-title",
		className: K("col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight", e),
		...t
	});
}
function Fm({ className: e, ...t }) {
	return /* @__PURE__ */ (0, J.jsx)("div", {
		"data-slot": "alert-description",
		className: K("text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed", e),
		...t
	});
}
//#endregion
//#region src/components/ui/theme-provider.tsx
var Im = n(void 0);
function Lm({ children: e, defaultTheme: t = "light", storageKey: n = "vizcore-ui-theme", ...r }) {
	let [i, a] = c(() => (typeof window < "u" ? localStorage.getItem(n) : null) || t);
	o(() => {
		let e = window.document.documentElement;
		if (e.classList.remove("light", "dark"), i === "system") {
			let t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
			e.classList.add(t);
			return;
		}
		e.classList.add(i);
	}, [i]);
	let s = {
		theme: i,
		setTheme: (e) => {
			localStorage.setItem(n, e), a(e);
		}
	};
	return /* @__PURE__ */ (0, J.jsx)(Im.Provider, {
		...r,
		value: s,
		children: e
	});
}
var Rm = () => {
	let e = a(Im);
	if (e === void 0) throw Error("useTheme must be used within a ThemeProvider");
	return e;
};
//#endregion
//#region node_modules/sonner/dist/index.mjs
function zm(e) {
	if (!e || typeof document > "u") return;
	let t = document.head || document.getElementsByTagName("head")[0], n = document.createElement("style");
	n.type = "text/css", t.appendChild(n), n.styleSheet ? n.styleSheet.cssText = e : n.appendChild(document.createTextNode(e));
}
var Bm = (e) => {
	switch (e) {
		case "success": return Um;
		case "info": return Gm;
		case "warning": return Wm;
		case "error": return Km;
		default: return null;
	}
}, Vm = Array(12).fill(0), Hm = ({ visible: e, className: n }) => /*#__PURE__*/ t.createElement("div", {
	className: ["sonner-loading-wrapper", n].filter(Boolean).join(" "),
	"data-visible": e
}, /*#__PURE__*/ t.createElement("div", { className: "sonner-spinner" }, Vm.map((e, n) => /*#__PURE__*/ t.createElement("div", {
	className: "sonner-loading-bar",
	key: `spinner-bar-${n}`
})))), Um = /*#__PURE__*/ t.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
}, /*#__PURE__*/ t.createElement("path", {
	fillRule: "evenodd",
	d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
	clipRule: "evenodd"
})), Wm = /*#__PURE__*/ t.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 24 24",
	fill: "currentColor",
	height: "20",
	width: "20"
}, /*#__PURE__*/ t.createElement("path", {
	fillRule: "evenodd",
	d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
	clipRule: "evenodd"
})), Gm = /*#__PURE__*/ t.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
}, /*#__PURE__*/ t.createElement("path", {
	fillRule: "evenodd",
	d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
	clipRule: "evenodd"
})), Km = /*#__PURE__*/ t.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
}, /*#__PURE__*/ t.createElement("path", {
	fillRule: "evenodd",
	d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
	clipRule: "evenodd"
})), qm = /*#__PURE__*/ t.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: "12",
	height: "12",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "1.5",
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, /*#__PURE__*/ t.createElement("line", {
	x1: "18",
	y1: "6",
	x2: "6",
	y2: "18"
}), /*#__PURE__*/ t.createElement("line", {
	x1: "6",
	y1: "6",
	x2: "18",
	y2: "18"
})), Jm = () => {
	let [e, n] = t.useState(document.hidden);
	return t.useEffect(() => {
		let e = () => {
			n(document.hidden);
		};
		return document.addEventListener("visibilitychange", e), () => window.removeEventListener("visibilitychange", e);
	}, []), e;
}, Ym = 1, Xm = new class {
	constructor() {
		this.subscribe = (e) => (this.subscribers.push(e), () => {
			let t = this.subscribers.indexOf(e);
			this.subscribers.splice(t, 1);
		}), this.publish = (e) => {
			this.subscribers.forEach((t) => t(e));
		}, this.addToast = (e) => {
			this.publish(e), this.toasts = [...this.toasts, e];
		}, this.create = (e) => {
			let { message: t, ...n } = e, r = typeof e?.id == "number" || e.id?.length > 0 ? e.id : Ym++, i = this.toasts.find((e) => e.id === r), a = e.dismissible === void 0 ? !0 : e.dismissible;
			return this.dismissedToasts.has(r) && this.dismissedToasts.delete(r), i ? this.toasts = this.toasts.map((n) => n.id === r ? (this.publish({
				...n,
				...e,
				id: r,
				title: t
			}), {
				...n,
				...e,
				id: r,
				dismissible: a,
				title: t
			}) : n) : this.addToast({
				title: t,
				...n,
				dismissible: a,
				id: r
			}), r;
		}, this.dismiss = (e) => (e ? (this.dismissedToasts.add(e), requestAnimationFrame(() => this.subscribers.forEach((t) => t({
			id: e,
			dismiss: !0
		})))) : this.toasts.forEach((e) => {
			this.subscribers.forEach((t) => t({
				id: e.id,
				dismiss: !0
			}));
		}), e), this.message = (e, t) => this.create({
			...t,
			message: e
		}), this.error = (e, t) => this.create({
			...t,
			message: e,
			type: "error"
		}), this.success = (e, t) => this.create({
			...t,
			type: "success",
			message: e
		}), this.info = (e, t) => this.create({
			...t,
			type: "info",
			message: e
		}), this.warning = (e, t) => this.create({
			...t,
			type: "warning",
			message: e
		}), this.loading = (e, t) => this.create({
			...t,
			type: "loading",
			message: e
		}), this.promise = (e, n) => {
			if (!n) return;
			let r;
			n.loading !== void 0 && (r = this.create({
				...n,
				promise: e,
				type: "loading",
				message: n.loading,
				description: typeof n.description == "function" ? void 0 : n.description
			}));
			let i = Promise.resolve(e instanceof Function ? e() : e), a = r !== void 0, o, s = i.then(async (e) => {
				if (o = ["resolve", e], t.isValidElement(e)) a = !1, this.create({
					id: r,
					type: "default",
					message: e
				});
				else if (Qm(e) && !e.ok) {
					a = !1;
					let i = typeof n.error == "function" ? await n.error(`HTTP error! status: ${e.status}`) : n.error, o = typeof n.description == "function" ? await n.description(`HTTP error! status: ${e.status}`) : n.description, s = typeof i == "object" && !t.isValidElement(i) ? i : { message: i };
					this.create({
						id: r,
						type: "error",
						description: o,
						...s
					});
				} else if (e instanceof Error) {
					a = !1;
					let i = typeof n.error == "function" ? await n.error(e) : n.error, o = typeof n.description == "function" ? await n.description(e) : n.description, s = typeof i == "object" && !t.isValidElement(i) ? i : { message: i };
					this.create({
						id: r,
						type: "error",
						description: o,
						...s
					});
				} else if (n.success !== void 0) {
					a = !1;
					let i = typeof n.success == "function" ? await n.success(e) : n.success, o = typeof n.description == "function" ? await n.description(e) : n.description, s = typeof i == "object" && !t.isValidElement(i) ? i : { message: i };
					this.create({
						id: r,
						type: "success",
						description: o,
						...s
					});
				}
			}).catch(async (e) => {
				if (o = ["reject", e], n.error !== void 0) {
					a = !1;
					let i = typeof n.error == "function" ? await n.error(e) : n.error, o = typeof n.description == "function" ? await n.description(e) : n.description, s = typeof i == "object" && !t.isValidElement(i) ? i : { message: i };
					this.create({
						id: r,
						type: "error",
						description: o,
						...s
					});
				}
			}).finally(() => {
				a && (this.dismiss(r), r = void 0), n.finally == null || n.finally.call(n);
			}), c = () => new Promise((e, t) => s.then(() => o[0] === "reject" ? t(o[1]) : e(o[1])).catch(t));
			return typeof r != "string" && typeof r != "number" ? { unwrap: c } : Object.assign(r, { unwrap: c });
		}, this.custom = (e, t) => {
			let n = t?.id || Ym++;
			return this.create({
				jsx: e(n),
				id: n,
				...t
			}), n;
		}, this.getActiveToasts = () => this.toasts.filter((e) => !this.dismissedToasts.has(e.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = /* @__PURE__ */ new Set();
	}
}(), Zm = (e, t) => {
	let n = t?.id || Ym++;
	return Xm.addToast({
		title: e,
		...t,
		id: n
	}), n;
}, Qm = (e) => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number";
Object.assign(Zm, {
	success: Xm.success,
	info: Xm.info,
	warning: Xm.warning,
	error: Xm.error,
	custom: Xm.custom,
	message: Xm.message,
	promise: Xm.promise,
	dismiss: Xm.dismiss,
	loading: Xm.loading
}, {
	getHistory: () => Xm.toasts,
	getToasts: () => Xm.getActiveToasts()
}), zm("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");
function $m(e) {
	return e.label !== void 0;
}
var eh = 3, th = "24px", nh = "16px", rh = 4e3, ih = 356, ah = 14, oh = 45, sh = 200;
function ch(...e) {
	return e.filter(Boolean).join(" ");
}
function lh(e) {
	let [t, n] = e.split("-"), r = [];
	return t && r.push(t), n && r.push(n), r;
}
var uh = (e) => {
	let { invert: n, toast: r, unstyled: i, interacting: a, setHeights: o, visibleToasts: s, heights: c, index: l, toasts: u, expanded: d, removeToast: f, defaultRichColors: p, closeButton: m, style: h, cancelButtonStyle: g, actionButtonStyle: _, className: v = "", descriptionClassName: y = "", duration: b, position: x, gap: S, expandByDefault: C, classNames: w, icons: T, closeButtonAriaLabel: E = "Close toast" } = e, [D, O] = t.useState(null), [k, A] = t.useState(null), [j, M] = t.useState(!1), [N, P] = t.useState(!1), [F, I] = t.useState(!1), [L, ee] = t.useState(!1), [te, ne] = t.useState(!1), [R, z] = t.useState(0), [re, ie] = t.useState(0), B = t.useRef(r.duration || b || rh), ae = t.useRef(null), oe = t.useRef(null), V = l === 0, se = l + 1 <= s, H = r.type, ce = r.dismissible !== !1, le = r.className || "", ue = r.descriptionClassName || "", de = t.useMemo(() => c.findIndex((e) => e.toastId === r.id) || 0, [c, r.id]), fe = t.useMemo(() => r.closeButton ?? m, [r.closeButton, m]), pe = t.useMemo(() => r.duration || b || rh, [r.duration, b]), me = t.useRef(0), U = t.useRef(0), he = t.useRef(0), ge = t.useRef(null), [_e, ve] = x.split("-"), ye = t.useMemo(() => c.reduce((e, t, n) => n >= de ? e : e + t.height, 0), [c, de]), be = Jm(), xe = r.invert || n, Se = H === "loading";
	U.current = t.useMemo(() => de * S + ye, [de, ye]), t.useEffect(() => {
		B.current = pe;
	}, [pe]), t.useEffect(() => {
		M(!0);
	}, []), t.useEffect(() => {
		let e = oe.current;
		if (e) {
			let t = e.getBoundingClientRect().height;
			return ie(t), o((e) => [{
				toastId: r.id,
				height: t,
				position: r.position
			}, ...e]), () => o((e) => e.filter((e) => e.toastId !== r.id));
		}
	}, [o, r.id]), t.useLayoutEffect(() => {
		if (!j) return;
		let e = oe.current, t = e.style.height;
		e.style.height = "auto";
		let n = e.getBoundingClientRect().height;
		e.style.height = t, ie(n), o((e) => e.find((e) => e.toastId === r.id) ? e.map((e) => e.toastId === r.id ? {
			...e,
			height: n
		} : e) : [{
			toastId: r.id,
			height: n,
			position: r.position
		}, ...e]);
	}, [
		j,
		r.title,
		r.description,
		o,
		r.id,
		r.jsx,
		r.action,
		r.cancel
	]);
	let Ce = t.useCallback(() => {
		P(!0), z(U.current), o((e) => e.filter((e) => e.toastId !== r.id)), setTimeout(() => {
			f(r);
		}, sh);
	}, [
		r,
		f,
		o,
		U
	]);
	t.useEffect(() => {
		if (r.promise && H === "loading" || r.duration === Infinity || r.type === "loading") return;
		let e;
		return d || a || be ? (() => {
			if (he.current < me.current) {
				let e = (/* @__PURE__ */ new Date()).getTime() - me.current;
				B.current -= e;
			}
			he.current = (/* @__PURE__ */ new Date()).getTime();
		})() : B.current !== Infinity && (me.current = (/* @__PURE__ */ new Date()).getTime(), e = setTimeout(() => {
			r.onAutoClose == null || r.onAutoClose.call(r, r), Ce();
		}, B.current)), () => clearTimeout(e);
	}, [
		d,
		a,
		r,
		H,
		be,
		Ce
	]), t.useEffect(() => {
		r.delete && (Ce(), r.onDismiss == null || r.onDismiss.call(r, r));
	}, [Ce, r.delete]);
	function we() {
		return T?.loading ? /*#__PURE__*/ t.createElement("div", {
			className: ch(w?.loader, r?.classNames?.loader, "sonner-loader"),
			"data-visible": H === "loading"
		}, T.loading) : /*#__PURE__*/ t.createElement(Hm, {
			className: ch(w?.loader, r?.classNames?.loader),
			visible: H === "loading"
		});
	}
	let Te = r.icon || T?.[H] || Bm(H);
	return /*#__PURE__*/ t.createElement("li", {
		tabIndex: 0,
		ref: oe,
		className: ch(v, le, w?.toast, r?.classNames?.toast, w?.default, w?.[H], r?.classNames?.[H]),
		"data-sonner-toast": "",
		"data-rich-colors": r.richColors ?? p,
		"data-styled": !(r.jsx || r.unstyled || i),
		"data-mounted": j,
		"data-promise": !!r.promise,
		"data-swiped": te,
		"data-removed": N,
		"data-visible": se,
		"data-y-position": _e,
		"data-x-position": ve,
		"data-index": l,
		"data-front": V,
		"data-swiping": F,
		"data-dismissible": ce,
		"data-type": H,
		"data-invert": xe,
		"data-swipe-out": L,
		"data-swipe-direction": k,
		"data-expanded": !!(d || C && j),
		"data-testid": r.testId,
		style: {
			"--index": l,
			"--toasts-before": l,
			"--z-index": u.length - l,
			"--offset": `${N ? R : U.current}px`,
			"--initial-height": C ? "auto" : `${re}px`,
			...h,
			...r.style
		},
		onDragEnd: () => {
			I(!1), O(null), ge.current = null;
		},
		onPointerDown: (e) => {
			e.button !== 2 && (Se || !ce || (ae.current = /* @__PURE__ */ new Date(), z(U.current), e.target.setPointerCapture(e.pointerId), e.target.tagName !== "BUTTON" && (I(!0), ge.current = {
				x: e.clientX,
				y: e.clientY
			})));
		},
		onPointerUp: () => {
			if (L || !ce) return;
			ge.current = null;
			let e = Number(oe.current?.style.getPropertyValue("--swipe-amount-x").replace("px", "") || 0), t = Number(oe.current?.style.getPropertyValue("--swipe-amount-y").replace("px", "") || 0), n = (/* @__PURE__ */ new Date()).getTime() - ae.current?.getTime(), i = D === "x" ? e : t, a = Math.abs(i) / n;
			if (Math.abs(i) >= oh || a > .11) {
				z(U.current), r.onDismiss == null || r.onDismiss.call(r, r), A(D === "x" ? e > 0 ? "right" : "left" : t > 0 ? "down" : "up"), Ce(), ee(!0);
				return;
			} else {
				var o, s;
				(o = oe.current) == null || o.style.setProperty("--swipe-amount-x", "0px"), (s = oe.current) == null || s.style.setProperty("--swipe-amount-y", "0px");
			}
			ne(!1), I(!1), O(null);
		},
		onPointerMove: (t) => {
			var n, r;
			if (!ge.current || !ce || window.getSelection()?.toString().length > 0) return;
			let i = t.clientY - ge.current.y, a = t.clientX - ge.current.x, o = e.swipeDirections ?? lh(x);
			!D && (Math.abs(a) > 1 || Math.abs(i) > 1) && O(Math.abs(a) > Math.abs(i) ? "x" : "y");
			let s = {
				x: 0,
				y: 0
			}, c = (e) => 1 / (1.5 + Math.abs(e) / 20);
			if (D === "y") {
				if (o.includes("top") || o.includes("bottom")) if (o.includes("top") && i < 0 || o.includes("bottom") && i > 0) s.y = i;
				else {
					let e = i * c(i);
					s.y = Math.abs(e) < Math.abs(i) ? e : i;
				}
			} else if (D === "x" && (o.includes("left") || o.includes("right"))) if (o.includes("left") && a < 0 || o.includes("right") && a > 0) s.x = a;
			else {
				let e = a * c(a);
				s.x = Math.abs(e) < Math.abs(a) ? e : a;
			}
			(Math.abs(s.x) > 0 || Math.abs(s.y) > 0) && ne(!0), (n = oe.current) == null || n.style.setProperty("--swipe-amount-x", `${s.x}px`), (r = oe.current) == null || r.style.setProperty("--swipe-amount-y", `${s.y}px`);
		}
	}, fe && !r.jsx && H !== "loading" ? /*#__PURE__*/ t.createElement("button", {
		"aria-label": E,
		"data-disabled": Se,
		"data-close-button": !0,
		onClick: Se || !ce ? () => {} : () => {
			Ce(), r.onDismiss == null || r.onDismiss.call(r, r);
		},
		className: ch(w?.closeButton, r?.classNames?.closeButton)
	}, T?.close ?? qm) : null, (H || r.icon || r.promise) && r.icon !== null && (T?.[H] !== null || r.icon) ? /*#__PURE__*/ t.createElement("div", {
		"data-icon": "",
		className: ch(w?.icon, r?.classNames?.icon)
	}, r.promise || r.type === "loading" && !r.icon ? r.icon || we() : null, r.type === "loading" ? null : Te) : null, /*#__PURE__*/ t.createElement("div", {
		"data-content": "",
		className: ch(w?.content, r?.classNames?.content)
	}, /*#__PURE__*/ t.createElement("div", {
		"data-title": "",
		className: ch(w?.title, r?.classNames?.title)
	}, r.jsx ? r.jsx : typeof r.title == "function" ? r.title() : r.title), r.description ? /*#__PURE__*/ t.createElement("div", {
		"data-description": "",
		className: ch(y, ue, w?.description, r?.classNames?.description)
	}, typeof r.description == "function" ? r.description() : r.description) : null), /*#__PURE__*/ t.isValidElement(r.cancel) ? r.cancel : r.cancel && $m(r.cancel) ? /*#__PURE__*/ t.createElement("button", {
		"data-button": !0,
		"data-cancel": !0,
		style: r.cancelButtonStyle || g,
		onClick: (e) => {
			$m(r.cancel) && ce && (r.cancel.onClick == null || r.cancel.onClick.call(r.cancel, e), Ce());
		},
		className: ch(w?.cancelButton, r?.classNames?.cancelButton)
	}, r.cancel.label) : null, /*#__PURE__*/ t.isValidElement(r.action) ? r.action : r.action && $m(r.action) ? /*#__PURE__*/ t.createElement("button", {
		"data-button": !0,
		"data-action": !0,
		style: r.actionButtonStyle || _,
		onClick: (e) => {
			$m(r.action) && (r.action.onClick == null || r.action.onClick.call(r.action, e), !e.defaultPrevented && Ce());
		},
		className: ch(w?.actionButton, r?.classNames?.actionButton)
	}, r.action.label) : null);
};
function dh() {
	if (typeof window > "u" || typeof document > "u") return "ltr";
	let e = document.documentElement.getAttribute("dir");
	return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e;
}
function fh(e, t) {
	let n = {};
	return [e, t].forEach((e, t) => {
		let r = t === 1, i = r ? "--mobile-offset" : "--offset", a = r ? nh : th;
		function o(e) {
			[
				"top",
				"right",
				"bottom",
				"left"
			].forEach((t) => {
				n[`${i}-${t}`] = typeof e == "number" ? `${e}px` : e;
			});
		}
		typeof e == "number" || typeof e == "string" ? o(e) : typeof e == "object" ? [
			"top",
			"right",
			"bottom",
			"left"
		].forEach((t) => {
			e[t] === void 0 ? n[`${i}-${t}`] = a : n[`${i}-${t}`] = typeof e[t] == "number" ? `${e[t]}px` : e[t];
		}) : o(a);
	}), n;
}
var ph = /*#__PURE__*/ t.forwardRef(function(e, n) {
	let { id: r, invert: i, position: a = "bottom-right", hotkey: o = ["altKey", "KeyT"], expand: s, closeButton: c, className: l, offset: d, mobileOffset: f, theme: p = "light", richColors: m, duration: h, style: g, visibleToasts: _ = eh, toastOptions: v, dir: y = dh(), gap: b = ah, icons: x, containerAriaLabel: S = "Notifications" } = e, [C, w] = t.useState([]), T = t.useMemo(() => r ? C.filter((e) => e.toasterId === r) : C.filter((e) => !e.toasterId), [C, r]), E = t.useMemo(() => Array.from(new Set([a].concat(T.filter((e) => e.position).map((e) => e.position)))), [T, a]), [D, O] = t.useState([]), [k, A] = t.useState(!1), [j, M] = t.useState(!1), [N, P] = t.useState(p === "system" ? typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : p), F = t.useRef(null), I = o.join("+").replace(/Key/g, "").replace(/Digit/g, ""), L = t.useRef(null), ee = t.useRef(!1), te = t.useCallback((e) => {
		w((t) => (t.find((t) => t.id === e.id)?.delete || Xm.dismiss(e.id), t.filter(({ id: t }) => t !== e.id)));
	}, []);
	return t.useEffect(() => Xm.subscribe((e) => {
		if (e.dismiss) {
			requestAnimationFrame(() => {
				w((t) => t.map((t) => t.id === e.id ? {
					...t,
					delete: !0
				} : t));
			});
			return;
		}
		setTimeout(() => {
			u.flushSync(() => {
				w((t) => {
					let n = t.findIndex((t) => t.id === e.id);
					return n === -1 ? [e, ...t] : [
						...t.slice(0, n),
						{
							...t[n],
							...e
						},
						...t.slice(n + 1)
					];
				});
			});
		});
	}), [C]), t.useEffect(() => {
		if (p !== "system") {
			P(p);
			return;
		}
		if (p === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? P("dark") : P("light")), typeof window > "u") return;
		let e = window.matchMedia("(prefers-color-scheme: dark)");
		try {
			e.addEventListener("change", ({ matches: e }) => {
				P(e ? "dark" : "light");
			});
		} catch {
			e.addListener(({ matches: e }) => {
				try {
					P(e ? "dark" : "light");
				} catch (e) {
					console.error(e);
				}
			});
		}
	}, [p]), t.useEffect(() => {
		C.length <= 1 && A(!1);
	}, [C]), t.useEffect(() => {
		let e = (e) => {
			if (o.every((t) => e[t] || e.code === t)) {
				var t;
				A(!0), (t = F.current) == null || t.focus();
			}
			e.code === "Escape" && (document.activeElement === F.current || F.current?.contains(document.activeElement)) && A(!1);
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [o]), t.useEffect(() => {
		if (F.current) return () => {
			L.current && (L.current.focus({ preventScroll: !0 }), L.current = null, ee.current = !1);
		};
	}, [F.current]), /*#__PURE__*/ t.createElement("section", {
		ref: n,
		"aria-label": `${S} ${I}`,
		tabIndex: -1,
		"aria-live": "polite",
		"aria-relevant": "additions text",
		"aria-atomic": "false",
		suppressHydrationWarning: !0
	}, E.map((n, r) => {
		let [a, o] = n.split("-");
		return T.length ? /*#__PURE__*/ t.createElement("ol", {
			key: n,
			dir: y === "auto" ? dh() : y,
			tabIndex: -1,
			ref: F,
			className: l,
			"data-sonner-toaster": !0,
			"data-sonner-theme": N,
			"data-y-position": a,
			"data-x-position": o,
			style: {
				"--front-toast-height": `${D[0]?.height || 0}px`,
				"--width": `${ih}px`,
				"--gap": `${b}px`,
				...g,
				...fh(d, f)
			},
			onBlur: (e) => {
				ee.current && !e.currentTarget.contains(e.relatedTarget) && (ee.current = !1, L.current &&= (L.current.focus({ preventScroll: !0 }), null));
			},
			onFocus: (e) => {
				e.target instanceof HTMLElement && e.target.dataset.dismissible === "false" || ee.current || (ee.current = !0, L.current = e.relatedTarget);
			},
			onMouseEnter: () => A(!0),
			onMouseMove: () => A(!0),
			onMouseLeave: () => {
				j || A(!1);
			},
			onDragEnd: () => A(!1),
			onPointerDown: (e) => {
				e.target instanceof HTMLElement && e.target.dataset.dismissible === "false" || M(!0);
			},
			onPointerUp: () => M(!1)
		}, T.filter((e) => !e.position && r === 0 || e.position === n).map((r, a) => /*#__PURE__*/ t.createElement(uh, {
			key: r.id,
			icons: x,
			index: a,
			toast: r,
			defaultRichColors: m,
			duration: v?.duration ?? h,
			className: v?.className,
			descriptionClassName: v?.descriptionClassName,
			invert: i,
			visibleToasts: _,
			closeButton: v?.closeButton ?? c,
			interacting: j,
			position: n,
			style: v?.style,
			unstyled: v?.unstyled,
			classNames: v?.classNames,
			cancelButtonStyle: v?.cancelButtonStyle,
			actionButtonStyle: v?.actionButtonStyle,
			closeButtonAriaLabel: v?.closeButtonAriaLabel,
			removeToast: te,
			toasts: T.filter((e) => e.position == r.position),
			heights: D.filter((e) => e.position == r.position),
			setHeights: O,
			expandByDefault: s,
			gap: b,
			expanded: k,
			swipeDirections: e.swipeDirections
		}))) : null;
	}));
}), mh = ({ ...e }) => {
	let { theme: t = "system" } = Rm();
	return /* @__PURE__ */ (0, J.jsx)(ph, {
		theme: t,
		className: "toaster group",
		icons: {
			success: /* @__PURE__ */ (0, J.jsx)(ta, { className: "h-4 w-4" }),
			info: /* @__PURE__ */ (0, J.jsx)(ra, { className: "h-4 w-4" }),
			warning: /* @__PURE__ */ (0, J.jsx)(oa, { className: "h-4 w-4" }),
			error: /* @__PURE__ */ (0, J.jsx)(aa, { className: "h-4 w-4" }),
			loading: /* @__PURE__ */ (0, J.jsx)(ia, { className: "h-4 w-4 animate-spin" })
		},
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...e
	});
};
//#endregion
//#region src/components/ui/full-page-loading.tsx
function hh() {
	return /* @__PURE__ */ (0, J.jsx)("div", {
		className: "flex min-h-screen items-center justify-center p-4",
		children: /* @__PURE__ */ (0, J.jsx)("div", { className: "w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" })
	});
}
//#endregion
//#region node_modules/react-hook-form/dist/index.esm.mjs
var gh = (e) => e.type === "checkbox", _h = (e) => e instanceof Date, vh = (e) => e == null, yh = (e) => typeof e == "object", bh = (e) => !vh(e) && !Array.isArray(e) && yh(e) && !_h(e), xh = (e) => bh(e) && e.target ? gh(e.target) ? e.target.checked : e.target.value : e, Sh = (e, t) => t.split(".").some((t, n, r) => !isNaN(Number(t)) && e.has(r.slice(0, n).join("."))), Ch = (e) => {
	let t = e.constructor && e.constructor.prototype;
	return bh(t) && t.hasOwnProperty("isPrototypeOf");
}, wh = typeof window < "u" && window.HTMLElement !== void 0 && typeof document < "u";
function Th(e) {
	if (e instanceof Date) return new Date(e);
	let t = typeof FileList < "u" && e instanceof FileList;
	if (wh && (e instanceof Blob || t)) return e;
	let n = Array.isArray(e);
	if (!n && !(bh(e) && Ch(e))) return e;
	let r = n ? [] : Object.create(Object.getPrototypeOf(e));
	for (let t in e) Object.prototype.hasOwnProperty.call(e, t) && (r[t] = Th(e[t]));
	return r;
}
var Eh = {
	BLUR: "blur",
	FOCUS_OUT: "focusout",
	CHANGE: "change",
	SUBMIT: "submit",
	TRIGGER: "trigger",
	VALID: "valid"
}, Dh = {
	onBlur: "onBlur",
	onChange: "onChange",
	onSubmit: "onSubmit",
	onTouched: "onTouched",
	all: "all"
}, Oh = [
	"__proto__",
	"constructor",
	"prototype"
], kh = (e) => /^\w*$/.test(e), Ah = (e) => e === void 0, jh = (e) => e.split(/[.[\]'"]/g).filter(Boolean), $ = (e, t, n) => {
	if (!t || !bh(e)) return n;
	let r = kh(t) ? [t] : jh(t);
	if (r.some((e) => Oh.includes(e))) return n;
	let i = r.reduce((e, t) => vh(e) ? void 0 : e[t], e);
	return Ah(i) || i === e ? Ah(e[t]) ? n : e[t] : i;
}, Mh = (e) => typeof e == "boolean", Nh = (e) => typeof e == "function", Ph = (e, t, n) => {
	let r = -1, i = kh(t) ? [t] : jh(t), a = i.length, o = a - 1;
	for (; ++r < a;) {
		let t = i[r], a = n;
		if (r !== o) {
			let n = e[t];
			a = bh(n) || Array.isArray(n) ? n : isNaN(+i[r + 1]) ? {} : [];
		}
		if (Oh.includes(t)) return;
		e[t] = a, e = e[t];
	}
}, Fh = t.createContext(null);
Fh.displayName = "HookFormControlContext";
var Ih = () => t.useContext(Fh), Lh = (e, t, n, r = !0) => {
	let i = {};
	for (let a in e) Object.defineProperty(i, a, { get: () => {
		let i = a;
		return t._proxyFormState[i] !== Dh.all && (t._proxyFormState[i] = !r || Dh.all), n && (n[i] = !0), e[i];
	} });
	return i;
}, Rh = wh ? t.useLayoutEffect : t.useEffect;
function zh(e) {
	let n = Ih(), { control: r = n, disabled: i, name: a, exact: o } = e || {}, [s, c] = t.useState(() => ({
		...r._formState,
		defaultValues: r._defaultValues
	})), l = t.useRef({
		isDirty: !1,
		isLoading: !1,
		dirtyFields: !1,
		touchedFields: !1,
		validatingFields: !1,
		isValidating: !1,
		isValid: !1,
		errors: !1
	});
	return Rh(() => r._subscribe({
		name: a,
		formState: l.current,
		exact: o,
		callback: (e) => {
			!i && c({
				...r._formState,
				...e,
				defaultValues: r._defaultValues
			});
		}
	}), [
		a,
		i,
		o
	]), t.useEffect(() => {
		l.current.isValid && r._setValid(!0);
	}, [r]), t.useMemo(() => Lh(s, r, l.current, !1), [s, r]);
}
var Bh = (e) => typeof e == "string", Vh = (e, t, n, r, i) => Bh(e) ? (r && t.watch.add(e), $(n, e, i)) : Array.isArray(e) ? e.map((e) => (r && t.watch.add(e), $(n, e))) : (r && (t.watchAll = !0), n), Hh = (e) => vh(e) || !yh(e), Uh = (e, t) => t.length === 0 && !Array.isArray(e) && !Ch(e);
function Wh(e, t, n = /* @__PURE__ */ new WeakMap()) {
	if (e === t) return !0;
	if (Hh(e) || Hh(t)) return Object.is(e, t);
	if (_h(e) && _h(t)) return Object.is(e.getTime(), t.getTime());
	let r = Object.keys(e), i = Object.keys(t);
	if (r.length !== i.length) return !1;
	if (Uh(e, r) || Uh(t, i)) return Object.is(e, t);
	let a = n.get(e);
	if (a && a.has(t)) return !0;
	a ? a.add(t) : n.set(e, new WeakSet([t]));
	for (let i of r) {
		let r = e[i];
		if (!(i in t)) return !1;
		if (i !== "ref") {
			let e = t[i];
			if (_h(r) && _h(e) || (bh(r) || Array.isArray(r)) && (bh(e) || Array.isArray(e)) ? !Wh(r, e, n) : !Object.is(r, e)) return !1;
		}
	}
	return !0;
}
function Gh(e) {
	let n = Ih(), { control: r = n, name: i, defaultValue: a, disabled: o, exact: s, compute: c } = e || {}, l = t.useRef(a), u = t.useRef(c), d = t.useRef(void 0), f = t.useRef(r), p = t.useRef(i);
	u.current = c;
	let [m, h] = t.useState(() => {
		let e = r._getWatch(i, l.current);
		return u.current ? u.current(e) : e;
	}), g = t.useCallback((e) => {
		let t = Vh(i, r._names, e || r._formValues, !1, l.current);
		return u.current ? u.current(t) : t;
	}, [
		r._formValues,
		r._names,
		i
	]), _ = t.useCallback((e) => {
		if (!o) {
			let t = Vh(i, r._names, e || r._formValues, !1, l.current);
			if (u.current) {
				let e = u.current(t);
				Wh(e, d.current) || (h(e), d.current = e);
			} else h(t);
		}
	}, [
		r._formValues,
		r._names,
		o,
		i
	]);
	Rh(() => ((f.current !== r || !Wh(p.current, i)) && (f.current = r, p.current = i, _()), r._subscribe({
		name: i,
		formState: { values: !0 },
		exact: s,
		callback: (e) => {
			_(e.values);
		}
	})), [
		r,
		s,
		i,
		_
	]), t.useEffect(() => r._removeUnmounted());
	let v = f.current !== r, y = p.current, b = t.useMemo(() => {
		if (o) return null;
		let e = !v && !Wh(y, i);
		return v || e ? g() : null;
	}, [
		o,
		v,
		i,
		y,
		g
	]);
	return b === null ? m : b;
}
function Kh(e) {
	let n = Ih(), { name: r, disabled: i, control: a = n, shouldUnregister: o, defaultValue: s, exact: c = !0 } = e, l = Sh(a._names.array, r), u = Gh({
		control: a,
		name: r,
		defaultValue: t.useMemo(() => $(a._formValues, r, $(a._defaultValues, r, s)), [
			a,
			r,
			s
		]),
		exact: c
	}), d = zh({
		control: a,
		name: r,
		exact: c
	}), f = t.useRef(e), p = t.useRef(null), m = t.useRef(a.register(r, {
		...e.rules,
		value: u,
		...Mh(e.disabled) ? { disabled: e.disabled } : {}
	}));
	f.current = e;
	let h = t.useMemo(() => Object.defineProperties({}, {
		invalid: {
			enumerable: !0,
			get: () => !!$(d.errors, r)
		},
		isDirty: {
			enumerable: !0,
			get: () => !!$(d.dirtyFields, r)
		},
		isTouched: {
			enumerable: !0,
			get: () => !!$(d.touchedFields, r)
		},
		isValidating: {
			enumerable: !0,
			get: () => !!$(d.validatingFields, r)
		},
		error: {
			enumerable: !0,
			get: () => $(d.errors, r)
		}
	}), [d, r]), g = t.useCallback((e) => {
		let t = xh(e);
		return $(a._fields, r) || (m.current = a.register(r, {
			...f.current.rules,
			value: t
		})), m.current.onChange({
			target: {
				value: xh(e),
				name: r
			},
			type: Eh.CHANGE
		});
	}, [r, a]), _ = t.useCallback(() => m.current.onBlur({
		target: {
			value: $(a._formValues, r),
			name: r
		},
		type: Eh.BLUR
	}), [r, a._formValues]), v = t.useCallback((e) => {
		e && (p.current = {
			focus: () => Nh(e.focus) && e.focus(),
			select: () => Nh(e.select) && e.select(),
			setCustomValidity: (t) => Nh(e.setCustomValidity) && e.setCustomValidity(t),
			reportValidity: () => Nh(e.reportValidity) && e.reportValidity()
		});
		let t = $(a._fields, r);
		t && t._f && e && (t._f.ref = p.current);
	}, [a._fields, r]), y = t.useMemo(() => ({
		name: r,
		value: u,
		...Mh(i) || d.disabled ? { disabled: d.disabled || i } : {},
		onChange: g,
		onBlur: _,
		ref: v
	}), [
		r,
		i,
		d.disabled,
		g,
		_,
		v,
		u
	]);
	return t.useEffect(() => {
		let e = a._options.shouldUnregister || o;
		a.register(r, {
			...f.current.rules,
			...Mh(f.current.disabled) ? { disabled: f.current.disabled } : {}
		});
		let t = (e, t) => {
			let n = $(a._fields, e);
			n && n._f && (n._f.mount = t);
		};
		if (t(r, !0), e) {
			let e = Th($(o ? a._defaultValues : a._options.values || a._defaultValues, r, $(a._options.defaultValues, r, f.current.defaultValue)));
			Ph(a._defaultValues, r, e), Ah($(a._formValues, r)) && Ph(a._formValues, r, e);
		}
		if (!l && a.register(r), p.current) {
			let e = $(a._fields, r);
			e && e._f && (e._f.ref = p.current);
		}
		return () => {
			(l ? e && !a._state.action : e) ? a.unregister(r) : t(r, !1);
		};
	}, [
		r,
		a,
		l,
		o
	]), t.useEffect(() => {
		a._setDisabledField({
			disabled: i,
			name: r
		});
	}, [
		i,
		r,
		a
	]), t.useMemo(() => ({
		field: y,
		formState: d,
		fieldState: h
	}), [
		y,
		d,
		h
	]);
}
var qh = (e) => e.render(Kh(e)), Jh = t.createContext(null);
Jh.displayName = "HookFormContext";
var Yh = () => t.useContext(Jh), Xh = ({ children: e, watch: n, getValues: r, getFieldState: i, setError: a, clearErrors: o, setValue: s, setValues: c, trigger: l, formState: u, resetField: d, reset: f, handleSubmit: p, unregister: m, control: h, register: g, setFocus: _, subscribe: v }) => {
	let y = t.useMemo(() => ({
		watch: n,
		getValues: r,
		getFieldState: i,
		setError: a,
		clearErrors: o,
		setValue: s,
		setValues: c,
		trigger: l,
		formState: u,
		resetField: d,
		reset: f,
		handleSubmit: p,
		unregister: m,
		control: h,
		register: g,
		setFocus: _,
		subscribe: v
	}), [
		o,
		h,
		u,
		i,
		r,
		p,
		g,
		f,
		d,
		a,
		_,
		s,
		c,
		v,
		l,
		m,
		n
	]);
	return t.createElement(Jh.Provider, { value: y }, t.createElement(Fh.Provider, { value: y.control }, e));
};
Dh.onSubmit, Dh.onChange;
//#endregion
//#region src/components/ui/form.tsx
var Zh = Xh, Qh = e.createContext(null), $h = ({ ...e }) => /* @__PURE__ */ (0, J.jsx)(Qh.Provider, {
	value: { name: e.name },
	children: /* @__PURE__ */ (0, J.jsx)(qh, { ...e })
}), eg = () => {
	let t = e.useContext(Qh), n = e.useContext(tg), { getFieldState: r, formState: i } = Yh();
	if (!t) throw Error("useFormField should be used within <FormField>");
	if (!n) throw Error("useFormField should be used within <FormItem>");
	let a = r(t.name, i), { id: o } = n;
	return {
		id: o,
		name: t.name,
		formItemId: `${o}-form-item`,
		formDescriptionId: `${o}-form-item-description`,
		formMessageId: `${o}-form-item-message`,
		...a
	};
}, tg = e.createContext(null), ng = e.forwardRef(({ className: t, ...n }, r) => {
	let i = e.useId();
	return /* @__PURE__ */ (0, J.jsx)(tg.Provider, {
		value: { id: i },
		children: /* @__PURE__ */ (0, J.jsx)("div", {
			ref: r,
			className: K("space-y-2", t),
			...n
		})
	});
});
ng.displayName = "FormItem";
var rg = e.forwardRef(({ className: e, ...t }, n) => {
	let { error: r, formItemId: i } = eg();
	return /* @__PURE__ */ (0, J.jsx)(jt, {
		ref: n,
		className: K(r && "text-destructive", e),
		htmlFor: i,
		...t
	});
});
rg.displayName = "FormLabel";
var ig = e.forwardRef(({ ...e }, t) => {
	let { error: n, formItemId: r, formDescriptionId: i, formMessageId: a } = eg();
	return /* @__PURE__ */ (0, J.jsx)(et, {
		ref: t,
		id: r,
		"aria-describedby": n ? `${i} ${a}` : `${i}`,
		"aria-invalid": !!n,
		...e
	});
});
ig.displayName = "FormControl";
var ag = e.forwardRef(({ className: e, ...t }, n) => {
	let { formDescriptionId: r } = eg();
	return /* @__PURE__ */ (0, J.jsx)("p", {
		ref: n,
		id: r,
		className: K("text-sm text-muted-foreground", e),
		...t
	});
});
ag.displayName = "FormDescription";
var og = e.forwardRef(({ className: e, children: t, ...n }, r) => {
	let { error: i, formMessageId: a } = eg(), o = i ? String(i?.message ?? "") : t;
	return o ? /* @__PURE__ */ (0, J.jsx)("p", {
		ref: r,
		id: a,
		className: K("text-sm font-medium text-destructive", e),
		...n,
		children: o
	}) : null;
});
og.displayName = "FormMessage";
//#endregion
export { Nm as Alert, Fm as AlertDescription, Pm as AlertTitle, Nt as Badge, vt as Button, yt as Card, Ct as CardContent, St as CardDescription, wt as CardFooter, bt as CardHeader, xt as CardTitle, Vp as Checkbox, ca as Dialog, da as DialogClose, pa as DialogContent, _a as DialogDescription, ha as DialogFooter, ma as DialogHeader, fa as DialogOverlay, ua as DialogPortal, ga as DialogTitle, la as DialogTrigger, ad as DropdownMenu, hd as DropdownMenuCheckboxItem, pd as DropdownMenuContent, sd as DropdownMenuGroup, md as DropdownMenuItem, _d as DropdownMenuLabel, cd as DropdownMenuPortal, ud as DropdownMenuRadioGroup, gd as DropdownMenuRadioItem, vd as DropdownMenuSeparator, yd as DropdownMenuShortcut, ld as DropdownMenuSub, fd as DropdownMenuSubContent, dd as DropdownMenuSubTrigger, od as DropdownMenuTrigger, Zh as Form, ig as FormControl, ag as FormDescription, $h as FormField, ng as FormItem, rg as FormLabel, og as FormMessage, hh as FullPageLoading, Tt as Input, jt as Label, Sm as RadioGroup, Cm as RadioGroupItem, Gf as Select, Zf as SelectContent, Kf as SelectGroup, $f as SelectItem, Qf as SelectLabel, Xf as SelectScrollDownButton, Yf as SelectScrollUpButton, ep as SelectSeparator, Jf as SelectTrigger, qf as SelectValue, wm as Table, Em as TableBody, jm as TableCaption, Am as TableCell, Dm as TableFooter, km as TableHead, Tm as TableHeader, Om as TableRow, bp as Tabs, Cp as TabsContent, xp as TabsList, Sp as TabsTrigger, wp as Textarea, Lm as ThemeProvider, mh as Toaster, Mt as badgeVariants, _t as buttonVariants, K as cn, eg as useFormField, Rm as useTheme };
