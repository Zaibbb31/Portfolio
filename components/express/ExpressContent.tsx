import Image from "next/image";
import CopyEmail from "@/components/station/CopyEmail";
import { CHANNELS, CLOSING_LINE, EMAIL, RESUME } from "@/data/contact";
import { EXPERIENCE } from "@/data/experience";
import { ABOUT } from "@/data/site";
import { GUARDS_VAN, STACK } from "@/data/stack";
import ProjectTable from "./ProjectTable";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 py-12 sm:py-16">
      <h2 id={`${id}-title`} className="mb-7 text-4xl sm:text-5xl">{title}</h2>
      {children}
    </section>
  );
}

/** Every word of the portfolio with none of the scenery. Server rendered. */
export default function ExpressContent() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Section id="about" title={ABOUT.heading}>
        <div className="max-w-[62ch] space-y-4 text-lg">
          {ABOUT.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
          {EXPERIENCE.map((job) => (
            <article key={job.company}>
              <div className="border-y-4 border-double border-ink py-3">
                <h3 className="text-3xl">{job.company}</h3>
                <p className="mt-1 text-base">
                  {job.role}, <span className="whitespace-nowrap">{job.period}</span>
                </p>
              </div>
              <ul className="mt-4 list-[square] space-y-2.5 pl-5 marker:text-oxblood">
                {job.points.map((pt) => <li key={pt} className="pl-1">{pt}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <ProjectTable />
      </Section>

      <Section id="stack" title="Tech stack">
        <dl className="border-t-4 border-ink">
          {STACK.map((w) => (
            <div key={w.code} className="grid gap-x-8 gap-y-1 border-b border-ink/50 py-4 md:grid-cols-[19rem_1fr]">
              <dt className="font-sign text-xl leading-snug font-bold [font-stretch:85%]">{w.category}</dt>
              <dd>{w.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-base text-soot">{GUARDS_VAN}</p>
      </Section>

      <Section id="contact" title="Contact">
        <div className="ticket grid gap-7 px-8 py-8 sm:grid-cols-[9rem_1fr] sm:px-12 sm:py-10">
          <Image
            src="/zaib-portrait.webp"
            alt="Zaib in sunglasses, looking away from the camera"
            width={600}
            height={679}
            sizes="144px"
            className="w-28 border-4 border-white sm:w-36"
          />
          <div>
            <p className="font-sign text-3xl leading-tight font-bold [font-stretch:80%] sm:text-4xl">{CLOSING_LINE}</p>
            <p className="mt-2 break-words">{EMAIL}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`mailto:${EMAIL}`} className="plate plate-blue">Send an email</a>
              <a href={RESUME} target="_blank" rel="noopener" className="plate plate-sign">View Resume</a>
              <CopyEmail />
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {CHANNELS.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noopener" className="ink-link">{c.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}
