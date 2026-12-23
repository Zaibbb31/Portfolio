import Image from "next/image";
import type { Figure, Part, Stop } from "@/data/work";

function Figures({ items, phones }: { items: Figure[]; phones?: boolean }) {
  const single = items.length === 1;
  const cols = phones ? "phones" : single ? "" : items.length % 3 === 0 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";
  return (
    <div className={`mt-8 grid gap-6 ${cols}`}>
      {items.map((f) => (
        <figure key={f.src} className={single ? (f.notes ? "figure-split" : "max-w-3xl") : undefined}>
          <Image
            src={f.src}
            alt={f.alt}
            width={f.width}
            height={f.height}
            sizes={phones ? "260px" : single ? "(max-width: 800px) 100vw, 768px" : "(max-width: 640px) 100vw, 50vw"}
          />
          {f.caption && (
            <figcaption>
              {f.caption}
              {f.text && <span className="figure-text">{f.text}</span>}
              {f.notes?.map((n) => (
                <span key={n.title} className="figure-text figure-note"><b>{n.title}</b> {n.text}</span>
              ))}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

const Prose = ({ items }: { items: string[] }) => (
  <div className="mt-4 max-w-[62ch] space-y-4">{items.map((b) => <p key={b}>{b}</p>)}</div>
);

function Block({ part }: { part: Omit<Part, "title" | "tag"> }) {
  return (
    <>
      {part.body && <Prose items={part.body} />}
      {part.points && <ul>{part.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
      {part.cards && (
        <dl className="stop-cards">
          {part.cards.map((c) => (
            <div key={c.title}>
              <dt>{c.tag && <span className="ticket-label">{c.tag}</span>}{c.title}</dt>
              <dd>{c.text}</dd>
            </div>
          ))}
        </dl>
      )}
      {part.figures && <Figures items={part.figures} phones={part.phones} />}
      {part.quote && <blockquote>{part.quote}</blockquote>}
      {part.table && (
        <table className="stop-table">
          <thead><tr>{part.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {part.table.rows.map(([first, ...rest]) => (
              <tr key={first}><th scope="row">{first}</th>{rest.map((c) => <td key={c}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      )}
      {part.after && <Prose items={part.after} />}
    </>
  );
}

/** Everything printed on one coupon of a case study. */
export default function StopBody({ stop }: { stop: Stop }) {
  return (
    <>
      {stop.thinking && (
        <p className="stop-thinking"><span className="ticket-label">My thinking</span>{stop.thinking}</p>
      )}
      <Block part={stop} />
      {stop.parts?.map((p, i) => (
        <div key={p.title ?? i} className="stop-part">
          {p.tag && <span className="ticket-label">{p.tag}</span>}
          {p.title && <h3>{p.title}</h3>}
          <Block part={p} />
        </div>
      ))}
    </>
  );
}
