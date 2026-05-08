import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, Link as LinkIcon, Plus, Trash2, Loader2, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import AddResearchItemForm from "../../components/research/AddResearchItemForm";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

const STATUS_COLORS = {
  accepted: { bg: "rgba(5,150,105,0.1)", color: "var(--meap-green)", label: "Accepted" },
  pending:  { bg: "rgba(217,119,6,0.1)",  color: "var(--meap-amber)", label: "Pending" },
  rejected: { bg: "rgba(220,38,38,0.1)",  color: "var(--meap-red)",   label: "Rejected" },
};

export default function Research() {
  const { mandate } = useOutletContext();
  const queryClient = useQueryClient();
  const [showAddForm, setShowAddForm] = useState(false);
  const [runningAI, setRunningAI] = useState(false);

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["researchItems", mandate?.id],
    queryFn: () => base44.entities.ResearchItem.filter({ mandate_id: mandate.id }),
    enabled: !!mandate?.id,
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.ResearchItem.delete(id),
    onSuccess: () => queryClient.invalidateQueries(["researchItems", mandate?.id]),
  });

  const acceptMutation = useMutation({
    mutationFn: (id) => base44.entities.ResearchItem.update(id, { status: "accepted" }),
    onSuccess: () => queryClient.invalidateQueries(["researchItems", mandate?.id]),
  });

  const handleRunAll = async () => {
    setRunningAI(true);
    try {
      const res = await base44.functions.invoke("generateResearch", { mandateId: mandate.id });
      queryClient.invalidateQueries(["researchItems", mandate?.id]);
      toast.success(`Generated ${res.data?.created || 0} research items`);
    } catch (err) {
      toast.error("Failed to run AI research");
    } finally {
      setRunningAI(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl">
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-[22px] font-semibold" style={{ color: "var(--meap-navy)" }}>AI External Research</h2>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-xs"
            style={{ color: "var(--meap-blue)" }}
            onClick={() => setShowAddForm(true)}
          >
            <Plus className="w-3 h-3 mr-1" /> Add custom research item
          </Button>
          <Button
            size="sm"
            className="text-xs rounded text-white"
            style={{ backgroundColor: "var(--meap-green)" }}
            onClick={handleRunAll}
            disabled={runningAI}
          >
            {runningAI ? (
              <><Loader2 className="w-3 h-3 mr-1 animate-spin" /> Running…</>
            ) : (
              <><Sparkles className="w-3 h-3 mr-1" /> Run all external research</>
            )}
          </Button>
        </div>
      </div>
      <p className="text-sm mb-6" style={{ color: "var(--meap-mute)" }}>
        Review and confirm each research finding. Run AI research to auto-populate from external sources.
      </p>

      {isLoading ? (
        <div className="flex items-center justify-center h-32">
          <div className="w-5 h-5 border-2 rounded-full animate-spin" style={{ borderColor: "var(--meap-rule)", borderTopColor: "var(--meap-navy)" }} />
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-40 text-center border-2 border-dashed rounded-lg" style={{ borderColor: "var(--meap-rule)" }}>
          <Sparkles className="w-6 h-6 mb-2" style={{ color: "var(--meap-mute)" }} />
          <p className="text-sm mb-1" style={{ color: "var(--meap-ink)" }}>No research items yet.</p>
          <p className="text-xs" style={{ color: "var(--meap-mute)" }}>Click "Run all external research" to auto-generate, or add a custom item.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map(item => {
            const statusStyle = STATUS_COLORS[item.status] || STATUS_COLORS.pending;
            return (
              <div key={item.id} className="bg-white border rounded-lg p-5" style={{ borderColor: "var(--meap-rule)" }}>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-semibold" style={{ color: "var(--meap-ink)" }}>{item.label}</h3>
                  <div className="flex items-center gap-1">
                    {item.source === "manual" && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ backgroundColor: "rgba(46,117,182,0.1)", color: "var(--meap-blue)" }}>Manual</span>
                    )}
                    {item.source === "ai" && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ backgroundColor: "rgba(91,155,213,0.1)", color: "var(--meap-teal)" }}>AI</span>
                    )}
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => deleteMutation.mutate(item.id)}>
                      <Trash2 className="w-3 h-3" style={{ color: "var(--meap-mute)" }} />
                    </Button>
                  </div>
                </div>

                <div className="border-l-[3px] pl-3 mb-3" style={{ borderColor: "var(--meap-navy)" }}>
                  <p className="text-sm font-semibold mb-1" style={{ color: "var(--meap-navy)" }}>
                    Value: <span className="font-normal" style={{ color: "var(--meap-ink)" }}>{item.value}</span>
                  </p>
                  {item.confidence && (
                    <p className="text-sm mb-1">
                      <span className="font-semibold">Confidence:</span>{" "}
                      <span className="font-tabular">{item.confidence}</span>
                    </p>
                  )}
                  {item.rationale && (
                    <p className="text-xs leading-relaxed mb-2" style={{ color: "var(--meap-mute)" }}>
                      <span className="font-semibold" style={{ color: "var(--meap-ink)" }}>Rationale:</span> {item.rationale}
                    </p>
                  )}
                  {item.citations?.length > 0 && (
                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="text-xs font-semibold" style={{ color: "var(--meap-ink)" }}>Citations:</span>
                      {item.citations.map((c, i) => (
                        <span key={i} className="inline-flex items-center gap-0.5 text-[11px] px-1.5 py-0.5 rounded" style={{ backgroundColor: "rgba(46,117,182,0.1)", color: "var(--meap-blue)" }}>
                          <LinkIcon className="w-2.5 h-2.5" /> {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded" style={{ backgroundColor: statusStyle.bg, color: statusStyle.color }}>
                    <Check className="w-3 h-3" /> {statusStyle.label}
                  </span>
                  {item.status !== "accepted" && (
                    <Button variant="ghost" size="sm" className="text-xs h-7" style={{ color: "var(--meap-green)" }} onClick={() => acceptMutation.mutate(item.id)}>
                      Accept
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Dialog open={showAddForm} onOpenChange={setShowAddForm}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle style={{ color: "var(--meap-navy)" }}>Add Custom Research Item</DialogTitle>
          </DialogHeader>
          <AddResearchItemForm
            mandateId={mandate?.id}
            onSuccess={() => {
              setShowAddForm(false);
              queryClient.invalidateQueries(["researchItems", mandate?.id]);
              toast.success("Research item added");
            }}
            onCancel={() => setShowAddForm(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}