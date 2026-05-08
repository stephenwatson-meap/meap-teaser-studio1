import React from "react";

export default function CoverBand({ data }) {
  return (
    <div>
      <div className="w-full py-5 px-8" style={{ backgroundColor: "var(--meap-navy)" }}>
        <p className="text-xs uppercase tracking-widest text-white/70 mb-1">{data.lensLabel}</p>
        <p className="text-xl font-bold text-white mb-1">{data.client}</p>
        <p className="text-xs text-white/70">{data.details}</p>
      </div>
      <div className="h-1.5" style={{ background: "repeating-linear-gradient(90deg, var(--meap-amber), var(--meap-amber) 4px, var(--meap-red) 4px, var(--meap-red) 8px)" }} />
      <p className="text-center text-[11px] uppercase tracking-widest py-2" style={{ color: "var(--meap-mute)" }}>
        STRICTLY CONFIDENTIAL — DRAFT
      </p>
    </div>
  );
}