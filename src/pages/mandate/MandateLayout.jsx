import React from "react";
import { Outlet, useParams } from "react-router-dom";
import TopBar from "../../components/TopBar";
import MandateRail from "../../components/MandateRail";
import { getMandate } from "../../lib/data/sampleMandates";

export default function MandateLayout() {
  const { id } = useParams();
  const mandate = getMandate(id);

  if (!mandate) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "var(--meap-paper)" }}>
        <TopBar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <p className="text-lg" style={{ color: "var(--meap-mute)" }}>Mandate not found.</p>
        </div>
      </div>
    );
  }

  const lensChips = mandate.lenses.map(l => l === "PrivateEquity" ? "PE" : l === "VentureCapital" ? "VC" : l);
  const headerStr = `${mandate.client}  ·  ${mandate.sector}  ·  The Ask: ${mandate.ask}`;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--meap-paper)" }}>
      <TopBar
        mandateHeader={
          <div className="flex items-center gap-3">
            <span className="text-sm" style={{ color: "var(--meap-ink)" }}>{headerStr}</span>
            {lensChips.map(l => (
              <span key={l} className="text-[10px] px-1.5 py-0.5 border rounded" style={{ borderColor: "var(--meap-navy)", color: "var(--meap-navy)" }}>
                {l}
              </span>
            ))}
            <span className="text-xs font-tabular" style={{ color: "var(--meap-mute)" }}>
              {mandate.progress}% complete
            </span>
          </div>
        }
      />
      <div className="flex flex-1 overflow-hidden">
        <MandateRail mandate={mandate} />
        <main className="flex-1 overflow-y-auto" style={{ backgroundColor: "var(--meap-paper)" }}>
          <Outlet context={{ mandate }} />
        </main>
      </div>
    </div>
  );
}