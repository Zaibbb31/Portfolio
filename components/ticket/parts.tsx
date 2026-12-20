import "./ticket.css";

interface FieldProps { label: string; className?: string; children: React.ReactNode }
export const Field = ({ label, className, children }: FieldProps) => (
  <div className={className}>
    <dt className="ticket-label">{label}</dt>
    <dd className="ticket-value">{children}</dd>
  </div>
);

/** Decorative bars. The pattern comes from the slug, so every ticket has its own. */
export function Bars({ seed }: { seed: string }) {
  const widths = [...seed.repeat(46)].slice(0, 46).map((c, i) => 1 + ((c.charCodeAt(0) * (i + 3)) % 4));
  const starts = widths.map((_, i) => widths.slice(0, i).reduce((a, b) => a + b, 0));
  const total = starts[45] + widths[45];
  return (
    <svg className="ticket-bars" viewBox={`0 0 ${total} 40`} preserveAspectRatio="none" aria-hidden="true">
      <path d={starts.map((x, i) => (i % 2 ? "" : `M${x} 0h${widths[i]}v40h-${widths[i]}z`)).join("")} fill="currentColor" />
    </svg>
  );
}

/** Rubber stamp of the booking office, a little short of ink. */
export function Stamp() {
  return (
    <svg className="ticket-stamp" viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <path id="stamp-top" d="M25 80a55 55 0 0 1 110 0" />
        <path id="stamp-bottom" d="M16 80a64 64 0 0 0 128 0" />
      </defs>
      <g fill="none" stroke="currentColor">
        <circle cx="80" cy="80" r="74" strokeWidth="5" strokeDasharray="190 5 120 3 80 8" />
        <circle cx="80" cy="80" r="46" strokeWidth="2.5" />
      </g>
      <g fill="currentColor" textAnchor="middle" fontWeight="800" style={{ fontFamily: "var(--font-sign)", fontStretch: "85%" }}>
        <text fontSize="17"><textPath href="#stamp-top" startOffset="50%">ZAIB JUNCTION</textPath></text>
        <text fontSize="14"><textPath href="#stamp-bottom" startOffset="50%">BOOKING OFFICE</textPath></text>
        <text x="80" y="78" fontSize="23">CHECKED</text>
        <text x="80" y="98" fontSize="17" lang="hi">शुभ यात्रा</text>
      </g>
    </svg>
  );
}

/** The bilingual strip across the top of every ticket. */
export const TicketHead = () => (
  <div className="ticket-head">
    <p><span lang="hi">यात्रा टिकट</span> Journey Ticket</p>
    <p><span lang="hi">शुभ यात्रा</span> Happy Journey</p>
  </div>
);

interface HaltProps { no: number; title: string; id?: string; children: React.ReactNode }
/** One tear-off coupon, for one section of the page. */
export const Halt = ({ no, title, id, children }: HaltProps) => (
  <section id={id} className="coupon halt-coupon">
    <p className="halt-no">
      <span className="ticket-label">Halt</span>
      <b>{String(no).padStart(2, "0")}</b>
    </p>
    <div className="halt-body">
      <h2>{title}</h2>
      {children}
    </div>
  </section>
);
