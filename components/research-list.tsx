"use client";

import Link from "next/link";
import { useState } from "react";
import type { ResearchMeta } from "@/lib/research";
import { LinkButton } from "./link-button";
import { Title } from "./title";

const labels = { all: "All", paper: "Paper", report: "Report", note: "Note" };
type Filter = keyof typeof labels;

/** Type, date and status on one line. Used on the cards and at the top of an article. */
export function ResearchFacts({ item }: { item: ResearchMeta }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-base">
      <span className="font-medium">{item.listOnly ? "Ongoing" : labels[item.type]}</span>
      {(item.period ?? item.date) && <span className="text-muted">{item.period ?? item.date}</span>}
      {item.status && <span className="pill pill-green">{item.status}</span>}
    </div>
  );
}

export function ResearchLinks({ item }: { item: ResearchMeta }) {
  return (
    <div className="flex flex-wrap gap-3">
      <LinkButton href={item.code} label="Code" icon="code" primary />
      <LinkButton href={item.pdf || item.externalUrl} label="Report" icon="file" />
    </div>
  );
}

/** Cards on alternating sides of a line; a single column on small screens. */
export function ResearchTimeline({ items, level = 2 }: { items: ResearchMeta[]; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <div className="timeline">
      {items.map((item) => (
        <div key={item.slug} className="timeline-item">
          <article className="card reveal p-5 sm:p-6">
            <ResearchFacts item={item} />
            <H className="mt-3.5 text-xl leading-snug">
              {item.listOnly ? <Title text={item.title} /> : <Link href={`/research/${item.slug}`} className="link"><Title text={item.title} /></Link>}
            </H>
            <p className="mt-2.5 mb-5 text-muted">{item.summary}</p>
            <ResearchLinks item={item} />
          </article>
        </div>
      ))}
    </div>
  );
}

export function ResearchList({ items }: { items: ResearchMeta[] }) {
  const [type, setType] = useState<Filter>("all");
  const types: Filter[] = ["all", ...new Set(items.filter((i) => !i.listOnly).map((i) => i.type))];
  const shown = items.filter((i) => type === "all" || (i.type === type && !i.listOnly));
  return (
    <>
      <div role="group" aria-label="Filter by type" className="mb-12 flex flex-wrap justify-center gap-2">
        {types.map((t) => (
          <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={`btn ${type === t ? "btn-main" : ""}`}>
            {labels[t]}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} shown</p>
      <ResearchTimeline items={shown} />
    </>
  );
}
