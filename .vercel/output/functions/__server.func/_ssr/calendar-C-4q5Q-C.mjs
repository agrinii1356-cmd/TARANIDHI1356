import { i as __toESM } from "../_runtime.mjs";
import { J as require_jsx_runtime, Y as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { R as useProfile, h as cn, m as chartFromProfile } from "./store-DjfCo_Ad.mjs";
import { t as Card } from "./card-ONfeHsMp.mjs";
import { n as useEventPlace } from "./here-BQnIQ8Y3.mjs";
import { t as dayScore } from "./scoring-BQ9_dzJe.mjs";
import { h as ChevronLeft, m as ChevronRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/calendar-C-4q5Q-C.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CalendarPage() {
	const profile = useProfile((s) => s.profile);
	const here = useEventPlace(profile);
	const now = /* @__PURE__ */ new Date();
	const [cursor, setCursor] = (0, import_react.useState)(new Date(now.getFullYear(), now.getMonth(), 1));
	const cells = (0, import_react.useMemo)(() => {
		if (!profile) return [];
		const chart = chartFromProfile(profile);
		const lat = here?.lat ?? profile.lat;
		const lon = here?.lon ?? profile.lon;
		const tz = here?.tz ?? profile.tz;
		const year = cursor.getFullYear();
		const month = cursor.getMonth();
		const startPad = new Date(year, month, 1).getDay();
		const daysInMonth = new Date(year, month + 1, 0).getDate();
		const out = [];
		for (let i = 0; i < startPad; i++) out.push({ date: null });
		for (let d = 1; d <= daysInMonth; d++) {
			const dt = new Date(year, month, d, 12, 0, 0);
			const s = dayScore(dt, chart, lat, lon, tz);
			out.push({
				date: dt,
				score: s.finalScore,
				quality: s.quality
			});
		}
		return out;
	}, [
		cursor,
		profile,
		here
	]);
	if (!profile) return null;
	const label = cursor.toLocaleDateString("en-IN", {
		month: "long",
		year: "numeric"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl",
					children: "Calendar"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Previous month",
						className: "flex h-11 min-w-11 items-center justify-center rounded-full border border-line",
						onClick: () => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Next month",
						className: "flex h-11 min-w-11 items-center justify-center rounded-full border border-line",
						onClick: () => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-muted",
				children: [
					label,
					here ? ` · ${here.name}${here.region ? `, ${here.region}` : ""}` : "",
					" · personal day scores"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-7 gap-1.5 text-center text-sm text-muted",
				children: [[
					"S",
					"M",
					"T",
					"W",
					"T",
					"F",
					"S"
				].map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "py-2",
					children: d
				}, i)), cells.map((c, i) => {
					if (!c.date) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}, i);
					const q = c.quality;
					const cls = q === "Excellent" ? "bg-[#146c36] text-white" : q === "Good" ? "bg-[#2f8f4e] text-white" : q === "Average" ? "bg-[#c47a09] text-[#1c1404]" : "bg-[#a32018] text-white";
					const iso = `${c.date.getFullYear()}-${String(c.date.getMonth() + 1).padStart(2, "0")}-${String(c.date.getDate()).padStart(2, "0")}`;
					const isToday = c.date.getDate() === now.getDate() && c.date.getMonth() === now.getMonth() && c.date.getFullYear() === now.getFullYear();
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/muhurat",
						search: { on: iso },
						className: cn("flex aspect-square flex-col items-center justify-center rounded-[12px] text-sm font-medium", cls, isToday && "ring-2 ring-ink"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-base tabular-nums",
							children: c.date.getDate()
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs tabular-nums",
							children: Math.round(c.score ?? 0)
						})]
					}, i);
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Press a date. Muhurat opens on that day, even two months ahead. Green is strong, gold is ordinary, red is weak."
			})
		]
	});
}
//#endregion
export { CalendarPage as component };
