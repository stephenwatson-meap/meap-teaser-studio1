import React from "react";

export default function SectionBand({ title }) {
  return (
    <div className="w-full py-2 px-8 my-6" style={{ backgroundColor: "var(--meap-navy)" }}>
      <p className="text-[11px] uppercase tracking-widest text-center text-white font-medium">{title}</p>
    </div>
  );
}