"use client";

import { useState } from "react";

export function SaintReelEmbed({
  videoId,
  title,
  playLabel,
}: {
  videoId: string;
  title: string;
  playLabel: string;
}) {
  const [play, setPlay] = useState(false);
  const thumb = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div className="cst-reelFrame">
      {play ? (
        <iframe
          title={title}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <button type="button" className="cst-reelFacade" onClick={() => setPlay(true)} aria-label={`${playLabel}: ${title}`}>
          <img src={thumb} alt="" width={480} height={854} loading="lazy" decoding="async" />
          <span className="cst-reelPlay">{playLabel}</span>
        </button>
      )}
    </div>
  );
}
