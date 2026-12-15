"use client";

import Link from "next/link";

export default function TrackControls({
  targetId,
  allHref,
  allLabel = "مشاهده همه",
}: {
  targetId: string;
  allHref?: string;
  allLabel?: string;
}) {
  function scroll(dir: 1 | -1) {
    const track = document.getElementById(targetId);
    if (!track) return;
    track.scrollBy({ left: dir * 280, behavior: "smooth" });
  }

  return (
    <div className="st-sec-controls">
      <button type="button" className="st-slider-btn" aria-label="قبلی" onClick={() => scroll(1)}>
        <span className="st-arrow-glyph">→</span>
      </button>
      <button type="button" className="st-slider-btn" aria-label="بعدی" onClick={() => scroll(-1)}>
        <span className="st-arrow-glyph">←</span>
      </button>
      {allHref ? (
        <Link href={allHref} className="st-btn st-btn-outline">
          {allLabel} <span className="st-arrow-glyph">←</span>
        </Link>
      ) : null}
    </div>
  );
}
