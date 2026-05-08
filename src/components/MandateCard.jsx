import React from "react";
import { useNavigate } from "react-router-dom";

const statusColors = {
  active: { dot: "var(--meap-green)", label: "Active" },
  generating: { dot: "var(--meap-amber)", label: "Generating" },
  signed_off: { dot: "var(--meap-mute)", label: "Signed off" },
};

const lensLabels = {
  PrivateEquity: "PE",
  VentureCapital: "VC",
  Strategic: "Strategic",
};

export default function MandateCard({ mandate }) {
  const navigate = useNavigate();
  const st = statusColors[mandate.status] || statusColors.active;

  return (
    <div
      onClick={() => navigate(`/mandate/${mandate.id}/intake`)}
      className="bg-white border rounded-lg p-4 cursor-pointer transition-all duration-100 hover:shadow-md"
      style={{ borderColor: "var(--meap-rule)" }}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: st.dot }} />
        <span className="text-xs" style={{ color: "var(--meap-mute)" }}>{st.label}</span>
      </div>

      <h3 className="text-lg font-semibold mb-1" style={{ color: "var(--meap-navy)" }}>
        {mandate.client}
      </h3>
      <p className="text-[13px] mb-3" style={{ color: "var(--meap-mute)" }}>
        {mandate.sector}
      </p>

      <div className="flex gap-1.5 mb-3 flex-wrap">
        {mandate.lenses.map(l => (
          <span
            key={l}
            className="text-[11px] px-2 py-0.5 border rounded"
            style={{ borderColor: "var(--meap-navy)", color: "var(--meap-navy)" }}
          >
            {lensLabels[l] || l}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 flex-1">
          <div className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: "var(--meap-rule)" }}>
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${mandate.progress}%`, backgroundColor: "var(--meap-green)" }}
            />
          </div>
          <span className="text-xs font-tabular" style={{ color: "var(--meap-mute)" }}>
            {mandate.progress}%
          </span>
        </div>
        <span className="text-xs ml-3" style={{ color: "var(--meap-mute)" }}>
          Last activity {mandate.lastActivity}
        </span>
      </div>
    </div>
  );
}