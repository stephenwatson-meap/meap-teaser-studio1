import React from "react";
import { useOutletContext } from "react-router-dom";
import TeaserDocument from "../../components/teaser/TeaserDocument";
import { Button } from "@/components/ui/button";
import { Download, Link as LinkIcon, Mail, Check } from "lucide-react";
import { toast } from "sonner";

const AUDIT_TRAIL = [
  { time: "2026-05-08 14:32", event: "Signed off by Stephen Watson" },
  { time: "2026-05-08 14:18", event: "Reviewer findings applied (2 of 3)" },
  { time: "2026-05-08 14:12", event: "Draft generated · QC score 7.8 → 8.4 after edits" },
  { time: "2026-05-08 11:47", event: "Data consolidation complete (92%)" },
  { time: "2026-05-08 09:30", event: "AI research run · 8 items returned" },
  { time: "2026-05-07 16:22", event: "Documents extracted (4 files · 59 data points)" },
  { time: "2026-05-06 10:00", event: "Mandate created by Stephen Watson" },
];

export default function Export() {
  const handleDownload = () => {
    window.print();
    toast.success("Document downloaded");
  };

  const handleCopyLink = () => {
    toast.success("Link copied: meap-teaser.app/share/abc123 · expires in 7 days");
  };

  const handleEmail = () => {
    toast.success("Email dialog would open here");
  };

  return (
    <div className="p-8">
      <h2 className="text-[22px] font-semibold mb-1" style={{ color: "var(--meap-navy)" }}>Export Teaser</h2>
      <p className="text-sm mb-6" style={{ color: "var(--meap-mute)" }}>
        Sign off complete. Download the final document or share via secure link.
      </p>

      <div className="flex gap-8">
        {/* Left: Preview */}
        <div className="w-3/5">
          <div className="bg-white shadow-md rounded overflow-hidden" style={{ backgroundColor: "#fefefe" }}>
            <TeaserDocument readOnly />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="w-2/5 space-y-6">
          {/* Signed off badge */}
          <div className="flex items-center gap-3">
            <Check className="w-6 h-6" style={{ color: "var(--meap-green)" }} />
            <div>
              <p className="font-semibold" style={{ color: "var(--meap-green)" }}>Signed off</p>
              <p className="text-xs" style={{ color: "var(--meap-mute)" }}>by Stephen Watson · 8 May 2026 14:32 GST</p>
            </div>
          </div>

          {/* Document metadata */}
          <div className="border rounded-lg p-4 text-sm space-y-2" style={{ borderColor: "var(--meap-rule)", backgroundColor: "white" }}>
            {[
              ["Document reference", "TS-AD-v1.0"],
              ["Issued", "08.05.26"],
              ["Recipient", "Gulf Capital Partners"],
              ["Lens", "Private Equity"],
              ["Pages", "2"],
            ].map(([k, v], i) => (
              <div key={i} className="flex justify-between">
                <span style={{ color: "var(--meap-mute)" }}>{k}:</span>
                <span className="font-medium">{v}</span>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="space-y-2">
            <Button className="w-full text-white rounded flex items-center gap-2" style={{ backgroundColor: "var(--meap-navy)" }} onClick={handleDownload}>
              <Download className="w-4 h-4" /> Download .docx
            </Button>
            <Button variant="outline" className="w-full rounded flex items-center gap-2" style={{ borderColor: "var(--meap-navy)", color: "var(--meap-navy)" }} onClick={handleDownload}>
              <Download className="w-4 h-4" /> Download .pdf
            </Button>
            <Button variant="ghost" className="w-full flex items-center gap-2 text-sm" style={{ color: "var(--meap-blue)" }} onClick={handleCopyLink}>
              <LinkIcon className="w-4 h-4" /> Copy secure share link
            </Button>
            <Button variant="ghost" className="w-full flex items-center gap-2 text-sm" style={{ color: "var(--meap-blue)" }} onClick={handleEmail}>
              <Mail className="w-4 h-4" /> Email to recipient
            </Button>
          </div>

          {/* Audit trail */}
          <div>
            <h4 className="text-sm font-semibold mb-3" style={{ color: "var(--meap-navy)" }}>Audit trail</h4>
            <div className="space-y-2">
              {AUDIT_TRAIL.map((entry, i) => (
                <div key={i} className="flex gap-3 text-xs">
                  <span className="font-tabular shrink-0" style={{ color: "var(--meap-mute)" }}>{entry.time}</span>
                  <Check className="w-3 h-3 shrink-0 mt-0.5" style={{ color: "var(--meap-green)" }} />
                  <span>{entry.event}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}