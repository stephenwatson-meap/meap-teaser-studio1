import React from "react";
import { Check } from "lucide-react";

const EVENTS = [
  { time: "2026-05-08 14:32", event: "Draft signed off by Stephen Watson" },
  { time: "2026-05-08 14:18", event: "Reviewer findings applied (2 of 3)" },
  { time: "2026-05-08 14:12", event: "Teaser draft generated · QC score 7.8 / 10" },
  { time: "2026-05-08 11:47", event: "Data consolidation complete (92%)" },
  { time: "2026-05-08 09:30", event: "AI research run · 8 items returned" },
  { time: "2026-05-07 16:22", event: "Documents extracted (4 files · 59 data points)" },
  { time: "2026-05-06 10:00", event: "Mandate created by Stephen Watson" },
];

export default function History() {
  return (
    <div className="p-8 max-w-3xl">
      <h2 className="text-[22px] font-semibold mb-6" style={{ color: "var(--meap-navy)" }}>History</h2>
      <div className="space-y-3">
        {EVENTS.map((e, i) => (
          <div key={i} className="flex items-start gap-3 text-sm">
            <span className="font-tabular shrink-0" style={{ color: "var(--meap-mute)" }}>{e.time}</span>
            <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--meap-green)" }} />
            <span>{e.event}</span>
          </div>
        ))}
      </div>
    </div>
  );
}