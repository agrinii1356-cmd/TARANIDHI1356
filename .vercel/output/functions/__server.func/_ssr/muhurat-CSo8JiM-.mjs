import { i as __toESM } from "../_runtime.mjs";
import { J as require_jsx_runtime, Y as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as planAccess, L as useBilling, R as useProfile, l as amantaMonth, m as chartFromProfile } from "./store-DjfCo_Ad.mjs";
import { n as useT } from "./prefs-Bn4007yw.mjs";
import { t as Button } from "./button-BEZopMS-.mjs";
import { t as Card } from "./card-ONfeHsMp.mjs";
import { n as useEventPlace, r as useHere, t as refreshGps } from "./here-BQnIQ8Y3.mjs";
import { a as isHeld, i as getActivity, n as CATEGORIES, r as PARASHAR_CATEGORIES, t as ACTIVITIES } from "./activities-FelqjvwY.mjs";
import { n as pakshiAt } from "./pakshi-CBB5uHkB.mjs";
import { t as choghadiyaAt } from "./sutra-CCqoUQzt.mjs";
import { r as searchMuhurats } from "./scoring-BQ9_dzJe.mjs";
import { a as PlacePicker, i as Label, n as Route$4 } from "./router-OSCxFGpo.mjs";
import { a as todayISODate, n as formatTime, r as formatWhen, t as addDaysISO } from "./format-lQcYgVke.mjs";
import { n as localName } from "./names-DesuqaAy.mjs";
import { t as limbEffect } from "./effects-BtM8-E-H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/muhurat-CSo8JiM-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CAT_HI = {
	All: "सब",
	Career: "करियर",
	Business: "व्यापार",
	Marketing: "मार्केटिंग",
	Finance: "पैसा",
	Health: "सेहत",
	Travel: "यात्रा",
	Purchase: "खरीद",
	"Real Estate": "संपत्ति",
	Relationship: "रिश्ता",
	Family: "परिवार",
	Education: "पढ़ाई",
	Legal: "कानून",
	Civic: "सार्वजनिक",
	Media: "मीडिया",
	Technology: "तकनीक",
	Daily: "रोज़",
	Spiritual: "साधना",
	Baby: "शिशु",
	Construction: "निर्माण",
	Dealing: "लेन-देन",
	Farming: "कृषि",
	"Grih Pravesh": "गृह प्रवेश",
	Manufacturing: "निर्माण कार्य",
	Marriage: "विवाह",
	Medical: "औषधि",
	Misc: "विविध",
	Official: "अधिकार",
	Pregnancy: "गर्भ",
	Purchasing: "खरीद",
	Selling: "बेचना",
	Starting: "आरंभ",
	Using: "उपयोग",
	Wearing: "पहनना",
	Journeys: "यात्रा"
};
function MuhuratPage() {
	const { activity: qActivity, on: qOn } = Route$4.useSearch();
	const profile = useProfile((s) => s.profile);
	const access = planAccess(useBilling());
	const { lang, t } = useT();
	const [paddhati, setPaddhati] = (0, import_react.useState)("advance");
	const [tier, setTier] = (0, import_react.useState)("all");
	const [activity, setActivity] = (0, import_react.useState)(qActivity ?? "job_interview");
	const [start, setStart] = (0, import_react.useState)(qOn ?? todayISODate());
	const [end, setEnd] = (0, import_react.useState)(qOn ? addDaysISO(qOn, 14) : "2026-12-04");
	const event = useEventPlace(profile);
	const setHere = useHere((s) => s.setPlace);
	const [filter, setFilter] = (0, import_react.useState)("All");
	const [sub, setSub] = (0, import_react.useState)("All");
	const [query, setQuery] = (0, import_react.useState)("");
	const [results, setResults] = (0, import_react.useState)(null);
	const [blocked, setBlocked] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!qOn) return;
		setStart(qOn);
		setEnd(addDaysISO(qOn, 14));
		setResults(null);
	}, [qOn]);
	(0, import_react.useEffect)(() => {
		if (!qActivity) return;
		const found = ACTIVITIES.find((a) => a.key === qActivity);
		if (!found || isHeld(found)) return;
		setActivity(found.key);
		setFilter(found.category);
		setTier(found.tier);
		setResults(null);
	}, [qActivity]);
	const cats = (paddhati === "traditional" ? PARASHAR_CATEGORIES : [...CATEGORIES]).filter((c) => c !== "Marriage");
	const subOf = (a) => a.paddhati === "advance" && a.name.includes(": ") ? a.name.split(": ")[0] : a.name;
	const subs = (0, import_react.useMemo)(() => {
		if (filter === "All") return [];
		const seen = /* @__PURE__ */ new Set();
		for (const a of ACTIVITIES) {
			if (isHeld(a) || a.paddhati !== paddhati) continue;
			if (a.category !== filter) continue;
			if (tier !== "all" && a.tier !== tier) continue;
			seen.add(subOf(a));
		}
		return [...seen];
	}, [
		filter,
		paddhati,
		tier
	]);
	const list = (0, import_react.useMemo)(() => {
		return ACTIVITIES.filter((a) => {
			const padOk = a.paddhati === paddhati && !isHeld(a);
			const tierOk = tier === "all" || a.tier === tier;
			const catOk = filter === "All" || a.category === filter;
			const subOk = sub === "All" || subOf(a) === sub;
			const q = query.trim().toLowerCase();
			const textOk = !q || a.name.toLowerCase().includes(q) || a.nameHi.includes(q) || a.category.toLowerCase().includes(q) || (a.western ?? "").toLowerCase().includes(q);
			return padOk && tierOk && catOk && subOk && textOk;
		});
	}, [
		filter,
		query,
		tier,
		paddhati,
		sub
	]);
	const current = ACTIVITIES.find((a) => a.key === activity) ?? list[0];
	const counts = (0, import_react.useMemo)(() => {
		const out = {};
		for (const c of cats) out[c] = ACTIVITIES.filter((a) => a.paddhati === paddhati && a.category === c && !isHeld(a) && (tier === "all" || a.tier === tier)).length;
		return out;
	}, [
		tier,
		paddhati,
		cats
	]);
	function ask() {
		if (!profile || !current) return;
		if (!access.ok) {
			setBlocked(true);
			return;
		}
		setBlocked(false);
		setBusy(true);
		const chart = chartFromProfile(profile);
		const lat = event?.lat ?? profile.lat;
		const lon = event?.lon ?? profile.lon;
		const tz = event?.tz ?? profile.tz;
		const placeLabel = [event?.name || profile.city, event?.region].filter(Boolean).join(", ");
		const found = searchMuhurats({
			activityKey: current.key,
			start: /* @__PURE__ */ new Date(start + "T00:00:00"),
			end: /* @__PURE__ */ new Date(end + "T23:59:00"),
			chart,
			lat,
			lon,
			tz,
			maxResults: 3,
			minScore: current.tier === "major" ? 58 : 50
		});
		for (const row of [...found.priority, ...found.alerts]) if (row.muhurta) row.muhurta.place = placeLabel || `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
		setResults(found);
		try {
			const key = "taranidhi-queries";
			const prev = JSON.parse(localStorage.getItem(key) || "[]");
			prev.push({
				at: (/* @__PURE__ */ new Date()).toISOString(),
				who: profile.name,
				activity: current.key,
				from: start,
				to: end,
				place: placeLabel || profile.city
			});
			localStorage.setItem(key, JSON.stringify(prev.slice(-200)));
		} catch {}
		setBusy(false);
	}
	if (!profile) return null;
	const catLabel = (c) => lang === "hi" ? CAT_HI[c] ?? c : c;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-w-0 gap-6 lg:grid-cols-2 lg:items-start",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl",
					children: t("muhurat")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						profile.name,
						access.kind === "demo" ? ` · ${t("demo")}` : "",
						access.kind === "expired" ? lang === "hi" ? " · डेमो खत्म" : " · demo ended" : ""
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [["advance", lang === "hi" ? "एडवांस" : "Advance"], ["traditional", lang === "hi" ? "पारंपरिक" : "Traditional"]].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setPaddhati(id);
							setFilter("All");
							setSub("All");
							setResults(null);
						},
						className: paddhati === id ? "min-h-11 rounded-full bg-ink px-2 text-sm text-bg" : "min-h-11 rounded-full border border-line bg-surface px-2 text-sm text-muted",
						children: label
					}, id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-muted",
					children: paddhati === "traditional" ? lang === "hi" ? "पारंपरिक पद्धति। 229 शास्त्रीय मुहूर्त। पंचांग के नियम। जन्म कुंडली द्वितीय।" : "Traditional paddhati. 229 classical muhurtas. Panchang rules first. Birth chart second." : lang === "hi" ? "एडवांस पद्धति। जन्म कुंडली आधार। ताराबल, चंद्रबल, दशा, गोचर, पक्षी।" : "Advance paddhati. Birth chart is the base. Tarabal, Chandrabala, dasha, gochar, pakshi."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-2",
					children: [
						["all", lang === "hi" ? "दोनों" : "Both"],
						["daily", lang === "hi" ? "रोज़ के" : "Everyday"],
						["major", lang === "hi" ? "बड़े फैसले" : "Big decisions"]
					].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTier(id),
						className: tier === id ? "min-h-11 rounded-full bg-ink px-1 text-xs leading-tight text-bg" : "min-h-11 rounded-full border border-line bg-surface px-1 text-xs leading-tight text-muted",
						children: label
					}, id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-muted",
					children: tier === "daily" ? lang === "hi" ? "रोज़ के काम: कॉल, मीटिंग, खरीदारी, रेज़्यूमे। ये अक्सर होते हैं।" : "Everyday work: a call, a meeting, a purchase, a resume. These happen often." : tier === "major" ? lang === "hi" ? "बड़े फैसले: कंपनी, जॉइनिंग, चुनाव, घर। साल में कुछ बार। विवाह अभी रुका है।" : "Rare decisions: a company, joining, an election, a house. A few times a year. Marriage is on hold." : lang === "hi" ? "दोनों साथ। रोज़ के काम और बड़े फैसले एक सूची में।" : "Both together. Everyday tasks and rare decisions in one list."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "min-w-0 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlacePicker, {
							id: "place",
							label: lang === "hi" ? "मुहूर्त का स्थान" : "Muhurta place",
							value: event,
							onChange: (p) => {
								setHere(p, "picked");
								setResults(null);
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-sm text-accent underline-offset-2 hover:underline",
							onClick: () => refreshGps(setHere),
							children: lang === "hi" ? "मेरी जगह (GPS)" : "My location (GPS)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "start",
								children: lang === "hi" ? "से" : "From"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "start",
								type: "date",
								value: start,
								onChange: (e) => setStart(e.target.value),
								className: "h-12 w-full rounded-md border border-line px-3 text-base"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "end",
								children: lang === "hi" ? "तक" : "Until"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "end",
								type: "date",
								value: end,
								onChange: (e) => setEnd(e.target.value),
								className: "h-12 w-full rounded-md border border-line px-3 text-base"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "q",
								children: lang === "hi" ? "सूची में नाम छानें" : "Filter the list by name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "q",
								value: query,
								onChange: (e) => setQuery(e.target.value),
								onKeyDown: (e) => {
									if (e.key === "Enter") ask();
								},
								placeholder: lang === "hi" ? "जैसे फिल्म लॉन्च, इंटरव्यू" : "For example film launch, interview",
								className: "h-11 w-full rounded-md border border-line bg-surface px-3 outline-none focus:border-accent"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-muted",
								children: lang === "hi" ? "यहाँ काम का नाम लिखें। खाली छोड़ें तो चुनी श्रेणी के सारे काम दिखेंगे। यह मुहूर्त नहीं निकालता। निकालने के लिए नीचे का बटन है।" : "Type the name of the work. Leave it empty to see the whole category. This box does not find the muhurat. The button below does."
							})
						] }),
						current ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-surface-2 px-3 py-3 text-sm leading-relaxed",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									lang === "hi" ? "चुना काम" : "Chosen work",
									" · ",
									lang === "hi" ? current.nameHi : current.name
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-base",
									children: [
										lang === "hi" ? "इस काम के नक्षत्र" : "Stars for this work",
										" ·",
										" ",
										current.preferredNakshatra.map((s) => localName(s, lang)).join(", ")
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1",
									children: [
										lang === "hi" ? "वार" : "Weekday",
										" · ",
										current.preferredVara.map((s) => localName(s, lang)).join(", "),
										" · ",
										lang === "hi" ? "कारक" : "Karaka",
										" · ",
										current.karaka.map((s) => localName(s, lang)).join(", "),
										" · ",
										lang === "hi" ? "छोड़ें तिथि" : "Skip tithi",
										" · ",
										current.avoidTithi.join(", ")
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2",
									children: lang === "hi" ? `${current.nameHi} के लिए नक्षत्र ${current.preferredNakshatra.map((s) => localName(s, lang)).join(", ")} रखे हैं। वार ${current.preferredVara.map((s) => localName(s, lang)).join(", ")}। तिथि ${current.avoidTithi.join(", ")} छोड़ें। नक्षत्र सूची में हो, वार चुना हो और तिथि छोड़ी हुई न हो, तभी इस काम का शुभ मुहूर्त माना जाता है।` : current.blurb
								})
							]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "min-w-0 truncate text-sm font-medium",
								children: [
									lang === "hi" ? "श्रेणी" : "Category",
									" · ",
									catLabel(filter),
									filter !== "All" ? ` · ${counts[filter] ?? 0}` : ""
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMenuOpen((v) => !v),
								className: "min-h-9 shrink-0 rounded-full border border-line px-3 text-xs",
								children: menuOpen ? lang === "hi" ? "मेनू बंद" : "Close menu" : lang === "hi" ? "श्रेणियाँ" : "Categories"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: menuOpen ? "grid min-w-0 gap-3 sm:grid-cols-[11rem_minmax(0,1fr)]" : "min-w-0",
							children: [menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								className: "max-h-72 space-y-0.5 overflow-y-auto rounded-lg border border-line p-1",
								children: ["All", ...cats].filter((c) => c === "All" || (counts[c] ?? 0) > 0).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setFilter(c);
										if (typeof window !== "undefined" && window.innerWidth < 640) setMenuOpen(false);
									},
									className: filter === c ? "flex w-full items-center justify-between rounded-md bg-ink px-3 py-2 text-left text-xs text-bg" : "flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs text-muted hover:bg-surface-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "min-w-0 truncate",
										children: catLabel(c)
									}), c !== "All" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "shrink-0 opacity-70",
										children: counts[c] ?? 0
									}) : null]
								}, c))
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									filter !== "All" && subs.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: lang === "hi" ? "उपश्रेणी" : "Subcategory" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 flex flex-wrap gap-1",
											children: ["All", ...subs].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setSub(s);
													setResults(null);
												},
												className: sub === s ? "rounded-full bg-ink px-3 py-1 text-xs text-bg" : "rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted",
												children: s
											}, s))
										})]
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: [
										lang === "hi" ? "इस श्रेणी के काम" : "Activities",
										" · ",
										catLabel(filter),
										sub !== "All" ? ` · ${sub}` : ""
									] }),
									list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted",
										children: lang === "hi" ? "इस स्तर पर यहाँ काम नहीं। सब या दूसरा स्तर खोलें।" : "Nothing in this tier. Open All or the other tier."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 max-h-64 space-y-1 overflow-y-auto",
										children: list.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setActivity(a.key);
												setResults(null);
											},
											className: current?.key === a.key ? "flex w-full min-w-0 items-center justify-between gap-3 rounded-lg bg-ink px-3 py-3 text-left text-base text-bg" : "flex w-full min-w-0 items-center justify-between gap-3 rounded-lg bg-surface-2 px-3 py-3 text-left text-base",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "min-w-0",
												children: [lang === "hi" ? a.nameHi : a.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mt-0.5 block text-sm opacity-70",
													children: lang === "hi" ? a.name : a.nameHi
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs opacity-70",
												children: catLabel(a.category)
											})]
										}, a.key))
									}),
									current ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 font-display text-2xl",
										children: lang === "hi" ? current.nameHi : current.name
									}) : null,
									current ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm leading-relaxed text-muted",
										children: [
											catLabel(current.category),
											" · ",
											current.blurb,
											" ",
											lang === "hi" ? "होरा का कारक" : "Hora looks for",
											" ",
											current.karaka.join(", "),
											"."
										]
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										className: "mt-3 w-full",
										size: "lg",
										disabled: busy || !current,
										onClick: ask,
										children: busy ? lang === "hi" ? "आकाश पढ़ रहा है…" : "Reading the sky…" : lang === "hi" ? `${current?.nameHi ?? "काम"} का मुहूर्त निकालें` : `Find the muhurat · ${current?.name ?? "this work"}`
									}),
									blocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-base text-bad",
										children: [lang === "hi" ? "डेमो खत्म। " : "Demo ended. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/profile",
											className: "underline",
											children: t("pay")
										})]
									}) : null
								]
							})]
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 space-y-4",
			children: [!access.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: lang === "hi" ? "तीन दिन का डेमो पूरा हुआ।" : "The 3-day demo is over."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: lang === "hi" ? "मुहूर्त फिर से खोलने के लिए निधि में ₹369 महीना, या साल का प्लान 20% कम।" : "Open Nidhi and pay ₹369 for a month, or take the year at 20% off."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/profile",
					className: "mt-4 inline-flex min-h-11 items-center text-sm text-accent",
					children: t("pay")
				})
			] }) : null, results ? results.priority.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children: lang === "hi" ? "इन तारीखों में इस काम की एक भी खुली खिड़की नहीं। माण्डी, आठवाँ लग्न और अशुभ नवतारा हटा दिए गए हैं।" : "No open window for this work in these dates. Mandi, 8th lagna and a malefic navtara are left out."
			}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: lang === "hi" ? current?.nameHi : current?.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: lang === "hi" ? `${results.priority.length} शुभ मुहूर्त · ${start} से ${end} तक` : `${results.priority.length} open muhurats · ${start} to ${end}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "grid gap-2",
						children: results.priority.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs uppercase tracking-widest text-muted",
								children: lang === "hi" ? `मुहूर्त ${i + 1}` : `Muhurat ${i + 1}`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 block text-sm",
								children: formatWhen(row.datetime)
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-2xl tabular-nums",
								children: row.finalScore
							})]
						}, row.datetime))
					}),
					results.priority.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreCard, {
						title: formatWhen(row.datetime),
						result: row,
						rank: i + 1
					}, `${row.datetime}-card`)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-muted",
						children: lang === "hi" ? "तीन खिड़कियाँ इसलिए कि एक घंटा काफी नहीं। पहला सबसे भारी। दूसरा और तीसरा उसी काम के लिए अगले खुले घंटे हैं। अशुभ नवतार, माण्डी, आठवाँ लग्न और बंद योग काट दिए गए हैं।" : "Three windows, because one hour is not enough. The first is the heaviest. The next two are the following open hours for the same work. A malefic navtara, Mandi, the 8th lagna and a closed yoga are left out."
					})
				]
			}) : access.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-subtle",
				children: lang === "hi" ? "ऊपर का नंबर इसी घड़ी का है। Submit आगे की तारीखें खोजता है। सर्वार्थ सिद्धि तभी दिखेगी जब उस घंटे में हो।" : "The number is this clock. Submit searches the dates. Sarvartha Siddhi shows only when that hour has it."
			}) : null]
		})]
	});
}
function LimbPress({ hi, on, setOn, rows }) {
	const picked = rows.find((row) => row.id === on) ?? rows[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs uppercase tracking-widest text-accent",
			children: hi ? "अंग दबाएँ, प्रभाव खुलेगा" : "Press a limb. Its effect opens."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 flex flex-wrap gap-2",
			children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setOn(row.id),
				className: picked?.id === row.id ? "min-h-10 rounded-full bg-accent px-3 text-sm text-bg" : "min-h-10 rounded-full border border-accent/40 px-3 text-sm text-ink",
				children: row.label
			}, row.id))
		}),
		picked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 rounded-xl border border-line bg-surface-2 px-4 py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-widest text-accent",
					children: picked.label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 font-display text-2xl text-accent",
					children: picked.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-base leading-relaxed text-ink",
					children: picked.body
				})
			]
		}) : null
	] });
}
function ScoreCard({ title, result, alert, rank }) {
	const { lang } = useT();
	const hi = lang === "hi";
	const [limbOn, setLimbOn] = (0, import_react.useState)("Tithi");
	const nm = (name) => localName(name, lang);
	const act = getActivity(result.activityKey);
	const p = result.panchang;
	const name = (hi ? act?.nameHi : result.activityName) ?? result.activityName;
	const closed = result.sutra.blocks.length > 0 || alert;
	const go = !closed && result.finalScore >= 65;
	const start = formatTime(p.horaWindow.start);
	const end = formatTime(p.horaWindow.end);
	const halfA = formatTime(p.horaWindow.halfStart);
	const halfB = formatTime(p.horaWindow.halfEnd);
	const firstHalf = p.uphora.half === 1;
	const dashaWeak = result.breakdown.dasha < 50;
	const star = result.navtaraFlag;
	const verdict = closed ? hi ? "इस समय मत जाइए" : "Do not go at this time" : go ? hi ? "इस समय जाइए" : "Go at this time" : hi ? "जा सकते हैं, बेहतर घंटा भी देखें" : "You can go. A better hour may exist";
	const points = [
		star === "priority" ? hi ? "आपका जन्म नक्षत्र और यह नक्षत्र मित्र हैं। यही वजह है कि यह घंटा चुना गया।" : "Your birth star and this star are friends. That is why this hour was chosen." : star === "alert" ? hi ? "यह नक्षत्र आपके जन्म नक्षत्र के विरुद्ध है। इस नक्षत्र में काम शुरू न करें।" : "This star works against your birth star. Do not start the work while it lasts." : hi ? "यह नक्षत्र न मित्र है, न शत्रु। समय चल सकता है।" : "This star is neither a friend nor an enemy. The hour can still work.",
		firstHalf ? hi ? `मजबूत आधा घंटा ${halfA} से ${halfB} है। बात इसी में शुरू करें।` : `The stronger half is ${halfA} to ${halfB}. Start the talk then.` : hi ? `यह घंटे का कमजोर आधा है (${halfA}–${halfB})। हो सके तो पहले आधे घंटे का इंतज़ार करें।` : `This is the weaker half of the hour (${halfA}–${halfB}). Wait for the first half if you can.`,
		dashaWeak ? hi ? `अभी की दशा ${nm(result.dasha.maha)} कमजोर है। मुलाकात छोटी रखें।` : `Your current period, ${nm(result.dasha.maha)}, is the weak part. Keep the meeting short.` : hi ? `अभी की दशा ${nm(result.dasha.maha)} इस काम के साथ है।` : `Your current period, ${nm(result.dasha.maha)}, supports this work.`
	];
	const w = result.weights;
	const pct = (n) => `${Math.round(n * 100)}%`;
	const q15 = formatTime(new Date(new Date(p.horaWindow.start).getTime() + 9e5).toISOString());
	const bird = result.pakshi;
	const birth = useProfile((s) => s.profile);
	const birdNow = (0, import_react.useMemo)(() => {
		if (!birth) return null;
		const chart = chartFromProfile(birth);
		return pakshiAt(new Date(p.sunrise), new Date(p.sunset), chart.janmaNakshatra.index, chart.birthShukla, new Date(result.datetime)).slice;
	}, [
		birth,
		p.sunrise,
		p.sunset,
		result.datetime
	]);
	const birdHelps = (birdNow?.yama.act ?? bird.activity) === "Ruling" || (birdNow?.yama.act ?? bird.activity) === "Eating";
	const dirty = result.sutra.cautions.some((c) => /choghadiya|panchak|rahu|yam|mandi|bhadra/i.test(c));
	const golden = result.sutra.blocks.length === 0 && !dirty && result.tara.isShubh && result.chandra.isShubh && firstHalf && birdHelps && result.finalScore >= 78;
	const birdHi = {
		Vulture: "गिद्ध",
		Owl: "उल्लू",
		Crow: "कौआ",
		Cock: "मुर्गा",
		Peacock: "मोर"
	};
	const actHi = {
		Ruling: "शासन — बात, हस्ताक्षर और शुरुआत के लिए",
		Eating: "भोजन — पैसे, हाँ और लेने के काम के लिए",
		Walking: "चलना — छोटा कदम चल सकता है, बड़ा निर्णय नहीं",
		Sleeping: "नींद — नया काम अभी शुरू न करें",
		Dying: "मृत — हस्ताक्षर, भुगतान और शुरुआत टालें"
	};
	const gandmool = [
		"Ashwini",
		"Ashlesha",
		"Magha",
		"Jyeshtha",
		"Mula",
		"Revati"
	].includes(p.nakshatra.name);
	const kharmas = p.sunRashi.name === "Dhanu";
	const travel = act?.category === "Travel";
	const when = new Date(result.datetime);
	const holashtak = when >= /* @__PURE__ */ new Date("2026-02-24") && when <= /* @__PURE__ */ new Date("2026-03-03");
	const chog = choghadiyaAt(p.sunrise, p.sunset, when);
	const chogHi = {
		Amrit: "अमृत",
		Kaal: "काल",
		Shubh: "शुभ",
		Rog: "रोग",
		Labh: "लाभ",
		Udveg: "उद्वेग",
		Char: "चर"
	};
	const bag = [...result.sutra.blocks, ...result.sutra.cautions].join(" | ").toLowerCase();
	const has = (s) => bag.includes(s.toLowerCase());
	const starFit = !!act?.preferredNakshatra.includes(p.nakshatra.name);
	const tithiBad = !!act?.avoidTithi.includes(p.tithi.number);
	const varaOk = !act || act.preferredVara.includes(p.vara.name);
	const activityLine = closed ? hi ? "यह समय इस काम के लिए निषिद्ध है।" : "This time is prohibited for this work." : tithiBad ? hi ? "निषिद्ध तिथि। यह तिथि इस काम की छोड़ने वाली सूची में है।" : "Prohibited tithi for this work." : !starFit ? hi ? "इस काम का शुभ नक्षत्र इस घंटे में नहीं है।" : "An auspicious nakshatra for this work is not on this hour." : !varaOk ? hi ? "यह वार इस काम के चुने वार में नहीं है।" : "This weekday is not a chosen weekday for this work." : hi ? "इस काम का शुभ मुहूर्त उपलब्ध है।" : "An auspicious muhurat for this work is available.";
	const strong = result.muhurta.grahas.filter((g) => g.digbal).map((g) => nm(g.name));
	const disha = {
		Sunday: "West",
		Monday: "East",
		Tuesday: "North",
		Wednesday: "North",
		Thursday: "South",
		Friday: "West",
		Saturday: "East"
	};
	const parts = [
		[
			hi ? "पंचांग" : "Panchang",
			result.breakdown.panchanga,
			pct(w.panch)
		],
		[
			hi ? "तारा" : "Star",
			result.breakdown.navtara,
			pct(w.navtara)
		],
		[
			hi ? "चंद्र" : "Moon",
			result.breakdown.chandra,
			pct(w.chandra)
		],
		[
			hi ? "घड़ी" : "Hour",
			result.breakdown.hora,
			pct(w.hora)
		],
		[
			hi ? "पक्षी" : "Bird",
			result.breakdown.pakshi,
			pct(w.pakshi)
		],
		[
			hi ? "गोचर" : "Transit",
			result.breakdown.gochar,
			pct(w.gochar)
		],
		[
			hi ? "दशा" : "Period",
			result.breakdown.dasha,
			pct(w.dasha)
		],
		[
			hi ? "योग" : "Yoga",
			result.breakdown.golden,
			pct(w.golden)
		]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: "overflow-hidden rounded-2xl border border-line bg-surface text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4 px-4 py-5 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/logo.png",
					alt: "TaraNidhi",
					className: "mx-auto h-16 w-16 rounded-full border border-accent object-cover object-[center_22%]"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-4xl leading-tight text-ink",
							children: name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-accent",
							children: [
								act ? `${hi ? CAT_HI[act.category] ?? act.category : act.category} · ` : "",
								hi ? `यह ${name} का मुहूर्त है` : `This is the ${name} muhurat`,
								rank ? hi ? ` · नंबर ${rank}` : ` · number ${rank}` : ""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-base text-muted",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 font-display text-3xl tabular-nums text-accent",
							children: [
								start,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mx-2 text-lg text-accent",
									children: "–"
								}),
								end
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								hi ? "होरा की पहली 15 मिनट। यह पक्षी नहीं है।" : "First 15 minutes of the hora. This is not the bird.",
								" ",
								start,
								"–",
								q15,
								golden ? hi ? " · गोल्डन विंडो" : " · Golden window" : ""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								hi ? "पूरा घंटा। शुरू करें" : "Full hour. Start",
								" ",
								halfA,
								"–",
								halfB
							]
						}),
						result.muhurta?.place ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								hi ? "जगह" : "Place",
								" · ",
								result.muhurta.place
							]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-base text-ink",
							children: activityLine
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								hi ? "मुहूर्त" : "Muhurat",
								" ",
								start,
								"–",
								end,
								" · ",
								hi ? "नक्षत्र" : "Nakshatra",
								" ",
								nm(p.nakshatra.name),
								" · ",
								hi ? "तिथि" : "Tithi",
								" ",
								nm(p.tithi.name)
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 rounded-xl border border-line bg-surface-2 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-3xl tabular-nums text-accent",
						children: result.finalScore
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-widest text-accent",
						children: closed ? hi ? "बंद" : "Closed" : nm(result.quality)
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-[14rem] text-right text-sm leading-snug text-ink",
						children: verdict
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "space-y-2 text-sm leading-relaxed text-[#f3e6c4]",
					children: points.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-0.5 text-accent",
							children: i + 1
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: line })]
					}, line))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-ink",
					children: starFit ? hi ? `${nm(p.nakshatra.name)} इस काम के नक्षत्रों में है। इसीलिए यह घंटा ऊपर आया।` : `${nm(p.nakshatra.name)} is one of this work's stars. That is why this hour ranks higher.` : hi ? `${nm(p.nakshatra.name)} इस काम की नक्षत्र सूची में नहीं है। सूची: ${act?.preferredNakshatra.map((s) => nm(s)).join(", ") ?? ""}।` : `${nm(p.nakshatra.name)} is not in this work's star list. The list is ${act?.preferredNakshatra.map((s) => nm(s)).join(", ") ?? ""}.`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm leading-relaxed",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs uppercase tracking-widest text-accent",
							children: hi ? "1 · इस घंटे के अंग" : "1 · The limbs of this hour"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2",
							children: hi ? `लग्न ${nm(result.sutra.lagna)}। होरा ${nm(p.horaLord)}, ${firstHalf ? "मुख्य" : "उपहोरा"} (${halfA}–${halfB})। चौघड़िया ${chog ? `${chogHi[chog.name] ?? chog.name}, ${chog.good ? "साथ देता है" : "सावधानी"}` : "रात है, दिन का चौघड़िया नहीं"}। नक्षत्र ${nm(p.nakshatra.name)}। ताराबल ${nm(result.tara.name)}। ग्रह बल ${strong.length ? strong.join(", ") + " दिग्बल" : "इस लग्न में कोई ग्रह दिग्बल नहीं"}।` : `Lagna ${nm(result.sutra.lagna)}. Hora ${nm(p.horaLord)}, ${firstHalf ? "mukhya" : "uphora"} (${halfA}–${halfB}). Choghadiya ${chog ? `${chog.name}, ${chog.good ? "supports" : "caution"}` : "night, so the day choghadiya is off"}. Star ${nm(p.nakshatra.name)}. Tarabala ${nm(result.tara.name)}. Planetary strength ${strong.length ? strong.join(", ") + " in digbala" : "no planet is in digbala on this lagna"}.`
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-widest text-accent",
								children: hi ? "2 · क्या साथ है, क्या टालें" : "2 · What supports, what to hold"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2",
								children: hi ? `चंद्रबल ${result.chandra.distance}${result.chandra.isShubh ? ", साथ है" : ", साथ नहीं"}। पक्ष ${nm(p.tithi.paksha)}, तिथि ${nm(p.tithi.name)}। जन्म नक्षत्र से यह ${nm(result.tara.name)} है।` : `Chandrabala ${result.chandra.distance}${result.chandra.isShubh ? ", supports" : ", does not support"}. Paksha ${nm(p.tithi.paksha)}, tithi ${nm(p.tithi.name)}. From your birth star this is ${nm(result.tara.name)}.`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2",
								children: hi ? `राहु काल ${has("rahu") ? "चल रहा है" : "नहीं"}। यमगंड ${has("yamaganda") ? "चल रहा है" : "नहीं"}। गुलिक और माण्डी ${has("mandi") || has("gulika") ? "चल रहे हैं" : "नहीं"}। पंचक ${has("panchak") ? "है" : "नहीं"}। भद्रा ${has("bhadra") ? "है" : "नहीं"}।` : `Rahu Kaal ${has("rahu") ? "is on" : "is off"}. Yamaganda ${has("yamaganda") ? "is on" : "is off"}. Gulika and Mandi ${has("mandi") || has("gulika") ? "are on" : "are off"}. Panchak ${has("panchak") ? "is on" : "is off"}. Bhadra ${has("bhadra") ? "is on" : "is off"}.`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2",
								children: [
									gandmool ? hi ? "गंडमूल नक्षत्र। जन्म या बड़ी शुरुआत में सावधानी।" : "Gandmool star. Be careful with a birth or a rare start." : hi ? "गंडमूल नहीं।" : "Not a gandmool star.",
									" ",
									kharmas ? hi ? "खरमास: सूर्य धनु में। विवाह और गृह प्रवेश टालें।" : "Kharmas: the Sun is in Dhanu. Hold a wedding and a house entry." : hi ? "खरमास नहीं।" : "Not Kharmas.",
									" ",
									holashtak ? hi ? "होलाष्टक। विवाह और नई शुरुआत टालें।" : "Holashtak. Hold a wedding and a fresh start." : hi ? "होलाष्टक नहीं।" : "Not Holashtak."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2",
								children: result.sutra.blocks.length ? hi ? `बंद करने वाले सूत्र: ${result.sutra.blocks.map((s) => nm(s)).join(", ")}।` : `Closed by: ${result.sutra.blocks.map((s) => nm(s)).join(", ")}.` : hi ? "शुक्र-गुरु अस्त, शिशुत्व, वृद्धत्व, अधिक मास और पाँच मिनट से छोटी खिड़की इस घंटे में नहीं है।" : "Shukra or Guru asta, shishutva, vriddhatva, adhik masa and a window under five minutes are not on this hour."
							}),
							travel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2",
								children: hi ? `दिशाशूल: ${nm(p.vara.name)} को ${disha[p.vara.name] ?? ""} दिशा की यात्रा टालें।` : `Disha shool: on ${p.vara.name} avoid travel toward the ${disha[p.vara.name] ?? "marked"} direction.`
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2",
								children: hi ? "दिशाशूल यात्रा के काम पर देखा जाता है। यह काम यात्रा नहीं है।" : "Disha shool is read for a journey. This work is not a journey."
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-widest text-accent",
								children: hi ? "3 · इस खिड़की को कैसे पढ़ें" : "3 · How to read this window"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2",
								children: hi ? `होरा की पहली 15 मिनट ${start}–${q15} ग्रह की घड़ी है, पक्षी की नहीं। ${golden ? "यह गोल्डन विंडो है। नवतार, चंद्रबल, मुख्य आधा, पक्षी और बंद सूत्र सब मिल गए।" : "गोल्डन नहीं। गोल्डन तभी जब नवतार मित्र हो, चंद्रबल साथ दे, मुख्य आधा हो, पक्षी शासन या भोजन में हो, और राहु, यम, माण्डी, पंचक, भद्रा, खराब चौघड़िया न हों।"}` : `The hora's first 15 minutes, ${start}–${q15}, belong to the planet's clock, not the bird. ${golden ? "This is the golden window. Navtara, the Moon, the first half, the bird and the closed sutras all agree." : "Not golden. Golden needs a friend navtara, a supporting Moon, the first half, the bird Ruling or Eating, and no Rahu, Yam, Mandi, Panchak, Bhadra or a bad choghadiya."}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2",
								children: birdNow ? hi ? `पंच पक्षी, ${name}: जन्म पक्षी ${birdHi[bird.bird] ?? bird.bird}। बड़ा याम ${birdNow.yama.yama} (${birdNow.yama.half === "Day" ? "दिन" : "रात"}) ${actHi[birdNow.yama.act] ?? birdNow.yama.act} है, ${formatTime(birdNow.yama.from)}–${formatTime(birdNow.yama.until)}। अंदर का टुकड़ा ${actHi[birdNow.sub.act] ?? birdNow.sub.act} है, ${formatTime(birdNow.sub.from)}–${formatTime(birdNow.sub.until)} (${birdNow.sub.minutes} मिनट)। शुरुआत के 3 मिनट ${formatTime(birdNow.seedFrom)}–${formatTime(birdNow.seedUntil)}: ${birdNow.sub.act === "Ruling" ? "बात, हस्ताक्षर या शुरुआत का बीज बोएँ।" : birdNow.sub.act === "Eating" ? "पैसे, हाँ या स्वीकार का बीज बोएँ।" : birdNow.sub.act === "Walking" ? "केवल छोटा कदम। बड़ा निर्णय नहीं।" : birdNow.sub.act === "Sleeping" ? "नया काम शुरू न करें।" : "हस्ताक्षर, भुगतान और शुरुआत टालें।"} ${birdNow.yama.windows15.length ? `15 मिनट की खिड़कियाँ इसी याम की हैं क्योंकि याम शासन या भोजन का है।${birdNow.win15 ? ` अभी वाली खिड़की ${formatTime(birdNow.win15.from)}–${formatTime(birdNow.win15.until)}।` : ""}` : " यह याम शासन या भोजन नहीं, इसलिए 15 मिनट की शुभ खिड़की नहीं बनती।"} ${birdNow.sub.act === "Ruling" || birdNow.sub.act === "Eating" ? "इस टुकड़े में पक्षी इस मुहूर्त के साथ है।" : "इस टुकड़े में पक्षी इस मुहूर्त के साथ नहीं। शासन या भोजन वाला टुकड़ा आने दें।"}` : `Panch pakshi for ${name}: birth bird ${bird.bird}. The long block ${birdNow.yama.yama} (${birdNow.yama.half.toLowerCase()}) is ${birdNow.yama.act}, ${formatTime(birdNow.yama.from)}–${formatTime(birdNow.yama.until)}. The slice inside it is ${birdNow.sub.act}, ${formatTime(birdNow.sub.from)}–${formatTime(birdNow.sub.until)} (${birdNow.sub.minutes} min). The first 3 minutes, ${formatTime(birdNow.seedFrom)}–${formatTime(birdNow.seedUntil)}: ${birdNow.sub.act === "Ruling" ? "sow a talk, a signature or a start." : birdNow.sub.act === "Eating" ? "sow money, a yes or an acceptance." : birdNow.sub.act === "Walking" ? "only a small step, not a big decision." : birdNow.sub.act === "Sleeping" ? "do not start a new thing." : "do not sign, pay or begin."} ${birdNow.yama.windows15.length ? `Fifteen-minute windows exist because this block is Ruling or Eating.${birdNow.win15 ? ` The one now is ${formatTime(birdNow.win15.from)}–${formatTime(birdNow.win15.until)}.` : ""}` : " This block is not Ruling or Eating, so there is no auspicious 15-minute window."} ${birdNow.sub.act === "Ruling" || birdNow.sub.act === "Eating" ? "In this slice the bird supports the muhurat." : "In this slice the bird does not support the muhurat. Wait for a Ruling or Eating slice."}` : hi ? `पंच पक्षी: जन्म पक्षी ${birdHi[bird.bird] ?? bird.bird}। याम ${bird.yama} (${bird.dayHalf === "Day" ? "दिन" : "रात"}) ${actHi[bird.activity] ?? bird.activity}।` : `Panch pakshi: birth bird ${bird.bird}. Yama ${bird.yama} (${bird.dayHalf}) is ${bird.activity}.`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/pakshi",
										className: "underline",
										children: hi ? "पक्षी का पूरा चक्र" : "Full bird clock"
									}),
									" · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/profile",
										className: "underline",
										children: hi ? "ऐप कैसे चलता है" : "How to use the app"
									})
								]
							})
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LimbPress, {
					hi,
					lang,
					on: limbOn,
					setOn: setLimbOn,
					rows: [
						{
							id: "Tithi",
							label: hi ? "तिथि" : "Tithi",
							title: nm(p.tithi.name),
							body: limbEffect("tithi", p.tithi.name, lang)
						},
						{
							id: "Vaar",
							label: hi ? "वार" : "Vaar",
							title: nm(p.vara.name),
							body: limbEffect("vara", p.vara.name, lang)
						},
						{
							id: "Karana",
							label: hi ? "करण" : "Karana",
							title: nm(p.karana.name),
							body: limbEffect("karana", p.karana.name, lang)
						},
						{
							id: "Hora",
							label: hi ? "होरा" : "Hora",
							title: nm(p.horaLord),
							body: limbEffect("hora", p.horaLord, lang)
						},
						{
							id: "Uphora",
							label: hi ? "उपहोरा" : "Uphora",
							title: firstHalf ? hi ? "मुख्य" : "Mukhya" : hi ? "उपहोरा" : "Uphora",
							body: firstHalf ? hi ? `${nm(p.horaLord)} का पहला आधा। यही भारी समय है, ${halfA} से ${halfB}।` : `First half of ${nm(p.horaLord)}. This half weighs more, ${halfA} to ${halfB}.` : hi ? `${nm(p.horaLord)} का दूसरा आधा। वही ग्रह, असर हल्का, ${halfA} से ${halfB}।` : `Second half of ${nm(p.horaLord)}. Same planet, lighter effect, ${halfA} to ${halfB}.`
						},
						{
							id: "Navtara",
							label: hi ? "नवतार" : "Navtara",
							title: nm(result.tara.name),
							body: result.tara.isShubh ? hi ? "नवतार में यह नक्षत्र मित्र है। इस नक्षत्र को बाकी से ऊपर रखें।" : "In Navtara this star is a friend. Keep this star above the others." : hi ? "नवतार में यह नक्षत्र अमित्र है। इस नक्षत्र में सावधान रहें।" : "In Navtara this star is not a friend. Treat this star as an alert."
						},
						{
							id: "Maas",
							label: hi ? "मास" : "Maas",
							title: nm(amantaMonth(p.nakshatra.index)),
							body: hi ? "यह चांद्र मास है। मुहूर्त इसी मास के दिन में गिना गया है।" : "This is the lunar month. The muhurat is counted inside this month."
						},
						{
							id: "Paksha",
							label: hi ? "पक्ष" : "Paksha",
							title: nm(p.tithi.paksha),
							body: p.tithi.paksha === "Shukla" ? hi ? "शुक्ल पक्ष। चंद्र बढ़ रहा है। नई शुरुआत को साथ मिलता है।" : "Bright fortnight. The Moon is growing. A new start is supported." : hi ? "कृष्ण पक्ष। चंद्र घट रहा है। पुराना काम पूरा करें। नई शुरुआत हल्की रखें।" : "Dark fortnight. The Moon is waning. Finish old work. Keep a new start light."
						},
						{
							id: "Chandra",
							label: hi ? "चंद्रबल" : "Chandra",
							title: String(result.chandra.distance),
							body: result.chandra.isShubh ? hi ? `चंद्रबल ${result.chandra.distance}। बल 1, 3, 6, 7, 10, 11 में है। छठी भी बल है, उसे नहीं टाला जाता।` : `Chandrabala ${result.chandra.distance}. Bala is 1, 3, 6, 7, 10, 11. The 6th is kept.` : hi ? `चंद्रबल ${result.chandra.distance}। 2, 4, 5, 8, 9, 12 में बल नहीं। खिड़की काटी नहीं गई।` : `Chandrabala ${result.chandra.distance}. No bala in 2, 4, 5, 8, 9, 12. The window is not dropped.`
						},
						{
							id: "Tarabal",
							label: hi ? "ताराबल" : "Tarabal",
							title: `${nm(result.tara.name)} · ${result.tara.count}`,
							body: hi ? `ताराबल गणना ${result.tara.count}, आवृत्ति ${result.tara.avritti}। ${result.tara.isShubh ? "बल साथ में है।" : "बल विपरीत है।"}` : `Tarabala count ${result.tara.count}, cycle ${result.tara.avritti}. ${result.tara.isShubh ? "The strength is with you." : "The strength is against this hour."}`
						}
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "rounded-xl border border-line bg-surface-2 px-3 py-2 text-xs text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
							className: "cursor-pointer py-1 text-sm text-accent",
							children: hi ? "पूरा हिसाब और कुंडली" : "Full count and charts"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2",
							children: [
								nm(p.tithi.name),
								" · ",
								nm(p.nakshatra.name),
								" · ",
								nm(p.vara.name),
								" · ",
								nm(result.sutra.lagna),
								" ",
								hi ? "लग्न" : "lagna"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 space-y-1.5",
							children: parts.map(([label, score, weight]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-[5.5rem_1fr_2rem] items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										label,
										" ",
										weight
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-1 overflow-hidden rounded-full bg-[#1c2744]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block h-full bg-accent",
											style: { width: `${score}%` }
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-right tabular-nums",
										children: score
									})
								]
							}, label))
						}),
						result.birth ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3",
							children: [
								hi ? "जन्म" : "Birth",
								" · ",
								nm(result.birth.lagna),
								" · ",
								nm(result.birth.nakshatra),
								" · ",
								nm(result.birth.rashi)
							]
						}) : null,
						result.muhurta ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1",
							children: [
								hi ? "मुहूर्त लग्न" : "Muhurta lagna",
								" ",
								nm(result.muhurta.lagna),
								" · D9 ",
								nm(result.muhurta.lagnaD9),
								" · ",
								result.muhurta.place
							]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-2 space-y-1",
							children: [result.birth?.grahas.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								hi ? "जन्म" : "Birth",
								" ",
								nm(g.name),
								" · ",
								nm(g.rashi),
								" · ",
								g.house
							] }, "b" + g.name)), result.muhurta?.grahas.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								hi ? "मुहूर्त" : "Muhurta",
								" ",
								nm(g.name),
								" · ",
								nm(g.rashi),
								" · ",
								g.house,
								" · D9 ",
								nm(g.d9)
							] }, "m" + g.name))]
						})
					]
				})
			]
		})
	});
}
//#endregion
export { MuhuratPage as component };
