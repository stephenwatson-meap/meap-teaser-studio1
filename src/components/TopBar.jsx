import React from "react";
import MeapLogo from "./MeapLogo";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/AuthContext";
import { base44 } from "@/api/base44Client";

export default function TopBar({ mandateHeader = null }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const displayName = user?.full_name || "User";
  const initials = displayName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="h-16 bg-white border-b flex items-center justify-between px-6 shrink-0 no-print" style={{ borderColor: "var(--meap-rule)" }}>
      <div className="flex items-center gap-6">
        <div className="cursor-pointer" onClick={() => navigate("/dashboard")}>
          <MeapLogo size="sm" />
        </div>
        {mandateHeader && (
          <div className="text-sm" style={{ color: "var(--meap-mute)" }}>
            {mandateHeader}
          </div>
        )}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm" style={{ color: "var(--meap-ink)" }}>
          {displayName} · {user?.role === "admin" ? "Admin" : "Mandate Lead"}
        </span>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold cursor-pointer"
          style={{ backgroundColor: "var(--meap-navy)" }}
          onClick={() => base44.auth.logout("/")}
          title="Sign out"
        >
          {initials}
        </div>
      </div>
    </div>
  );
}