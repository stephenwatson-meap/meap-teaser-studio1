export const SAMPLE_FINDINGS = [
  {
    id: 1,
    severity: "MAJOR",
    category: "Substantiation",
    section: "Hook",
    quote: "the UAE's largest independent diagnostic-imaging platform",
    issue: "This claim lacks an explicit market-share citation. PE buyers will probe this immediately.",
    suggestedFix: 'Either (a) cite the specific source backing the claim ("largest by FY24 outpatient volume per Mordor 2025") or (b) soften to "one of the leading independent platforms in the UAE".',
    fixedText: "one of the leading independent diagnostic-imaging platforms in the UAE",
    status: "open",
  },
  {
    id: 2,
    severity: "MINOR",
    category: "Lens-fit",
    section: "Highlights",
    subsection: "Buy-and-Build",
    quote: "sub-platform multiples",
    issue: "PE readers want the multiple-arbitrage thesis quantified — what's the platform vs bolt-on multiple delta?",
    suggestedFix: 'Replace closing phrase with: "5.5x–7.0x bolt-on multiples vs assumed 8.5x–10.0x platform exit, supporting ~1.5–2.5 turns of multiple expansion at exit."',
    fixedText: "5.5x–7.0x bolt-on multiples vs assumed 8.5x–10.0x platform exit, supporting ~1.5–2.5 turns of multiple expansion at exit",
    status: "open",
  },
  {
    id: 3,
    severity: "CRITICAL",
    category: "Omission",
    section: "Acknowledged Considerations",
    quote: "",
    issue: 'Top-3 customer concentration (32%) is mentioned, but the concentration in the single largest insurer (~18%) is not disclosed. Buyers will discover this immediately during diligence; better to surface it upfront.',
    suggestedFix: 'Append to Considerations: "Single-largest insurer represents ~18% of revenue; 7-year contract with 3-year auto-renewal already executed."',
    fixedText: ' Single-largest insurer represents ~18% of revenue; 7-year contract with 3-year auto-renewal already executed.',
    status: "open",
  }
];

export const SECTION_SCORES = [
  { section: "Hook", score: 8.5, color: "green" },
  { section: "Highlights", score: 7.5, color: "amber" },
  { section: "Business Overview", score: 8.0, color: "green" },
  { section: "Market", score: 8.2, color: "green" },
  { section: "Financials", score: 9.0, color: "green" },
  { section: "KIM Tile", score: 9.0, color: "green" },
  { section: "Transaction Overview", score: 7.0, color: "amber" },
  { section: "Considerations", score: 6.5, color: "amber" },
];