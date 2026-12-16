import { Meetings } from "./Meetings";
import { meetings } from "@/store/meetings";
import { useRef, useState } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, Maximize, X } from "lucide-react";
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
  const features = [t.geneva, t.garden];
  const photos = [...t.visits, ...features].flatMap(v =>
    v.photos.map(p => ({ ...p, title: v.title, date: p.dated ? v.date : null }))
  );
  for (const item of meetings) {
    const [title, caption] = item[language];
    photos.push({
      src: item.src,
      title,
      caption,
      date: item.date,
      dated: true,
    });
    if (item.extra)
      photos.push({
        src: item.extra,
        title,
        caption: "extraCaption" in item ? item.extraCaption[language] : caption,
        date: item.date,
        dated: true,
      });
  }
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
  const renderCover = (
    v: (typeof t.visits)[number] | (typeof features)[number]
  ) => {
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
      <button
        type="button"
        className="cover"
        aria-haspopup="dialog"
        aria-label={label + " · " + v.title}
        onClick={() => openPhoto(cover.src)}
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
    );
  };
  return (
    <section id="highlights" aria-labelledby="highlights-title">
      <h2 id="highlights-title">
        {t.title} <mark>{t.accent}</mark>
      </h2>
      <div className="visits">
        {t.visits.map(v => {
          return (
            <article className="visit" key={v.photos[0].src}>
              {renderCover(v)}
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
                    {v.reference.label}{" "}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="inline-block align-text-bottom"
                      size={17}
                    />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <div className="features">
        {features.map(story => (
          <article className="visit" key={story.id} id={story.id}>
            {renderCover(story)}
            <div className="info">
              <div className="where">{story.place}</div>
              <h3>{story.title}</h3>
              <p>{story.body}</p>
              <StoryLinks links={story.links} />
            </div>
          </article>
        ))}
      </div>
      <article className="washington">
        <StoryHeading story={t.washington} />
        <StoryBody story={t.washington} />
      </article>
      <Meetings language={language} open={openPhoto} />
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
