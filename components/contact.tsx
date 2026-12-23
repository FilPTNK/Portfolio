import fs from "node:fs";
import path from "node:path";
import { profile } from "@/data/profile";
import { CopyEmail } from "./copy-email";
import { Icon, type IconName } from "./icon";

export function Contact() {
  const hasCv = fs.existsSync(path.join(process.cwd(), "public", "cv.pdf"));
  return (
    <footer id="contact" className="flex min-h-[65svh] flex-col">
      <div className="wrap my-auto py-20 text-center">
        <h2 className="h-section grad-blue reveal">Say hi</h2>
        <div className="reveal mx-auto mt-10 max-w-md space-y-3">
          <Row href={`mailto:${profile.email}`} icon="mail" tint="from-[#ef4444] to-[#ec4899]" label={profile.email} />
          <Row href={profile.github} icon="code" tint="from-[#2563eb] to-[#9333ea]" label="GitHub" />
          {hasCv && <Row href="/cv.pdf" icon="file" tint="from-[#15803d] to-[#2563eb]" label="Download CV" />}
        </div>
        <div className="reveal mt-6"><CopyEmail email={profile.email} /></div>
      </div>
      <p className="wrap border-t border-line py-7 text-center text-base text-muted">{profile.name}, Ho Chi Minh City</p>
    </footer>
  );
}

function Row({ href, icon, tint, label }: { href: string; icon: IconName; tint: string; label: string }) {
  const external = href.startsWith("http");
  return (
    <a href={href} className="card card-link flex items-center gap-4 p-3.5 text-left" {...(external && { target: "_blank", rel: "noreferrer" })}>
      <span className={`grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-r text-white ${tint}`}><Icon name={icon} /></span>
      <span className="min-w-0 truncate">{label}</span>
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
