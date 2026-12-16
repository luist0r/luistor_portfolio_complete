import { GalleryRow, type GalleryCard } from "./Meetings";
import { meetings } from "@/store/meetings";
import { useRef, useState } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, X } from "lucide-react";
import { useLanguage } from "@/store/language";
import { highlights } from "@/store/highlights";
import "./highlights.css";

type Story = typeof highlights.es.washington;
function StoryLinks({ links }: Pick<Story, "links">) {
  return (
    <div className="story-links">
      {links.map(({ url, label }) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer">
          {label}{" "}
          <ArrowUpRight
            aria-hidden="true"
            className="inline-block align-text-bottom"
            size={17}
          />
        </a>
      ))}
    </div>
  );
}
function StoryHeading({ story }: { story: Story }) {
  return (
    <div>
      <div className="story-meta">
        <b>{story.year}</b>
        {story.place}
      </div>
      <h3>{story.title}</h3>
    </div>
  );
}
function StoryBody({ story }: { story: Story }) {
  return (
    <div>
      <p>{story.body}</p>
      <StoryLinks links={story.links} />
    </div>
  );
}

export function Highlights() {
  const { language } = useLanguage();
  const es = language === "es";
  const t = highlights[language];
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const start = useRef(0);
  const latestFirst = (a: GalleryCard, b: GalleryCard) =>
    b.date.localeCompare(a.date);
  const washington: GalleryCard[] = meetings
    .map(item => {
      const [title, body] = item[language];
      const pictures: GalleryCard["photos"] = [
        { src: item.src, caption: body, dated: true },
      ];
      if (item.extra)
        pictures.push({
          src: item.extra,
          caption: "extraCaption" in item ? item.extraCaption[language] : body,
          dated: true,
        });
      return { title, body, date: item.date, y: item.y, photos: pictures };
    })
    .reverse()
    .sort(latestFirst);
  const visits: GalleryCard[] = [
    t.garden,
    t.geneva,
    ...t.visits
      .slice()
      .reverse()
      .map(v => ({ ...v, links: v.reference ? [v.reference] : [] })),
  ];
  visits.sort(latestFirst);
  const photos = [...washington, ...visits].flatMap(v =>
    v.photos.map(p => ({ ...p, title: v.title, date: p.dated ? v.date : null }))
  );
  const openPhoto = (src: string) => {
    setIndex(photos.findIndex(p => p.src === src));
    dialog.current?.showModal();
  };
  const current = index === null ? null : photos[index];
  const step = (dx: number) =>
    setIndex(i =>
      i === null ? null : (i + dx + photos.length) % photos.length
    );
  const date = (iso: string) => {
    if (iso.length === 4) return iso;
    const [year, month, day] = iso.split("-");
    const months = es
      ? "ene feb mar abr may jun jul ago sep oct nov dic"
      : "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec";
    return [Number(day), months.split(" ")[Number(month) - 1], year].join(" ");
  };
  const shared = {
    language,
    open: openPhoto,
    formatDate: date,
    renderLinks: (links: Story["links"]) => <StoryLinks links={links} />,
  };
  return (
    <section id="highlights" aria-labelledby="highlights-title">
      <h2 id="highlights-title">
        {t.title} <mark>{t.accent}</mark>
      </h2>
      <GalleryRow
        {...shared}
        id="encuentros"
        title={es ? "Encuentros en Washington" : "Meetings in Washington"}
        kicker="Georgetown · 2026–2025"
        items={washington}
      />
      <GalleryRow
        {...shared}
        id="visitas"
        title={es ? "Proyectos y visitas" : "Projects and visits"}
        kicker={
          es
            ? "Guatemala y Europa · 2024–2020"
            : "Guatemala and Europe · 2024–2020"
        }
        items={visits}
      />
      <article className="washington">
        <StoryHeading story={t.washington} />
        <StoryBody story={t.washington} />
      </article>

      <article className="voices">
        <div>
          <StoryHeading story={t.interviews} />
          <p>{t.interviews.body}</p>
        </div>
        <StoryLinks links={t.interviews.links} />
      </article>
      <dialog
        ref={dialog}
        aria-labelledby="photo-title"
        onClose={() => setIndex(null)}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onClick={e => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="bar">
          <span id="photo-title">
            {current?.date && date(current.date) + " · "}
            {current?.title}
          </span>
          <button
            type="button"
            className="close-photo"
            aria-label={es ? "Cerrar galería" : "Close gallery"}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        {current && (
          <img
            key={current.src}
            src={current.src}
            alt={current.caption}
            onTouchStart={e => {
              start.current = e.changedTouches[0].clientX;
            }}
            onTouchEnd={e => {
              const dx = e.changedTouches[0].clientX - start.current;
              if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
            }}
          />
        )}
        <div className="foot">
          <button
            type="button"
            aria-label={es ? "Foto anterior" : "Previous photo"}
            onClick={() => step(-1)}
          >
            <ArrowLeft />
          </button>
          <div aria-live="polite">
            <b className="counter">
              {(index ?? 0) + 1} / {photos.length}
            </b>
            {current?.caption}
          </div>
          <button
            type="button"
            aria-label={es ? "Foto siguiente" : "Next photo"}
            onClick={() => step(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </section>
  );
}
