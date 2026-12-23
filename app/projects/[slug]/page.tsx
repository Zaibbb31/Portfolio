import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import StopBody from "@/components/ticket/StopBody";
import Footer from "@/components/station/Footer";
import PageHeader from "@/components/station/PageHeader";
import { Halt } from "@/components/ticket/parts";
import Ticket from "@/components/ticket/Ticket";
import { SHARE_IMAGE } from "@/data/site";
import { getProject, PROJECTS } from "@/data/projects";

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.title} | Zaib`,
    description: project.outcome,
    openGraph: { title: `${project.title} | Zaib`, description: project.outcome, type: "article", siteName: "Zaib's Portfolio", images: [SHARE_IMAGE] },
  };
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
            <Halt key={s.title} no={i + 1} id={`halt-${i + 1}`} title={s.title}>
              <StopBody stop={s} />
              {i === 0 && project.featured && (
                <nav className="stop-part" aria-labelledby="route">
                  <h3 id="route">Get down at any halt</h3>
                  <ol className="halt-list">
                    {project.stops.slice(1).map((next, n) => (
                      <li key={next.title}><a href={`#halt-${n + 2}`}><b>{String(n + 2).padStart(2, "0")}</b>{next.title}</a></li>
                    ))}
                  </ol>
                </nav>
              )}
            </Halt>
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
