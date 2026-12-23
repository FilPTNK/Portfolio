import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ResearchType = "paper" | "report" | "note";
export type ResearchMeta = {
  slug: string;
  title: string;
  date: string;
  period?: string;
  type: ResearchType;
  status?: string;
  featured?: boolean;
  /** Shown in lists, but has no page of its own. */
  listOnly?: boolean;
  tags: string[];
  summary: string;
  /** Leave "" until you have the link: the button then shows "Coming soon". */
  code?: string;
  pdf?: string;
  externalUrl?: string;
};

const dir = path.join(process.cwd(), "content", "research");
const types = ["paper", "report", "note"];

function read(file: string) {
  const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
  for (const key of ["title", "date", "type", "summary"]) {
    if (typeof data[key] !== "string" || !data[key]) {
      throw new Error(`content/research/${file}: "${key}" is missing or is not text. Dates need quotes, e.g. "2026-09-30".`);
    }
  }
  if (!types.includes(data.type)) throw new Error(`content/research/${file}: type must be one of ${types.join(", ")}.`);
  const meta = { tags: [], ...data, slug: file.replace(/\.mdx$/, "") } as unknown as ResearchMeta;
  return { meta, content };
}

/** All entries, featured first, then newest. Files starting with "_" are ignored. */
export function allResearch(): ResearchMeta[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map((f) => read(f).meta)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.date.localeCompare(a.date));
}

export function getResearch(slug: string) {
  const known = allResearch().find((r) => r.slug === slug && !r.listOnly);
  return known ? read(`${slug}.mdx`) : null;
}
