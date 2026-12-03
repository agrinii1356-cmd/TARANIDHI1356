import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { formatTime } from "@/lib/format";
import { getPanchang } from "@/lib/panchang/engine";
import { chartFromProfile, useProfile } from "@/lib/panchang/store";
import { useEventPlace } from "@/lib/panchang/here";
import { ACT_TA, cityBoard, pakshiAt, type Act, type PakshiDay, type Relation, type YamaSlot } from "@/lib/panchang/pakshi";
import { useT } from "@/lib/prefs";

export const Route = createFileRoute("/pakshi")({
  component: PakshiPage,
});

type Use = "decide" | "take" | "move" | "rest";

const ACT_HI: Record<Act, string> = {
  Ruling: "राज",
  Eating: "भोजन",
  Walking: "चलना",
  Sleeping: "सोना",
  Dying: "मृत्यु",
};

const BIRD_HI: Record<string, string> = {
  Vulture: "गिद्ध",
  Owl: "उल्लू",
  Crow: "कौआ",
  Cock: "मुर्गा",
  Peacock: "मोर",
};

/** What a person who has never heard of pakshi should do in each state. */
const MEANING: Record<
  Act,
  { use: Use | "avoid"; good: boolean; one: string; oneEn: string; do: string; dont: string }
> = {
  Ruling: {
    use: "decide",
    good: true,
    one: "पक्षी राज कर रहा है। यही सबसे मजबूत समय है।",
    oneEn: "The bird is ruling. This is the strongest time.",
    do: "इंटरव्यू, मीटिंग, साइन, केस, डील, जॉइनिंग, कोई बड़ा हाँ।",
    dont: "इसे सोने या टालने में न गँवाएँ।",
  },
  Eating: {
    use: "take",
    good: true,
    one: "पक्षी खा रहा है। लेना और स्वीकार करना अच्छा है।",
    oneEn: "The bird is eating. Taking and accepting works.",
    do: "पैसे लेना, खरीद, खाना, ऑफर मानना, भुगतान स्वीकार।",
    dont: "यहाँ नया मुकदमा या बड़ी शुरुआत कमजोर है।",
  },
  Walking: {
    use: "move",
    good: false,
    one: "पक्षी चल रहा है। हिलना अच्छा, बैठकर फैसला कमजोर।",
    oneEn: "The bird is walking. Move, do not sit and decide.",
    do: "यात्रा, कॉल, मैसेज, बाहर निकलना, सामान शिफ्ट।",
    dont: "शादी, घर, लोन या इंटरव्यू यहीं न रखें।",
  },
  Sleeping: {
    use: "rest",
    good: false,
    one: "पक्षी सो रहा है। नया काम शुरू न करें।",
    oneEn: "The bird is sleeping. Do not start anything new.",
    do: "आराम, नींद, जो चल रहा है उसे छोड़ दें।",
    dont: "कोई शुरुआत, साइन या माँग नहीं।",
  },
  Dying: {
    use: "avoid",
    good: false,
    one: "पक्षी मृत्यु में है। यह समय छोड़ दें।",
    oneEn: "The bird is in dying. Leave this time.",
    do: "रुकें। जरूरी हो तो केवल पुराना काम समेटें।",
    dont: "कोई नई बात, यात्रा या पैसा नहीं।",
  },
};

const USES: { id: Use; hi: string; en: string; acts: Act[] }[] = [
  { id: "decide", hi: "फैसला · इंटरव्यू · मीटिंग", en: "Decide · interview · meeting", acts: ["Ruling"] },
  { id: "take", hi: "पैसा · खरीद · स्वीकार", en: "Money · buy · accept", acts: ["Eating"] },
  { id: "move", hi: "यात्रा · कॉल · चलना", en: "Travel · call · move", acts: ["Walking"] },
  { id: "rest", hi: "रुकें · सोएँ", en: "Stop · rest", acts: ["Sleeping", "Dying"] },
];

function relName(r: Relation, hi: boolean) {
  if (r === "Same") return hi ? "वही पक्षी" : "same bird";
  if (r === "Friend") return hi ? "मित्र" : "friend";
  return hi ? "शत्रु" : "enemy";
}

function birdName(bird: string, hi: boolean) {
  return hi ? (BIRD_HI[bird] ?? bird) : bird;
}

function tone(act: Act) {
  if (act === "Ruling" || act === "Eating") return "text-emerald-800";
  if (act === "Walking") return "text-amber-800";
  return "text-rose-800";
}

function inRange(from: string, until: string, t: number) {
  return t >= new Date(from).getTime() && t < new Date(until).getTime();
}

function findNow(day: PakshiDay, t: number) {
  for (const yama of day.slots) {
    if (!inRange(yama.from, yama.until, t)) continue;
    const sub = yama.apaharams.find((a) => inRange(a.from, a.until, t));
    if (sub) return { yama, sub };
  }
  return null;
}

function nextOf(day: PakshiDay, acts: Act[], t: number): YamaSlot | null {
  return day.slots.find((s) => acts.includes(s.act) && new Date(s.until).getTime() > t) ?? null;
}

function PakshiPage() {
  const profile = useProfile((s) => s.profile);
  const here = useEventPlace(profile);
  const { lang } = useT();
  const hi = lang !== "en";
  const [open, setOpen] = useState<number | null>(null);
  const [use, setUse] = useState<Use>("decide");
  const chart = profile?.date ? chartFromProfile(profile) : null;
  const p = useMemo(
    () => (profile && here ? getPanchang(new Date(), here.lat, here.lon, here.tz) : null),
    [profile, here],
  );
  const day = useMemo(() => {
    if (!chart || !profile || !p) return null;
    const birthShukla = chart.birthShukla;
    const now = new Date();
    let sunrise = new Date(p.sunrise);
    let sunset = new Date(p.sunset);
    if (now.getTime() < sunrise.getTime()) {
      sunrise = new Date(sunrise.getTime() - 86400000);
      sunset = new Date(sunset.getTime() - 86400000);
    }
    const pack = pakshiAt(sunrise, sunset, chart.janmaNakshatra.index, birthShukla, new Date(sunrise.getTime() + 60000)).day;
    return {
      pack,
      star: chart.janmaNakshatra.name,
      birthPaksha: birthShukla ? (hi ? "शुक्ल" : "Shukla") : hi ? "कृष्ण" : "Krishna",
      todayPaksha: pack.dayShukla ? (hi ? "शुक्ल" : "Shukla") : hi ? "कृष्ण" : "Krishna",
    };
  }, [chart, p, hi]);

  if (!chart || !day) {
    return <p className="text-base text-muted">जन्म विवरण सहेजें। पक्षी जन्म नक्षत्र से तय होता है।</p>;
  }

  const now = Date.now();
  const live = findNow(day.pack, now);
  const want = USES.find((u) => u.id === use)!;
  const upcoming = day.pack.slots.filter((s) => want.acts.includes(s.act) && new Date(s.until).getTime() > now).slice(0, 8);
  const nextRuling = nextOf(day.pack, ["Ruling"], now);

  const actName = (a: Act) => (hi ? ACT_HI[a] : a);
  const birdHi = BIRD_HI[day.pack.bird] ?? day.pack.bird;
  const nowAct = live?.yama.act;

  const board = cityBoard(day.pack.dayShukla, day.pack.weekday);
  const nowHalf = live?.yama.half === "Night" ? board.night : board.day;

  return (
    <div className="space-y-5">
      <header>
        <h1 className="font-display text-3xl">{hi ? "पंच पक्षी" : "Panch Pakshi"}</h1>
        <p className="mt-2 text-base leading-relaxed">
          {hi
            ? `आपका पक्षी ${birdHi} है। यह जन्म नक्षत्र ${day.star} और जन्म के ${day.birthPaksha} पक्ष से तय हुआ है। यह जीवन भर नहीं बदलता। आज का क्रम जन्म पक्ष से नहीं बनता। सूर्योदय पर पक्ष ${day.todayPaksha} है, इसलिए जाम, पादु पक्षी और भरण पक्षी सब ${day.todayPaksha} के हैं। ये दो पक्षी पूरे शहर के हैं।`
            : `Your bird is ${day.pack.bird}. It comes from birth star ${day.star} and the ${day.birthPaksha} fortnight at birth, and it does not change. Today's order does not use the birth fortnight. At sunrise the Moon's fortnight is ${day.todayPaksha}, so the jamams, the padu bird and the bharana bird are ${day.todayPaksha}. Those two birds are the city's, not yours alone.`}
        </p>
      </header>

      <Card className="space-y-2 p-4">
        <h2 className="text-lg font-medium">{hi ? "आज पूरा शहर" : "Today, for the whole city"}</h2>
        <p className="text-base leading-relaxed">
          {hi
            ? "पादु पक्षी उस पूरे दिन या पूरी रात सबसे कमजोर रहता है। भरण पक्षी सबसे मजबूत रहता है। दोनों सूर्योदय के पक्ष और वार से बनते हैं। जन्म नक्षत्र इनको नहीं बदलता।"
            : "The padu bird is weakest for that whole day or that whole night. The bharana bird is strongest. Both come from the weekday and the fortnight at sunrise. The birth star does not change them."}
        </p>
        <p className="text-base">
          {hi ? "दिन" : "Day"} · {hi ? "पादु" : "Padu"} {birdName(board.day.padu, hi)} · {hi ? "भरण" : "Bharana"} {birdName(board.day.bharana, hi)}
        </p>
        <p className="text-base">
          {hi ? "रात" : "Night"} · {hi ? "पादु" : "Padu"} {birdName(board.night.padu, hi)} · {hi ? "भरण" : "Bharana"} {birdName(board.night.bharana, hi)}
        </p>
        {live && (
          <>
            <p className="text-base">
              {hi
                ? `इस ${live.yama.half === "Day" ? "दिन" : "रात"} के जाम ${live.yama.yama} में पाँचों पक्षी:`
                : `In ${live.yama.half.toLowerCase()} jamam ${live.yama.yama}, the five birds:`}
            </p>
            <ul className="space-y-1 text-base">
              {nowHalf.birds.map((b) => (
                <li key={b.bird}>
                  <span className={tone(b.acts[live.yama.yama - 1])}>{birdName(b.bird, hi)}</span>
                  {" · "}
                  {actName(b.acts[live.yama.yama - 1])}
                  {b.bird === day.pack.bird ? (hi ? " · आपका पक्षी" : " · your bird") : ""}
                </li>
              ))}
            </ul>
            <p className="text-base text-muted">
              {hi
                ? "किसी सार्वजनिक बोर्ड पर अंदर का क्रम अक्सर एक तय पक्षी से शुरू होता है। यहाँ अपाहर आपके जन्म पक्षी से शुरू होता है। जाम के नाम शहर भर एक जैसे रहते हैं।"
                : "A public board often starts the inner minutes at one fixed bird. Here the apahara starts at your birth bird. The jamam names stay the same across the city."}
            </p>
          </>
        )}
      </Card>

      {live && nowAct && (
        <Card className="space-y-3 p-4">
          <p className="text-xs uppercase tracking-wide text-muted">{hi ? "अभी" : "Right now"}</p>
          <p className={`text-2xl font-medium ${tone(nowAct)}`}>
            {actName(nowAct)}
            <span className="ml-2 text-base font-normal text-muted">
              {formatTime(live.yama.from)} – {formatTime(live.yama.until)}
            </span>
          </p>
          <p className="text-base leading-relaxed">{hi ? MEANING[nowAct].one : MEANING[nowAct].oneEn}</p>
          <p className="text-base">
            <span className="font-medium">{hi ? "करें। " : "Do. "}</span>
            {MEANING[nowAct].do}
          </p>
          <p className="text-base text-muted">
            <span className="font-medium text-ink">{hi ? "न करें। " : "Do not. "}</span>
            {MEANING[nowAct].dont}
          </p>
          <p className="text-base leading-relaxed">
            {hi
              ? `फैसला इसी पूरे जाम से करें। होरा की 15 मिनट मुहूर्त कार्ड पर ग्रह की हैं, पक्षी की नहीं।`
              : `Decide by this whole jamam. The 15 minutes on a muhurat card belong to the hora, not the bird.`}
          </p>
          <p className="text-base text-muted">
            {hi
              ? `अपाहर: ${birdName(live.sub.bird, true)} ${actName(live.sub.act)} में है, ${relName(live.sub.relation, true)}, ${live.sub.parts}/144 भाग, ${formatTime(live.sub.from)}–${formatTime(live.sub.until)} (${live.sub.minutes} मि)। यह जाम का नाम नहीं बदलता।`
              : `Apahara: ${live.sub.bird} is ${live.sub.act}, ${relName(live.sub.relation, false)}, ${live.sub.parts}/144, ${formatTime(live.sub.from)}–${formatTime(live.sub.until)} (${live.sub.minutes} min). This does not rename the jamam.`}
          </p>
          {nextRuling && nowAct !== "Ruling" && (
            <p className="text-base">
              {hi ? "अगला राज" : "Next ruling"}: {formatTime(nextRuling.from)} – {formatTime(nextRuling.until)}
            </p>
          )}
        </Card>
      )}

      <section className="space-y-2">
        <h2 className="text-lg font-medium">{hi ? "पाँच अवस्थाएँ" : "The five states"}</h2>
        <p className="text-base text-muted">
          {hi
            ? "दिन सूर्योदय से सूर्यास्त तक पाँच जाम। रात में पाँच और। आपका फैसला अपने पक्षी के जाम से करें। अंदर पाँच अलग पक्षी आते हैं, मिनट बराबर नहीं होते, और वे जाम का नाम नहीं बदलते।"
            : "Day is five jamams from sunrise to sunset. Night is five more. Decide by your bird's jamam. Five different birds take the minutes inside. Those minutes are unequal, and they do not rename the jamam."}
        </p>
        <div className="grid gap-2">
          {(Object.keys(MEANING) as Act[]).map((act) => (
            <Card key={act} className="p-3">
              <p className={`text-base font-medium ${tone(act)}`}>
                {actName(act)} <span className="font-normal text-muted">({ACT_TA[act]})</span>
                <span className="ml-2 text-sm font-normal">{MEANING[act].good ? (hi ? "शुभ" : "use") : hi ? "सावधानी" : "careful"}</span>
              </p>
              <p className="mt-1 text-base">{hi ? MEANING[act].one : MEANING[act].oneEn}</p>
              <p className="text-base text-muted">{MEANING[act].do}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-medium">{hi ? "आपको क्या करना है" : "What you need to do"}</h2>
        <div className="flex flex-wrap gap-2">
          {USES.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => setUse(u.id)}
              className={`rounded-full px-3 py-2 text-base ${use === u.id ? "bg-ink text-bg" : "bg-surface-2"}`}
            >
              {hi ? u.hi : u.en}
            </button>
          ))}
        </div>
        <p className="text-base">
          {use === "decide" && (hi ? "ये खिड़कियाँ राज की हैं। इंटरव्यू, मीटिंग, साइन, केस, डील यहीं रखें।" : "These are ruling windows. Put an interview, meeting, signature, case or deal here.")}
          {use === "take" && (hi ? "ये खिड़कियाँ भोजन की हैं। पैसा लें, खरीदें, ऑफर मानें।" : "These are eating windows. Take money, buy, accept an offer.")}
          {use === "move" && (hi ? "ये खिड़कियाँ चलने की हैं। यात्रा और कॉल चलें। बड़ा फैसला न रखें।" : "These are walking windows. Travel and call. Do not place a big decision.")}
          {use === "rest" && (hi ? "ये खिड़कियाँ सोना और मृत्यु की हैं। नया काम न शुरू करें।" : "These are sleeping and dying windows. Do not start anything new.")}
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {upcoming.map((s, i) => (
            <Card key={i} className="p-3 text-base">
              <span className={tone(s.act)}>{actName(s.act)}</span>
              <span className="ml-2">
                {formatTime(s.from)} – {formatTime(s.until)}
              </span>
              <p className="text-sm text-muted">{MEANING[s.act].do}</p>
            </Card>
          ))}
          {upcoming.length === 0 && <p className="text-base text-muted">{hi ? "आज आगे ऐसी खिड़की नहीं बची।" : "No such window left today."}</p>}
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-medium">{hi ? "पूरा दिन, जाम दर जाम" : "The whole day, block by block"}</h2>
        <p className="text-base text-muted">
          {hi
            ? "जाम खोलें तो पाँच अपाहर पक्षी दिखेंगे। भाग 144 में से हैं, इसलिए मिनट बराबर नहीं। बड़ा नाम आपके पक्षी का जाम है।"
            : "Open a jamam to see the five apahara birds. The parts are out of 144, so the minutes are not equal. The large name is your bird's jamam."}
        </p>
        {day.pack.slots.map((s, i) => (
          <Card key={i} className="p-3">
            <button className="flex w-full items-start justify-between gap-3 text-left" onClick={() => setOpen(open === i ? null : i)}>
              <span className="text-base">
                {s.half === "Day" ? (hi ? "दिन" : "Day") : hi ? "रात" : "Night"} {hi ? "जाम" : "block"} {s.yama}
                <span className={`ml-2 font-medium ${tone(s.act)}`}>
                  {actName(s.act)} ({ACT_TA[s.act]})
                </span>
                <span className="mt-1 block text-sm text-muted">{MEANING[s.act].do}</span>
              </span>
              <span className="shrink-0 text-sm text-muted">
                {formatTime(s.from)} – {formatTime(s.until)}
              </span>
            </button>
            {open === i && (
              <ul className="mt-3 space-y-2">
                {s.apaharams.map((a) => (
                  <li key={a.index} className="text-base">
                    <div className="flex justify-between gap-2">
                      <span className={tone(a.act)}>
                        {birdName(a.bird, hi)} · {actName(a.act)} · {relName(a.relation, hi)} · {a.parts}/144
                      </span>
                      <span className="text-sm text-muted">
                        {formatTime(a.from)} – {formatTime(a.until)} ({a.minutes} {hi ? "मि" : "min"})
                      </span>
                    </div>
                    <p className="text-sm text-muted">{MEANING[a.act].do}</p>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        ))}
      </section>
    </div>
  );
}
