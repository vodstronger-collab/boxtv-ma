"use client";

import { useState } from "react";

export type AccordionItem = {
  title: string;
  content: React.ReactNode;
};

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.title} className="panel overflow-hidden">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span className="font-display font-semibold">{item.title}</span>
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[var(--border)] text-zinc-300 transition ${
                  isOpen ? "rotate-45 bg-white/10" : ""
                }`}
              >
                +
              </span>
            </button>
            {isOpen ? (
              <div className="border-t border-[var(--border)] px-5 py-4 text-sm leading-relaxed text-[var(--text-muted)]">
                {item.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
