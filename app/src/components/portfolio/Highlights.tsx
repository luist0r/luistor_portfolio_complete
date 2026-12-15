import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize, X } from "lucide-react";
import { useLanguage } from "@/store/language";
import { highlights } from "@/store/highlights";
import "./highlights.css";

type Story = typeof highlights.es.geneva;
function StoryLinks({ links }: Pick<Story, "links">) {
  return (
    <div className="story-links">
      {links.map(({ url, label }) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer">
          {label} ↗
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
  const photos = t.visits.flatMap(v =>
    v.photos.map(p => ({ ...p, title: v.title, date: p.dated ? v.date : null }))
  );
  const current = index === null ? null : photos[index];
  const step = (dx: number) =>
    setIndex(i =>
      i === null ? null : (i + dx + photos.length) % photos.length
    );
  const date = (iso: string) => {
    const [year, month, day] = iso.split("-");
    const months = es
      ? "ene feb mar abr may jun jul ago sep oct nov dic"
      : "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec";
    return [Number(day), months.split(" ")[Number(month) - 1], year].join(" ");
  };
  return (
    <section id="highlights" aria-labelledby="highlights-title">
      <h2 id="highlights-title">
        {t.title} <mark>{t.accent}</mark>
      </h2>
      <div className="visits">
        {t.visits.map(v => {
          const count = v.photos.length;
          const label = es
            ? count === 1
              ? "Ver foto"
              : "Ver " + count + " fotos"
            : count === 1
              ? "View photo"
              : "View " + count + " photos";
          const cover = v.photos[0];
          return (
            <article className="visit" key={cover.src}>
              <button
                type="button"
                className="cover"
                aria-haspopup="dialog"
                aria-label={label + " · " + v.title}
                onClick={() => {
                  setIndex(photos.findIndex(p => p.src === cover.src));
                  dialog.current?.showModal();
                }}
              >
                <img
                  src={cover.src}
                  loading="lazy"
                  decoding="async"
                  alt={cover.caption}
                />
                <time className="date" dateTime={v.date}>
                  {date(v.date)}
                </time>
                <span className="num">
                  <Maximize aria-hidden="true" />
                  {label}
                </span>
              </button>
              <div className="info">
                <div className="where">{v.place}</div>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
                {v.reference && (
                  <a
                    className="read"
                    href={v.reference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {v.reference.label} ↗
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <article className="geneva">
        <StoryHeading story={t.geneva} />
        <StoryBody story={t.geneva} />
      </article>
      <div className="field-stories">
        <figure>
          <img
            src={t.field.src}
            alt={t.field.alt}
            loading="lazy"
            decoding="async"
          />
          <figcaption>{t.field.caption}</figcaption>
        </figure>
        <div>
          {[t.garden, t.washington].map(story => (
            <article key={story.year}>
              <StoryHeading story={story} />
              <StoryBody story={story} />
            </article>
          ))}
        </div>
      </div>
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
