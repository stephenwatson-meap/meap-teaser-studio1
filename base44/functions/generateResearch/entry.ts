import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { mandateId } = await req.json();
    if (!mandateId) {
      return Response.json({ error: 'mandateId is required' }, { status: 400 });
    }

    const mandate = await base44.asServiceRole.entities.Mandate.get(mandateId);
    if (!mandate) {
      return Response.json({ error: 'Mandate not found' }, { status: 404 });
    }

    const result = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt: `You are a seasoned investment banking analyst preparing a teaser document. 
Generate 6 concise external research findings for the following mandate:

Client: ${mandate.client}
Sector: ${mandate.sector || 'Not specified'}
Geography: ${mandate.geography || 'UAE'}
Stage: ${mandate.stage || 'Mature'}
Ask: ${mandate.ask || 'Not specified'}

For each finding, provide:
- label: a short descriptive title (e.g. "Market Size", "Competitor Landscape", "Regulatory Environment")
- value: the key finding or data point
- confidence: one of "High", "Medium", or "Low"
- rationale: 1-2 sentences explaining the finding and its relevance to investors
- citations: 1-2 source names (e.g. "Bloomberg", "PwC Report 2024", "IMF World Economic Outlook")

Focus on: market size & growth, key competitors, regulatory context, macroeconomic tailwinds, recent M&A activity in the sector, and investor sentiment.`,
      add_context_from_internet: true,
      response_json_schema: {
        type: "object",
        properties: {
          items: {
            type: "array",
            items: {
              type: "object",
              properties: {
                label: { type: "string" },
                value: { type: "string" },
                confidence: { type: "string" },
                rationale: { type: "string" },
                citations: { type: "array", items: { type: "string" } }
              }
            }
          }
        }
      }
    });

    const created = [];
    for (const item of (result.items || [])) {
      const record = await base44.asServiceRole.entities.ResearchItem.create({
        mandate_id: mandateId,
        label: item.label,
        value: item.value,
        confidence: item.confidence,
        rationale: item.rationale,
        citations: item.citations || [],
        source: "ai",
        status: "pending"
      });
      created.push(record);
    }

    return Response.json({ created: created.length });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});