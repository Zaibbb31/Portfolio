import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/station/Footer";
import PageHeader from "@/components/station/PageHeader";
import Ticket from "@/components/ticket/Ticket";
import { getProject, PROJECTS, type Figure } from "@/data/projects";

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.title} | Zaib`,
    description: project.outcome,
    openGraph: { title: `${project.title} | Zaib`, description: project.outcome, images: [project.hero.src] },
  };
}

function Figures({ items }: { items: Figure[] }) {
  const cols = items.length === 1 ? "" : items.length % 3 === 0 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";
  return (
    <div className={`mt-8 grid gap-6 ${cols}`}>
      {items.map((f) => (
        <figure key={f.src} className={items.length === 1 ? "max-w-3xl" : undefined}>
          <Image
            src={f.src}
            alt={f.alt}
            width={f.width}
            height={f.height}
            sizes={items.length === 1 ? "(max-width: 800px) 100vw, 768px" : "(max-width: 640px) 100vw, 50vw"}
          />
          {f.caption && <figcaption>{f.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

  return (
    <>
      <PageHeader back="/express#projects" label="All projects" />
      <main id="content" className="ticket-desk">
        <div className="ticket-roll">
          <Ticket project={project} />
          {project.stops.map((s, i) => (
            <section key={s.title} className="coupon halt-coupon">
              <p className="halt-no">
                <span className="ticket-label">Halt</span>
                <b>{String(i + 1).padStart(2, "0")}</b>
              </p>
              <div className="halt-body">
                <h2>{s.title}</h2>
                <div className="mt-4 max-w-[62ch] space-y-4">
                  {s.body.map((b) => <p key={b}>{b}</p>)}
                </div>
                {s.points && <ul>{s.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
                {s.figures && <Figures items={s.figures} />}
              </div>
            </section>
          ))}
          <section className="coupon ticket-onward">
            <div>
              <span className="ticket-label">Onward journey</span>
              <h2>{next.title}</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {project.links?.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener" className="plate plate-sign">{l.label}</a>
              ))}
              <Link href={`/projects/${next.slug}`} className="plate plate-blue">
                Board the next coach <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
