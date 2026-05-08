import React from "react";
import { useOutletContext } from "react-router-dom";
import { RESEARCH_CARDS } from "../../lib/data/sampleResearch";
import { Button } from "@/components/ui/button";
import { Check, X, Pencil, RotateCcw, Link as LinkIcon } from "lucide-react";

export default function Research() {
  return (
    <div className="p-8 max-w-4xl">
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-[22px] font-semibold" style={{ color: "var(--meap-navy)" }}>AI External Research</h2>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" className="text-xs" style={{ color: "var(--meap-blue)" }}>Add custom research item</Button>
          <Button size="sm" className="text-xs rounded text-white" style={{ backgroundColor: "var(--meap-green)" }} disabled>
            <Check className="w-3 h-3 mr-1" /> Run all external research
          </Button>
        </div>
      </div>
      <p className="text-sm mb-6" style={{ color: "var(--meap-mute)" }}>
        We've researched the items below from external sources. Review and confirm each finding.
      </p>

      <div className="space-y-4">
        {RESEARCH_CARDS.map(card => (
          <div key={card.id} className="bg-white border rounded-lg p-5" style={{ borderColor: "var(--meap-rule)" }}>
            <h3 className="text-sm font-semibold mb-2" style={{ color: "var(--meap-ink)" }}>{card.label}</h3>
            <div className="border-l-3 pl-3 mb-3" style={{ borderLeftWidth: "3px", borderColor: "var(--meap-navy)" }}>
              <p className="text-sm font-semibold mb-1" style={{ color: "var(--meap-navy)" }}>
                Value: <span className="font-normal" style={{ color: "var(--meap-ink)" }}>{card.value}</span>
              </p>
              <p className="text-sm mb-1">
                <span className="font-semibold">Confidence:</span>{" "}
                <span className="font-tabular">{card.confidence}</span>
              </p>
              <p className="text-xs leading-relaxed mb-2" style={{ color: "var(--meap-mute)" }}>
                <span className="font-semibold" style={{ color: "var(--meap-ink)" }}>Rationale:</span> {card.rationale}
              </p>
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-xs font-semibold" style={{ color: "var(--meap-ink)" }}>Citations:</span>
                {card.citations.map((c, i) => (
                  <span key={i} className="inline-flex items-center gap-0.5 text-[11px] px-1.5 py-0.5 rounded" style={{ backgroundColor: "rgba(46,117,182,0.1)", color: "var(--meap-blue)" }}>
                    <LinkIcon className="w-2.5 h-2.5" /> {c}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded" style={{ backgroundColor: "rgba(5,150,105,0.1)", color: "var(--meap-green)" }}>
                <Check className="w-3 h-3" /> Accepted
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}