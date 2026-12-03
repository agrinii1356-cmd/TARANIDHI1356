/**
 * Tamil Panchapakshi, in two layers.
 *
 * Personal: the birth star and the birth paksha pick the bird only.
 * Universal: the paksha at sunrise, plus the weekday, set the jamam order,
 * the padu (dying) bird and the bharana (ruling) bird. Everyone in the city
 * shares that clock. Before sunrise, the previous sunrise is the day.
 *
 * A jamam is one main activity of the birth bird. Inside it, five apaharas
 * belong to five different birds. Their minutes follow the 144-part scale
 * of that paksha and half (day or night). They do not rename the jamam.
 *
 * Checked against every Crow section of the Astro-Vision printed chart
 * (both pakshas, seven weekdays, day and night): jamam, apahara bird,
 * duration and padu/bharana. Shukla Sunday for the other four birds matches
 * the Tamil valarpirai order.
 */

import { moonLongitude, sunLongitude, toJulianDay } from "./astronomy";

export const BIRDS = ["Vulture", "Owl", "Crow", "Cock", "Peacock"] as const;
export type Bird = (typeof BIRDS)[number];

export const ACTS = ["Eating", "Walking", "Ruling", "Sleeping", "Dying"] as const;
export type Act = (typeof ACTS)[number];

export type Relation = "Same" | "Friend" | "Enemy";

export const BIRD_TA: Record<Bird, string> = {
  Vulture: "வல்லூறு",
  Owl: "ஆந்தை",
  Crow: "காகம்",
  Cock: "கோழி",
  Peacock: "மயில்",
};

export const ACT_TA: Record<Act, string> = {
  Eating: "ஊண்",
  Walking: "நடை",
  Ruling: "அரசு",
  Sleeping: "துயில்",
  Dying: "சாவு",
};

/** From the native bird. Not symmetric: Crow calls Cock a friend; Cock does not call Crow one. */
export const FRIENDS: Record<Bird, Bird[]> = {
  Vulture: ["Peacock", "Owl"],
  Owl: ["Vulture", "Crow"],
  Crow: ["Cock", "Owl"],
  Cock: ["Owl", "Peacock"],
  Peacock: ["Vulture", "Cock"],
};

const STRENGTH: Record<Act, number> = {
  Ruling: 1,
  Eating: 0.8,
  Walking: 0.6,
  Sleeping: 0.4,
  Dying: 0.2,
};

/** Shukla: 1–5 Vulture, 6–11 Owl, 12–16 Crow, 17–21 Cock, 22–27 Peacock. Krishna reverses the ends. */
export function tamilBirthBird(nakshatraIndex: number, birthShukla: boolean): Bird {
  const i = ((nakshatraIndex % 27) + 27) % 27;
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

export function birdRelation(native: Bird, other: Bird): Relation {
  if (native === other) return "Same";
  return FRIENDS[native].includes(other) ? "Friend" : "Enemy";
}

/** Same bird: strength squared. Another bird: the two strengths multiplied. Relation does not change the number. */
export function apaharaPower(main: Act, sub: Act, relation: Relation): number {
  const n = relation === "Same" ? STRENGTH[sub] * STRENGTH[sub] : STRENGTH[sub] * STRENGTH[main];
  return Math.round(n * 100) / 100;
}

export function sunriseIsShukla(sunrise: Date): boolean {
  const jd = toJulianDay(sunrise);
  let elong = (moonLongitude(jd) - sunLongitude(jd)) % 360;
  if (elong < 0) elong += 360;
  return Math.floor(elong / 12) + 1 <= 15;
}

type Half = "Day" | "Night";

const CROW_SUN: Record<"s" | "k", Record<Half, Act[]>> = {
  s: {
    Day: ["Ruling", "Sleeping", "Dying", "Eating", "Walking"],
    Night: ["Eating", "Ruling", "Dying", "Walking", "Sleeping"],
  },
  k: {
    Day: ["Ruling", "Walking", "Eating", "Dying", "Sleeping"],
    Night: ["Dying", "Ruling", "Eating", "Sleeping", "Walking"],
  },
};

/** Shukla day rotates the Sunday row right. Shukla night rotates it left. Sun and Tue share 0. */
const SHUKLA_SHIFT = [0, 1, 0, 1, 2, 3, 4];
/** Krishna day and night do not share a shift. Both are right-rotates of their own Sunday row. */
const KRISHNA_DAY_SHIFT = [0, 2, 0, 3, 1, 4, 2];
const KRISHNA_NIGHT_SHIFT = [0, 2, 0, 4, 3, 1, 2];

const DAY_OFF: Record<Bird, number> = { Crow: 0, Cock: 1, Peacock: 2, Vulture: 3, Owl: 4 };
const NIGHT_OFF: Record<Bird, number> = { Crow: 0, Owl: 1, Vulture: 2, Peacock: 3, Cock: 4 };

const PARTS: Record<"s" | "k", Record<Half, Record<Act, number>>> = {
  s: {
    Day: { Ruling: 48, Walking: 36, Eating: 30, Sleeping: 18, Dying: 12 },
    Night: { Ruling: 24, Walking: 30, Eating: 30, Sleeping: 24, Dying: 36 },
  },
  k: {
    Day: { Ruling: 18, Walking: 36, Eating: 48, Sleeping: 12, Dying: 30 },
    Night: { Ruling: 18, Walking: 42, Eating: 42, Sleeping: 18, Dying: 24 },
  },
};

const PADU: Record<"s" | "k", Record<Half, Bird[]>> = {
  s: {
    Day: ["Owl", "Crow", "Cock", "Peacock", "Vulture", "Owl", "Vulture"],
    Night: ["Owl", "Crow", "Cock", "Peacock", "Vulture", "Owl", "Vulture"],
  },
  k: {
    Day: ["Crow", "Owl", "Vulture", "Peacock", "Cock", "Peacock", "Cock"],
    Night: ["Crow", "Owl", "Vulture", "Peacock", "Cock", "Peacock", "Cock"],
  },
};

const BHARANA: Record<"s" | "k", Record<Half, Bird[]>> = {
  s: {
    Day: ["Vulture", "Owl", "Vulture", "Owl", "Crow", "Cock", "Peacock"],
    Night: ["Crow", "Cock", "Crow", "Cock", "Peacock", "Vulture", "Owl"],
  },
  k: {
    Day: ["Cock", "Peacock", "Cock", "Crow", "Owl", "Vulture", "Peacock"],
    Night: ["Vulture", "Cock", "Vulture", "Owl", "Crow", "Peacock", "Cock"],
  },
};

function rotR<T>(order: readonly T[], n: number): T[] {
  const k = ((n % order.length) + order.length) % order.length;
  if (k === 0) return [...order];
  return [...order.slice(-k), ...order.slice(0, -k)];
}

function rotL<T>(order: readonly T[], n: number): T[] {
  const k = ((n % order.length) + order.length) % order.length;
  if (k === 0) return [...order];
  return [...order.slice(k), ...order.slice(0, k)];
}

function wdOf(weekday: number) {
  return ((weekday % 7) + 7) % 7;
}

/** Five jamams of one bird for one half of one weekday. */
export function birdJamams(dayShukla: boolean, weekday: number, half: Half, bird: Bird): Act[] {
  const wd = wdOf(weekday);
  const key = dayShukla ? "s" : "k";
  const base = CROW_SUN[key][half];
  const crow = dayShukla
    ? half === "Day"
      ? rotR(base, SHUKLA_SHIFT[wd])
      : rotL(base, SHUKLA_SHIFT[wd])
    : rotR(base, (half === "Day" ? KRISHNA_DAY_SHIFT : KRISHNA_NIGHT_SHIFT)[wd]);
  return rotL(crow, (half === "Day" ? DAY_OFF : NIGHT_OFF)[bird]);
}

/** Sub-birds of one half. Shukla day steps +1, Krishna day +3, both nights −1, starting at the birth bird. */
export function apaharaBirds(dayShukla: boolean, half: Half, bird: Bird): Bird[] {
  const step = dayShukla ? (half === "Day" ? 1 : -1) : half === "Day" ? 3 : -1;
  const i = BIRDS.indexOf(bird);
  return Array.from({ length: 5 }, (_, k) => BIRDS[(((i + step * k) % 5) + 5) % 5]);
}

export type CityHalf = { padu: Bird; bharana: Bird; birds: { bird: Bird; acts: Act[] }[] };

/** The clock the whole city shares: padu, bharana, and each bird's five jamams. */
export function cityBoard(dayShukla: boolean, weekday: number): { day: CityHalf; night: CityHalf } {
  const wd = wdOf(weekday);
  const key = dayShukla ? "s" : "k";
  const halfOf = (half: Half): CityHalf => ({
    padu: PADU[key][half][wd],
    bharana: BHARANA[key][half][wd],
    birds: BIRDS.map((bird) => ({ bird, acts: birdJamams(dayShukla, wd, half, bird) })),
  });
  return { day: halfOf("Day"), night: halfOf("Night") };
}

export type Apaharam = {
  index: number;
  bird: Bird;
  act: Act;
  relation: Relation;
  parts: number;
  power: number;
  from: string;
  until: string;
  minutes: number;
  auspicious: boolean;
};

export type YamaSlot = {
  yama: number;
  half: Half;
  act: Act;
  from: string;
  until: string;
  apaharams: Apaharam[];
};

export type PakshiDay = {
  bird: Bird;
  birdTa: string;
  dayShukla: boolean;
  weekday: number;
  padu: Bird;
  bharana: Bird;
  nightPadu: Bird;
  nightBharana: Bird;
  slots: YamaSlot[];
};

function iso(d: Date) {
  return d.toISOString();
}

function at(from: Date, until: Date, part: number, of: number) {
  const span = until.getTime() - from.getTime();
  return new Date(from.getTime() + (span * part) / of);
}

export function tamilPakshiDay(
  sunrise: Date,
  sunset: Date,
  nextSunrise: Date,
  janmaNakshatra: number,
  birthShukla: boolean,
): PakshiDay {
  const bird = tamilBirthBird(janmaNakshatra, birthShukla);
  const dayShukla = sunriseIsShukla(sunrise);
  const weekday = wdOf(sunrise.getDay());
  const board = cityBoard(dayShukla, weekday);
  const key = dayShukla ? "s" : "k";
  const slots: YamaSlot[] = [];

  const pushHalf = (half: Half, start: Date, end: Date) => {
    const order = birdJamams(dayShukla, weekday, half, bird);
    const subs = apaharaBirds(dayShukla, half, bird);
    const parts = PARTS[key][half];
    for (let y = 0; y < 5; y += 1) {
      const from = at(start, end, y, 5);
      const until = at(start, end, y + 1, 5);
      const seq = order.slice(y).concat(order.slice(0, y));
      let used = 0;
      const apaharams = seq.map((act, k) => {
        const a = at(from, until, used, 144);
        const n = parts[act];
        used += n;
        const b = at(from, until, used, 144);
        const relation = birdRelation(bird, subs[k]);
        return {
          index: k + 1,
          bird: subs[k],
          act,
          relation,
          parts: n,
          power: apaharaPower(order[y], act, relation),
          from: iso(a),
          until: iso(b),
          minutes: Math.max(1, Math.round((b.getTime() - a.getTime()) / 60000)),
          auspicious: act === "Ruling" || act === "Eating",
        };
      });
      slots.push({
        yama: y + 1,
        half,
        act: order[y],
        from: iso(from),
        until: iso(until),
        apaharams,
      });
    }
  };

  pushHalf("Day", sunrise, sunset);
  pushHalf("Night", sunset, nextSunrise);
  return {
    bird,
    birdTa: BIRD_TA[bird],
    dayShukla,
    weekday,
    padu: board.day.padu,
    bharana: board.day.bharana,
    nightPadu: board.night.padu,
    nightBharana: board.night.bharana,
    slots,
  };
}

/** The jamam that contains `when`, and the apahara inside it. */
export function findPakshiSlice(day: PakshiDay, when: Date) {
  const t = when.getTime();
  for (const yama of day.slots) {
    const y0 = new Date(yama.from).getTime();
    const y1 = new Date(yama.until).getTime();
    if (t < y0 || t >= y1) continue;
    const sub = yama.apaharams.find((a) => t >= new Date(a.from).getTime() && t < new Date(a.until).getTime());
    if (!sub) return null;
    return { yama, sub };
  }
  return null;
}

/** Clock for a wall-clock instant. Before sunrise, the previous night is used. */
export function pakshiAt(sunrise: Date, sunset: Date, janmaNakshatra: number, birthShukla: boolean, when: Date) {
  let rise = sunrise;
  let set = sunset;
  let next = new Date(sunrise.getTime() + 86400000);
  if (when.getTime() < sunrise.getTime()) {
    rise = new Date(sunrise.getTime() - 86400000);
    set = new Date(sunset.getTime() - 86400000);
    next = sunrise;
  }
  const day = tamilPakshiDay(rise, set, next, janmaNakshatra, birthShukla);
  return { day, slice: findPakshiSlice(day, when) };
}
