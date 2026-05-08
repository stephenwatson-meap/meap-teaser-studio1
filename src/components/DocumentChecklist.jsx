import React, { useState } from "react";
import { Check, Clock, AlertCircle, ChevronDown, ChevronUp } from "lucide-react";

const REQUIRED_DOCS = [
  {
    category: "Financial",
    items: [
      { id: "audited-financials", label: "Audited Financial Statements (last 3 years)", required: true },
      { id: "management-accounts", label: "Management Accounts (YTD current year)", required: true },
      { id: "financial-projections", label: "Financial Projections / Budget (3–5 year)", required: false },
      { id: "debt-schedule", label: "Debt Schedule & Facility Agreements", required: true },
    ],
  },
  {
    category: "Commercial",
    items: [
      { id: "customer-list", label: "Top Customer Concentration Analysis", required: true },
      { id: "supplier-list", label: "Key Supplier Contracts", required: false },
      { id: "pipeline", label: "Sales Pipeline / Backlog Report", required: false },
    ],
  },
  {
    category: "Legal & Corporate",
    items: [
      { id: "moa", label: "Memorandum & Articles of Association", required: true },
      { id: "cap-table", label: "Cap Table & Shareholder Register", required: true },
      { id: "material-contracts", label: "Material Contracts & Agreements", required: false },
      { id: "litigation", label: "Litigation / Regulatory Correspondence", required: false },
    ],
  },
  {
    category: "Operational",
    items: [
      { id: "org-chart", label: "Organisation Chart & Key Personnel CVs", required: true },
      { id: "ip", label: "IP / Technology Asset Register", required: false },
    ],
  },
];

const STATUS_CONFIG = {
  uploaded:  { label: "Uploaded",  icon: Check,         color: "var(--meap-green)",  bg: "rgba(5,150,105,0.08)" },
  pending:   { label: "Pending",   icon: Clock,         color: "var(--meap-amber)",  bg: "rgba(217,119,6,0.08)" },
  missing:   { label: "Missing",   icon: AlertCircle,   color: "var(--meap-red)",    bg: "rgba(220,38,38,0.08)" },
};

const INITIAL_STATUSES = {
  "audited-financials":  "uploaded",
  "management-accounts": "uploaded",
  "moa":                 "uploaded",
  "customer-list":       "uploaded",
  "financial-projections": "pending",
  "debt-schedule":       "missing",
  "supplier-list":       "pending",
  "pipeline":            "missing",
  "cap-table":           "missing",
  "material-contracts":  "pending",
  "litigation":          "missing",
  "org-chart":           "missing",
  "ip":                  "missing",
};

export default function DocumentChecklist() {
  const [statuses, setStatuses] = useState(INITIAL_STATUSES);
  const [collapsed, setCollapsed] = useState({});

  const cycleStatus = (id) => {
    const order = ["missing", "pending", "uploaded"];
    setStatuses(prev => {
      const current = prev[id] || "missing";
      const next = order[(order.indexOf(current) + 1) % order.length];
      return { ...prev, [id]: next };
    });
  };

  const toggleCategory = (cat) => {
    setCollapsed(prev => ({ ...prev, [cat]: !prev[cat] }));
  };

  const allItems = REQUIRED_DOCS.flatMap(c => c.items);
  const uploadedCount = allItems.filter(i => statuses[i.id] === "uploaded").length;
  const requiredItems = allItems.filter(i => i.required);
  const requiredDone = requiredItems.filter(i => statuses[i.id] === "uploaded").length;

  return (
    <div className="bg-white border rounded-lg" style={{ borderColor: "var(--meap-rule)" }}>
      {/* Header */}
      <div className="px-5 py-4 border-b" style={{ borderColor: "var(--meap-rule)" }}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold" style={{ color: "var(--meap-navy)" }}>Document Checklist</h3>
          <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{
            backgroundColor: requiredDone === requiredItems.length ? "rgba(5,150,105,0.1)" : "rgba(217,119,6,0.1)",
            color: requiredDone === requiredItems.length ? "var(--meap-green)" : "var(--meap-amber)"
          }}>
            {requiredDone}/{requiredItems.length} required
          </span>
        </div>
        {/* Progress bar */}
        <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: "var(--meap-rule)" }}>
          <div
            className="h-1.5 rounded-full transition-all duration-300"
            style={{
              width: `${(uploadedCount / allItems.length) * 100}%`,
              backgroundColor: uploadedCount === allItems.length ? "var(--meap-green)" : "var(--meap-blue)"
            }}
          />
        </div>
        <p className="text-xs mt-1.5" style={{ color: "var(--meap-mute)" }}>
          {uploadedCount} of {allItems.length} documents uploaded · click a status badge to update
        </p>
      </div>

      {/* Categories */}
      <div className="divide-y" style={{ borderColor: "var(--meap-rule)" }}>
        {REQUIRED_DOCS.map((cat) => {
          const isCollapsed = collapsed[cat.category];
          const catUploaded = cat.items.filter(i => statuses[i.id] === "uploaded").length;
          return (
            <div key={cat.category}>
              <button
                className="w-full flex items-center justify-between px-5 py-3 text-left hover:bg-gray-50 transition-colors"
                onClick={() => toggleCategory(cat.category)}
              >
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--meap-navy)" }}>
                  {cat.category}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs" style={{ color: "var(--meap-mute)" }}>{catUploaded}/{cat.items.length}</span>
                  {isCollapsed ? <ChevronDown className="w-3.5 h-3.5" style={{ color: "var(--meap-mute)" }} /> : <ChevronUp className="w-3.5 h-3.5" style={{ color: "var(--meap-mute)" }} />}
                </div>
              </button>
              {!isCollapsed && (
                <div className="px-5 pb-3 space-y-2">
                  {cat.items.map((item) => {
                    const status = statuses[item.id] || "missing";
                    const cfg = STATUS_CONFIG[status];
                    const Icon = cfg.icon;
                    return (
                      <div key={item.id} className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          {item.required && (
                            <span className="shrink-0 text-[10px] font-bold px-1 rounded" style={{ backgroundColor: "var(--meap-shade)", color: "var(--meap-navy)" }}>REQ</span>
                          )}
                          <span className="text-xs truncate" style={{ color: "var(--meap-ink)" }}>{item.label}</span>
                        </div>
                        <button
                          onClick={() => cycleStatus(item.id)}
                          className="shrink-0 flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium transition-opacity hover:opacity-75"
                          style={{ backgroundColor: cfg.bg, color: cfg.color }}
                          title="Click to cycle status"
                        >
                          <Icon className="w-3 h-3" />
                          {cfg.label}
                        </button>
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