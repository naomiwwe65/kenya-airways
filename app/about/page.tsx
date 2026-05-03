import { SiteChrome } from "@/components/SiteChrome";

export default function Page() {
  return (
    <SiteChrome active="about">
      <section className="about-hero">
        <div className="container">
          <span className="eyebrow">Duty-free with Kenya Airways</span>
          <h1 className="mt-4">Tax-free for travelers,<br />engineered around your flight.</h1>
          <p className="lead mt-4">Pre-order online, collect on board or at JKIA, and keep the savings from VAT and import duty on eligible international travel purchases.</p>
        </div>
      </section>
      <section className="allow-band" id="allowances">
        <div className="container">
          <span className="eyebrow" style={{ color: "var(--gold)" }}>The duty-free promise</span>
          <h2 className="mt-4">Simple allowances,<br />clear collection.</h2>
          <div className="allow-grid">
            <div className="allow-item"><div className="k">0%</div><div className="v">VAT and duty on eligible transit purchases.</div></div>
            <div className="allow-item"><div className="k">48 hrs</div><div className="v">Pre-order window before your flight.</div></div>
            <div className="allow-item"><div className="k">JKIA</div><div className="v">Airside pickup for arrivals and departures.</div></div>
            <div className="allow-item"><div className="k">USD 500</div><div className="v">Typical allowance for electronics and other goods.</div></div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
