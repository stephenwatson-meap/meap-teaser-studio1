import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { base44 } from "@/api/base44Client";

export default function AddResearchItemForm({ mandateId, onSuccess, onCancel }) {
  const [form, setForm] = useState({
    label: "",
    value: "",
    confidence: "Medium",
    rationale: "",
    citations: ""
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await base44.entities.ResearchItem.create({
      mandate_id: mandateId,
      label: form.label,
      value: form.value,
      confidence: form.confidence,
      rationale: form.rationale,
      citations: form.citations ? form.citations.split(",").map(s => s.trim()).filter(Boolean) : [],
      source: "manual",
      status: "accepted"
    });
    setSaving(false);
    onSuccess();
  };

  const field = (label, key, placeholder, type = "text") => (
    <div>
      <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--meap-ink)" }}>{label}</label>
      {type === "textarea" ? (
        <textarea
          className="w-full border rounded px-3 py-2 text-sm resize-none focus:outline-none focus:ring-1"
          style={{ borderColor: "var(--meap-rule)", minHeight: "72px" }}
          placeholder={placeholder}
          value={form[key]}
          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
        />
      ) : (
        <Input
          placeholder={placeholder}
          value={form[key]}
          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
        />
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {field("Label *", "label", "e.g. Market Size")}
      {field("Finding / Value *", "value", "e.g. $4.2bn addressable market")}
      <div>
        <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--meap-ink)" }}>Confidence</label>
        <select
          className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1"
          style={{ borderColor: "var(--meap-rule)" }}
          value={form.confidence}
          onChange={e => setForm(f => ({ ...f, confidence: e.target.value }))}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>
      {field("Rationale", "rationale", "Why is this finding relevant to investors?", "textarea")}
      {field("Citations (comma-separated)", "citations", "e.g. Bloomberg, IMF 2024")}
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button
          type="submit"
          disabled={saving || !form.label || !form.value}
          className="text-white rounded"
          style={{ backgroundColor: "var(--meap-navy)" }}
        >
          {saving ? "Saving…" : "Add Item"}
        </Button>
      </div>
    </form>
  );
}