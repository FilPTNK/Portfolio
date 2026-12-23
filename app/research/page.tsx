import type { Metadata } from "next";
import { Contact } from "@/components/contact";
import { ResearchList } from "@/components/research-list";
import { allResearch } from "@/lib/research";

export const metadata: Metadata = { title: "Research", description: "Papers, reports and notes by Ha Quoc Thinh." };

export default function ResearchPage() {
  return (
    <>
      <main id="main" className="wrap min-h-[80svh] pt-32 pb-20 md:pt-36 md:pb-24">
        <h1 className="h-section grad-green mb-8">Research activities</h1>
        <ResearchList items={allResearch()} />
      </main>
      <Contact />
    </>
  );
}
