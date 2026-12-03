import { i as __toESM } from "../_runtime.mjs";
import { J as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { R as useProfile, m as chartFromProfile, x as getPanchang } from "./store-DjfCo_Ad.mjs";
import { n as useT } from "./prefs-Bn4007yw.mjs";
import { t as Card } from "./card-ONfeHsMp.mjs";
import { n as useEventPlace } from "./here-BQnIQ8Y3.mjs";
import { r as tamilPakshiDay, t as ACT_TA } from "./pakshi-CBB5uHkB.mjs";
import { n as formatTime } from "./format-lQcYgVke.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pakshi-BHPy1Fn9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ACT_HI = {
	Ruling: "राज",
	Eating: "भोजन",
	Walking: "चलना",
	Sleeping: "सोना",
	Dying: "मृत्यु"
};
var BIRD_HI = {
	Vulture: "गिद्ध",
	Owl: "उल्लू",
	Crow: "कौआ",
	Cock: "मुर्गा",
	Peacock: "मोर"
};
/** What a person who has never heard of pakshi should do in each state. */
var MEANING = {
	Ruling: {
		use: "decide",
		good: true,
		one: "पक्षी राज कर रहा है। यही सबसे मजबूत समय है।",
		oneEn: "The bird is ruling. This is the strongest time.",
		do: "इंटरव्यू, मीटिंग, साइन, केस, डील, जॉइनिंग, कोई बड़ा हाँ।",
		dont: "इसे सोने या टालने में न गँवाएँ।"
	},
	Eating: {
		use: "take",
		good: true,
		one: "पक्षी खा रहा है। लेना और स्वीकार करना अच्छा है।",
		oneEn: "The bird is eating. Taking and accepting works.",
		do: "पैसे लेना, खरीद, खाना, ऑफर मानना, भुगतान स्वीकार।",
		dont: "यहाँ नया मुकदमा या बड़ी शुरुआत कमजोर है।"
	},
	Walking: {
		use: "move",
		good: false,
		one: "पक्षी चल रहा है। हिलना अच्छा, बैठकर फैसला कमजोर।",
		oneEn: "The bird is walking. Move, do not sit and decide.",
		do: "यात्रा, कॉल, मैसेज, बाहर निकलना, सामान शिफ्ट।",
		dont: "शादी, घर, लोन या इंटरव्यू यहीं न रखें।"
	},
	Sleeping: {
		use: "rest",
		good: false,
		one: "पक्षी सो रहा है। नया काम शुरू न करें।",
		oneEn: "The bird is sleeping. Do not start anything new.",
		do: "आराम, नींद, जो चल रहा है उसे छोड़ दें।",
		dont: "कोई शुरुआत, साइन या माँग नहीं।"
	},
	Dying: {
		use: "avoid",
		good: false,
		one: "पक्षी मृत्यु में है। यह समय छोड़ दें।",
		oneEn: "The bird is in dying. Leave this time.",
		do: "रुकें। जरूरी हो तो केवल पुराना काम समेटें।",
		dont: "कोई नई बात, यात्रा या पैसा नहीं।"
	}
};
var USES = [
	{
		id: "decide",
		hi: "फैसला · इंटरव्यू · मीटिंग",
		en: "Decide · interview · meeting",
		acts: ["Ruling"]
	},
	{
		id: "take",
		hi: "पैसा · खरीद · स्वीकार",
		en: "Money · buy · accept",
		acts: ["Eating"]
	},
	{
		id: "move",
		hi: "यात्रा · कॉल · चलना",
		en: "Travel · call · move",
		acts: ["Walking"]
	},
	{
		id: "rest",
		hi: "रुकें · सोएँ",
		en: "Stop · rest",
		acts: ["Sleeping", "Dying"]
	}
];
function tone(act) {
	if (act === "Ruling" || act === "Eating") return "text-emerald-800";
	if (act === "Walking") return "text-amber-800";
	return "text-rose-800";
}
function inRange(from, until, t) {
	return t >= new Date(from).getTime() && t < new Date(until).getTime();
}
function findNow(day, t) {
	for (const yama of day.slots) {
		if (!inRange(yama.from, yama.until, t)) continue;
		const sub = yama.apaharams.find((a) => inRange(a.from, a.until, t));
		if (sub) return {
			yama,
			sub
		};
	}
	return null;
}
function nextOf(day, acts, t) {
	return day.slots.flatMap((s) => s.apaharams).find((a) => acts.includes(a.act) && new Date(a.until).getTime() > t) ?? null;
}
function PakshiPage() {
	const profile = useProfile((s) => s.profile);
	const here = useEventPlace(profile);
	const { lang } = useT();
	const hi = lang !== "en";
	const [open, setOpen] = (0, import_react.useState)(null);
	const [use, setUse] = (0, import_react.useState)("decide");
	const chart = profile?.date ? chartFromProfile(profile) : null;
	const p = (0, import_react.useMemo)(() => profile && here ? getPanchang(/* @__PURE__ */ new Date(), here.lat, here.lon, here.tz) : null, [profile, here]);
	const day = (0, import_react.useMemo)(() => {
		if (!chart || !profile || !p) return null;
		const birthShukla = chart.birthShukla;
		const sunrise = new Date(p.sunrise);
		const sunset = new Date(p.sunset);
		const next = new Date(sunrise.getTime() + 864e5);
		return {
			pack: tamilPakshiDay(sunrise, sunset, next, chart.janmaNakshatra.index, birthShukla, sunrise.getDay()),
			star: chart.janmaNakshatra.name,
			paksha: birthShukla ? hi ? "शुक्ल" : "Shukla" : hi ? "कृष्ण" : "Krishna"
		};
	}, [
		chart,
		p,
		hi
	]);
	if (!chart || !day) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-base text-muted",
		children: "जन्म विवरण सहेजें। पक्षी जन्म नक्षत्र से तय होता है।"
	});
	const now = Date.now();
	const live = findNow(day.pack, now);
	const want = USES.find((u) => u.id === use);
	const upcoming = day.pack.slots.flatMap((s) => s.apaharams.map((a) => ({
		yama: s,
		a
	}))).filter((x) => want.acts.includes(x.a.act) && new Date(x.a.until).getTime() > now).slice(0, 8);
	const nextRuling = nextOf(day.pack, ["Ruling"], now);
	const actName = (a) => hi ? ACT_HI[a] : a;
	const birdHi = BIRD_HI[day.pack.bird] ?? day.pack.bird;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl",
				children: hi ? "पंच पक्षी" : "Panch Pakshi"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-base leading-relaxed",
				children: hi ? `आपका पक्षी ${birdHi} है। यह जन्म नक्षत्र ${day.star} और ${day.paksha} पक्ष से तय हुआ है। पक्षी अच्छा या बुरा नहीं होता। वह केवल बताता है कि आज राज, भोजन, चलना, सोना और मृत्यु किस क्रम में आएँगे।` : `Your bird is ${day.pack.bird}. It comes from birth star ${day.star} and the ${day.paksha} fortnight. The bird is not lucky or unlucky. It only sets the order of ruling, eating, walking, sleeping and dying today.`
			})] }),
			live && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "space-y-3 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-wide text-muted",
						children: hi ? "अभी" : "Right now"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: `text-2xl font-medium ${tone(live.sub.act)}`,
						children: [actName(live.sub.act), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "ml-2 text-base font-normal text-muted",
							children: [
								formatTime(live.sub.from),
								" – ",
								formatTime(live.sub.until)
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base leading-relaxed",
						children: hi ? MEANING[live.sub.act].one : MEANING[live.sub.act].oneEn
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base leading-relaxed",
						children: hi ? `शुरुआत के 3 मिनट ${formatTime(live.sub.from)} से। ${live.sub.act === "Ruling" ? "इन्हीं में बात या हस्ताक्षर का बीज बोएँ।" : live.sub.act === "Eating" ? "इन्हीं में पैसे या हाँ का बीज बोएँ।" : "इन्हीं 3 मिनट में नया बड़ा काम न खोलें।"} 15 मिनट की खिड़की केवल तभी बनती है जब पूरा जाम राज या भोजन का हो। मुहूर्त कार्ड पर होरा की 15 मिनट अलग है, वह पक्षी नहीं।` : `The first 3 minutes run from ${formatTime(live.sub.from)}. ${live.sub.act === "Ruling" ? "Sow a talk or a signature in them." : live.sub.act === "Eating" ? "Sow money or a yes in them." : "Do not open a big new work in those 3 minutes."} A 15-minute window exists only when the whole block is ruling or eating. The hora's 15 minutes on a muhurat card are not the bird.`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-base",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: hi ? "करें। " : "Do. "
						}), MEANING[live.sub.act].do]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-base text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-ink",
							children: hi ? "न करें। " : "Do not. "
						}), MEANING[live.sub.act].dont]
					}),
					live.yama.act !== live.sub.act && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base leading-relaxed",
						children: hi ? `बड़ा जाम ${formatTime(live.yama.from)} से ${formatTime(live.yama.until)} तक ${actName(live.yama.act)} है। उसके अंदर यह छोटा टुकड़ा अलग है। छोटा टुकड़ा छोटे काम के लिए मानें। बड़ा जाम पूरे ढाई घंटे का मिजाज है।` : `The long block from ${formatTime(live.yama.from)} to ${formatTime(live.yama.until)} is ${live.yama.act}. This short slice inside it is different. Use the slice for a short task. The long block is the mood of the whole stretch.`
					}),
					nextRuling && live.sub.act !== "Ruling" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-base",
						children: [
							hi ? "अगला राज" : "Next ruling",
							": ",
							formatTime(nextRuling.from),
							" – ",
							formatTime(nextRuling.until)
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-medium",
						children: hi ? "पाँच अवस्थाएँ" : "The five states"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base text-muted",
						children: hi ? "दिन सूर्योदय से सूर्यास्त तक पाँच बड़े जाम। रात सूर्यास्त से अगले सूर्योदय तक पाँच। हर जाम फिर पाँच छोटे टुकड़ों (अपहार) में बँटता है, करीब आधा घंटा प्रत्येक।" : "Day is five long blocks from sunrise to sunset. Night is five more till the next sunrise. Each block splits into five short slices, about half an hour each."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-2",
						children: Object.keys(MEANING).map((act) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `text-base font-medium ${tone(act)}`,
									children: [
										actName(act),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-normal text-muted",
											children: [
												"(",
												ACT_TA[act],
												")"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 text-sm font-normal",
											children: MEANING[act].good ? hi ? "शुभ" : "use" : hi ? "सावधानी" : "careful"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-base",
									children: hi ? MEANING[act].one : MEANING[act].oneEn
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-base text-muted",
									children: MEANING[act].do
								})
							]
						}, act))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-medium",
						children: hi ? "आपको क्या करना है" : "What you need to do"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: USES.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setUse(u.id),
							className: `rounded-full px-3 py-2 text-base ${use === u.id ? "bg-ink text-bg" : "bg-surface-2"}`,
							children: hi ? u.hi : u.en
						}, u.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-base",
						children: [
							use === "decide" && (hi ? "ये खिड़कियाँ राज की हैं। इंटरव्यू, मीटिंग, साइन, केस, डील यहीं रखें।" : "These are ruling windows. Put an interview, meeting, signature, case or deal here."),
							use === "take" && (hi ? "ये खिड़कियाँ भोजन की हैं। पैसा लें, खरीदें, ऑफर मानें।" : "These are eating windows. Take money, buy, accept an offer."),
							use === "move" && (hi ? "ये खिड़कियाँ चलने की हैं। यात्रा और कॉल चलें। बड़ा फैसला न रखें।" : "These are walking windows. Travel and call. Do not place a big decision."),
							use === "rest" && (hi ? "ये खिड़कियाँ सोना और मृत्यु की हैं। नया काम न शुरू करें।" : "These are sleeping and dying windows. Do not start anything new.")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 sm:grid-cols-2",
						children: [upcoming.map(({ a }, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-3 text-base",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: tone(a.act),
									children: actName(a.act)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "ml-2",
									children: [
										formatTime(a.from),
										" – ",
										formatTime(a.until)
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: MEANING[a.act].do
								})
							]
						}, i)), upcoming.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base text-muted",
							children: hi ? "आज आगे ऐसी खिड़की नहीं बची।" : "No such window left today."
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-medium",
						children: hi ? "पूरा दिन, जाम दर जाम" : "The whole day, block by block"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base text-muted",
						children: hi ? "किसी जाम को खोलें। बड़ा नाम पूरे जाम का मिजाज है। नीचे के पाँच टुकड़े छोटे काम के लिए हैं। जैसे रात का जाम सोना हो, तो भी अंदर भोजन या राज का आधा घंटा छोटे काम के लिए बच सकता है।" : "Open a block. The big name is the mood of the whole block. The five slices under it are for short tasks. A night block can be Sleeping and still hold a short Eating or Ruling slice."
					}),
					day.pack.slots.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "flex w-full items-start justify-between gap-3 text-left",
							onClick: () => setOpen(open === i ? null : i),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-base",
								children: [
									s.half === "Day" ? hi ? "दिन" : "Day" : hi ? "रात" : "Night",
									" ",
									hi ? "जाम" : "block",
									" ",
									s.yama,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `ml-2 font-medium ${tone(s.act)}`,
										children: [
											actName(s.act),
											" (",
											ACT_TA[s.act],
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 block text-sm text-muted",
										children: MEANING[s.act].do
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "shrink-0 text-sm text-muted",
								children: [
									formatTime(s.from),
									" – ",
									formatTime(s.until)
								]
							})]
						}), open === i && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 space-y-2",
							children: s.apaharams.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "text-base",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: tone(a.act),
										children: [
											hi ? "टुकड़ा" : "Slice",
											" ",
											a.index,
											": ",
											actName(a.act)
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm text-muted",
										children: [
											formatTime(a.from),
											" – ",
											formatTime(a.until),
											" (",
											a.minutes,
											" ",
											hi ? "मि" : "min",
											")"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: MEANING[a.act].do
								})]
							}, a.index))
						})]
					}, i))
				]
			})
		]
	});
}
//#endregion
export { PakshiPage as component };
