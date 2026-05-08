import React, { useState, useRef } from "react";
import { useOutletContext } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Upload, FileText, FileSpreadsheet, Check, Trash2, AlertCircle } from "lucide-react";
import DocumentChecklist from "../../components/documents/DocumentChecklist";
import { useMandateDocuments, useUploadDocument, useDeleteDocument } from "../../hooks/useMandateDocuments";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

export default function Documents() {
  const { mandate } = useOutletContext();
  const [modalDoc, setModalDoc] = useState(null);
  const fileInputRef = useRef(null);

  const { data: docs, isLoading } = useMandateDocuments(mandate?.id);
  const uploadDocument = useUploadDocument();
  const deleteDocument = useDeleteDocument();

  const handleFiles = async (files) => {
    for (const file of Array.from(files)) {
      toast.promise(
        uploadDocument.mutateAsync({ mandateId: mandate.id, file }),
        {
          loading: `Uploading ${file.name}…`,
          success: `${file.name} uploaded and extracted`,
          error: `Failed to upload ${file.name}`,
        }
      );
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  const handleDelete = async (doc) => {
    await deleteDocument.mutateAsync({ docId: doc.id, mandateId: mandate.id });
    toast.success("Document removed");
  };

  const getIcon = (fileType) => {
    if (fileType === "pdf" || fileType === "docx") return <FileText className="w-5 h-5" style={{ color: "var(--meap-red)" }} />;
    return <FileSpreadsheet className="w-5 h-5" style={{ color: "var(--meap-green)" }} />;
  };

  const formatSize = (kb) => kb ? (kb > 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`) : "";

  return (
    <div className="p-8 max-w-4xl">
      <h2 className="text-[22px] font-semibold mb-1" style={{ color: "var(--meap-navy)" }}>Documents</h2>
      <p className="text-sm mb-6" style={{ color: "var(--meap-mute)" }}>Upload source materials. We'll extract data automatically.</p>

      <div className="mb-8">
        <DocumentChecklist />
      </div>

      {/* Drop zone */}
      <div
        onDragOver={e => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors hover:bg-meap-shade/20 mb-8"
        style={{ borderColor: "var(--meap-navy)", backgroundColor: "var(--meap-paper)" }}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          multiple
          accept=".pdf,.docx,.xlsx,.csv"
          onChange={e => handleFiles(e.target.files)}
        />
        <Upload className="w-8 h-8 mx-auto mb-3" style={{ color: "var(--meap-navy)" }} />
        <p className="text-sm" style={{ color: "var(--meap-ink)" }}>Drop files or click to upload · PDF, DOCX, XLSX, CSV up to 50MB</p>
      </div>

      {/* Document list */}
      {isLoading ? (
        <div className="flex items-center justify-center h-24">
          <div className="w-5 h-5 border-2 rounded-full animate-spin" style={{ borderColor: "var(--meap-rule)", borderTopColor: "var(--meap-navy)" }} />
        </div>
      ) : (
        <div className="space-y-3">
          {(docs || []).map((doc) => (
            <div key={doc.id} className="flex items-center justify-between bg-white border rounded-lg px-4 py-3" style={{ borderColor: "var(--meap-rule)" }}>
              <div className="flex items-center gap-3">
                {getIcon(doc.file_type)}
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--meap-ink)" }}>{doc.name}</p>
                  <p className="text-xs" style={{ color: "var(--meap-mute)" }}>
                    {formatSize(doc.size_kb)}
                    {doc.status === "uploading" && " · Uploading…"}
                    {doc.status === "extracting" && " · Extracting data…"}
                    {doc.status === "done" && ` · ${new Date(doc.created_date).toLocaleDateString()}`}
                    {doc.status === "error" && " · Error"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {doc.status === "done" && (
                  <div className="flex items-center gap-1.5">
                    <Check className="w-4 h-4" style={{ color: "var(--meap-green)" }} />
                    <span className="text-xs" style={{ color: "var(--meap-mute)" }}>Extracted {doc.extracted_count || 0} data points</span>
                  </div>
                )}
                {(doc.status === "uploading" || doc.status === "extracting") && (
                  <div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: "var(--meap-rule)", borderTopColor: "var(--meap-navy)" }} />
                )}
                {doc.status === "error" && (
                  <AlertCircle className="w-4 h-4" style={{ color: "var(--meap-red)" }} />
                )}
                {doc.status === "done" && doc.extracted_items?.length > 0 && (
                  <Button variant="ghost" size="sm" className="text-xs" style={{ color: "var(--meap-blue)" }} onClick={() => setModalDoc(doc)}>
                    Review extracted data
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={() => handleDelete(doc)}>
                  <Trash2 className="w-4 h-4" style={{ color: "var(--meap-mute)" }} />
                </Button>
              </div>
            </div>
          ))}
          {(docs || []).length === 0 && (
            <p className="text-sm text-center py-4" style={{ color: "var(--meap-mute)" }}>No documents uploaded yet.</p>
          )}
        </div>
      )}

      {/* Extraction Modal */}
      <Dialog open={!!modalDoc} onOpenChange={() => setModalDoc(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg" style={{ color: "var(--meap-navy)" }}>
              {modalDoc?.name} — extracted data
            </DialogTitle>
            <p className="text-xs" style={{ color: "var(--meap-mute)" }}>{modalDoc?.extracted_count} items extracted</p>
          </DialogHeader>
          <div className="border rounded overflow-hidden mt-4" style={{ borderColor: "var(--meap-rule)" }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ backgroundColor: "var(--meap-shade)" }}>
                  <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Field</th>
                  <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Value</th>
                  <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Page</th>
                  <th className="text-left px-3 py-2 font-semibold text-xs" style={{ color: "var(--meap-navy)" }}>Confidence</th>
                </tr>
              </thead>
              <tbody>
                {(modalDoc?.extracted_items || []).map((item, i) => (
                  <tr key={i} className="border-t" style={{ borderColor: "var(--meap-rule)" }}>
                    <td className="px-3 py-2 text-xs">{item.field}</td>
                    <td className="px-3 py-2 text-xs font-tabular font-semibold">{item.value}</td>
                    <td className="px-3 py-2 text-xs" style={{ color: "var(--meap-mute)" }}>{item.page}</td>
                    <td className="px-3 py-2 text-xs font-tabular">{item.confidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <Button variant="outline" onClick={() => setModalDoc(null)} className="rounded" style={{ borderColor: "var(--meap-navy)", color: "var(--meap-navy)" }}>Close</Button>
            <Button className="rounded text-white" style={{ backgroundColor: "var(--meap-navy)" }} onClick={() => setModalDoc(null)}>Accept all</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}