import { useCallback, useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Maximize } from "lucide-react";
import type { Language } from "@/store/language";
import type { ReactNode } from "react";
import "./meetings.css";

export interface GalleryCard {
  id?: string;
  title: string;
  date: string;
  body: string;
  place?: string;
  paired?: boolean;
  y?: number;
  photos: { src: string; caption: string; dated: boolean }[];
  links?: { label: string; url: string }[];
}
export function GalleryRow({
  language,
  open,
  items,
  id,
  title,
  kicker,
  formatDate,
  renderLinks,
}: {
  language: Language;
  open: (src: string) => void;
  items: GalleryCard[];
  id: string;
  title: string;
  kicker: string;
  formatDate: (iso: string) => string;
  renderLinks: (links: NonNullable<GalleryCard["links"]>) => ReactNode;
}) {
  const total = items.length;
  const es = language === "es";
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [visible, setVisible] = useState(1);
  const update = useCallback(() => {
    const row = track.current;
    if (!row) return;
    const stride =
      row.children[1].getBoundingClientRect().left -
      row.children[0].getBoundingClientRect().left;
    const count = Math.max(1, Math.floor((row.clientWidth + 4) / stride));
    setVisible(count);
    setPosition(
      row.scrollLeft + row.clientWidth >= row.scrollWidth - 2
        ? total - count
        : Math.max(0, Math.round(row.scrollLeft / stride))
    );
  }, [total]);
  useEffect(() => {
    const observer = new ResizeObserver(update);
    if (track.current) observer.observe(track.current);
    return () => observer.disconnect();
  }, [update]);
  const move = (step: number) => {
    const row = track.current;
    if (!row) return;
    const stride =
      row.children[1].getBoundingClientRect().left -
      row.children[0].getBoundingClientRect().left;
    row.scrollBy({
      left: stride * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  return (
    <article className="gallery-row" id={id} aria-labelledby={id + "-title"}>
      <div className="meeting-header">
        <div>
          <span>{kicker}</span>
          <h3 id={id + "-title"}>{title}</h3>
        </div>
        <div className="meeting-controls">
          <span aria-live="polite">
            {position + 1}
            {visible > 1 ? "–" + (position + visible) : ""} / {total}
          </span>
          <button
            type="button"
            disabled={position === 0}
            aria-label={es ? "Tarjeta anterior" : "Previous card"}
            onClick={() => move(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            disabled={position + visible >= total}
            aria-label={es ? "Tarjeta siguiente" : "Next card"}
            onClick={() => move(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="meeting-track" ref={track} onScroll={update}>
        {items.map(item => {
          const cover = item.photos[0];
          const pair = item.paired && item.photos.length === 2;
          return (
            <div key={cover.src} className="meeting-card" id={item.id}>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={
                  item.title +
                  " · " +
                  item.photos.length +
                  (es ? " foto" : " photo") +
                  (item.photos.length > 1 ? "s" : "")
                }
                onClick={() => open(cover.src)}
              >
                <span className={"meeting-photo" + (pair ? " paired" : "")}>
                  <img
                    alt={cover.caption}
                    loading="lazy"
                    decoding="async"
                    src={cover.src}
                    style={{ objectPosition: "50% " + (item.y ?? 50) + "%" }}
                  />
                  {pair && (
                    <img
                      alt={item.photos[1].caption}
                      src={item.photos[1].src}
                      loading="lazy"
                    />
                  )}
                  <span>
                    <Maximize size={17} aria-hidden="true" />
                    {item.photos.length}
                  </span>
                </span>
                <span className="meeting-text">
                  <time dateTime={item.date}>
                    {formatDate(item.date)}
                    {item.place && " · " + item.place}
                  </time>
                  <strong>{item.title}</strong>
                </span>
              </button>
              <p>{item.body}</p>
              {item.links?.length ? renderLinks(item.links) : null}
            </div>
          );
        })}
      </div>
    </article>
  );
}
