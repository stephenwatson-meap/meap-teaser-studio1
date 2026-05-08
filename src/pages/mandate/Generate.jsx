import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Sparkles, Check, Shield } from "lucide-react";
import { motion } from "framer-motion";

const SECTIONS = [
  { label: "Hook", time: 3000, preview: "Hook: Acme Diagnostics is the UAE's largest…" },
  { label: "Investment Highlights", time: 5000, preview: "5 key highlights covering earnings quality, cash conversion…" },
  { label: "Business Overview", time: 6000, preview: "11 outpatient diagnostic-imaging centres across the UAE…" },
  { label: "Market Opportunity", time: 5000, preview: "TAM of $14.8bn across the GCC, growing at 7.1% CAGR…" },
  { label: "Financial Snapshot", time: 2000, preview: "6-year financial model with normalised EBITDA bridge…" },
  { label: "Key Investor Metrics tile", time: 2000, preview: "8 KIMs including 7.0x entry, 78% recurring, 12% add-back…" },
  { label: "Transaction Overview", time: 6000, preview: "Majority recap at 7.0-8.0x, 55% equity / 25% debt / 20% roll…" },
  { label: "Acknowledged Considerations", time: 5000, preview: "Customer concentration, founder-led transition, mitigations…" },
];

const TOKEN_MILESTONES = [4832, 12440, 18205, 24801, 31622, 38940];

export default function Generate() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [completedSections, setCompletedSections] = useState([]);
  const [phase, setPhase] = useState("generating");
  const [tokens, setTokens] = useState(0);
  const [done, setDone] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    let cumulativeTime = 500;
    const totalSectionTime = SECTIONS.reduce((a, s) => a + s.time, 0);

    SECTIONS.forEach((section, idx) => {
      setTimeout(() => setCurrentIndex(idx), cumulativeTime);
      cumulativeTime += section.time;
      setTimeout(() => {
        setCompletedSections(prev => [...prev, idx]);
      }, cumulativeTime);
    });

    // Token counter animation
    TOKEN_MILESTONES.forEach((target, i) => {
      const delay = ((i + 1) / TOKEN_MILESTONES.length) * totalSectionTime + 500;
      setTimeout(() => setTokens(target), delay);
    });

    // Quality review phase
    setTimeout(() => setPhase("quality_review"), cumulativeTime + 500);
    setTimeout(() => setPhase("reviewer"), cumulativeTime + 2500);
    setTimeout(() => {
      setPhase("done");
      setDone(true);
    }, cumulativeTime + 6500);

    // Auto-navigate to editor
    setTimeout(() => {
      navigate(`/mandate/${id}/editor`);
    }, cumulativeTime + 7500);
  }, [id, navigate]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(248,249,252,0.96)" }}>
      <div className="w-[720px] bg-white border rounded-lg p-6 shadow-xl" style={{ borderColor: "var(--meap-rule)" }}>
        {/* Top */}
        <div className="flex flex-col items-center mb-6">
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          >
            <Sparkles className="w-8 h-8 mb-3" style={{ color: "var(--meap-navy)" }} />
          </motion.div>
          <h2 className="text-2xl font-semibold" style={{ color: "var(--meap-navy)" }}>Drafting your Teaser…</h2>
          <p className="text-[13px] mt-1" style={{ color: "var(--meap-mute)" }}>
            MEAP Teaser Studio · Private Equity lens · Acme Diagnostics LLC
          </p>
        </div>

        {/* Section list */}
        <div className="space-y-1 mb-6">
          {SECTIONS.map((section, idx) => {
            const isCompleted = completedSections.includes(idx);
            const isRunning = currentIndex === idx && !isCompleted;
            const isQueued = currentIndex < idx;

            return (
              <div key={idx} className="flex items-center gap-3 py-2 px-3 rounded" style={{
                backgroundColor: isRunning ? "rgba(31,56,100,0.03)" : "transparent",
              }}>
                <div className="w-5 h-5 flex items-center justify-center">
                  {isCompleted ? (
                    <Check className="w-4 h-4" style={{ color: "var(--meap-green)" }} />
                  ) : isRunning ? (
                    <div className="w-3 h-3 rounded-full animate-pulse-blue" style={{ backgroundColor: "var(--meap-blue)" }} />
                  ) : (
                    <div className="w-3 h-3 rounded-full border-2" style={{ borderColor: "var(--meap-rule)" }} />
                  )}
                </div>
                <span className="text-sm flex-1" style={{
                  color: isCompleted ? "var(--meap-ink)" : isRunning ? "var(--meap-navy)" : "var(--meap-mute)",
                  fontWeight: isRunning ? 500 : 400,
                }}>
                  {section.label}
                </span>
                {isCompleted && (
                  <>
                    <span className="text-xs font-tabular" style={{ color: "var(--meap-mute)" }}>
                      {(section.time / 1000).toFixed(1)}s
                    </span>
                    <span className="text-xs" style={{ color: "var(--meap-mute)" }}>— DONE</span>
                  </>
                )}
                {isRunning && (
                  <span className="text-xs" style={{ color: "var(--meap-mute)" }}>(running…)</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Phase indicators */}
        {phase === "quality_review" && (
          <div className="flex items-center gap-3 py-2 px-3 rounded mb-4" style={{ backgroundColor: "rgba(46,117,182,0.05)" }}>
            <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: "var(--meap-blue)" }} />
            <span className="text-sm" style={{ color: "var(--meap-blue)" }}>Running quality review…</span>
          </div>
        )}
        {phase === "reviewer" && (
          <div className="flex items-center gap-3 py-2 px-3 rounded mb-4" style={{ backgroundColor: "rgba(124,58,237,0.05)" }}>
            <Shield className="w-4 h-4" style={{ color: "#7c3aed" }} />
            <span className="text-sm" style={{ color: "#7c3aed" }}>Reviewer agent assessing draft…</span>
          </div>
        )}
        {phase === "done" && (
          <div className="flex items-center gap-3 py-2 px-3 rounded mb-4" style={{ backgroundColor: "rgba(5,150,105,0.05)" }}>
            <Check className="w-4 h-4" style={{ color: "var(--meap-green)" }} />
            <span className="text-sm font-medium" style={{ color: "var(--meap-green)" }}>
              Draft ready · QC score 7.8 / 10 (AMBER)
            </span>
          </div>
        )}

        {/* Bottom stats */}
        <div className="border-t pt-4 mt-2 flex items-center justify-between text-xs" style={{ borderColor: "var(--meap-rule)" }}>
          <div className="space-y-1" style={{ color: "var(--meap-mute)" }}>
            <div className="font-tabular">Tokens used: {tokens.toLocaleString()}</div>
            <div className="font-tabular">Estimated cost: ${(tokens * 0.000016).toFixed(2)}</div>
          </div>
          <div style={{ color: "var(--meap-mute)" }}>
            Powered by Anthropic Claude Opus 4.7 · British English · USD
          </div>
        </div>
      </div>
    </div>
  );
}