import Image from "next/image";
import { CLASS_LABEL, PROJECTS, type Project } from "@/data/projects";
import { SITE } from "@/data/site";
import { Bars, Field, Stamp, TicketHead } from "./parts";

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
          <TicketHead />
          <h1 className="ticket-name">{project.title}</h1>
          {project.headline && <p className="ticket-headline">{project.headline}</p>}
          <p className="ticket-outcome">{project.intro ?? project.outcome}</p>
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
