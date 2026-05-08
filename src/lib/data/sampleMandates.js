const SAMPLE_MANDATES = [
  {
    id: "acme-diagnostics",
    client: "Acme Diagnostics LLC",
    sector: "Healthcare → Diagnostic Imaging",
    geography: "UAE",
    stage: "Mature",
    lenses: ["PrivateEquity"],
    ask: "$25m",
    status: "active",
    progress: 92,
    lastActivity: "2 hours ago",
    leadPartner: "Stephen Watson",
    completedSteps: ["intake", "documents", "research", "consolidate"],
    draftGenerated: true,
    signedOff: false,
  },
  {
    id: "horizon-saas",
    client: "Horizon SaaS FZ-LLC",
    sector: "Technology → Vertical SaaS",
    geography: "GCC",
    stage: "Growth",
    lenses: ["VentureCapital", "Strategic"],
    ask: "$12m",
    status: "active",
    progress: 64,
    lastActivity: "yesterday",
    leadPartner: "Stephen Watson",
    completedSteps: ["intake", "documents"],
    draftGenerated: false,
    signedOff: false,
  }
];

export function getMandates() {
  const stored = localStorage.getItem("meap_mandates");
  if (stored) return JSON.parse(stored);
  localStorage.setItem("meap_mandates", JSON.stringify(SAMPLE_MANDATES));
  return SAMPLE_MANDATES;
}

export function getMandate(id) {
  const mandates = getMandates();
  return mandates.find(m => m.id === id) || null;
}

export function updateMandate(id, updates) {
  const mandates = getMandates();
  const idx = mandates.findIndex(m => m.id === id);
  if (idx === -1) return null;
  mandates[idx] = { ...mandates[idx], ...updates };
  localStorage.setItem("meap_mandates", JSON.stringify(mandates));
  return mandates[idx];
}

export function addMandate(mandate) {
  const mandates = getMandates();
  mandates.push(mandate);
  localStorage.setItem("meap_mandates", JSON.stringify(mandates));
  return mandate;
}