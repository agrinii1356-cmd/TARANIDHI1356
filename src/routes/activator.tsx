import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TIER_CHARTS, makeActivationKey, type Tier } from "@/lib/billing";
import { ledgerCsv, saveScriptUrl, scriptUrl } from "@/lib/panchang/store";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/activator")({ component: ActivatorPage });

function ActivatorPage() {
  const lang = usePrefs((s) => s.lang);
  const hi = lang === "hi";
  const [tier, setTier] = useState<Tier>("premium");
  const [days, setDays] = useState(365);
  const [made, setMade] = useState("");
  const [script, setScript] = useState(() => scriptUrl());
  const [note, setNote] = useState("");

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl">{hi ? "ऐक्टिवेटर" : "Activator"}</h1>
      <p className="text-sm leading-relaxed text-muted">
        {hi
          ? "यह पन्ना क्लाइंट के टैब में नहीं है। चाबी यहीं बनती है। क्लाइंट को केवल चाबी भेजें। निधि में वे चाबी लगाते हैं, बनाते नहीं।"
          : "This page is not in the client tabs. Keys are made here. Send the key to the client. On Nidhi they paste a key. They cannot mint one."}
      </p>
      <Card>
        <div className="flex flex-wrap gap-2">
          {(["basic", "premium", "platinum"] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setTier(id)}
              className={tier === id ? "min-h-10 rounded-full bg-ink px-3 text-sm text-bg" : "min-h-10 rounded-full border border-line px-3 text-sm"}
            >
              {id} · {TIER_CHARTS[id]}
            </button>
          ))}
          {[30, 365].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setDays(n)}
              className={days === n ? "min-h-10 rounded-full bg-ink px-3 text-sm text-bg" : "min-h-10 rounded-full border border-line px-3 text-sm"}
            >
              {n} {hi ? "दिन" : "days"}
            </button>
          ))}
        </div>
        <Button
          className="mt-4 w-full"
          onClick={() => setMade(makeActivationKey(tier, days))}
        >
          {hi ? "चाबी बनाएँ" : "Make a key"}
        </Button>
        {made ? <p className="mt-3 break-all font-mono text-base">{made}</p> : null}
      </Card>
      <Card>
        <Button
          variant="secondary"
          className="w-full"
          onClick={() => {
            const blob = new Blob([ledgerCsv()], { type: "text/csv" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "taranidhi-accounts.csv";
            a.click();
            URL.revokeObjectURL(url);
          }}
        >
          {hi ? "रजिस्टर CSV" : "Register CSV"}
        </Button>
        <label className="mt-4 block text-sm">
          {hi ? "Apps Script पता" : "Apps Script address"}
          <input
            value={script}
            onChange={(e) => setScript(e.target.value)}
            placeholder="https://script.google.com/macros/s/.../exec"
            className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-3 text-sm"
          />
        </label>
        <Button
          variant="secondary"
          className="mt-2 w-full"
          onClick={() => {
            saveScriptUrl(script);
            setNote(hi ? "पता सेव हो गया।" : "Address saved.");
          }}
        >
          {hi ? "पता सेव करें" : "Save address"}
        </Button>
        {note ? <p className="mt-2 text-sm">{note}</p> : null}
      </Card>
    </div>
  );
}
