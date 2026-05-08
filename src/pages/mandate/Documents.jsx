import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Upload, FileText, FileSpreadsheet, Check } from "lucide-react";
import DocumentChecklist from "../../components/documents/DocumentChecklist";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const EXISTING_DOCS = [
  { name: "Acme_Audited_Financials_FY22-FY24.pdf", icon: "pdf", pages: 47, uploaded: "3 days ago", extracted: 24, status: "done" },
  { name: "Acme_Management_Accounts_Q3_2025.xlsx", icon: "xlsx", pages: 8, uploaded: "2 days ago", extracted: 18, status: "done" },
  { name: "Acme_Memorandum_of_Association.pdf", icon: "pdf", pages: 12, uploaded: "3 days ago", extracted: 6, status: "done" },
  { name: "Acme_Top10_Customers_Concentration.xlsx", icon: "xlsx", pages: 1, uploaded: "yesterday", extracted: 11, status: "done" },
];

const EXTRACTED_ITEMS = [
  { field: "Revenue FY22 (USD m)", value: "24.5", page: "p.12", confidence: 0.98, status: "accepted" },
  { field: "Revenue FY23 (USD m)", value: "28.3", page: "p.12", confidence: 0.97, status: "accepted" },
  { field: "Revenue FY24 (USD m)", value: "32.1", page: "p.12", confidence: 0.97, status: "accepted" },
  { field: "EBITDA FY24 (reported)", value: "7.8", page: "p.14", confidence: 0.96, status: "accepted" },
  { field: "Auditor", value: "KPMG", page: "p.3", confidence: 0.99, status: "accepted" },
  { field: "Audit Opinion FY22-FY24", value: "Unqual.", page: "p.3", confidence: 0.98, status: "accepted" },
  { field: "Net Debt FY24", value: "4.2", page: "p.26", confidence: 0.94, status: "accepted" },
];

export default function Documents() {
  const [modalOpen, setModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadPhase, setUploadPhase] = useState("");

  const handleDrop = (e) => {
    e.preventDefault();
    simulateUpload();
  };

  const simulateUpload = () => {
    setUploading(true);
    setUploadPhase("Uploading…");
    setTimeout(() => setUploadPhase("Extracting data with AI…"), 3000);
    setTimeout(() => {
      setUploading(false);
      setUploadPhase("");
    }, 8000);
  };

  return (
    <div className="p-8 max-w-4xl">
      <h2 className="text-[22px] font-semibold mb-1" style={{ color: "var(--meap-navy)" }}>Documents</h2>
      <p className="text-sm mb-6" style={{ color: "var(--meap-mute)" }}>Upload source materials. We'll extract data automatically.</p>

      {/* Checklist */}
      <div className="mb-8">
        <DocumentChecklist />
      </div>

      {/* Drop zone */}
      <div
        onDragOver={e => e.preventDefault()}
        onDrop={handleDrop}
        onClick={simulateUpload}
        className="border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors hover:border-meap-navy/40 mb-8"
        style={{ borderColor: "var(--meap-navy)", backgroundColor: "var(--meap-paper)" }}
      >
        {uploading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-6 h-6 border-2 rounded-full animate-spin" style={{ borderColor: "var(--meap-rule)", borderTopColor: "var(--meap-navy)" }} />
            <span className="text-sm animate-pulse" style={{ color: "var(--meap-navy)" }}>{uploadPhase}</span>
          </div>
        ) : (
          <>
            <Upload className="w-8 h-8 mx-auto mb-3" style={{ color: "var(--meap-navy)" }} />
            <p className="text-sm" style={{ color: "var(--meap-ink)" }}>Drop files or click to upload · PDF, DOCX, XLSX, CSV up to 50MB</p>
          </>
        )}
      </div>

      {/* Document list */}
      <div className="space-y-3">
        {EXISTING_DOCS.map((doc, i) => (
          <div key={i} className="flex items-center justify-between bg-white border rounded-lg px-4 py-3" style={{ borderColor: "var(--meap-rule)" }}>
            <div className="flex items-center gap-3">
              {doc.icon === "pdf"
                ? <FileText className="w-5 h-5" style={{ color: "var(--meap-red)" }} />
                : <FileSpreadsheet className="w-5 h-5" style={{ color: "var(--meap-green)" }} />}
              <div>
                <p className="text-sm font-medium" style={{ color: "var(--meap-ink)" }}>{doc.name}</p>
                <p className="text-xs" style={{ color: "var(--meap-mute)" }}>{doc.pages} {doc.icon === "pdf" ? "pages" : "sheets"} · {doc.uploaded}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4" style={{ color: "var(--meap-green)" }} />
                <span className="text-xs" style={{ color: "var(--meap-mute)" }}>Extracted {doc.extracted} data points</span>
              </div>
              <Button variant="ghost" size="sm" className="text-xs" style={{ color: "var(--meap-blue)" }} onClick={() => setModalOpen(true)}>
                Review extracted data
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Extraction Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg" style={{ color: "var(--meap-navy)" }}>
              Acme_Audited_Financials_FY22-FY24.pdf — extracted data
            </DialogTitle>
            <p className="text-xs" style={{ color: "var(--meap-mute)" }}>24 items extracted · all confidence ≥ 0.85 · review and confirm</p>
          </DialogHeader>
          <div className="border rounded overflow-hidden mt-4" style={{ borderColor: "var(--meap-rule)" }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ backgroundColor: "var(--meap-shade)" }}>
                  <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Field</th>
                  <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Value</th>
                  <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Page</th>
                  <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Conf</th>
                  <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {EXTRACTED_ITEMS.map((item, i) => (
                  <tr key={i} className="border-t" style={{ borderColor: "var(--meap-rule)" }}>
                    <td className="px-3 py-2 text-xs">{item.field}</td>
                    <td className="px-3 py-2 text-xs font-tabular font-semibold">{item.value}</td>
                    <td className="px-3 py-2 text-xs" style={{ color: "var(--meap-mute)" }}>{item.page}</td>
                    <td className="px-3 py-2 text-xs font-tabular">{item.confidence}</td>
                    <td className="px-3 py-2">
                      <span className="inline-flex items-center gap-1 text-xs" style={{ color: "var(--meap-green)" }}>
                        <Check className="w-3 h-3" /> Accepted
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <Button variant="outline" onClick={() => setModalOpen(false)} className="rounded" style={{ borderColor: "var(--meap-navy)", color: "var(--meap-navy)" }}>Close</Button>
            <Button className="rounded text-white" style={{ backgroundColor: "var(--meap-navy)" }} onClick={() => setModalOpen(false)}>Accept all</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}