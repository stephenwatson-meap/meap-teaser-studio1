import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import TeaserDocument from "../../components/teaser/TeaserDocument";
import ReviewerPanel from "../../components/ReviewerPanel";
import { Button } from "@/components/ui/button";
import { RotateCcw, MessageCircle, Eye, Clock } from "lucide-react";

export default function Editor() {
  const { mandate } = useOutletContext();
  const [showProvenance, setShowProvenance] = useState(true);

  return (
    <div className="flex h-full">
      {/* Centre: teaser document */}
      <div className="flex-1 overflow-y-auto" style={{ backgroundColor: "var(--meap-paper)" }}>
        {/* Toolbar */}
        <div className="sticky top-0 z-10 bg-white border-b px-4 py-2 flex items-center gap-3 no-print" style={{ borderColor: "var(--meap-rule)" }}>
          <span className="text-xs" style={{ color: "var(--meap-mute)" }}>Version 1.0 · just now</span>
          <Button variant="ghost" size="sm" className="text-xs gap-1" style={{ color: "var(--meap-blue)" }}>
            <RotateCcw className="w-3 h-3" /> Regenerate section
          </Button>
          <Button variant="ghost" size="sm" className="text-xs gap-1" style={{ color: "var(--meap-mute)" }}>
            <MessageCircle className="w-3 h-3" /> Comments (0)
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-xs gap-1"
            style={{ color: showProvenance ? "var(--meap-navy)" : "var(--meap-mute)" }}
            onClick={() => setShowProvenance(!showProvenance)}
          >
            <Eye className="w-3 h-3" /> Show provenance
          </Button>
          <Button variant="ghost" size="sm" className="text-xs gap-1" style={{ color: "var(--meap-mute)" }}>
            <Clock className="w-3 h-3" /> History
          </Button>
        </div>

        {/* Document */}
        <div className="flex justify-center py-8">
          <div className="w-[850px] bg-white shadow-lg" style={{ minHeight: "1200px" }}>
            <TeaserDocument />
          </div>
        </div>
      </div>

      {/* Right: Reviewer panel */}
      <ReviewerPanel />
    </div>
  );
}