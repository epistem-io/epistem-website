"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type TocItem = { id: string; label: string };

// Distance from the top of the viewport at which a section counts as "current":
// the fixed navbar plus a little breathing room.
const ACTIVE_OFFSET = 150;

export function LegalToc({
  items,
  related,
  labels,
}: {
  items: TocItem[];
  related: { href: string; label: string };
  /** Headings of the list and of the link to the other page, in the page's language. */
  labels: { toc: string; seeAlso: string };
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const update = () => {
      let current = headings[0]?.id ?? "";
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > ACTIVE_OFFSET) break;
        current = heading.id;
      }
      setActiveId(current);
    };

    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, [items]);

  // Keep the current item in view when the list is taller than the screen.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLElement>(`[data-toc-id="${activeId}"]`);
    if (!nav || !link) return;
    if (nav.scrollHeight <= nav.clientHeight) return;
    nav.scrollTop = link.offsetTop - nav.clientHeight / 2;
  }, [activeId]);

  return (
    <nav
      ref={navRef}
      aria-label={labels.toc}
      className="sticky top-[112px] max-h-[calc(100vh-136px)] overflow-y-auto pr-2"
    >
      <p className="font-lp-text-l-semibold text-text-icons-base-main">
        {labels.toc}
      </p>

      <ul className="mt-3 space-y-0.5">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                data-toc-id={item.id}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "block rounded-md px-2.5 py-1.5 font-lp-text-xs-regular transition-colors",
                  active
                    ? "bg-primary-pink font-semibold text-white"
                    : "text-text-icons-base-second hover:bg-primary-red-pink-light hover:text-primary-pink",
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 border-t border-primary-red-pink-light-active pt-4">
        <p className="font-lp-text-xs-regular text-text-icons-base-second">
          {labels.seeAlso}
        </p>
        <Link
          href={related.href}
          className="mt-1 inline-block font-lp-text-s-semibold text-primary-pink underline-offset-2 hover:underline"
        >
          {related.label} →
        </Link>
      </div>
    </nav>
  );
}
