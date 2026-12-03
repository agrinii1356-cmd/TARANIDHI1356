import { n as create, t as persist } from "../_libs/zustand.mjs";
import { J as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { R as useProfile, g as dashaFor, m as chartFromProfile, x as getPanchang } from "./store-DjfCo_Ad.mjs";
import { n as useT } from "./prefs-Bn4007yw.mjs";
import { t as Card } from "./card-ONfeHsMp.mjs";
import { n as useEventPlace } from "./here-BQnIQ8Y3.mjs";
import { i as getActivity } from "./activities-FelqjvwY.mjs";
import { n as scoreMuhurat, t as dayScore } from "./scoring-BQ9_dzJe.mjs";
import { _ as Briefcase, a as Sparkles, c as Plane, n as Video, s as Scale, t as Wallet, u as Landmark } from "../_libs/lucide-react.mjs";
import { i as qualityTone, n as formatTime } from "./format-lQcYgVke.mjs";
import { n as localName } from "./names-DesuqaAy.mjs";
import { t as Badge } from "./badge-zfOMPS9y.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-STdGBXML.js
var import_jsx_runtime = require_jsx_runtime();
function entry(delta, reason) {
	return {
		id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
		at: (/* @__PURE__ */ new Date()).toISOString(),
		delta,
		reason
	};
}
var useWallet = create()(persist((set, get) => ({
	credits: 25,
	ledger: [],
	hydrated: false,
	setHydrated: (v) => set({ hydrated: v }),
	spend: (n, reason) => {
		if (n <= 0) return true;
		if (get().credits < n) return false;
		set({
			credits: get().credits - n,
			ledger: [entry(-n, reason), ...get().ledger].slice(0, 40)
		});
		return true;
	},
	topup: (n, reason) => {
		set({
			credits: get().credits + n,
			ledger: [entry(n, reason), ...get().ledger].slice(0, 40)
		});
	}
}), {
	name: "taranidhi-wallet",
	partialize: (s) => ({
		credits: s.credits,
		ledger: s.ledger
	}),
	onRehydrateStorage: () => (state) => {
		state?.setHydrated(true);
	}
}));
var DAILY = [
	{
		key: "job_interview",
		label: "Interview",
		icon: Briefcase
	},
	{
		key: "send_resume",
		label: "Resume",
		icon: Briefcase
	},
	{
		key: "client_call",
		label: "Client call",
		icon: Wallet
	},
	{
		key: "zoom_important",
		label: "Video call",
		icon: Video
	},
	{
		key: "travel_booking",
		label: "Travel",
		icon: Plane
	},
	{
		key: "financial_transaction",
		label: "Money",
		icon: Wallet
	}
];
var MAJOR = [
	{
		key: "job_joining",
		label: "Joining"
	},
	{
		key: "company_incorporation",
		label: "Company"
	},
	{
		key: "movie_launch",
		label: "Launch"
	},
	{
		key: "election_nomination",
		label: "Nomination"
	},
	{
		key: "property_purchase",
		label: "Property"
	},
	{
		key: "file_case",
		label: "Case"
	}
];
function Home() {
	const profile = useProfile((s) => s.profile);
	const here = useEventPlace(profile);
	const credits = useWallet((s) => s.credits);
	const { lang, t } = useT();
	const nm = (name) => localName(name, lang);
	const tx = (en, hi) => lang === "hi" ? hi : en;
	if (!profile) return null;
	const now = /* @__PURE__ */ new Date();
	const noon = /* @__PURE__ */ new Date();
	noon.setHours(12, 0, 0, 0);
	const chart = chartFromProfile(profile);
	const lat = here?.lat ?? profile.lat;
	const lon = here?.lon ?? profile.lon;
	const tz = here?.tz ?? profile.tz;
	const p = getPanchang(now, lat, lon, tz);
	const day = dayScore(noon, chart, lat, lon, tz);
	const dasha = dashaFor(chart, now);
	const windows = [
		{
			label: tx("Career", "करियर"),
			key: "corporate_meeting"
		},
		{
			label: tx("Money", "पैसा"),
			key: "financial_transaction"
		},
		{
			label: tx("Talk", "बात"),
			key: "zoom_important"
		}
	].map((w) => {
		const dt = new Date(now);
		dt.setMinutes(0, 0, 0);
		const scored = scoreMuhurat(dt, w.key, chart, lat, lon, tz);
		return {
			...w,
			scored
		};
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [now.toLocaleDateString("en-IN", {
						weekday: "long",
						day: "numeric",
						month: "long"
					}), here ? ` · ${here.name}${here.region ? `, ${here.region}` : ""}` : ""]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-1 font-display text-3xl",
					children: ["Namaste, ", profile.name]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/profile",
					className: "rounded-full border border-line bg-surface px-3 py-2 text-sm tabular-nums",
					children: [
						credits,
						" ",
						tx("nidhi", "निधि")
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-widest text-muted",
					children: tx("Today's panchang", "आज का पंचांग")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-1 font-display text-2xl",
					children: [
						nm(p.vara.name),
						" · ",
						nm(p.tithi.name),
						" · ",
						nm(p.nakshatra.name)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 space-y-1 text-sm leading-relaxed",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							tx("Tithi", "तिथि"),
							" · ",
							nm(p.tithi.name),
							" · ",
							nm(p.tithi.paksha)
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							tx("Nakshatra", "नक्षत्र"),
							" · ",
							nm(p.nakshatra.name),
							" ",
							tx("pada", "पद"),
							" ",
							p.nakshatra.pada
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							tx("Yoga", "योग"),
							" · ",
							nm(p.yoga.name)
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							tx("Karana", "करण"),
							" · ",
							nm(p.karana.name),
							p.karana.isVishti ? tx(" · Bhadra", " · भद्रा") : ""
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							tx("Sunrise", "सूर्योदय"),
							" ",
							formatTime(p.sunrise),
							" · ",
							tx("Sunset", "सूर्यास्त"),
							" ",
							formatTime(p.sunset)
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: tx("This is the common almanac for the place. Your number is the next card. The full almanac, the bird and the chart report are linked below.", "यह जगह का सामान्य पंचांग है। अगला कार्ड केवल आपका नंबर है। पूरा पंचांग, पक्षी और कुंडली रिपोर्ट नीचे जुड़े हैं।")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/panchang",
							className: "rounded-full border border-line px-3 py-1",
							children: tx("Full panchang", "पूरा पंचांग")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/pakshi",
							className: "rounded-full border border-line px-3 py-1",
							children: tx("Bird clock", "पक्षी")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/report",
							className: "rounded-full border border-line px-3 py-1",
							children: tx("Chart and numbers", "कुंडली और अंक")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/calendar",
							className: "rounded-full border border-line px-3 py-1",
							children: tx("Month", "महीना")
						})
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "flex items-end justify-between gap-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-widest text-muted",
						children: tx("TaraNidhi, your day", "तारा निधि · आपका दिन")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex items-baseline gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-5xl tabular-nums leading-none",
							children: Math.round(day.finalScore)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							tone: qualityTone(day.quality),
							children: nm(day.quality)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted",
						children: tx(`${Math.round(day.finalScore)} out of 100. 70 and above is a strong day, 50 to 69 is ordinary, under 50 is a weak day for new starts.`, `${Math.round(day.finalScore)} / 100। 70 से ऊपर मजबूत दिन, 50 से 69 साधारण, 50 से नीचे नई शुरुआत के लिए कमजोर दिन।`)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							tx("Tara", "तारा"),
							" ",
							nm(day.tara.name),
							" · ",
							tx("Moon", "चंद्र"),
							" ",
							day.chandra.distance,
							" ",
							tx("from natal", "जन्म से"),
							" · ",
							nm(dasha.maha),
							"/",
							nm(dasha.antar)
						]
					})
				] })
			}),
			p.golden.amritSiddhi || p.golden.sarvarthaSiddhi ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "flex items-center gap-3 rounded-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
					className: "size-5 text-accent",
					strokeWidth: 1.6
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: p.golden.amritSiddhi ? tx("Amrit Siddhi Yoga today", "आज अमृत सिद्धि योग") : tx("Sarvartha Siddhi Yoga today", "आज सर्वार्थ सिद्धि योग")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						nm(p.vara.name),
						" + ",
						nm(p.nakshatra.name),
						". ",
						tx("A golden window for most starts.", "अधिकतर शुरुआत के लिए सुनहरी खिड़की।")
					]
				})] })]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-3 text-sm font-medium text-muted",
				children: tx("Windows now", "अभी की खिड़की")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-3",
				children: windows.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "rounded-xl p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted",
							children: w.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1 font-display text-2xl tabular-nums",
							children: [Math.round(w.scored.finalScore), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-1 text-base text-muted",
								children: "/100"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed",
							children: Math.round(w.scored.finalScore) >= 70 ? tx(`A strong hour for ${w.label}. You can start.`, `${w.label} के लिए मजबूत घंटा। शुरू कर सकते हैं।`) : Math.round(w.scored.finalScore) >= 50 ? tx(`An ordinary hour for ${w.label}. Only if it cannot wait.`, `${w.label} के लिए साधारण घंटा। टाले बिना हो तभी।`) : tx(`Under 50. Do not start ${w.label} in this hour.`, `50 से नीचे। इस घंटे ${w.label} शुरू न करें।`)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								tx("Clock", "घड़ी"),
								" · ",
								nm(w.scored.panchang.horaLord),
								" · ",
								formatTime(w.scored.panchang.horaWindow.start),
								"–",
								formatTime(w.scored.panchang.horaWindow.end)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted",
							children: tx("70+ strong · 50–69 ordinary · under 50 wait", "70+ मजबूत · 50–69 साधारण · 50 से कम रुकें")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							className: "mt-2",
							tone: qualityTone(w.scored.quality),
							children: nm(w.scored.quality)
						})
					]
				}, w.key))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-3 text-sm font-medium text-muted",
				children: tx("Daily life", "रोज़ के काम")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2 sm:grid-cols-3",
				children: DAILY.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/muhurat",
					search: { activity: q.key },
					className: "flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border border-line bg-surface p-3 text-center text-xs hover:bg-surface-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(q.icon, {
						className: "size-5 text-accent",
						strokeWidth: 1.6
					}), lang === "hi" ? getActivity(q.key)?.nameHi ?? q.label : q.label]
				}, q.key))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-3 text-sm font-medium text-muted",
				children: tx("Big decisions", "बड़े फैसले")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2 sm:grid-cols-3",
				children: MAJOR.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/muhurat",
					search: { activity: q.key },
					className: "flex min-h-16 items-center justify-center rounded-xl border border-line bg-surface px-2 text-center text-xs hover:bg-surface-2",
					children: [
						q.key === "file_case" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "mr-1 size-4 text-accent" }) : null,
						q.key === "company_incorporation" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "mr-1 size-4 text-accent" }) : null,
						lang === "hi" ? getActivity(q.key)?.nameHi ?? q.label : q.label
					]
				}, q.key))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "rounded-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl",
						children: tx("Today’s limbs", "आज के अंग")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/panchang",
						className: "text-sm text-accent",
						children: t("panchang")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
							label: tx("Yoga", "योग"),
							value: nm(p.yoga.name)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
							label: tx("Karana", "करण"),
							value: nm(p.karana.name)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
							wide: true,
							label: tx("The hour", "यह घंटा"),
							value: `${nm(p.horaLord)} · ${formatTime(p.horaWindow.start)}–${formatTime(p.horaWindow.end)}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
							wide: true,
							label: tx("Heavier half", "भारी आधा"),
							value: p.uphora.half === 1 ? tx(`Now, ${formatTime(p.horaWindow.halfStart)}–${formatTime(p.horaWindow.halfEnd)}. Same planet, stronger.`, `अभी, ${formatTime(p.horaWindow.halfStart)}–${formatTime(p.horaWindow.halfEnd)}। वही ग्रह, असर ज्यादा।`) : tx(`The lighter half is on now (${formatTime(p.horaWindow.halfStart)}–${formatTime(p.horaWindow.halfEnd)}). Same planet, weaker.`, `अभी हल्का आधा चल रहा है (${formatTime(p.horaWindow.halfStart)}–${formatTime(p.horaWindow.halfEnd)})। वही ग्रह, असर कम।`)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
							label: tx("Sunrise", "सूर्योदय"),
							value: formatTime(p.sunrise)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
							label: tx("Sunset", "सूर्यास्त"),
							value: formatTime(p.sunset)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
							label: tx("Rahu Kaal", "राहु काल"),
							value: `${formatTime(p.rahuKaal.start)} – ${formatTime(p.rahuKaal.end)}`
						})
					]
				})]
			})
		]
	});
}
function Item({ label, value, wide }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: wide ? "col-span-2 min-w-0 sm:col-span-3" : "min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-0.5 break-words",
			children: value
		})]
	});
}
//#endregion
export { Home as component };
