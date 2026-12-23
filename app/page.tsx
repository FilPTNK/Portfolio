import Image from "next/image";
import Link from "next/link";
import { Contact } from "@/components/contact";
import { Icon, type IconName } from "@/components/icon";
import { LinkButton } from "@/components/link-button";
import { ResearchTimeline } from "@/components/research-list";
import { profile, skills } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import { allResearch } from "@/lib/research";

const badges: IconName[] = ["sigma", "network", "guitar"];

export default function Home() {
  return (
    <>
      <main id="main">
        <section id="top" className="hero grid min-h-[100svh] place-items-center pt-24 pb-16 text-center">
          <div className="wrap">
            <h1 className="hero-title text-[clamp(2.9rem,9vw,6.25rem)] leading-[1.05] font-bold tracking-[-0.04em]">Hey, I’m Thinh.</h1>
            <p className="mx-auto mt-6 max-w-[38rem] text-lg leading-relaxed text-balance text-soft md:text-xl md:leading-relaxed">{profile.tagline}</p>
            <div className="mt-9 flex justify-center gap-5" aria-hidden="true">
              {badges.map((b) => <span key={b} className="badge"><Icon name={b} size={30} /></span>)}
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href="#projects" className="btn btn-main">See my work</a>
              <a href="#research" className="btn">Read my research</a>
            </div>
          </div>
        </section>

        <section id="projects" className="wrap py-20 md:py-28">
          <h2 className="h-section grad-pink reveal">Projects</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
            {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </section>

        <section id="research" className="wrap py-20 md:py-28">
          <h2 className="h-section grad-green reveal">Research activities</h2>
          <p className="reveal mt-3 mb-12 text-center text-muted">Papers, reports and notes from what I’m studying.</p>
          <ResearchTimeline items={allResearch().slice(0, 4)} level={3} />
          <div className="mt-12 text-center"><Link href="/research" className="btn">See all research</Link></div>
        </section>

        <section id="skills" className="wrap py-20 md:py-28">
          <h2 className="h-section grad-pink reveal">Tools and foundations</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
            {skills.map((s) => (
              <div key={s.title} className="card reveal p-6 sm:p-7">
                <h3 className="text-center text-2xl">{s.title}</h3>
                <dl className="mt-6 space-y-5">
                  {s.groups.map((g) => (
                    <div key={g.label}>
                      <dt className="text-base text-muted">{g.label}</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {g.items.map((item) => <span key={item} className="pill pill-purple">{item}</span>)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Contact />
    </>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="card card-link reveal flex flex-col overflow-hidden">
      <div className="relative aspect-[16/10] border-b border-line">
        <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 768px) 530px, 100vw" className="object-cover object-top" />
      </div>
      <div className="flex grow flex-col p-6 sm:p-7">
        <h3 className="text-2xl">{p.title}</h3>
        <p className="mt-2.5 mb-5 text-soft">{p.summary}</p>
        <ul aria-label="Built with" className="mb-7 flex flex-wrap gap-2">
          {p.stack.map((s) => <li key={s} className="pill">{s}</li>)}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3">
          <LinkButton href={p.code} label="Code" icon="code" primary />
          {p.live !== undefined && <LinkButton href={p.live} label="Live" icon="external" />}
        </div>
      </div>
    </article>
  );
}
