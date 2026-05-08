import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCreateMandate } from "../hooks/useMandates";
import { useAuth } from "@/lib/AuthContext";

const STEPS = ["Client Details", "Financials", "Investor Lens", "Confirm"];

const LENSES = [
  { value: "PrivateEquity", label: "Private Equity" },
  { value: "VentureCapital", label: "Venture Capital" },
  { value: "Strategic", label: "Strategic" },
  { value: "DebtAdvisory", label: "Debt Advisory" },
  { value: "Restructuring", label: "Restructuring" },
];

export default function NewMandate() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const createMandate = useCreateMandate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    client: "", sector: "", geography: "UAE", stage: "Mature", ask: "", currency: "USD", lenses: [],
  });

  const handleCreate = async () => {
    const mandate = await createMandate.mutateAsync({
      client: form.client || "New Client Co.",
      sector: form.sector || "Technology",
      geography: form.geography,
      stage: form.stage,
      lenses: form.lenses.length ? form.lenses : ["PrivateEquity"],
      ask: form.ask || "$10m",
      currency: form.currency,
      status: "active",
      progress: 0,
      lead_partner: user?.full_name || "Partner",
      completed_steps: [],
      draft_generated: false,
      signed_off: false,
      last_activity: new Date().toISOString(),
    });
    navigate(`/mandate/${mandate.id}/intake`);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--meap-paper)" }}>
      <TopBar />
      <div className="max-w-lg mx-auto mt-12">
        <div className="bg-white border rounded-lg p-6" style={{ borderColor: "var(--meap-rule)" }}>
          <h2 className="text-xl font-semibold mb-1" style={{ color: "var(--meap-navy)" }}>New Mandate</h2>
          <p className="text-xs mb-6" style={{ color: "var(--meap-mute)" }}>Step {step + 1} of {STEPS.length}: {STEPS[step]}</p>

          <div className="flex gap-1 mb-6">
            {STEPS.map((_, i) => (
              <div key={i} className="h-1 flex-1 rounded-full" style={{ backgroundColor: i <= step ? "var(--meap-navy)" : "var(--meap-rule)" }} />
            ))}
          </div>

          {step === 0 && (
            <div className="space-y-4">
              <div><Label className="text-[13px] font-medium mb-1.5 block">Client name</Label><Input value={form.client} onChange={e => setForm({ ...form, client: e.target.value })} placeholder="Acme Corp" className="bg-white rounded-md" style={{ borderColor: "var(--meap-rule)" }} /></div>
              <div><Label className="text-[13px] font-medium mb-1.5 block">Sector</Label><Input value={form.sector} onChange={e => setForm({ ...form, sector: e.target.value })} placeholder="Healthcare → Diagnostics" className="bg-white rounded-md" style={{ borderColor: "var(--meap-rule)" }} /></div>
              <div><Label className="text-[13px] font-medium mb-1.5 block">Geography</Label>
                <Select value={form.geography} onValueChange={v => setForm({ ...form, geography: v })}>
                  <SelectTrigger className="bg-white rounded-md" style={{ borderColor: "var(--meap-rule)" }}><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="UAE">UAE</SelectItem><SelectItem value="KSA">KSA</SelectItem><SelectItem value="GCC">GCC</SelectItem><SelectItem value="Global">Global</SelectItem></SelectContent>
                </Select>
              </div>
              <div><Label className="text-[13px] font-medium mb-1.5 block">Stage</Label>
                <Select value={form.stage} onValueChange={v => setForm({ ...form, stage: v })}>
                  <SelectTrigger className="bg-white rounded-md" style={{ borderColor: "var(--meap-rule)" }}><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="Growth">Growth</SelectItem><SelectItem value="Mature">Mature</SelectItem><SelectItem value="Turnaround">Turnaround</SelectItem></SelectContent>
                </Select>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div><Label className="text-[13px] font-medium mb-1.5 block">Currency</Label>
                <Select value={form.currency} onValueChange={v => setForm({ ...form, currency: v })}>
                  <SelectTrigger className="bg-white rounded-md" style={{ borderColor: "var(--meap-rule)" }}><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="USD">USD</SelectItem><SelectItem value="AED">AED</SelectItem><SelectItem value="EUR">EUR</SelectItem></SelectContent>
                </Select>
              </div>
              <div><Label className="text-[13px] font-medium mb-1.5 block">The Ask</Label><Input value={form.ask} onChange={e => setForm({ ...form, ask: e.target.value })} placeholder="$25m" className="bg-white rounded-md" style={{ borderColor: "var(--meap-rule)" }} /></div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <Label className="text-[13px] font-medium mb-1.5 block">Investor lens(es)</Label>
              <div className="flex flex-wrap gap-2">
                {LENSES.map(l => {
                  const selected = form.lenses.includes(l.value);
                  return (
                    <button key={l.value} onClick={() => setForm({ ...form, lenses: selected ? form.lenses.filter(x => x !== l.value) : [...form.lenses, l.value] })}
                      className="px-3 py-1.5 text-sm rounded border transition-colors"
                      style={{ backgroundColor: selected ? "var(--meap-navy)" : "white", color: selected ? "white" : "var(--meap-navy)", borderColor: "var(--meap-navy)" }}
                    >{l.label}</button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-sm space-y-2" style={{ color: "var(--meap-ink)" }}>
              <p><span className="font-medium">Client:</span> {form.client || "—"}</p>
              <p><span className="font-medium">Sector:</span> {form.sector || "—"}</p>
              <p><span className="font-medium">Geography:</span> {form.geography}</p>
              <p><span className="font-medium">Currency:</span> {form.currency}</p>
              <p><span className="font-medium">The Ask:</span> {form.ask || "—"}</p>
              <p><span className="font-medium">Lenses:</span> {form.lenses.join(", ") || "—"}</p>
            </div>
          )}

          <div className="flex justify-end gap-3 mt-6">
            {step > 0 && <Button variant="outline" className="rounded" style={{ borderColor: "var(--meap-navy)", color: "var(--meap-navy)" }} onClick={() => setStep(step - 1)}>Back</Button>}
            {step < STEPS.length - 1 ? (
              <Button className="rounded text-white" style={{ backgroundColor: "var(--meap-navy)" }} onClick={() => setStep(step + 1)}>Next</Button>
            ) : (
              <Button className="rounded text-white" style={{ backgroundColor: "var(--meap-navy)" }} onClick={handleCreate} disabled={createMandate.isPending}>
                {createMandate.isPending ? "Creating…" : "Create Mandate"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}