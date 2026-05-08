import React from "react";
import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from "recharts";
import { FileText, CheckCircle2, Clock, AlertCircle, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const TOTAL_DOCS = 13; // Total items in DocumentChecklist

const STEP_ORDER = ["intake", "documents", "research", "consolidate", "generate", "editor", "export"];

function getStepProgress(completedSteps = [], draftGenerated = false) {
  let count = completedSteps.filter(s => STEP_ORDER.includes(s)).length;
  if (draftGenerated && !completedSteps.includes("generate")) count += 1;
  return Math.round((count / STEP_ORDER.length) * 100);
}

function MandateProgressBar({ mandate, onClick }) {
  const progress = mandate.progress ?? getStepProgress(mandate.completed_steps, mandate.draft_generated);
  const completedSteps = mandate.completed_steps || [];
  const missingDocs = TOTAL_DOCS - Math.min(completedSteps.includes("documents") ? TOTAL_DOCS : Math.round(TOTAL_DOCS * progress / 100), TOTAL_DOCS);

  const statusColor = progress >= 80 ? "var(--meap-green)" : progress >= 40 ? "var(--meap-blue)" : "var(--meap-amber)";

  return (
    <div
      className="bg-white border rounded-lg px-4 py-3 cursor-pointer hover:shadow-sm transition-shadow"
      style={{ borderColor: "var(--meap-rule)" }}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-sm font-semibold" style={{ color: "var(--meap-navy)" }}>{mandate.client}</p>
          <p className="text-xs" style={{ color: "var(--meap-mute)" }}>{mandate.sector}</p>
        </div>
        <div className="text-right">
          <span className="text-lg font-bold font-tabular" style={{ color: statusColor }}>{progress}%</span>
          <p className="text-[10px]" style={{ color: "var(--meap-mute)" }}>complete</p>
        </div>
      </div>

      {/* Step progress pills */}
      <div className="flex gap-1 mb-2">
        {STEP_ORDER.map(step => {
          const done = (mandate.completed_steps || []).includes(step) || (step === "generate" && mandate.draft_generated);
          return (
            <div
              key={step}
              className="flex-1 h-1.5 rounded-full"
              style={{ backgroundColor: done ? statusColor : "var(--meap-rule)" }}
              title={step}
            />
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[11px]" style={{ color: "var(--meap-mute)" }}>
        <span>{(mandate.completed_steps || []).length} of {STEP_ORDER.length} steps done</span>
        {missingDocs > 0 && (
          <span className="flex items-center gap-1" style={{ color: "var(--meap-amber)" }}>
            <AlertCircle className="w-3 h-3" /> {missingDocs} docs pending
          </span>
        )}
      </div>
    </div>
  );
}

export default function DashboardSummary({ mandates = [] }) {
  const navigate = useNavigate();

  const active = mandates.filter(m => m.status === "active");
  const signedOff = mandates.filter(m => m.status === "signed_off");
  const avgProgress = active.length
    ? Math.round(active.reduce((s, m) => s + (m.progress || 0), 0) / active.length)
    : 0;
  const needsAttention = active.filter(m => (m.progress || 0) < 40);

  const donutData = [
    { name: "Active", value: active.length, fill: "var(--meap-blue)" },
    { name: "Signed Off", value: signedOff.length, fill: "var(--meap-green)" },
    { name: "Other", value: mandates.length - active.length - signedOff.length, fill: "var(--meap-rule)" },
  ].filter(d => d.value > 0);

  // Stat cards
  const stats = [
    { label: "Active Mandates", value: active.length, icon: FileText, color: "var(--meap-blue)" },
    { label: "Avg. Progress", value: `${avgProgress}%`, icon: TrendingUp, color: "var(--meap-green)" },
    { label: "Needs Attention", value: needsAttention.length, icon: AlertCircle, color: "var(--meap-amber)" },
    { label: "Signed Off", value: signedOff.length, icon: CheckCircle2, color: "var(--meap-navy)" },
  ];

  if (mandates.length === 0) return null;

  return (
    <div className="mb-8">
      {/* Stat row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {stats.map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white border rounded-lg px-4 py-3 flex items-center gap-3" style={{ borderColor: "var(--meap-rule)" }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${s.color}18` }}>
                <Icon className="w-4 h-4" style={{ color: s.color }} />
              </div>
              <div>
                <p className="text-xl font-bold font-tabular leading-none mb-0.5" style={{ color: "var(--meap-navy)" }}>{s.value}</p>
                <p className="text-[11px]" style={{ color: "var(--meap-mute)" }}>{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress list + mini chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Active mandate progress */}
        <div className="lg:col-span-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--meap-mute)" }}>
            Active Mandate Progress
          </h3>
          <div className="space-y-2">
            {active.length === 0 ? (
              <p className="text-sm" style={{ color: "var(--meap-mute)" }}>No active mandates.</p>
            ) : (
              active.map(m => (
                <MandateProgressBar
                  key={m.id}
                  mandate={m}
                  onClick={() => navigate(`/mandate/${m.id}/intake`)}
                />
              ))
            )}
          </div>
        </div>

        {/* Donut chart */}
        <div className="bg-white border rounded-lg p-4 flex flex-col items-center justify-center" style={{ borderColor: "var(--meap-rule)" }}>
          <h3 className="text-xs font-semibold uppercase tracking-wider mb-2 self-start" style={{ color: "var(--meap-mute)" }}>
            Portfolio Overview
          </h3>
          <div className="w-full h-40">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="50%"
                outerRadius="90%"
                data={donutData}
                startAngle={90}
                endAngle={-270}
              >
                <RadialBar dataKey="value" cornerRadius={4} />
                <Tooltip
                  formatter={(value, name) => [value, name]}
                  contentStyle={{ fontSize: 11, borderColor: "var(--meap-rule)" }}
                />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-1 w-full mt-1">
            {donutData.map(d => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.fill }} />
                  <span style={{ color: "var(--meap-mute)" }}>{d.name}</span>
                </div>
                <span className="font-tabular font-semibold" style={{ color: "var(--meap-navy)" }}>{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}