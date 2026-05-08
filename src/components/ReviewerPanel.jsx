import React, { useState } from "react";
import { SAMPLE_FINDINGS, SECTION_SCORES } from "../lib/data/sampleFindings"; 
import { Button } from "@/components/ui/button";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const severityColors = {
  CRITICAL: "var(--meap-red)",
  MAJOR: "var(--meap-amber)",
  MINOR: "var(--meap-amber)",
};

export default function ReviewerPanel({ onApplyFix }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [findings, setFindings] = useState(SAMPLE_FINDINGS);
  const [scores, setScores] = useState(SECTION_SCORES);
  const [overallScore, setOverallScore] = useState(7.8);
  const [scoresExpanded, setScoresExpanded] = useState(false);

  const handleApply = (finding) => {
    setFindings(prev => prev.map(f => f.id === finding.id ? { ...f, status: "applied" } : f));
    setOverallScore(prev => Math.min(10, prev + 0.3));
    if (onApplyFix) onApplyFix(finding);
    toast.success("Fix applied");
  };

  const handleDismiss = (findingId) => {
    setFindings(prev => prev.map(f => f.id === findingId ? { ...f, status: "dismissed" } : f));
  };

  const handleSignOff = () => {
    toast.success("Draft signed off");
    setTimeout(() => navigate(`/mandate/${id}/export`), 600);
  };

  const openFindings = findings.filter(f => f.status === "open").length;
  const appliedFindings = findings.filter(f => f.status === "applied").length;

  return (
    <div className="w-80 shrink-0 border-l bg-white overflow-y-auto flex flex-col" style={{ borderColor: "var(--meap-rule)" }}>
      <div className="p-4 border-b" style={{ borderColor: "var(--meap-rule)" }}>
        <h3 className="text-base font-semibold mb-3" style={{ color: "var(--meap-navy)" }}>Quality Review</h3>

        {/* Score gauge */}
        <div className="flex items-center justify-center mb-3">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="34" fill="none" stroke="var(--meap-rule)" strokeWidth="6" />
            <circle cx="40" cy="40" r="34" fill="none" stroke="var(--meap-amber)" strokeWidth="6"
              strokeDasharray={`${(overallScore / 10) * 213.6} 213.6`}
              strokeLinecap="round"
              transform="rotate(-90 40 40)" />
            <text x="40" y="43" textAnchor="middle" className="font-bold font-tabular" style={{ fontSize: "16px", fill: "var(--meap-navy)" }}>
              {overallScore.toFixed(1)}
            </text>
            <text x="40" y="55" textAnchor="middle" style={{ fontSize: "9px", fill: "var(--meap-mute)" }}>/ 10</text>
          </svg>
        </div>

        <div className="text-center mb-3">
          <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: "rgba(217,119,6,0.1)", color: "var(--meap-amber)" }}>
            AMBER · Partner sign-off required
          </span>
        </div>
        <p className="text-xs text-center" style={{ color: "var(--meap-mute)" }}>
          {findings.length} findings · {appliedFindings} addressed · 0 elephants outstanding
        </p>
      </div>

      {/* Section scores */}
      <div className="border-b" style={{ borderColor: "var(--meap-rule)" }}>
        <button className="w-full flex items-center justify-between px-4 py-2 text-xs font-semibold" style={{ color: "var(--meap-navy)" }} onClick={() => setScoresExpanded(!scoresExpanded)}>
          Section Scores
          {scoresExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>
        {scoresExpanded && (
          <div className="px-4 pb-3 space-y-1">
            {scores.map((s, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <span>{s.section}</span>
                <div className="flex items-center gap-1.5">
                  <span className="font-tabular font-medium">{s.score}</span>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color === "green" ? "var(--meap-green)" : "var(--meap-amber)" }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Findings */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {findings.map(f => (
          <div key={f.id} className="border rounded-lg p-3" style={{ borderColor: "var(--meap-rule)", opacity: f.status !== "open" ? 0.6 : 1 }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold">Finding {f.id}</span>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: severityColors[f.severity] }} />
              <span className="text-xs" style={{ color: severityColors[f.severity] }}>{f.severity}</span>
              <span className="text-xs" style={{ color: "var(--meap-mute)" }}>· {f.category}</span>
            </div>
            <div className="border-l-2 pl-2 mb-2" style={{ borderColor: "var(--meap-navy)" }}>
              <p className="text-xs mb-1"><span className="font-semibold">In:</span> {f.section}{f.subsection ? ` — ${f.subsection}` : ""}</p>
              {f.quote && <p className="text-xs italic mb-1"><span className="font-semibold">Quote:</span> "{f.quote}"</p>}
              <p className="text-xs mb-1"><span className="font-semibold">Issue:</span> {f.issue}</p>
              <p className="text-xs"><span className="font-semibold">Suggested fix:</span> <em>{f.suggestedFix}</em></p>
            </div>
            {f.status === "open" && (
              <div className="flex gap-2">
                <Button size="sm" className="text-xs h-7 rounded text-white" style={{ backgroundColor: "var(--meap-navy)" }} onClick={() => handleApply(f)}>Apply fix</Button>
                <Button size="sm" variant="ghost" className="text-xs h-7" onClick={() => handleDismiss(f.id)}>Dismiss</Button>
                <Button size="sm" variant="ghost" className="text-xs h-7">Edit manually</Button>
              </div>
            )}
            {f.status === "applied" && (
              <div className="flex items-center gap-1 text-xs" style={{ color: "var(--meap-green)" }}>
                <Check className="w-3 h-3" /> Applied
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom actions */}
      <div className="border-t p-4 space-y-2" style={{ borderColor: "var(--meap-rule)" }}>
        <Button variant="ghost" className="w-full text-xs" style={{ color: "var(--meap-blue)" }}>Re-run reviewer</Button>
        <Button className="w-full text-white rounded" style={{ backgroundColor: "var(--meap-navy)" }} onClick={handleSignOff}>Sign off draft</Button>
      </div>
    </div>
  );
}