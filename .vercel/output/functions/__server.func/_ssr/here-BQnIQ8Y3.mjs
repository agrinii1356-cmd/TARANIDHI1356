import { i as __toESM } from "../_runtime.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as tzFromCoords } from "./cities-Cn23ecV7.mjs";
import { o as reversePlace } from "./router-OSCxFGpo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/here-BQnIQ8Y3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var useHere = create()(persist((set) => ({
	place: null,
	source: "profile",
	setPlace: (place, source = "picked") => set({
		place,
		source
	})
}), { name: "taranidhi-here" }));
function refreshGps(setPlace) {
	if (typeof navigator === "undefined" || !navigator.geolocation) return;
	navigator.geolocation.getCurrentPosition((pos) => {
		const lat = pos.coords.latitude;
		const lon = pos.coords.longitude;
		setPlace({
			name: "GPS",
			region: "",
			lat,
			lon,
			tz: tzFromCoords(lat, lon)
		}, "gps");
		reversePlace({ data: {
			lat,
			lon
		} }).then((named) => {
			if (named) setPlace(named, "gps");
		}).catch(() => void 0);
	}, () => void 0, {
		enableHighAccuracy: true,
		timeout: 1e4,
		maximumAge: 0
	});
}
function profilePlace(profile) {
	return {
		name: profile.city || "Birth place",
		region: "",
		lat: profile.lat,
		lon: profile.lon,
		tz: profile.tz
	};
}
/** Where the person is standing. GPS on first visit, then the city they pick. Birth place is only the fallback. */
function useEventPlace(profile) {
	const place = useHere((s) => s.place);
	const setPlace = useHere((s) => s.setPlace);
	const [asked, setAsked] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!profile || place || asked) return;
		setAsked(true);
		if (typeof navigator === "undefined" || !navigator.geolocation) return;
		navigator.geolocation.getCurrentPosition((pos) => {
			const lat = pos.coords.latitude;
			const lon = pos.coords.longitude;
			const rough = {
				name: "GPS",
				region: "",
				lat,
				lon,
				tz: tzFromCoords(lat, lon)
			};
			setPlace(rough, "gps");
			reversePlace({ data: {
				lat,
				lon
			} }).then((named) => {
				if (named) setPlace(named, "gps");
			}).catch(() => void 0);
		}, () => setPlace(profilePlace(profile), "profile"), {
			enableHighAccuracy: false,
			timeout: 8e3,
			maximumAge: 6e5
		});
	}, [
		profile,
		place,
		asked,
		setPlace
	]);
	if (place) return place;
	if (profile) return profilePlace(profile);
	return null;
}
//#endregion
export { useEventPlace as n, useHere as r, refreshGps as t };
