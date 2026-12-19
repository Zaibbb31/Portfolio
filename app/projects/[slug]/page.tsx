import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/station/Footer";
import PageHeader from "@/components/station/PageHeader";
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
            className="h-auto w-full border-2 border-ink"
          />
          {f.caption && <figcaption className="mt-2 text-base text-soot">{f.caption}</figcaption>}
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
      <main id="content">
        {/* The coach side: oxblood livery with the cream window band. */}
        <div className="bg-oxblood text-paper">
          <div className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-8 sm:pt-14">
            <p className="board-label text-sm text-sign">{project.coach}</p>
            <h1 className="mt-2 text-6xl sm:text-8xl">{project.title}</h1>
            <p className="mt-4 max-w-[52ch] text-lg sm:text-xl">{project.outcome}</p>
            {project.note && <p className="mt-3 font-bold text-sign">{project.note}</p>}
          </div>
          <div className="border-y-[10px] border-stone bg-ink">
            <div className="mx-auto max-w-6xl sm:px-8 sm:py-6">
              <Image
                src={project.hero.src}
                alt={project.hero.alt}
                width={project.hero.width}
                height={project.hero.height}
                sizes="(max-width: 1152px) 100vw, 1088px"
                preload
                className="max-h-[78svh] w-full object-cover"
              />
            </div>
          </div>
          <dl className="mx-auto grid max-w-6xl gap-x-8 gap-y-4 px-5 py-7 sm:grid-cols-3 sm:px-8">
            {project.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-base text-stone">{f.label}</dt>
                <dd className="font-sign text-xl leading-snug font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          {/* Stops along one line, like the route map inside a suburban coach. */}
          <ol className="border-l-[6px] border-ir-blue">
            {project.stops.map((s) => (
              <li key={s.title} className="relative pb-16 pl-7 last:pb-4 sm:pl-12">
                <span aria-hidden="true" className="absolute top-1 -left-[15px] size-6 rounded-full border-[6px] border-ir-blue bg-paper" />
                <h2 className="max-w-[22ch] text-4xl sm:text-5xl">{s.title}</h2>
                <div className="mt-4 max-w-[62ch] space-y-4">
                  {s.body.map((b) => <p key={b}>{b}</p>)}
                </div>
                {s.points && (
                  <ul className="mt-4 max-w-[62ch] list-[square] space-y-2 pl-5 marker:text-oxblood">
                    {s.points.map((pt) => <li key={pt} className="pl-1">{pt}</li>)}
                  </ul>
                )}
                {s.figures && <Figures items={s.figures} />}
              </li>
            ))}
          </ol>

          <div className="mt-14 flex flex-wrap gap-3">
            {project.links?.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener" className="plate plate-sign">{l.label}</a>
            ))}
            <Link href={`/projects/${next.slug}`} className="plate plate-blue">
              Next coach: {next.title} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
