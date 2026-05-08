import React from "react";
import { useOutletContext, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, Check } from "lucide-react";

const HEATMAP = [
  { category: "Cover & Identity", required: [7, 7], recommended: [1, 1], optional: [0, 0] },
  { category: "Company Overview", required: [4, 4], recommended: [3, 4], optional: [0, 2] },
  { category: "Products & Customers", required: [7, 7], recommended: [1, 1], optional: [0, 0] },
  { category: "Market", required: [4, 4], recommended: [2, 3], optional: [0, 2] },
  { category: "People & Financials", required: [8, 8], recommended: [4, 5], optional: [0, 0] },
  { category: "PE Lens", required: [11, 11], recommended: [4, 6], optional: [0, 0] },
];

function CellColor(filled, total) {
  if (total === 0) return "transparent";
  const pct = filled / total;
  if (pct >= 1) return "rgba(5,150,105,0.1)";
  if (pct >= 0.5) return "rgba(217,119,6,0.1)";
  return "rgba(107,114,128,0.1)";
}

function CellIcon(filled, total) {
  if (total === 0) return null;
  const pct = filled / total;
  if (pct >= 1) return <Check className="w-3.5 h-3.5 inline ml-1" style={{ color: "var(--meap-green)" }} />;
  if (pct >= 0.5) return <span className="inline-block w-2.5 h-2.5 rounded-full ml-1" style={{ backgroundColor: "var(--meap-amber)" }} />;
  return <span className="inline-block w-2.5 h-2.5 rounded-full ml-1 border" style={{ borderColor: "var(--meap-mute)" }} />;
}

const SAMPLE_ITEMS = [
  { item: "Company legal name", value: "Acme Diagnostics LLC", source: "Form", confidence: "—", confirmed: true },
  { item: "Revenue FY24", value: "32.1", source: "Document", confidence: "0.97", confirmed: true },
  { item: "EBITDA FY24 (Norm.)", value: "9.0", source: "Document", confidence: "0.96", confirmed: true },
  { item: "Total Addressable Market", value: "$1.2bn (UAE)", source: "AI Research", confidence: "0.88", confirmed: true },
  { item: "Sector CAGR", value: "8.4%", source: "AI Research", confidence: "0.91", confirmed: true },
  { item: "Comparable Trading Multiples", value: "9.2x–12.5x", source: "AI Research", confidence: "0.84", confirmed: true },
  { item: "Add-back ratio", value: "12%", source: "Document", confidence: "0.98", confirmed: true },
  { item: "Recurring Revenue %", value: "78%", source: "Form", confidence: "—", confirmed: true },
  { item: "Working Capital Cycle", value: "29 days CCC", source: "Form", confidence: "—", confirmed: true },
  { item: "Target IRR", value: "22-26%", source: "Form", confidence: "—", confirmed: true },
  { item: "MIP Pool", value: "12%", source: "AI Research", confidence: "0.86", confirmed: true },
  { item: "CEO Name", value: "Dr Faisal Al-Mansoori", source: "Form", confidence: "—", confirmed: true },
  { item: "Auditor", value: "KPMG", source: "Document", confidence: "0.99", confirmed: true },
  { item: "Net Debt FY24", value: "$4.2m", source: "Document", confidence: "0.94", confirmed: true },
  { item: "Headcount", value: "287", source: "Form", confidence: "—", confirmed: true },
];

export default function Consolidate() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="p-8 max-w-5xl">
      <h2 className="text-[22px] font-semibold mb-1" style={{ color: "var(--meap-navy)" }}>Data Consolidation & Gap Analysis</h2>
      <p className="text-sm mb-6" style={{ color: "var(--meap-mute)" }}>Review what's filled, what's missing, and where each value came from.</p>

      {/* Heatmap */}
      <div className="border rounded-lg overflow-hidden mb-6" style={{ borderColor: "var(--meap-rule)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: "var(--meap-shade)" }}>
              <th className="text-left px-4 py-2.5 font-semibold" style={{ color: "var(--meap-navy)" }}></th>
              <th className="text-center px-4 py-2.5 font-semibold" style={{ color: "var(--meap-navy)" }}>Required</th>
              <th className="text-center px-4 py-2.5 font-semibold" style={{ color: "var(--meap-navy)" }}>Recommended</th>
              <th className="text-center px-4 py-2.5 font-semibold" style={{ color: "var(--meap-navy)" }}>Optional</th>
            </tr>
          </thead>
          <tbody>
            {HEATMAP.map((row, i) => (
              <tr key={i} className="border-t" style={{ borderColor: "var(--meap-rule)" }}>
                <td className="px-4 py-2.5 font-medium">{row.category}</td>
                {[row.required, row.recommended, row.optional].map(([filled, total], ci) => (
                  <td key={ci} className="text-center px-4 py-2.5 font-tabular" style={{ backgroundColor: CellColor(filled, total) }}>
                    {total > 0 ? <>{filled}/{total}{CellIcon(filled, total)}</> : "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary banner */}
      <div className="border rounded-lg p-4 mb-6 flex items-start gap-3" style={{ borderColor: "var(--meap-green)", backgroundColor: "rgba(5,150,105,0.05)" }}>
        <Check className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--meap-green)" }} />
        <div>
          <p className="text-sm font-semibold" style={{ color: "var(--meap-ink)" }}>All required items confirmed. Ready to generate.</p>
          <p className="text-xs mt-1" style={{ color: "var(--meap-mute)" }}>92% complete · 41 of 45 recommended items confirmed · 4 optional items skipped (acceptable for Teaser scope)</p>
        </div>
      </div>

      {/* Generate CTA */}
      <Button
        className="w-full h-14 text-base text-white rounded-lg mb-6 flex items-center justify-center gap-2"
        style={{ backgroundColor: "var(--meap-navy)", backgroundImage: "linear-gradient(135deg, var(--meap-navy), #2a4a7f)" }}
        onClick={() => navigate(`/mandate/${id}/generate`)}
      >
        <Sparkles className="w-5 h-5" />
        Generate Teaser
      </Button>

      {/* Filterable table */}
      <div className="border rounded-lg overflow-hidden" style={{ borderColor: "var(--meap-rule)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: "var(--meap-shade)" }}>
              <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Item</th>
              <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Value</th>
              <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Source</th>
              <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Confidence</th>
              <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Confirmed</th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_ITEMS.map((item, i) => (
              <tr key={i} className="border-t" style={{ borderColor: "var(--meap-rule)" }}>
                <td className="px-3 py-2 text-xs">{item.item}</td>
                <td className="px-3 py-2 text-xs font-tabular font-medium">{item.value}</td>
                <td className="px-3 py-2">
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full" style={{
                    backgroundColor: item.source === "Form" ? "#f3f4f6" : item.source === "Document" ? "#dbeafe" : "#ede9fe",
                    color: item.source === "Form" ? "#6B7280" : item.source === "Document" ? "#2E75B6" : "#7c3aed",
                  }}>
                    {item.source}
                  </span>
                </td>
                <td className="px-3 py-2 text-xs font-tabular" style={{ color: "var(--meap-mute)" }}>{item.confidence}</td>
                <td className="px-3 py-2">
                  <Check className="w-3.5 h-3.5" style={{ color: "var(--meap-green)" }} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs mt-2" style={{ color: "var(--meap-blue)" }}>Show all 105 items</p>
    </div>
  );
}