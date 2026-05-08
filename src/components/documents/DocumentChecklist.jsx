import React, { useState } from "react";
import { Check, Circle, AlertCircle, ChevronDown, ChevronUp } from "lucide-react";

const REQUIRED_DOCS = [
  {
    category: "Financial",
    items: [
      { id: "audited-fs", label: "Audited Financial Statements (3 years)", required: true },
      { id: "mgmt-accounts", label: "Management Accounts (YTD)", required: true },
      { id: "budget-forecast", label: "Budget / Forecast", required: false },
      { id: "capex-schedule", label: "CapEx Schedule", required: false },
    ],
  },
  {
    category: "Legal & Corporate",
    items: [
      { id: "moa", label: "Memorandum & Articles of Association", required: true },
      { id: "cap-table", label: "Cap Table / Shareholder Register", required: true },
      { id: "material-contracts", label: "Material Contracts", required: false },
      { id: "litigation", label: "Litigation Summary", required: false },
    ],
  },
  {
    category: "Commercial",
    items: [
      { id: "customer-concentration", label: "Top 10 Customer Concentration", required: true },
      { id: "pipeline", label: "Sales Pipeline", required: false },
      { id: "pricing", label: "Pricing Schedule", required: false },
    ],
  },
  {
    category: "People & Org",
    items: [
      { id: "org-chart", label: "Organisation Chart", required: false },
      { id: "mgmt-bios", label: "Management CVs / Bios", required: true },
      { id: "emp-contracts", label: "Key Employee Contracts", required: false },
    ],
  },
];

// Pre-mark some as uploaded to match existing docs
const DEFAULT_UPLOADED = new Set(["audited-fs", "mgmt-accounts", "moa", "customer-concentration"]);

function statusIcon(uploaded, required) {
  if (uploaded) return <Check className="w-4 h-4 shrink-0" style={{ color: "var(--meap-green)" }} />;
  if (required) return <AlertCircle className="w-4 h-4 shrink-0" style={{ color: "var(--meap-amber)" }} />;
  return <Circle className="w-4 h-4 shrink-0" style={{ color: "var(--meap-rule)" }} />;
}

export default function DocumentChecklist() {
  const [uploaded, setUploaded] = useState(DEFAULT_UPLOADED);
  const [collapsed, setCollapsed] = useState({});

  const toggleItem = (id) => {
    setUploaded(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleCategory = (cat) => {
    setCollapsed(prev => ({ ...prev, [cat]: !prev[cat] }));
  };

  const allItems = REQUIRED_DOCS.flatMap(c => c.items);
  const uploadedCount = allItems.filter(i => uploaded.has(i.id)).length;
  const requiredItems = allItems.filter(i => i.required);
  const missingRequired = requiredItems.filter(i => !uploaded.has(i.id)).length;

  const pct = Math.round((uploadedCount / allItems.length) * 100);

  return (
    <div className="bg-white border rounded-lg overflow-hidden" style={{ borderColor: "var(--meap-rule)" }}>
      {/* Header */}
      <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: "var(--meap-rule)", backgroundColor: "var(--meap-shade)" }}>
        <div>
          <h3 className="text-sm font-semibold" style={{ color: "var(--meap-navy)" }}>Required Document Checklist</h3>
          <p className="text-xs mt-0.5" style={{ color: "var(--meap-mute)" }}>
            {uploadedCount}/{allItems.length} uploaded
            {missingRequired > 0 && (
              <span className="ml-2" style={{ color: "var(--meap-amber)" }}>· {missingRequired} required still missing</span>
            )}
          </p>
        </div>
        {/* Progress bar */}
        <div className="flex items-center gap-2">
          <div className="w-24 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "var(--meap-rule)" }}>
            <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: pct === 100 ? "var(--meap-green)" : "var(--meap-blue)" }} />
          </div>
          <span className="text-xs font-tabular" style={{ color: "var(--meap-navy)" }}>{pct}%</span>
        </div>
      </div>

      {/* Categories */}
      <div className="divide-y" style={{ divideColor: "var(--meap-rule)" }}>
        {REQUIRED_DOCS.map((cat) => {
          const isCollapsed = collapsed[cat.category];
          const catUploaded = cat.items.filter(i => uploaded.has(i.id)).length;
          return (
            <div key={cat.category}>
              <button
                className="w-full flex items-center justify-between px-4 py-2 text-left hover:bg-gray-50 transition-colors"
                onClick={() => toggleCategory(cat.category)}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--meap-navy)" }}>{cat.category}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded-full font-tabular" style={{ backgroundColor: catUploaded === cat.items.length ? "rgba(5,150,105,0.1)" : "rgba(91,155,213,0.1)", color: catUploaded === cat.items.length ? "var(--meap-green)" : "var(--meap-blue)" }}>
                    {catUploaded}/{cat.items.length}
                  </span>
                </div>
                {isCollapsed ? <ChevronDown className="w-3.5 h-3.5" style={{ color: "var(--meap-mute)" }} /> : <ChevronUp className="w-3.5 h-3.5" style={{ color: "var(--meap-mute)" }} />}
              </button>

              {!isCollapsed && (
                <div className="pb-2">
                  {cat.items.map((item) => {
                    const isUploaded = uploaded.has(item.id);
                    return (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 px-4 py-1.5 cursor-pointer hover:bg-gray-50 group"
                        onClick={() => toggleItem(item.id)}
                      >
                        {statusIcon(isUploaded, item.required)}
                        <span className="text-xs flex-1" style={{ color: isUploaded ? "var(--meap-mute)" : "var(--meap-ink)", textDecoration: isUploaded ? "line-through" : "none" }}>
                          {item.label}
                        </span>
                        {item.required && !isUploaded && (
                          <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--meap-amber)" }}>Required</span>
                        )}
                        {!isUploaded && (
                          <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--meap-blue)" }}>Mark as uploaded</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}