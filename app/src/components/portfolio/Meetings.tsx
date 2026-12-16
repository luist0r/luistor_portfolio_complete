import { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Maximize } from "lucide-react";
import type { Language } from "@/store/language";
import { meetings } from "@/store/meetings";
import "./meetings.css";

export function Meetings({
  language,
  open,
}: {
  language: Language;
  open: (src: string) => void;
}) {
  const es = language === "es";
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [visible, setVisible] = useState(1);
  const update = () => {
    const row = track.current;
    if (!row) return;
    const stride =
      row.children[1].getBoundingClientRect().left -
      row.children[0].getBoundingClientRect().left;
    const count = Math.max(1, Math.floor((row.clientWidth + 4) / stride));
    setVisible(count);
    setPosition(
      row.scrollLeft + row.clientWidth >= row.scrollWidth - 2
        ? meetings.length - count
        : Math.max(0, Math.round(row.scrollLeft / stride))
    );
  };
  useEffect(() => {
    const observer = new ResizeObserver(update);
    if (track.current) observer.observe(track.current);
    return () => observer.disconnect();
  }, []);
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
    <article id="encuentros" aria-labelledby="meeting-title">
      <div className="meeting-header">
        <div>
          <span>Georgetown · 2025–2026</span>
          <h3 id="meeting-title">
            {es ? "Encuentros en Washington" : "Meetings in Washington"}
          </h3>
        </div>
        <div className="meeting-controls">
          <span aria-live="polite">
            {position + 1}
            {visible > 1 ? "–" + (position + visible) : ""} / {meetings.length}
          </span>
          <button
            type="button"
            disabled={position === 0}
            aria-label={es ? "Encuentro anterior" : "Previous encounter"}
            onClick={() => move(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            disabled={position + visible >= meetings.length}
            aria-label={es ? "Siguiente encuentro" : "Next encounter"}
            onClick={() => move(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="meeting-track" ref={track} onScroll={update}>
        {meetings.map(item => (
          <button
            key={item.src}
            className="meeting-card"
            type="button"
            aria-haspopup="dialog"
            onClick={() => open(item.src)}
          >
            <span className="meeting-photo">
              <img
                alt=""
                loading="lazy"
                decoding="async"
                src={item.src}
                style={{ objectPosition: "50% " + item.y + "%" }}
              />
              <span>
                <Maximize size={17} aria-hidden="true" />
                {item.extra ? 2 : 1}
              </span>
            </span>
            <span className="meeting-text">
              <time dateTime={item.date}>
                {item.date.slice(8)} NOV {item.date.slice(0, 4)}
              </time>
              <strong>{item[language][0]}</strong>
              <span>{item[language][1]}</span>
            </span>
          </button>
        ))}
      </div>
    </article>
  );
}
