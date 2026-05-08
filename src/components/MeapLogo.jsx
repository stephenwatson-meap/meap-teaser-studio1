import React from "react";

export default function MeapLogo({ size = "md", className = "" }) {
  const sizes = {
    sm: { text: "text-lg", sub: "text-[8px]", spacing: "tracking-[0.05em]" },
    md: { text: "text-2xl", sub: "text-[10px]", spacing: "tracking-[0.05em]" },
    lg: { text: "text-5xl", sub: "text-[10px]", spacing: "tracking-[0.05em]" },
  };
  const s = sizes[size] || sizes.md;

  return (
    <div className={`flex flex-col items-start ${className}`}>
      <span className={`${s.text} font-bold ${s.spacing} text-meap-navy`} style={{ letterSpacing: "0.05em" }}>
        MEAP
      </span>
      <span className={`${s.sub} uppercase text-meap-mute tracking-widest`}>
        Middle East Advisory Partners
      </span>
    </div>
  );
}