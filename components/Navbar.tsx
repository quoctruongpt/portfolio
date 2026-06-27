"use client";

import { useState } from "react";
import { profile } from "@/content/profile";

const links = [
  { href: "#about", label: "Giới thiệu" },
  { href: "#what", label: "Tôi làm gì" },
  { href: "#skills", label: "Kỹ năng" },
  { href: "#projects", label: "Dự án" },
  { href: "#blog", label: "Bài viết" },
  { href: "#contact", label: "Liên hệ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/85 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#hero" className="flex items-center gap-2.5 font-bold">
          <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-accent to-teal" />
          {profile.name}
        </a>

        <nav className="hidden gap-6 text-sm font-medium text-[#4b5266] md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-accent">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#cv" className="btn btn-primary hidden px-4 py-2.5 sm:inline-flex">
            Tải CV
          </a>
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span className="h-0.5 w-5 bg-ink" />
            <span className="h-0.5 w-5 bg-ink" />
            <span className="h-0.5 w-5 bg-ink" />
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-line bg-white px-6 py-3 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2 text-sm font-medium text-[#4b5266]"
            >
              {l.label}
            </a>
          ))}
          <a href="#cv" onClick={() => setOpen(false)} className="btn btn-primary mt-2 w-full justify-center">
            Tải CV
          </a>
        </nav>
      )}
    </header>
  );
}
