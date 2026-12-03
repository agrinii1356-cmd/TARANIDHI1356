import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/prefs-Bn4007yw.js
var usePrefs = create()(persist((set) => ({
	lang: "hi",
	theme: "divine",
	setLang: (lang) => set({ lang }),
	setTheme: (theme) => set({ theme })
}), { name: "taranidhi-prefs" }));
var en = {
	today: "Today",
	muhurat: "Muhurat",
	panchang: "Panchang",
	pakshi: "Pakshi",
	calendar: "Calendar",
	nidhi: "Nidhi",
	report: "Report",
	chart: "Your chart",
	editChart: "Edit birth chart",
	addChart: "Add a chart",
	profiles: "Saved charts",
	profileLimit: "This plan cannot hold another chart. Basic keeps 1, Premium 3, Platinum 10.",
	saved: "Birth chart saved on this device.",
	language: "Language",
	theme: "Theme",
	light: "Light",
	dark: "Dark",
	divine: "Divine",
	professional: "Professional",
	plans: "Plan",
	demo: "3-day demo",
	pay: "Pay with UPI",
	openUpi: "Open UPI app",
	paid: "I have paid",
	month: "1 month",
	year: "1 year",
	scan: "Scan this QR in PhonePe, GPay or Paytm.",
	method: "What the score uses"
};
var hi = {
	today: "आज",
	muhurat: "मुहूर्त",
	panchang: "पंचांग",
	pakshi: "पक्षी",
	calendar: "कैलेंडर",
	nidhi: "निधि",
	report: "रिपोर्ट",
	chart: "आपकी कुंडली",
	editChart: "कुंडली बदलें",
	addChart: "एक और कुंडली",
	profiles: "सेव कुंडलियाँ",
	profileLimit: "इस प्लान में और कुंडली नहीं। बेसिक 1, प्रीमियम 3, प्लेटिनम 10।",
	saved: "कुंडली इस डिवाइस पर सेव हो गई।",
	language: "भाषा",
	theme: "थीम",
	light: "हल्की",
	dark: "गहरी",
	divine: "दिव्य",
	professional: "प्रोफेशनल",
	plans: "प्लान",
	demo: "3 दिन का डेमो",
	pay: "UPI से भरें",
	openUpi: "UPI ऐप खोलें",
	paid: "भुगतान हो गया",
	month: "1 महीना",
	year: "1 साल",
	scan: "PhonePe, GPay या Paytm से यह QR स्कैन करें।",
	method: "स्कोर किन नियमों से बनता है"
};
function useT() {
	const lang = usePrefs((s) => s.lang);
	const table = lang === "hi" ? hi : en;
	return {
		lang,
		t: (key) => table[key]
	};
}
//#endregion
export { useT as n, usePrefs as t };
