"use client";

import { useState } from "react";

export default function FaqAccordion({
  items,
}: {
  items: { q: string; a: string; open?: boolean }[];
}) {
  const [open, setOpen] = useState<number | null>(
    Math.max(0, items.findIndex((item) => item.open)),
  );

  return (
    <div className="st-faq-list">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q} className={`st-faq-item${isOpen ? " is-open" : ""}`}>
            <button
              type="button"
              className="st-faq-q"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span>{item.q.replace(/\s*\+\s*$/, "")}</span>
              <span className="st-faq-icon">+</span>
            </button>
            <div className="st-faq-a">
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
