import Image from "next/image";
import CopyEmail from "@/components/station/CopyEmail";
import { Bars, Field, Halt, Stamp, TicketHead } from "@/components/ticket/parts";
import { CHANNELS, CLOSING_LINE, EMAIL, RESUME } from "@/data/contact";
import { EXPERIENCE } from "@/data/experience";
import { PROJECTS } from "@/data/projects";
import { ABOUT, SITE, STATION_BOARD } from "@/data/site";
import { GUARDS_VAN, STACK } from "@/data/stack";
import ProjectTable from "./ProjectTable";

const PNR = "310-1234500";

function Front() {
  return (
    <div className="coupon ticket-front">
      <div className="ticket-main">
        <TicketHead />
        <div className="ticket-names">
          <p lang="hi">{STATION_BOARD.hindi}</p>
          <h1 className="ticket-name">{STATION_BOARD.english}</h1>
          <p lang="ur" dir="rtl">{STATION_BOARD.urdu}</p>
        </div>
        <p className="ticket-outcome">{SITE.tagline}</p>
        <dl className="ticket-form">
          <Field label="PNR No.">{PNR}</Field>
          <Field label="Train No. & Name">12345 Zaib Express</Field>
          <Field label="Coaches" className="row">{PROJECTS.length} projects</Field>
          <Field label="From" className="half">Brainwaves</Field>
          <Field label="To" className="half">Build Files</Field>
          <Field label="Passenger" className="half">{SITE.name}</Field>
          <Field label="Role" className="half">{SITE.role}</Field>
          <Field label="Remarks" className="wide">{STATION_BOARD.altitude}</Field>
        </dl>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={RESUME} target="_blank" rel="noopener" className="plate plate-sign">View Resume</a>
          <a href={`mailto:${EMAIL}`} className="plate plate-blue">Send an email</a>
        </div>
      </div>
      <div className="ticket-stub">
        <Image
          src="/zaib-avatar.webp"
          alt="Illustration of Zaib in glasses and a black T-shirt, arms folded"
          width={600}
          height={676}
          sizes="168px"
          preload
          className="ticket-portrait"
        />
        <div aria-hidden="true">
          <span className="ticket-label">PNR No.</span>
          <span className="ticket-value">{PNR}</span>
        </div>
        <div aria-hidden="true">
          <span className="ticket-label">Halts</span>
          <span className="ticket-value">5</span>
        </div>
        <div aria-hidden="true">
          <span className="ticket-label">Fare</span>
          <span className="ticket-value">Your attention</span>
        </div>
        <Bars seed="zaib-express" />
        <Stamp />
      </div>
    </div>
  );
}

/** Every word of the portfolio on one long ticket, with none of the scenery. Server rendered. */
export default function ExpressContent() {
  return (
    <div className="ticket-roll">
      <Front />

      <Halt no={1} id="about" title={ABOUT.heading}>
        <div className="mt-4 max-w-[62ch] space-y-4">
          {ABOUT.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
      </Halt>

      <Halt no={2} id="experience" title="Experience">
        <div className="mt-7">
          {EXPERIENCE.map((job) => (
            <article key={job.company} className="job">
              <h3>{job.company}</h3>
              <dl className="ticket-form">
                <Field label="Travelling as" className="half">{job.role}</Field>
                <Field label="Journey dates" className="half">{job.period}</Field>
              </dl>
              <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </article>
          ))}
        </div>
      </Halt>

      <Halt no={3} id="projects" title="Projects">
        <ProjectTable />
      </Halt>

      <Halt no={4} id="stack" title="Tech stack">
        <dl className="ticket-form">
          {STACK.map((w) => (
            <Field key={w.code} label={w.category} className="wide">
              <span className="as-typed">{w.items.join(", ")}</span>
            </Field>
          ))}
        </dl>
        <p className="ticket-remark">{GUARDS_VAN}</p>
      </Halt>

      <Halt no={5} id="contact" title={CLOSING_LINE}>
        <dl className="ticket-form">
          <Field label="Email" className="wide">
            <a href={`mailto:${EMAIL}`} className="ink-link as-typed">{EMAIL}</a>
          </Field>
          {CHANNELS.map((c) => (
            <Field key={c.label} label={c.label} className="row">
              <a href={c.href} target="_blank" rel="noopener" className="ink-link as-typed">{c.value}</a>
            </Field>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${EMAIL}`} className="plate plate-blue">Send an email</a>
          <a href={RESUME} target="_blank" rel="noopener" className="plate plate-sign">View Resume</a>
          <CopyEmail />
        </div>
      </Halt>
    </div>
  );
}
