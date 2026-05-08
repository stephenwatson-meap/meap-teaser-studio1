import React from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { FileText, Paperclip, Search, LayoutGrid, Sparkles, Edit3, Download, Clock, Check, LayoutDashboard } from "lucide-react";

const NAV_ITEMS = [
  { key: "intake", label: "Intake", icon: FileText, path: "intake" },
  { key: "documents", label: "Documents", icon: Paperclip, path: "documents" },
  { key: "research", label: "AI Research", icon: Search, path: "research" },
  { key: "consolidate", label: "Consolidate", icon: LayoutGrid, path: "consolidate" },
  { key: "generate", label: "Generate", icon: Sparkles, path: "generate", glow: true },
  { key: "editor", label: "Editor", icon: Edit3, path: "editor", needsDraft: true },
  { key: "export", label: "Export", icon: Download, path: "export", needsDraft: true },
  { key: "divider" },
  { key: "history", label: "History", icon: Clock, path: "history" },
];

export default function MandateRail({ mandate }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const currentPath = location.pathname.split("/").pop();

  const completed = mandate?.completedSteps || [];
  const draftExists = mandate?.draftGenerated || false;

  return (
    <nav className="w-60 shrink-0 border-r bg-white flex flex-col py-4 no-print" style={{ borderColor: "var(--meap-rule)" }}>
      <button
        onClick={() => navigate("/dashboard")}
        className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded text-left text-sm transition-colors mb-1"
        style={{ color: "var(--meap-mute)" }}
      >
        <LayoutDashboard className="w-4 h-4" />
        <span>Dashboard</span>
      </button>
      <div className="mx-4 mb-2 border-t" style={{ borderColor: "var(--meap-rule)" }} />
      {NAV_ITEMS.map(item => {
        if (item.key === "divider") {
          return <div key="divider" className="my-2 mx-4 border-t" style={{ borderColor: "var(--meap-rule)" }} />;
        }

        const Icon = item.icon;
        const isActive = currentPath === item.path;
        const isCompleted = completed.includes(item.key);
        const isDisabled = item.needsDraft && !draftExists;

        return (
          <button
            key={item.key}
            onClick={() => !isDisabled && navigate(`/mandate/${id}/${item.path}`)}
            className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded text-left text-sm transition-colors relative"
            style={{
              backgroundColor: isActive ? "rgba(31,56,100,0.06)" : "transparent",
              color: isDisabled ? "var(--meap-mute)" : isActive ? "var(--meap-navy)" : "var(--meap-ink)",
              opacity: isDisabled ? 0.5 : 1,
              borderLeft: isActive ? "3px solid var(--meap-navy)" : "3px solid transparent",
              cursor: isDisabled ? "not-allowed" : "pointer",
            }}
          >
            <Icon className="w-4 h-4" />
            <span className="flex-1">{item.label}</span>
            {isCompleted && (
              <Check className="w-3.5 h-3.5" style={{ color: "var(--meap-green)" }} />
            )}
            {item.glow && !isDisabled && completed.includes("consolidate") && !isActive && (
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "var(--meap-navy)" }} />
            )}
          </button>
        );
      })}
    </nav>
  );
}