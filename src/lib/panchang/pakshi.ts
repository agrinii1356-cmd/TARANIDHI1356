/**
 * Tamil Panchapakshi.
 * The birth star and the birth paksha pick the bird only.
 * The clock uses the paksha at sunrise of the day being read, then the weekday.
 * Day and night are five equal yamas. Inside a yama the bird's minutes are unequal
 * (120 steps from sunrise to sunset, 120 from sunset to the next sunrise).
 * A one-step flicker at a yama boundary is not the yama's name.
 * Tables: jyotisha pancha-paxin. Shukla Crow rows match the Astro-Vision printed chart.
 */

import { moonLongitude, sunLongitude, toJulianDay } from "./astronomy";
import { KRISHNA_WEEK, PAKSHI_TABLE, SHUKLA_WEEK } from "./pakshi-table";

export const BIRDS = ["Vulture", "Owl", "Crow", "Cock", "Peacock"] as const;
export type Bird = (typeof BIRDS)[number];

export const ACTS = ["Eating", "Walking", "Ruling", "Sleeping", "Dying"] as const;
export type Act = (typeof ACTS)[number];

const DIGIT_ACT: Act[] = ["Eating", "Ruling", "Walking", "Sleeping", "Dying"];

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

/** Shukla: 1-5 Vulture, 6-11 Owl, 12-16 Crow, 17-21 Cock, 22-27 Peacock. Krishna reverses the ends. */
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

export function sunriseIsShukla(sunrise: Date): boolean {
  const jd = toJulianDay(sunrise);
  let elong = (moonLongitude(jd) - sunLongitude(jd)) % 360;
  if (elong < 0) elong += 360;
  return Math.floor(elong / 12) + 1 <= 15;
}

function birdRow(dayShukla: boolean, weekday: number, bird: Bird): string {
  const key = (dayShukla ? SHUKLA_WEEK : KRISHNA_WEEK)[((weekday % 7) + 7) % 7];
  const packed = PAKSHI_TABLE[dayShukla ? "shukla" : "krishna"][key];
  const index = BIRDS.indexOf(bird);
  return packed.slice(index * 240, index * 240 + 240);
}

function actAt(row: string, step: number): Act {
  const n = Number(row[Math.min(239, Math.max(0, step))]);
  return DIGIT_ACT[n - 1] ?? "Walking";
}

type Run = { act: Act; parts: number };

function runsIn(row: string, from: number, count: number): Run[] {
  const out: Run[] = [];
  let i = 0;
  while (i < count) {
    const act = actAt(row, from + i);
    let n = 1;
    while (i + n < count && actAt(row, from + i + n) === act) n += 1;
    out.push({ act, parts: n });
    i += n;
  }
  return out;
}

/** The printed yama name. A single step at the join belongs to the previous yama. */
function yamaAct(runs: Run[]): Act {
  if (runs.length > 1 && runs[0].parts === 1) return runs[1].act;
  return runs[0].act;
}

export type Apaharam = {
  index: number;
  act: Act;
  from: string;
  until: string;
  minutes: number;
  auspicious: boolean;
};

export type YamaSlot = {
  yama: number;
  half: "Day" | "Night";
  act: Act;
  from: string;
  until: string;
  apaharams: Apaharam[];
};

export type PakshiDay = {
  bird: Bird;
  birdTa: string;
  dayShukla: boolean;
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
  const row = birdRow(dayShukla, sunrise.getDay(), bird);
  const slots: YamaSlot[] = [];

  const pushHalf = (half: "Day" | "Night", start: Date, end: Date, step0: number) => {
    for (let y = 0; y < 5; y += 1) {
      const runs = runsIn(row, step0 + y * 24, 24);
      const from = at(start, end, y, 5);
      const until = at(start, end, y + 1, 5);
      let used = 0;
      const apaharams = runs.map((run, k) => {
        const a = at(from, until, used, 24);
        used += run.parts;
        const b = at(from, until, used, 24);
        const minutes = Math.max(1, Math.round((b.getTime() - a.getTime()) / 60000));
        return {
          index: k + 1,
          act: run.act,
          from: iso(a),
          until: iso(b),
          minutes,
          auspicious: run.act === "Ruling" || run.act === "Eating",
        };
      });
      slots.push({
        yama: y + 1,
        half,
        act: yamaAct(runs),
        from: iso(from),
        until: iso(until),
        apaharams,
      });
    }
  };

  pushHalf("Day", sunrise, sunset, 0);
  pushHalf("Night", sunset, nextSunrise, 120);
  return { bird, birdTa: BIRD_TA[bird], dayShukla, slots };
}

/** The yama that contains `when`, and the unequal minute inside it. */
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
