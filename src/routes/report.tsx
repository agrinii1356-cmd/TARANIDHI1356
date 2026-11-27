import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { dashaFor } from "@/lib/panchang/engine";
import { RASHIS } from "@/lib/panchang/constants";
import { navamsaSign } from "@/lib/panchang/gates";
import { localName } from "@/lib/panchang/names";
import { chartFromProfile, useProfile } from "@/lib/panchang/store";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/report")({ component: ReportPage });

const HOUSE_HI = [
  "",
  "तन, स्वभाव, शुरुआत",
  "धन, परिवार, वाणी",
  "हिम्मत, भाई, छोटा यात्रा",
  "घर, माता, सुख",
  "संतान, बुद्धि, रचना",
  "रोग, ऋण, सेवा, प्रतिद्वंद्वी",
  "साझेदारी, विवाह, समझौता",
  "आयु, रुकावट, अचानक बदलाव",
  "भाग्य, गुरु, धर्म",
  "कर्म, पद, सार्वजनिक नाम",
  "लाभ, मित्र, इच्छा पूरी",
  "व्यय, विदेश, एकांत",
];

const HOUSE_EN = [
  "",
  "body, temperament, beginnings",
  "money, family, speech",
  "courage, siblings, short travel",
  "home, mother, comfort",
  "children, intellect, making",
  "illness, debt, service, rivals",
  "partnership, marriage, agreement",
  "longevity, obstacles, sudden change",
  "fortune, teacher, dharma",
  "work, rank, public name",
  "gains, friends, a wish fulfilled",
  "expense, foreign places, retreat",
];

const ROOT_HI: Record<number, string> = {
  1: "शुरुआत और स्वतंत्र निर्णय। नया काम खुद से खोलें।",
  2: "साझेदारी और सुनना। अकेले दबाव कम चलेगा।",
  3: "बात, लेख और प्रस्तुति। शब्द से काम बनता है।",
  4: "नियम, घर और धीमी रचना। जल्दी वाला दांव कमजोर।",
  5: "बदलाव और यात्रा। एक जगह जकड़े रहना भारी।",
  6: "घर, देखभाल और जिम्मेदारी। दूसरों का भार आता है।",
  7: "अध्ययन और एकांत। शोर वाली भीड़ में फैसला कमजोर।",
  8: "धन, पद और अनुशासन। लेन-देन साफ लिखें।",
  9: "समापन और दान। पुराना काम समेटें, नया बोझ न जोड़ें।",
};

const ROOT_EN: Record<number, string> = {
  1: "Starts and an independent decision. Open the new work yourself.",
  2: "Partnership and listening. Pressure alone works less well.",
  3: "Talk, writing and a presentation. The work moves by words.",
  4: "Order, home and slow making. A rushed bet is the weak one.",
  5: "Change and travel. Staying locked in one place weighs more.",
  6: "Home, care and duty. Other people's load arrives.",
  7: "Study and quiet. A decision in a noisy crowd is the weak one.",
  8: "Money, rank and discipline. Write the transaction down.",
  9: "Completion and giving. Close an old work. Do not add a new load.",
};

function reduceDigits(raw: string) {
  const digits = raw.replace(/\D/g, "");
  const compound = [...digits].reduce((sum, d) => sum + Number(d), 0);
  let root = compound;
  while (root > 9) root = [...String(root)].reduce((sum, d) => sum + Number(d), 0);
  return { digits, compound, root: root || 0 };
}

function nameNumber(name: string) {
  let sum = 0;
  for (const ch of name.toUpperCase()) {
    if (ch < "A" || ch > "Z") continue;
    sum += ((ch.charCodeAt(0) - 65) % 9) + 1;
  }
  return reduceDigits(String(sum));
}

function signDeg(lon: number) {
  const within = ((lon % 360) + 360) % 360 % 30;
  const deg = Math.floor(within);
  const min = Math.floor((within - deg) * 60);
  return `${deg}°${String(min).padStart(2, "0")}′`;
}

function ReportPage() {
  const profile = useProfile((s) => s.profile);
  const lang = usePrefs((s) => s.lang);
  const hi = lang === "hi";
  if (!profile) return null;
  const chart = chartFromProfile(profile);
  const dasha = dashaFor(chart, new Date());
  const phone = reduceDigits(profile.whatsapp || "");
  const day = reduceDigits(profile.date.slice(8, 10));
  const named = nameNumber(profile.name);
  const houses = hi ? HOUSE_HI : HOUSE_EN;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl">{hi ? "कुंडली और अंक" : "Chart and numbers"}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {hi
            ? "पहला भाग जन्म कुंडली है: ग्रह, राशि, भाव। दूसरा भाग मोबाइल और नाम का अंक योग है। दोनों एक ही पृष्ठ पर हैं ताकि टैब ढूँढना न पड़े। मुहूर्त अलग पृष्ठ है।"
            : "The first part is the birth chart: planet, sign, house. The second is the mobile and name digit-sum. Both sit on this page so you do not hunt for a tab. Muhurat is a separate page."}
        </p>
      </header>

      <Card>
        <h2 className="font-display text-2xl">{hi ? "कुंडली रिपोर्ट" : "Chart report"}</h2>
        <p className="mt-1 text-sm text-muted">
          {hi ? "लग्न" : "Lagna"} {localName(chart.lagna, lang)} · {hi ? "चंद्र" : "Moon"}{" "}
          {localName(chart.janmaRashi.name, lang)} · {localName(chart.janmaNakshatra.name, lang)}{" "}
          {hi ? "पद" : "pada"} {chart.janmaNakshatra.pada}
        </p>
        <p className="mt-1 text-sm text-muted">
          {hi ? "दशा" : "Dasha"} {localName(dasha.maha, lang)} / {localName(dasha.antar, lang)}
        </p>
        <ul className="mt-4 space-y-3">
          {chart.grahas.map((g) => (
            <li key={g.name} className="border-b border-line pb-3 last:border-0">
              <p className="font-medium">{localName(g.name, lang)}</p>
              <p className="text-sm text-muted">
                {localName(g.rashi, lang)} {signDeg(g.lon)} · {hi ? "भाव" : "house"} {g.houseFromLagna} ·{" "}
                {houses[g.houseFromLagna]} · {localName(g.nakshatra, lang)} p{g.pada}
              </p>
              <p className="mt-1 text-sm leading-relaxed">
                {hi
                  ? `${localName(g.name, lang)} ${localName(g.rashi, lang)} में ${g.houseFromLagna}वें भाव में है। यह भाव ${houses[g.houseFromLagna]} देखता है।`
                  : `${g.name} is in ${g.rashi}, house ${g.houseFromLagna}. That house reads ${houses[g.houseFromLagna]}.`}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted">
          {hi
            ? `D9 लग्न ${localName(RASHIS[navamsaSign(chart.lagnaIndex * 30 + 15)], lang)}। अंश भूकेंद्र गणना और लाहिरी अयनांश से हैं।`
            : `D9 lagna ${RASHIS[navamsaSign(chart.lagnaIndex * 30 + 15)]}. Degrees are geocentric, Lahiri ayanamsha.`}
        </p>
      </Card>

      <Card>
        <h2 className="font-display text-2xl">{hi ? "अंक रिपोर्ट" : "Number report"}</h2>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          {hi
            ? "पाइथागोरस अंक योग। मोबाइल के दस अंक जोड़े जाते हैं, फिर एक अंक तक घटाए जाते हैं। यह राशि नहीं बदलता। यह केवल संख्या का स्वर है।"
            : "Pythagorean digit-sum. The ten mobile digits are added, then reduced to one digit. This does not change the signs. It is only the tone of the number."}
        </p>
        <dl className="mt-4 space-y-3 text-sm">
          <div>
            <dt className="text-muted">{hi ? "मोबाइल" : "Mobile"} · {phone.digits || "—"}</dt>
            <dd className="mt-1 font-display text-3xl tabular-nums">{phone.root || "—"}</dd>
            <dd className="text-muted">{hi ? "जोड़" : "Sum"} {phone.compound}</dd>
            <dd className="mt-1 leading-relaxed">{ROOT_HI[phone.root] && (hi ? ROOT_HI[phone.root] : ROOT_EN[phone.root])}</dd>
          </div>
          <div>
            <dt className="text-muted">{hi ? "जन्म दिन" : "Birth day"} · {profile.date}</dt>
            <dd className="mt-1 font-display text-3xl tabular-nums">{day.root || "—"}</dd>
            <dd className="leading-relaxed">{hi ? ROOT_HI[day.root] : ROOT_EN[day.root]}</dd>
          </div>
          <div>
            <dt className="text-muted">{hi ? "नाम" : "Name"} · {profile.name}</dt>
            <dd className="mt-1 font-display text-3xl tabular-nums">{named.root || "—"}</dd>
            <dd className="text-muted">{hi ? "अंग्रेज़ी अक्षर, A=1" : "Latin letters, A=1"}</dd>
            <dd className="mt-1 leading-relaxed">{named.root ? (hi ? ROOT_HI[named.root] : ROOT_EN[named.root]) : hi ? "नाम अंग्रेज़ी अक्षरों में सेव करें तो अंक बनेगा।" : "Save the name in Latin letters for a name number."}</dd>
          </div>
        </dl>
      </Card>

      <p className="text-sm text-muted">
        <Link to="/muhurat" className="text-accent">{hi ? "इसी कुंडली से मुहूर्त" : "Muhurat from this chart"}</Link>
        {" · "}
        <Link to="/profile" className="text-accent">{hi ? "जन्म विवरण" : "Birth details"}</Link>
      </p>
    </div>
  );
}
