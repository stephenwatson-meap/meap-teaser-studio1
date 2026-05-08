import React from "react";
import { TEASER_DATA } from "../../lib/data/sampleTeaser";
import CoverBand from "./CoverBand";
import SectionBand from "./SectionBand";

function RecipientTable({ data }) {
  return (
    <div className="grid grid-cols-2 gap-0 border my-6 text-xs" style={{ borderColor: "var(--meap-navy)" }}>
      {data.left.map((item, i) => (
        <React.Fragment key={i}>
          <div className="px-4 py-2 border-b" style={{ borderColor: "var(--meap-rule)", backgroundColor: "var(--meap-shade)" }}>
            <span className="font-semibold" style={{ color: "var(--meap-navy)" }}>{item.label}</span>
            <br />{item.value}
          </div>
          <div className="px-4 py-2 border-b border-l" style={{ borderColor: "var(--meap-rule)", backgroundColor: "var(--meap-shade)" }}>
            <span className="font-semibold" style={{ color: "var(--meap-navy)" }}>{data.right[i].label}</span>
            <br />{data.right[i].value}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

function FinancialTable({ data }) {
  return (
    <div className="overflow-x-auto my-4">
      <table className="w-full text-xs font-tabular" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "var(--meap-shade)" }}>
            {data.headers.map((h, i) => (
              <th key={i} className="px-3 py-2 text-left font-semibold border" style={{ borderColor: "var(--meap-navy)", color: "var(--meap-navy)" }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, ri) => (
            <tr key={ri} style={{ fontWeight: row.bold ? 700 : 400 }}>
              <td className="px-3 py-1.5 border" style={{ borderColor: "var(--meap-rule)" }}>{row.label}</td>
              {row.values.map((v, vi) => (
                <td key={vi} className="px-3 py-1.5 border text-right" style={{ borderColor: "var(--meap-rule)" }}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function KIMGrid({ tiles }) {
  return (
    <div className="grid grid-cols-4 gap-0 my-4">
      {tiles.map((tile, i) => (
        <div key={i} className="border px-3 py-3" style={{ borderColor: "var(--meap-navy)", backgroundColor: "var(--meap-shade)" }}>
          <p className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "var(--meap-navy)" }}>{tile.label}</p>
          <p className="text-lg font-bold font-tabular" style={{ color: "var(--meap-navy)" }}>{tile.value}</p>
        </div>
      ))}
    </div>
  );
}

function TransactionTable({ rows }) {
  return (
    <div className="my-4">
      <table className="w-full text-xs">
        {rows.map((row, i) => (
          <tr key={i} className="border-t" style={{ borderColor: "var(--meap-rule)" }}>
            <td className="py-2 pr-4 font-semibold align-top" style={{ width: "35%", color: "var(--meap-navy)" }}>{row.key}</td>
            <td className="py-2">{row.value}</td>
          </tr>
        ))}
      </table>
    </div>
  );
}

function Footer() {
  return (
    <div className="mt-8 pt-3 border-t" style={{ borderColor: "var(--meap-navy)" }}>
      <div className="flex justify-between text-[10px]" style={{ color: "var(--meap-mute)" }}>
        <span>MIDDLE EAST ADVISORY PARTNERS  |  STRICTLY PRIVATE & CONFIDENTIAL</span>
        <span>PAGE 1 OF 2</span>
      </div>
    </div>
  );
}

export default function TeaserDocument({ content, readOnly = false }) {
  const d = content || TEASER_DATA;

  return (
    <div className="font-serif text-sm leading-relaxed" style={{ color: "var(--meap-ink)" }}>
      <CoverBand data={d.coverBand} />
      <RecipientTable data={d.recipientTable} />

      <SectionBand title="EXECUTIVE SUMMARY  ·  THE HOOK" />
      <div className="px-8 my-4">
        <p>
          <span className="font-bold">PE Hook: </span>
          <em>{d.hook}</em>
        </p>
      </div>

      <SectionBand title="INVESTMENT HIGHLIGHTS" />
      <div className="px-8 my-4 space-y-3">
        {d.highlights.map((h, i) => (
          <div key={i} className="flex gap-2">
            <span className="mt-1.5 w-2 h-2 rounded-sm shrink-0" style={{ backgroundColor: "var(--meap-navy)" }} />
            <p><span className="font-bold">{h.title}</span> — {h.body}</p>
          </div>
        ))}
      </div>

      <SectionBand title="BUSINESS OVERVIEW" />
      <div className="px-8 my-4 space-y-3">
        <div className="border-l-2 pl-3" style={{ borderColor: "var(--meap-navy)" }}>
          <p><span className="font-bold">Products & Services: </span>{d.businessOverview.productsAndServices}</p>
        </div>
        <div className="border-l-2 pl-3" style={{ borderColor: "var(--meap-navy)" }}>
          <p><span className="font-bold">Go-to-Market: </span>{d.businessOverview.goToMarket}</p>
        </div>
        <div className="border-l-2 pl-3" style={{ borderColor: "var(--meap-navy)" }}>
          <p><span className="font-bold">Operating Footprint: </span>{d.businessOverview.operatingFootprint}</p>
        </div>
      </div>

      <SectionBand title="MARKET OPPORTUNITY" />
      <div className="px-8 my-4 space-y-2">
        {d.marketOpportunity.map((p, i) => (
          <div key={i} className="flex gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: "var(--meap-navy)" }} />
            <p>{p}</p>
          </div>
        ))}
      </div>

      {/* Page break */}
      <div className="my-8" style={{ pageBreakBefore: "always" }}>
        <Footer />
      </div>

      <SectionBand title="FINANCIAL SNAPSHOT  ·  USD M  |  EBITDA NORMALISED" />
      <div className="px-8">
        <FinancialTable data={d.financials} />
        <p className="text-[11px] italic mt-2" style={{ color: "var(--meap-mute)" }}>{d.financialsFooter}</p>
      </div>

      <SectionBand title="KEY INVESTOR METRICS  ·  INDICATIVE" />
      <div className="px-8">
        <KIMGrid tiles={d.kimTiles} />
      </div>

      <SectionBand title="TRANSACTION OVERVIEW" />
      <div className="px-8">
        <TransactionTable rows={d.transactionOverview} />
      </div>

      <div className="px-8 my-6">
        <p className="text-xs italic leading-relaxed" style={{ color: "var(--meap-ink)" }}>
          <span className="font-bold italic">Acknowledged Considerations. </span>
          {d.considerations.replace("Acknowledged Considerations. ", "")}
        </p>
      </div>

      <div className="px-8 my-6">
        <p className="text-[10px] italic leading-relaxed" style={{ color: "var(--meap-mute)" }}>
          <span className="font-bold italic">Strictly Private & Confidential. </span>
          {d.disclaimer.replace("Strictly Private & Confidential. ", "")}
        </p>
      </div>

      <div className="px-8">
        <Footer />
      </div>
    </div>
  );
}