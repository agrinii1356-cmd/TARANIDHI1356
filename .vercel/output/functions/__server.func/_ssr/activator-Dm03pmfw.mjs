import { i as __toESM } from "../_runtime.mjs";
import { J as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as scriptUrl, S as ledgerCsv, k as saveScriptUrl, o as TIER_CHARTS, w as makeActivationKey } from "./store-DjfCo_Ad.mjs";
import { t as usePrefs } from "./prefs-Bn4007yw.mjs";
import { t as Button } from "./button-BEZopMS-.mjs";
import { t as Card } from "./card-ONfeHsMp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/activator-Dm03pmfw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ActivatorPage() {
	const hi = usePrefs((s) => s.lang) === "hi";
	const [tier, setTier] = (0, import_react.useState)("premium");
	const [days, setDays] = (0, import_react.useState)(365);
	const [made, setMade] = (0, import_react.useState)("");
	const [script, setScript] = (0, import_react.useState)(() => scriptUrl());
	const [note, setNote] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl",
				children: hi ? "ऐक्टिवेटर" : "Activator"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed text-muted",
				children: hi ? "यह पन्ना क्लाइंट के टैब में नहीं है। चाबी यहीं बनती है। क्लाइंट को केवल चाबी भेजें। निधि में वे चाबी लगाते हैं, बनाते नहीं।" : "This page is not in the client tabs. Keys are made here. Send the key to the client. On Nidhi they paste a key. They cannot mint one."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [[
						"basic",
						"premium",
						"platinum"
					].map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setTier(id),
						className: tier === id ? "min-h-10 rounded-full bg-ink px-3 text-sm text-bg" : "min-h-10 rounded-full border border-line px-3 text-sm",
						children: [
							id,
							" · ",
							TIER_CHARTS[id]
						]
					}, id)), [30, 365].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setDays(n),
						className: days === n ? "min-h-10 rounded-full bg-ink px-3 text-sm text-bg" : "min-h-10 rounded-full border border-line px-3 text-sm",
						children: [
							n,
							" ",
							hi ? "दिन" : "days"
						]
					}, n))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-4 w-full",
					onClick: () => setMade(makeActivationKey(tier, days)),
					children: hi ? "चाबी बनाएँ" : "Make a key"
				}),
				made ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 break-all font-mono text-base",
					children: made
				}) : null
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					className: "w-full",
					onClick: () => {
						const blob = new Blob([ledgerCsv()], { type: "text/csv" });
						const url = URL.createObjectURL(blob);
						const a = document.createElement("a");
						a.href = url;
						a.download = "taranidhi-accounts.csv";
						a.click();
						URL.revokeObjectURL(url);
					},
					children: hi ? "रजिस्टर CSV" : "Register CSV"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block text-sm",
					children: [hi ? "Apps Script पता" : "Apps Script address", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: script,
						onChange: (e) => setScript(e.target.value),
						placeholder: "https://script.google.com/macros/s/.../exec",
						className: "mt-1 w-full rounded-xl border border-line bg-surface px-3 py-3 text-sm"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					className: "mt-2 w-full",
					onClick: () => {
						saveScriptUrl(script);
						setNote(hi ? "पता सेव हो गया।" : "Address saved.");
					},
					children: hi ? "पता सेव करें" : "Save address"
				}),
				note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm",
					children: note
				}) : null
			] })
		]
	});
}
//#endregion
export { ActivatorPage as component };
