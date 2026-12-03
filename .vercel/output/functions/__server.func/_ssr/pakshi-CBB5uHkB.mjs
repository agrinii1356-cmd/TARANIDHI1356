//#region node_modules/.nitro/vite/services/ssr/assets/pakshi-CBB5uHkB.js
var ACTS = [
	"Eating",
	"Walking",
	"Ruling",
	"Sleeping",
	"Dying"
];
var BIRD_TA = {
	Vulture: "வல்லூறு",
	Owl: "ஆந்தை",
	Crow: "காகம்",
	Cock: "கோழி",
	Peacock: "மயில்"
};
var ACT_TA = {
	Eating: "ஊண்",
	Walking: "நடை",
	Ruling: "அரசு",
	Sleeping: "துயில்",
	Dying: "சாவு"
};
/** Shukla: 1-5 Vulture, 6-11 Owl, 12-16 Crow, 17-21 Cock, 22-27 Peacock. Krishna reverses the ends. */
function tamilBirthBird(nakshatraIndex, birthShukla) {
	const i = (nakshatraIndex % 27 + 27) % 27;
	if (birthShukla) {
		if (i < 5) return "Vulture";
		if (i < 11) return "Owl";
		if (i < 16) return "Crow";
		if (i < 21) return "Cock";
		return "Peacock";
	}
	if (i < 5) return "Peacock";
	if (i < 11) return "Cock";
	if (i < 16) return "Crow";
	if (i < 21) return "Owl";
	return "Vulture";
}
/** Sunday/Tuesday day order from Tamil Wikipedia. Night is a separate cycle. */
var SUN_TUE_DAY = {
	Vulture: [
		"Eating",
		"Walking",
		"Ruling",
		"Sleeping",
		"Dying"
	],
	Owl: [
		"Walking",
		"Ruling",
		"Sleeping",
		"Dying",
		"Eating"
	],
	Crow: [
		"Ruling",
		"Sleeping",
		"Dying",
		"Eating",
		"Walking"
	],
	Cock: [
		"Sleeping",
		"Dying",
		"Eating",
		"Walking",
		"Ruling"
	],
	Peacock: [
		"Dying",
		"Eating",
		"Walking",
		"Ruling",
		"Sleeping"
	]
};
var SUN_TUE_NIGHT = {
	Vulture: [
		"Dying",
		"Walking",
		"Sleeping",
		"Eating",
		"Ruling"
	],
	Owl: [
		"Ruling",
		"Dying",
		"Walking",
		"Sleeping",
		"Eating"
	],
	Crow: [
		"Eating",
		"Ruling",
		"Dying",
		"Walking",
		"Sleeping"
	],
	Cock: [
		"Sleeping",
		"Eating",
		"Ruling",
		"Dying",
		"Walking"
	],
	Peacock: [
		"Walking",
		"Sleeping",
		"Eating",
		"Ruling",
		"Dying"
	]
};
function rotate(order, by) {
	const n = (by % 5 + 5) % 5;
	return order.slice(n).concat(order.slice(0, n));
}
/** Weekday groups used in Tamil tables. 0 Sunday. */
function weekdayShift(day) {
	if (day === 0 || day === 2) return 0;
	if (day === 1 || day === 3) return 1;
	if (day === 4) return 2;
	if (day === 5) return 3;
	return 4;
}
function yamaOrder(bird, weekday, night) {
	return rotate(night ? SUN_TUE_NIGHT[bird] : SUN_TUE_DAY[bird], weekdayShift(weekday));
}
function iso(d) {
	return d.toISOString();
}
function slice(from, until, parts) {
	const step = (until.getTime() - from.getTime()) / parts;
	return Array.from({ length: parts }, (_, i) => ({
		from: new Date(from.getTime() + i * step),
		until: new Date(from.getTime() + (i + 1) * step)
	}));
}
function windowsOf15(from, until) {
	const out = [];
	let t = from.getTime();
	const end = until.getTime();
	while (t + 9e5 <= end + 1e3) {
		const next = Math.min(t + 9e5, end);
		if (next - t >= 6e5) out.push({
			from: iso(new Date(t)),
			until: iso(new Date(next))
		});
		t = next;
		if (t >= end) break;
	}
	return out;
}
function tamilPakshiDay(sunrise, sunset, nextSunrise, janmaNakshatra, birthShukla, weekday) {
	const bird = tamilBirthBird(janmaNakshatra, birthShukla);
	const dayOrder = yamaOrder(bird, weekday, false);
	const nightOrder = yamaOrder(bird, weekday, true);
	const dayParts = slice(sunrise, sunset, 5);
	const nightParts = slice(sunset, nextSunrise, 5);
	const slots = [];
	const push = (half, i, act, from, until) => {
		const subs = slice(from, until, 5).map((s, k) => {
			const subAct = ACTS[(ACTS.indexOf(act) + k) % 5];
			const minutes = Math.round((s.until.getTime() - s.from.getTime()) / 6e4);
			return {
				index: k + 1,
				act: subAct,
				from: iso(s.from),
				until: iso(s.until),
				minutes,
				auspicious: subAct === "Ruling" || subAct === "Eating"
			};
		});
		const good = act === "Ruling" || act === "Eating";
		slots.push({
			yama: i + 1,
			half,
			act,
			from: iso(from),
			until: iso(until),
			apaharams: subs,
			windows15: good ? windowsOf15(from, until) : []
		});
	};
	dayParts.forEach((p, i) => push("Day", i, dayOrder[i], p.from, p.until));
	nightParts.forEach((p, i) => push("Night", i, nightOrder[i], p.from, p.until));
	const goodWindows = slots.flatMap((s) => {
		const out = [];
		if (s.act === "Ruling" || s.act === "Eating") {
			out.push({
				from: s.from,
				until: s.until,
				act: s.act,
				kind: "yama"
			});
			s.windows15.forEach((w) => out.push({
				...w,
				act: s.act,
				kind: "15min"
			}));
		}
		return out;
	});
	return {
		bird,
		birdTa: BIRD_TA[bird],
		slots,
		goodWindows
	};
}
/** The yama and the short slice that contain `when`, plus the first 3 minutes of that slice. */
function findPakshiSlice(day, when) {
	const t = when.getTime();
	for (const yama of day.slots) {
		const y0 = new Date(yama.from).getTime();
		const y1 = new Date(yama.until).getTime();
		if (t < y0 || t >= y1) continue;
		const sub = yama.apaharams.find((a) => t >= new Date(a.from).getTime() && t < new Date(a.until).getTime());
		if (!sub) return null;
		const seedFrom = new Date(sub.from);
		const seedUntil = new Date(Math.min(new Date(sub.until).getTime(), seedFrom.getTime() + 18e4));
		const win15 = yama.windows15.find((w) => t >= new Date(w.from).getTime() && t < new Date(w.until).getTime()) ?? null;
		return {
			yama,
			sub,
			seedFrom: seedFrom.toISOString(),
			seedUntil: seedUntil.toISOString(),
			win15
		};
	}
	return null;
}
/** Tamil clock for a wall-clock instant. Before sunrise, the previous night is used. */
function pakshiAt(sunrise, sunset, janmaNakshatra, birthShukla, when) {
	let rise = sunrise;
	let set = sunset;
	let next = new Date(sunrise.getTime() + 864e5);
	if (when.getTime() < sunrise.getTime()) {
		rise = /* @__PURE__ */ new Date(sunrise.getTime() - 864e5);
		set = /* @__PURE__ */ new Date(sunset.getTime() - 864e5);
		next = sunrise;
	}
	const day = tamilPakshiDay(rise, set, next, janmaNakshatra, birthShukla, rise.getDay());
	return {
		day,
		slice: findPakshiSlice(day, when)
	};
}
//#endregion
export { pakshiAt as n, tamilPakshiDay as r, ACT_TA as t };
