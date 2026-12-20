import Image from "next/image";
import { CLASS_LABEL, PROJECTS, type Project } from "@/data/projects";
import { SITE } from "@/data/site";
import "./ticket.css";

interface FieldProps { label: string; className?: string; children: React.ReactNode }
const Field = ({ label, className, children }: FieldProps) => (
  <div className={className}>
    <dt className="ticket-label">{label}</dt>
    <dd className="ticket-value">{children}</dd>
  </div>
);

/** Decorative bars. The pattern comes from the slug, so every ticket has its own. */
function Bars({ seed }: { seed: string }) {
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
function Stamp() {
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

/** Front of the ticket: the form, the details typed on it, and the counterfoil. */
export default function Ticket({ project }: { project: Project }) {
  const [coach, train] = project.coach.split(" / ");
  const { berth } = CLASS_LABEL[project.class];
  const pnr = `310-${train}${String(PROJECTS.indexOf(project) + 1).padStart(2, "0")}`;
  const [role, ...facts] = project.facts;
  return (
    <>
      <div className="coupon ticket-front">
        <div className="ticket-main">
          <div className="ticket-head">
            <p><span lang="hi">यात्रा टिकट</span> Journey Ticket</p>
            <p><span lang="hi">शुभ यात्रा</span> Happy Journey</p>
          </div>
          <h1 className="ticket-name">{project.title}</h1>
          <p className="ticket-outcome">{project.outcome}</p>
          <dl className="ticket-form">
            <Field label="PNR No.">{pnr}</Field>
            <Field label="Train No. & Name">{train} Zaib Express</Field>
            <Field label="Class" className="row">{project.class.replace("-", " ")} ({berth})</Field>
            <Field label="From" className="half">Brainwaves</Field>
            <Field label="To" className="half">Build Files</Field>
            <Field label="Passenger">{SITE.name}</Field>
            <Field label={role.label}>{role.value}</Field>
            <Field label="Status" className="row">CNF {coach}</Field>
            {facts.map((f) => <Field key={f.label} label={f.label} className="half">{f.value}</Field>)}
            <Field label="Via" className="wide">{project.tags.join(" - ")}</Field>
          </dl>
          {project.note && <p className="ticket-remark"><span className="ticket-label">Remarks</span>{project.note}</p>}
        </div>
        <div className="ticket-stub" aria-hidden="true">
          <div>
            <span className="ticket-label">Coach</span>
            <span className="ticket-coach">{coach}</span>
          </div>
          <div>
            <span className="ticket-label">PNR No.</span>
            <span className="ticket-value">{pnr}</span>
          </div>
          <div>
            <span className="ticket-label">Halts</span>
            <span className="ticket-value">{project.stops.length}</span>
          </div>
          <div>
            <span className="ticket-label">Fare</span>
            <span className="ticket-value">Your attention</span>
          </div>
          <Bars seed={project.slug} />
          <Stamp />
        </div>
      </div>
      <div className="coupon ticket-photo">
        <Image
          src={project.hero.src}
          alt={project.hero.alt}
          width={project.hero.width}
          height={project.hero.height}
          sizes="(max-width: 1152px) 100vw, 1088px"
          preload
        />
      </div>
    </>
  );
}
