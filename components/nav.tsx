"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const links = [
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const path = usePathname();
  const [spied, setSpied] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setSpied("");
    if (path !== "/") return;
    // A section is current while it crosses a thin line 40% down the screen.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSpied(e.target.id)),
      { rootMargin: "-40% 0px -59% 0px" },
    );
    ["top", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);

  const current = path.startsWith("/research") ? "research" : spied;
  const items = (onClick?: () => void) =>
    links.map((l) => (
      <li key={l.id}>
        <Link
          href={`/#${l.id}`}
          onClick={onClick}
          aria-current={current === l.id ? "true" : undefined}
          className={`flex min-h-11 items-center transition-colors hover:text-accent ${current === l.id ? "font-medium text-accent" : "text-muted"}`}
        >
          {l.label}
        </Link>
      </li>
    ));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <nav aria-label="Main" className="wrap">
        <div className="flex min-h-16 items-center justify-between">
          <Link href="/#top" onClick={() => setOpen(false)} className="flex min-h-11 items-center font-semibold tracking-tight">
            {profile.name}
          </Link>
          <button
            type="button"
            className="-mr-2 min-h-11 cursor-pointer px-2 font-medium md:hidden"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <ul className="hidden gap-8 md:flex">{items()}</ul>
        </div>
        {open && <ul id="nav-links" className="border-t border-line py-2 md:hidden">{items(() => setOpen(false))}</ul>}
      </nav>
    </header>
  );
}
