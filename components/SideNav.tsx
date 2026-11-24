"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { navItems } from "@/lib/brand";

type SubItem = { id: string; text: string };

/** Headings inside a section that become sub-entries in the menu. */
const SUB_SELECTOR = "h3.h-sub, span.t, [data-nav]";
/** Too generic to be useful on their own in a menu. */
const SKIP = new Set(["do", "don't", "don’t"]);

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");

function indexSections() {
  const found: Record<string, SubItem[]> = {};
  for (const item of navItems) {
    const section = document.getElementById(item.id);
    if (!section) continue;
    const list: SubItem[] = [];
    section.querySelectorAll<HTMLElement>(SUB_SELECTOR).forEach((el) => {
      const text = (el.dataset.nav || el.textContent || "").trim();
      if (!text || SKIP.has(text.toLowerCase())) return;
      // Anchor on the card for app mockup labels, otherwise on the heading itself.
      const target = el.matches("span.t") ? (el.parentElement ?? el) : el;
      if (!target.id) target.id = `${item.id}-${slug(text)}`;
      target.style.scrollMarginTop = "24px";
      list.push({ id: target.id, text });
    });
    found[item.id] = list;
  }
  return found;
}

export function SideNav() {
  const [active, setActive] = useState<string>(navItems[0].id);
  const [subs, setSubs] = useState<Record<string, SubItem[]>>({});
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Index the sub-headings from the rendered page, so the menu follows the content.
  useEffect(() => {
    const frame = requestAnimationFrame(() => setSubs(indexSections()));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Highlight the section crossing the middle of the viewport.
  useEffect(() => {
    const targets = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // "/" focuses search, Esc closes the drawer.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if (e.key === "/" && !typing) {
        e.preventDefault();
        setOpen(true);
        inputRef.current?.focus();
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const q = norm(query.trim());
  const results = useMemo(() => {
    return navItems
      .map((item) => {
        const children = subs[item.id] ?? [];
        if (!q) return { item, children, hit: true, subHit: false };
        const terms = q.split(/\s+/);
        const hay = norm(`${item.label} ${item.title} ${item.keywords}`);
        const sectionHit = terms.every((t) => hay.includes(t));
        const childHits = children.filter((c) => {
          const h = norm(`${c.text} ${item.title}`);
          return terms.every((t) => h.includes(t));
        });
        const subHit = childHits.length > 0;
        return { item, children: subHit ? childHits : children, hit: sectionHit || subHit, subHit };
      })
      .filter((r) => r.hit);
  }, [q, subs]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
    setOpen(false);
  };

  const firstTarget = () => {
    const r = results[0];
    if (!r) return null;
    // Prefer the matching sub-heading over its section when there is one.
    return r.subHit ? r.children[0].id : r.item.id;
  };

  return (
    <>
      <button
        type="button"
        className="sidenav-toggle"
        aria-expanded={open}
        aria-controls="sidenav"
        onClick={() => {
          setOpen((v) => !v);
          setTimeout(() => inputRef.current?.focus(), 50);
        }}
      >
        <span aria-hidden="true">{open ? "✕" : "☰"}</span> Menu
      </button>
      {open && <div className="sidenav-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}

      <nav id="sidenav" className={open ? "sidenav is-open" : "sidenav"} aria-label="Daftar bagian">
        <div className="sidenav__head">
          <span className="sidenav__brand">Deliver</span>
          <span className="sidenav__sub">Brand Guidelines</span>
        </div>

        <div className="sidenav__search">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="m13 13 4 4" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            placeholder="Cari… (logo, warna)"
            aria-label="Cari bagian brand guideline"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const id = firstTarget();
                if (id) go(id);
              } else if (e.key === "Escape" && query) {
                e.stopPropagation();
                setQuery("");
              }
            }}
          />
          {!query && <kbd>/</kbd>}
        </div>

        <ul className="sidenav__list">
          {results.map(({ item, children }) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? "sidenav__sec active" : "sidenav__sec"}
                aria-current={active === item.id ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
              >
                <span className="num">{item.label.slice(0, 2)}</span>
                {item.title}
              </a>
              {children.length > 0 && (q || active === item.id) && (
                <ul className="sidenav__subs">
                  {children.map((c) => (
                    <li key={c.id}>
                      <a
                        href={`#${c.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          go(c.id);
                        }}
                      >
                        {c.text}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          {results.length === 0 && <li className="sidenav__empty">Tidak ada hasil untuk “{query}”.</li>}
        </ul>
      </nav>
    </>
  );
}
