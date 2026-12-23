import { evaluate } from "@mdx-js/mdx";
import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as runtime from "react/jsx-runtime";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { Contact } from "@/components/contact";
import { ResearchFacts, ResearchLinks } from "@/components/research-list";
import { Title } from "@/components/title";
import { allResearch, getResearch } from "@/lib/research";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allResearch().filter((r) => !r.listOnly).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getResearch((await params).slug);
  return post ? { title: post.meta.title, description: post.meta.summary } : {};
}

export default async function ResearchPost({ params }: Props) {
  const post = getResearch((await params).slug);
  if (!post) notFound();
  const { meta, content } = post;
  const { default: Body } = await evaluate(content, {
    ...runtime,
    remarkPlugins: [remarkGfm, remarkMath],
    rehypePlugins: [rehypeSlug, rehypeKatex, rehypeHighlight],
  });

  return (
    <>
      <main id="main" className="wrap pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-[42rem]">
        <Link href="/research" className="link inline-block py-2">All research</Link>
        <div className="mt-6"><ResearchFacts item={meta} /></div>
        <h1 className="mt-4 text-[clamp(1.75rem,3.6vw,2.6rem)] tracking-[-0.03em]"><Title text={meta.title} /></h1>
        <div className="mt-6"><ResearchLinks item={meta} /></div>
        </div>
        <div className="prose mt-12">
          <Body components={{ table: (props) => <div className="table" tabIndex={0} role="region" aria-label="Table"><table {...props} /></div> }} />
        </div>
      </main>
      <Contact />
    </>
  );
}
