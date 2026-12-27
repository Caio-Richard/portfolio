"use client";

import { useRef, useState } from "react";
import { content } from "@/data/content";
import type { Locale } from "@/data/i18n";

export function ProjectVideo({ locale }: { locale: Locale }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    videoRef.current?.focus();
    // Se o navegador recusar, os controles nativos já estão visíveis.
    videoRef.current?.play().catch(() => {});
  };

  return (
    <figure>
      <div className="screen">
        <video
          ref={videoRef}
          src="/videos/o-fio-da-meada-720p.mp4"
          poster="/videos/o-fio-da-meada-capa.jpg"
          aria-label={content.video.label[locale]}
          controls={started}
          tabIndex={started ? 0 : -1}
          playsInline
          preload="none"
        />
        {started ? null : (
          <button type="button" className="play" onClick={play}>
            <span className="play-button">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span className="play-label">{content.video.play[locale]}</span>
          </button>
        )}
      </div>
      <figcaption className="fine">{content.video.note[locale]}</figcaption>
    </figure>
  );
}
