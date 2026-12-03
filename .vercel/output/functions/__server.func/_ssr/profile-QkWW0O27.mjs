import { i as __toESM } from "../_runtime.mjs";
import { J as require_jsx_runtime, Y as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as planAccess, I as upiLink, L as useBilling, N as tierYear, O as rememberAccount, R as useProfile, a as RASHIS, b as getBirthChart, g as dashaFor, m as chartFromProfile, n as MERCHANT_VPA, o as TIER_CHARTS, p as chartAllowance, s as TIER_MONTH, y as daysLeft } from "./store-DjfCo_Ad.mjs";
import { n as useT, t as usePrefs } from "./prefs-Bn4007yw.mjs";
import { t as Button } from "./button-BEZopMS-.mjs";
import { t as Card } from "./card-ONfeHsMp.mjs";
import { r as formatOffset } from "./cities-Cn23ecV7.mjs";
import { a as isHeld, n as CATEGORIES, t as ACTIVITIES } from "./activities-FelqjvwY.mjs";
import { n as navamsaSign } from "./gates-aUtCxQCY.mjs";
import { r as BirthForm } from "./router-OSCxFGpo.mjs";
import { n as localName } from "./names-DesuqaAy.mjs";
import { t as Badge } from "./badge-zfOMPS9y.mjs";
import { t as require_lib } from "../_libs/qrcode.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-QkWW0O27.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lib = /* @__PURE__ */ __toESM(require_lib());
function UpiPay({ amount, note, onPaid }) {
	const { t } = useT();
	const link = upiLink(amount, note);
	const [src, setSrc] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		let live = true;
		import_lib.toDataURL(link, {
			margin: 1,
			width: 320,
			color: {
				dark: "#1c1916",
				light: "#fffdf8"
			}
		}).then((url) => {
			if (live) setSrc(url);
		});
		return () => {
			live = false;
		};
	}, [link]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 grid items-center gap-4 sm:grid-cols-[auto_1fr]",
		children: [src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src,
			alt: `UPI QR for ₹${amount}`,
			className: "mx-auto size-52 rounded-xl border border-line bg-surface p-2"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto size-52 rounded-xl bg-surface-2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-base leading-relaxed text-muted",
					children: [t("scan"), " The bank sees the payment. This app does not. A scanner cannot tell us the money arrived. After you pay, write the UTR from the bank SMS. The plan turns on in this phone only. Match that UTR in your bank before you trust it."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "tabular-nums",
					children: [
						"₹",
						amount,
						" · ",
						MERCHANT_VPA
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: link,
					className: "flex min-h-11 items-center justify-center rounded-full bg-ink px-4 text-bg",
					children: t("openUpi")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onPaid,
					className: "flex min-h-11 w-full items-center justify-center rounded-full border border-line px-4",
					children: t("paid")
				})
			]
		})]
	});
}
function ProfilePage() {
	const profile = useProfile((s) => s.profile);
	const setProfile = useProfile((s) => s.setProfile);
	const clear = useProfile((s) => s.clearProfile);
	const profiles = useProfile((s) => s.profiles);
	const switchProfile = useProfile((s) => s.switchProfile);
	const removeProfile = useProfile((s) => s.removeProfile);
	const billing = useBilling();
	const access = planAccess(billing);
	const lang = usePrefs((s) => s.lang);
	const theme = usePrefs((s) => s.theme);
	const setLang = usePrefs((s) => s.setLang);
	const setTheme = usePrefs((s) => s.setTheme);
	const { t } = useT();
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [adding, setAdding] = (0, import_react.useState)(false);
	const [saved, setSaved] = (0, import_react.useState)(false);
	const [limit, setLimit] = (0, import_react.useState)(false);
	const [payPlan, setPayPlan] = (0, import_react.useState)(null);
	const [keyText, setKeyText] = (0, import_react.useState)("");
	const [keyMsg, setKeyMsg] = (0, import_react.useState)("");
	if (!profile) return null;
	const chart = chartFromProfile(profile);
	const dasha = dashaFor(chart, /* @__PURE__ */ new Date());
	function save(next) {
		if (!profile) return;
		if (!setProfile(adding ? next : {
			...next,
			id: profile.id
		})) {
			setLimit(true);
			return;
		}
		setEditing(false);
		setAdding(false);
		setSaved(true);
		setLimit(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl",
				children: t("chart")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [["hi", "en"].map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setLang(id),
					className: lang === id ? "min-h-11 rounded-full bg-ink px-4 text-sm text-bg" : "min-h-11 rounded-full border border-line px-4 text-sm",
					children: id === "hi" ? "हिंदी" : "English"
				}, id)), [
					"light",
					"dark",
					"divine",
					"professional"
				].map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTheme(id),
					className: theme === id ? "min-h-11 rounded-full bg-ink px-4 text-sm text-bg" : "min-h-11 rounded-full border border-line px-4 text-sm",
					children: t(id)
				}, id))]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: editing || adding ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs uppercase tracking-widest text-muted",
				children: "Edit birth details"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BirthForm, {
					initial: adding ? null : profile,
					submitLabel: "Save birth details",
					onSave: save,
					onCancel: () => {
						setEditing(false);
						setAdding(false);
					}
				})
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-widest text-muted",
					children: profile.name
				}),
				saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-good",
					children: "Birth chart saved on this device."
				}) : null,
				limit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-bad",
					children: t("profileLimit")
				}) : null,
				profiles.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: profiles.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => p.id && switchProfile(p.id),
						className: p.id === profile.id ? "min-h-11 rounded-full bg-ink px-3 text-sm text-bg" : "min-h-11 rounded-full border border-line px-3 text-sm",
						children: p.name
					}, p.id))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 space-y-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: lang === "hi" ? "ईमेल" : "Email",
							v: profile.email || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: lang === "hi" ? "व्हाट्सएप" : "WhatsApp",
							v: profile.whatsapp || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Birth",
							v: `${profile.date} · ${profile.time}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Place",
							v: profile.city
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Coordinates",
							v: `${profile.lat.toFixed(2)}, ${profile.lon.toFixed(2)} · ${formatOffset(profile.tz)}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Janma nakshatra",
							v: `${chart.janmaNakshatra.name} pada ${chart.janmaNakshatra.pada}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Moon rashi",
							v: `${chart.janmaRashi.name} · ${chart.janmaRashi.tatva}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Sun rashi",
							v: chart.sunRashi.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Nakshatra lord",
							v: chart.janmaNakshatra.lord
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Dasha now",
							v: `${dasha.maha} / ${dasha.antar}`
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					className: "mt-6 w-full",
					onClick: () => setEditing(true),
					children: t("editChart")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "secondary",
					className: "mt-2 w-full",
					onClick: () => {
						setAdding(true);
						setLimit(false);
					},
					children: [
						t("addChart"),
						" · ",
						profiles.length,
						"/",
						chartAllowance(billing)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					className: "mt-2 w-full",
					onClick: () => clear(),
					children: "Reset all details"
				}),
				profiles.length > 1 && profile.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					className: "mt-1 w-full",
					onClick: () => removeProfile(profile.id),
					children: "Remove this chart"
				}) : null
			] }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: lang === "hi" ? "D1 जन्म कुंडली" : "D1 birth chart"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm leading-relaxed text-muted",
					children: lang === "hi" ? "ग्रह पृथ्वी केंद्र से देखे गए हैं, लाहिरी अयनांश के साथ। पुरानी सूर्य-केंद्र गणना हटा दी गई है। अंश राशि के अंदर का कोण है।" : "Planets are seen from the Earth, with the Lahiri ayanamsha. The old Sun-centered calculation is gone. The degrees are the angle inside the sign."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						lang === "hi" ? "लग्न" : "Lagna",
						" ",
						localName(chart.lagna, lang),
						" · ",
						lang === "hi" ? "चंद्र" : "Moon",
						" ",
						localName(chart.janmaRashi.name, lang),
						" · ",
						localName(chart.janmaNakshatra.name, lang)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-1 text-sm",
					children: chart.grahas.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: localName(g.name, lang) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-right text-muted",
							children: [
								localName(g.rashi, lang),
								" ",
								signDeg(g.lon),
								" · ",
								g.houseFromLagna,
								" · ",
								localName(g.nakshatra, lang),
								" p",
								g.pada,
								g.digbal ? lang === "hi" ? " · दिग्बल" : " · digbal" : ""
							]
						})]
					}, g.name))
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: lang === "hi" ? "D9 नवमांश" : "D9 navamsa"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						"D9 ",
						lang === "hi" ? "लग्न" : "lagna",
						" ",
						localName(RASHIS[navamsaSign(chart.lagnaIndex * 30 + 15)], lang)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-1 text-sm",
					children: chart.grahas.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: localName(g.name, lang) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted",
							children: [
								localName(g.rashi, lang),
								" p",
								g.pada,
								" → D9 ",
								localName(RASHIS[navamsaSign(g.lon)], lang)
							]
						})]
					}, g.name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/report",
					className: "mt-4 inline-block text-sm text-accent",
					children: lang === "hi" ? "भाव का अर्थ और मोबाइल अंक" : "House meanings and the mobile number"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: lang === "hi" ? "इस समय का लग्न" : "Lagna of this moment"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm leading-relaxed text-muted",
					children: lang === "hi" ? "यह दूसरी जन्म कुंडली नहीं है। मुहूर्त में लग्न शुद्धि उसी घंटे और उसी शहर के लग्न से होती है। शास्त्र में जन्म-पत्र जैसी अलग 'मुहूर्त कुंडली' सिद्ध नहीं है। नीचे इसी क्षण का लग्न है।" : "This is not a second birth chart. Muhurta reads the lagna of that hour at that place. A separate muhurta kundli, stored like a birth chart, is not an established chart. Below is the lagna of this moment."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MomentLagna, {
					profile,
					lang
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-widest text-muted",
					children: t("plans")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-display text-3xl",
					children: access.kind === "paid" ? lang === "hi" ? `${billing.tier === "platinum" ? "प्लेटिनम" : billing.tier === "basic" ? "बेसिक" : "प्रीमियम"} चालू` : `${billing.tier === "platinum" ? "Platinum" : billing.tier === "basic" ? "Basic" : "Premium"} active` : access.kind === "demo" ? t("demo") : lang === "hi" ? "डेमो खत्म" : "Demo ended"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-base",
					children: access.until ? lang === "hi" ? `वैधता ${new Date(access.until).toLocaleDateString("hi-IN", {
						day: "numeric",
						month: "short",
						year: "numeric"
					})} तक · ${daysLeft(access.until)} दिन बाकी · कुंडली ${chartAllowance(billing)}` : `Valid until ${new Date(access.until).toLocaleDateString("en-IN", {
						day: "numeric",
						month: "short",
						year: "numeric"
					})} · ${daysLeft(access.until)} days left · ${chartAllowance(billing)} charts` : lang === "hi" ? "तीन दिन का डेमो, एक कुंडली। उसके बाद चाबी या UPI।" : "Three-day demo, one chart. Then a key or UPI."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: lang === "hi" ? "बेसिक 1 कुंडली · प्रीमियम 3 · प्लेटिनम 10। साल पर 20% कम।" : "Basic 1 chart · Premium 3 · Platinum 10. A year is 20% less."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-2",
					children: [
						"basic",
						"premium",
						"platinum"
					].map((tier) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "secondary",
							onClick: () => setPayPlan({
								tier,
								span: "month"
							}),
							children: [
								tier,
								" · ₹",
								TIER_MONTH[tier],
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-1 text-xs text-muted",
									children: TIER_CHARTS[tier]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "secondary",
							onClick: () => setPayPlan({
								tier,
								span: "year"
							}),
							children: [
								lang === "hi" ? "साल" : "year",
								" · ₹",
								tierYear(tier)
							]
						})]
					}, tier))
				}),
				payPlan ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiPay, {
					amount: payPlan.span === "month" ? TIER_MONTH[payPlan.tier] : tierYear(payPlan.tier),
					note: `TaraNidhi ${payPlan.tier} ${payPlan.span}`,
					onPaid: () => {
						billing.activate(payPlan.span, payPlan.tier);
						rememberAccount({
							name: profile.name,
							email: profile.email || "",
							whatsapp: profile.whatsapp || "",
							city: profile.city,
							plan: `${payPlan.tier}-${payPlan.span}`
						});
						setPayPlan(null);
					}
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-6 block text-sm",
					children: [lang === "hi" ? "ऐक्टिवेशन चाबी" : "Activation key", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: keyText,
						onChange: (e) => setKeyText(e.target.value),
						placeholder: "TN-PRE-365-....",
						className: "mt-1 w-full rounded-xl border border-line bg-surface px-3 py-3 text-base uppercase"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-2 w-full",
					onClick: () => {
						const ok = billing.activateKey(keyText);
						setKeyMsg(ok ? lang === "hi" ? "चाबी लग गई। वैधता ऊपर लिखी है।" : "Key accepted. The validity is written above." : lang === "hi" ? "यह चाबी नहीं खुली। अक्षर जाँचें।" : "This key did not open. Check the letters.");
					},
					children: lang === "hi" ? "चाबी लगाएँ" : "Activate key"
				}),
				keyMsg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm",
					children: keyMsg
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm leading-relaxed text-muted",
					children: lang === "hi" ? "चाबी इस पन्ने पर नहीं बनती। तीन दिन के डेमो के बाद ज्योतिषी अलग ऐक्टिवेटर से चाबी बनाकर भेजते हैं। आप केवल ऊपर वाली चाबी लगाते हैं, या UPI से प्लान चालू करते हैं।" : "This page cannot mint a key. After the three-day demo the astrologer sends a key from a separate activator. You only paste the key above, or start a plan with UPI."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl",
				children: lang === "hi" ? "ऐप कैसे चलता है" : "How to use the app"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: lang === "hi" ? "निधि में जन्म तिथि, समय और शहर सेव करें। बेसिक में एक कुंडली, प्रीमियम में तीन, प्लेटिनम में दस।" : "In Nidhi, save birth date, time and city. Basic keeps one chart, Premium three, Platinum ten." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: lang === "hi" ? "मुहूर्त में काम चुनें। तारीख और Submit उसी के नीचे हैं। सूची के बाद स्क्रॉल नहीं करना।" : "On Muhurat, pick the work. The dates and Submit sit under it. You do not scroll past the list." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: lang === "hi" ? "तीन शुभ मुहूर्त आते हैं। कार्ड पर 1 अंग, 2 सावधानी, 3 पढ़ने का तरीका। गोल्डन तभी जब नवतार, चंद्रबल, मुख्य आधा, पक्षी और बंद सूत्र एक साथ मिलें।" : "Three open muhurats come back. The card has 1 limbs, 2 cautions, 3 how to read. Golden needs the navtara, the Moon, the first half, the bird and a clear sutra together." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: lang === "hi" ? "अंग का बटन दबाने पर उसका प्रभाव खुलता है: तिथि, वार, होरा, उपहोरा, नवतार, पक्ष, चंद्रबल, ताराबल।" : "Press a limb and its effect opens: tithi, weekday, hora, uphora, navtara, paksha, chandrabala, tarabala." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: lang === "hi" ? "पक्षी टैब उसी घंटे का पक्षी दिखाता है। मुहूर्त कार्ड से भी खुलता है।" : "The Pakshi tab shows that hour's bird. The muhurat card opens it too." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: lang === "hi" ? "डेमो तीन दिन। उसके बाद निधि में चाबी लगाएँ, या UPI से प्लान चालू करें। वैधता ऊपर लिखी रहती है।" : "The demo is three days. Then enter a key in Nidhi, or turn a plan on with UPI. The validity stays written above." })
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl",
				children: t("method")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted",
				children: lang === "hi" ? "नंबर आठ हिस्सों का है। एडवांस में चंद्रबल 22% है, सबसे भारी हिस्सा। बल जन्म राशि से 1, 3, 6, 7, 10, 11 पर है। छठी को नहीं टाला जाता। बल न हो तो खिड़की रहती है, नंबर नीचे आता है। पंचांग 16%, नवतारा 16%, होरा 10%, पक्षी 8%, गोचर 12%, दशा 10%, योग 6%।" : "Eight parts make the number. In Advance, Chandra Bala is 22%, the heaviest part. Bala is 1, 3, 6, 7, 10 and 11 from the birth sign. The 6th is not avoided. Without bala the window stays and the number falls. Panchang 16%, Navtara 16%, hora 10%, bird 8%, gochar 12%, dasha 10%, yoga 6%."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: lang === "hi" ? "सेवाएँ" : "Services"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed",
					children: lang === "hi" ? "TaraNidhi जन्म नक्षत्र से समय पढ़ता है। विवाह का अध्याय अभी रुका है।" : "TaraNidhi reads time from the birth star. The marriage chapter is on hold."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: lang === "hi" ? "रोज़ के काम और बड़े फैसलों का मुहूर्त" : "Muhurat for daily work and rare decisions" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: lang === "hi" ? "D1 और D9, हर ग्रह का भाव" : "D1 and D9, and the house of each planet" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: lang === "hi" ? "मोबाइल और नाम का अंक योग" : "Digit-sum of the mobile number and the name" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: lang === "hi" ? "दिन का पंचांग और पंच पक्षी" : "The day's panchang and Panch Pakshi" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: lang === "hi" ? "भुगतान occultviision1@axl पर। चाबी भुगतान के बाद ज्योतिषी भेजते हैं। यह पन्ना चाबी नहीं छापता।" : "Payment is to occultviision1@axl. The astrologer sends the key after payment. This page does not print a key."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/report",
					className: "mt-3 inline-block text-sm text-accent",
					children: lang === "hi" ? "रिपोर्ट खोलें" : "Open the report"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl",
						children: lang === "hi" ? "कामों की सूची" : "Work list"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: ACTIVITIES.filter((a) => !isHeld(a)).length
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						tone: "neutral",
						children: [
							c,
							" · ",
							ACTIVITIES.filter((a) => a.category === c && !isHeld(a)).length
						]
					}, c))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/muhurat",
					className: "mt-4 inline-block text-sm text-accent",
					children: lang === "hi" ? "मुहूर्त में श्रेणी चुनें" : "Pick a category in Muhurat"
				})
			] })
		]
	});
}
function signDeg(lon) {
	const within = (lon % 360 + 360) % 360 % 30;
	const deg = Math.floor(within);
	const min = Math.floor((within - deg) * 60);
	return `${deg}°${String(min).padStart(2, "0")}′`;
}
function wallNow(tz) {
	const shifted = new Date(Date.now() + tz * 36e5);
	return new Date(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate(), shifted.getUTCHours(), shifted.getUTCMinutes(), shifted.getUTCSeconds());
}
function MomentLagna({ profile, lang }) {
	const now = getBirthChart(wallNow(profile.tz), profile.lat, profile.lon, profile.tz);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm",
			children: [
				lang === "hi" ? "लग्न" : "Lagna",
				" ",
				localName(now.lagna, lang),
				" · D9",
				" ",
				localName(RASHIS[navamsaSign(now.lagnaIndex * 30 + 15)], lang),
				" · ",
				profile.city
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-2 space-y-1 text-sm",
			children: now.grahas.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: localName(g.name, lang) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-right text-muted",
					children: [
						localName(g.rashi, lang),
						" · ",
						g.houseFromLagna,
						" · D9 ",
						localName(RASHIS[navamsaSign(g.lon)], lang)
					]
				})]
			}, g.name))
		})]
	});
}
function Row({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-muted",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "text-right",
			children: v
		})]
	});
}
//#endregion
export { ProfilePage as component };
