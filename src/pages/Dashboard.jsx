import React, { useState } from "react";
import TopBar from "../components/TopBar";
import MandateCard from "../components/MandateCard";
import DashboardSummary from "../components/dashboard/DashboardSummary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useMandates } from "../hooks/useMandates";

const STATUS_FILTERS = ["All", "Active", "Generating", "Signed off", "Archived"];
const STAGE_FILTERS = ["All stages", "Intake", "Documents", "Research", "Consolidate", "Generate", "Editor", "Export"];

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeStage, setActiveStage] = useState("All stages");
  const [search, setSearch] = useState("");
  const { data: mandates, isLoading } = useMandates();

  const filtered = (mandates || []).filter(m => {
    if (activeFilter !== "All") {
      const filterKey = activeFilter.toLowerCase().replace(" ", "_");
      if (m.status !== filterKey) return false;
    }
    if (activeStage !== "All stages") {
      const stageKey = activeStage.toLowerCase();
      const lastStep = (m.completed_steps || []).slice(-1)[0] || "intake";
      if (lastStep !== stageKey) return false;
    }
    if (search && !m.client?.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--meap-paper)" }}>
      <TopBar />
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-[28px] font-semibold" style={{ color: "var(--meap-navy)" }}>
            Mandates
          </h1>
          <Button
            className="text-white rounded"
            style={{ backgroundColor: "var(--meap-navy)" }}
            onClick={() => navigate("/mandate/new")}
          >
            <Plus className="w-4 h-4 mr-2" />
            New Mandate
          </Button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--meap-mute)" }} />
            <Input
              placeholder="Search mandates…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-10 bg-white rounded-md"
              style={{ borderColor: "var(--meap-rule)" }}
            />
          </div>
          <div className="flex gap-1 flex-wrap">
            {STATUS_FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-3 py-1.5 text-sm rounded transition-colors"
                style={{
                  backgroundColor: activeFilter === f ? "var(--meap-navy)" : "transparent",
                  color: activeFilter === f ? "white" : "var(--meap-mute)",
                  border: activeFilter === f ? "none" : "1px solid var(--meap-rule)",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <span className="text-xs font-medium" style={{ color: "var(--meap-mute)" }}>Stage:</span>
          <div className="flex gap-1 flex-wrap">
            {STAGE_FILTERS.map(s => (
              <button
                key={s}
                onClick={() => setActiveStage(s)}
                className="px-3 py-1.5 text-sm rounded transition-colors"
                style={{
                  backgroundColor: activeStage === s ? "var(--meap-blue)" : "transparent",
                  color: activeStage === s ? "white" : "var(--meap-mute)",
                  border: activeStage === s ? "none" : "1px solid var(--meap-rule)",
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {!isLoading && <DashboardSummary mandates={mandates || []} />}

        {isLoading ? (
          <div className="flex items-center justify-center h-48">
            <div className="w-6 h-6 border-2 rounded-full animate-spin" style={{ borderColor: "var(--meap-rule)", borderTopColor: "var(--meap-navy)" }} />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <p className="text-sm mb-1" style={{ color: "var(--meap-ink)" }}>No mandates found.</p>
            <p className="text-xs" style={{ color: "var(--meap-mute)" }}>Create your first mandate to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(m => (
              <MandateCard key={m.id} mandate={m} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}