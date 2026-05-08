import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check } from "lucide-react";

const CATEGORIES = [
  { key: "cover", label: "Cover & Identity", done: true },
  { key: "company", label: "Company", done: true },
  { key: "products", label: "Products & Customers", done: true },
  { key: "market", label: "Market", done: true },
  { key: "financials", label: "People & Financials", done: true },
  { key: "pelens", label: "Private Equity Lens", done: true },
];

const MGMT_TEAM = [
  { name: "Dr Faisal Al-Mansoori", title: "CEO & Founder", years: "14 years", prior: "Founder; ex-Cleveland Clinic Abu Dhabi (Radiologist)" },
  { name: "Mariam Khoury", title: "CFO", years: "6 years", prior: "ex-PwC Audit (Manager); ACA qualified" },
  { name: "Rajiv Menon", title: "COO", years: "4 years", prior: "ex-Sheikh Khalifa Medical City; Operations" },
  { name: "Dr Elena Petrova", title: "Chief Medical Off.", years: "8 years", prior: "Radiologist; 12 years in regional diagnostics" },
];

const FINANCIALS = {
  headers: ["USD m", "FY22A", "FY23A", "FY24A", "FY25F", "FY26F", "FY27F"],
  rows: [
    { label: "Revenue", values: ["24.5", "28.3", "32.1", "37.8", "44.5", "52.4"] },
    { label: "Growth %", values: ["—", "16%", "13%", "18%", "18%", "18%"] },
    { label: "Gross Margin %", values: ["62%", "63%", "64%", "65%", "66%", "67%"] },
    { label: "EBITDA (Norm.)", values: ["6.1", "7.6", "9.0", "11.3", "14.2", "18.0"], bold: true },
    { label: "EBITDA Margin %", values: ["25%", "27%", "28%", "30%", "32%", "34%"], bold: true },
    { label: "Free Cash Flow", values: ["4.5", "5.8", "7.4", "9.3", "11.7", "14.8"] },
    { label: "FCF Conversion %", values: ["74%", "76%", "82%", "82%", "82%", "82%"] },
    { label: "Capex (% rev)", values: ["8%", "7%", "6%", "6%", "6%", "6%"] },
  ]
};

const EBITDA_BRIDGE = [
  { label: "Reported EBITDA FY24A:", value: "$7.8m" },
  { label: "+ Owner-related compensation adj.:", value: "+$0.5m" },
  { label: "+ One-off transaction costs:", value: "+$0.4m" },
  { label: "+ Run-rate adjustment (new clinic):", value: "+$0.3m" },
  { label: "= Adjusted EBITDA FY24A:", value: "$9.0m", bold: true },
];

const WORKING_CAPITAL = [
  { label: "DSO", value: "52 days" },
  { label: "DIO", value: "18 days" },
  { label: "DPO", value: "41 days" },
  { label: "CCC", value: "29 days" },
];

function ProvenancePill({ type, text }) {
  const colors = {
    form: { bg: "#f3f4f6", text: "#6B7280", icon: "📝" },
    document: { bg: "#dbeafe", text: "#2E75B6", icon: "📎" },
    ai: { bg: "#ede9fe", text: "#7c3aed", icon: "🔍" },
  };
  const c = colors[type] || colors.form;
  return (
    <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full ml-2 cursor-pointer" style={{ backgroundColor: c.bg, color: c.text }}>
      {c.icon} {text}
    </span>
  );
}

export default function Intake() {
  const { mandate } = useOutletContext();
  const [activeCategory, setActiveCategory] = useState("financials");

  const smartHint = {
    title: "Why this matters for Private Equity investors",
    body: "PE buyers will scrutinise EBITDA quality first. Make sure your normalisation bridge is conservative — high add-back ratios (>30%) are a red flag for Quality of Earnings diligence.",
    sources: "S&P Capital IQ · Bloomberg · Quality of Earnings provider (Big-4 / A&M / Kroll)",
  };

  return (
    <div className="flex h-full">
      {/* Left sub-nav */}
      <div className="w-[200px] shrink-0 border-r py-4 px-3" style={{ borderColor: "var(--meap-rule)" }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className="flex items-center gap-2 w-full text-left text-sm px-3 py-2 rounded transition-colors mb-0.5"
            style={{
              backgroundColor: activeCategory === cat.key ? "rgba(31,56,100,0.06)" : "transparent",
              color: activeCategory === cat.key ? "var(--meap-navy)" : "var(--meap-ink)",
            }}
          >
            <span className="flex-1">{cat.label}</span>
            {cat.done && <Check className="w-3.5 h-3.5" style={{ color: "var(--meap-green)" }} />}
          </button>
        ))}
      </div>

      {/* Centre form */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-3xl">
          <h2 className="text-[22px] font-semibold mb-6" style={{ color: "var(--meap-navy)" }}>
            People & Financial Performance
          </h2>

          {/* Management Team */}
          <div className="mb-8">
            <h3 className="text-base font-semibold mb-3" style={{ color: "var(--meap-navy)" }}>Management team</h3>
            <div className="border rounded overflow-hidden" style={{ borderColor: "var(--meap-rule)" }}>
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ backgroundColor: "var(--meap-shade)" }}>
                    <th className="text-left px-3 py-2 font-semibold" style={{ color: "var(--meap-navy)" }}>Name</th>
                    <th className="text-left px-3 py-2 font-semibold" style={{ color: "var(--meap-navy)" }}>Title</th>
                    <th className="text-left px-3 py-2 font-semibold" style={{ color: "var(--meap-navy)" }}>Years in role</th>
                    <th className="text-left px-3 py-2 font-semibold" style={{ color: "var(--meap-navy)" }}>Prior experience</th>
                  </tr>
                </thead>
                <tbody>
                  {MGMT_TEAM.map((p, i) => (
                    <tr key={i} className="border-t" style={{ borderColor: "var(--meap-rule)" }}>
                      <td className="px-3 py-2">{p.name}<ProvenancePill type="form" text="Form" /></td>
                      <td className="px-3 py-2">{p.title}</td>
                      <td className="px-3 py-2">{p.years}</td>
                      <td className="px-3 py-2">{p.prior}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Financial Table */}
          <div className="mb-8">
            <h3 className="text-base font-semibold mb-3" style={{ color: "var(--meap-navy)" }}>3-Year audited historical financials + 3-Year forecast</h3>
            <div className="border rounded overflow-x-auto" style={{ borderColor: "var(--meap-rule)" }}>
              <table className="w-full text-sm font-tabular">
                <thead>
                  <tr style={{ backgroundColor: "var(--meap-shade)" }}>
                    {FINANCIALS.headers.map((h, i) => (
                      <th key={i} className="px-3 py-2 text-left font-semibold" style={{ color: "var(--meap-navy)" }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {FINANCIALS.rows.map((row, ri) => (
                    <tr key={ri} className="border-t" style={{ borderColor: "var(--meap-rule)", fontWeight: row.bold ? 700 : 400 }}>
                      <td className="px-3 py-2">{row.label}</td>
                      {row.values.map((v, vi) => (
                        <td key={vi} className="px-3 py-2">
                          <Input
                            defaultValue={v}
                            className="h-7 px-2 text-sm bg-white border rounded font-tabular w-20"
                            style={{ borderColor: "var(--meap-rule)" }}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* EBITDA Bridge */}
          <div className="mb-8">
            <h3 className="text-base font-semibold mb-3" style={{ color: "var(--meap-navy)" }}>EBITDA normalisation bridge</h3>
            <div className="border rounded p-4 space-y-2" style={{ borderColor: "var(--meap-rule)", backgroundColor: "white" }}>
              {EBITDA_BRIDGE.map((item, i) => (
                <div key={i} className="flex justify-between text-sm" style={{ fontWeight: item.bold ? 700 : 400 }}>
                  <span>{item.label}<ProvenancePill type="document" text="Audited Accounts FY24.pdf · p.4" /></span>
                  <span className="font-tabular">{item.value}</span>
                </div>
              ))}
              <div className="pt-2 mt-2 border-t text-sm" style={{ borderColor: "var(--meap-rule)", color: "var(--meap-mute)" }}>
                Add-back ratio: 12% (sponsor-friendly; Big-4 audited)
              </div>
            </div>
          </div>

          {/* Working Capital */}
          <div className="mb-8">
            <h3 className="text-base font-semibold mb-3" style={{ color: "var(--meap-navy)" }}>Working capital</h3>
            <div className="flex gap-6">
              {WORKING_CAPITAL.map((item, i) => (
                <div key={i} className="border rounded px-4 py-3 bg-white" style={{ borderColor: "var(--meap-rule)" }}>
                  <div className="text-xs mb-1" style={{ color: "var(--meap-mute)" }}>{item.label}</div>
                  <div className="text-lg font-semibold font-tabular" style={{ color: "var(--meap-navy)" }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Smart Hints panel */}
      <div className="w-[280px] shrink-0 border-l p-4" style={{ borderColor: "var(--meap-rule)", backgroundColor: "white" }}>
        <h4 className="text-xs uppercase tracking-widest font-semibold mb-4" style={{ color: "var(--meap-mute)" }}>
          Smart Hint
        </h4>
        <div className="border-l-2 pl-3" style={{ borderColor: "var(--meap-navy)" }}>
          <p className="text-sm font-semibold mb-2" style={{ color: "var(--meap-ink)" }}>{smartHint.title}</p>
          <p className="text-xs leading-relaxed mb-3" style={{ color: "var(--meap-mute)" }}>{smartHint.body}</p>
          <p className="text-xs" style={{ color: "var(--meap-mute)" }}>
            <span className="font-semibold">External sources to consider:</span> {smartHint.sources}
          </p>
        </div>
        <div className="mt-4 space-y-2">
          <button className="flex items-center gap-2 text-xs w-full text-left py-1.5" style={{ color: "var(--meap-blue)" }}>
            📎 Have a QoE document? Upload here →
          </button>
          <button className="flex items-center gap-2 text-xs w-full text-left py-1.5" style={{ color: "var(--meap-blue)" }}>
            🔍 Don't have this? Ask AI →
          </button>
        </div>
      </div>
    </div>
  );
}