import { profile } from "@/content/profile";

const links = [
  { href: "#about", label: "Giới thiệu" },
  { href: "#projects", label: "Dự án" },
  { href: "#blog", label: "Bài viết" },
  { href: "#contact", label: "Liên hệ" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1f2430] py-12 text-[#cbd2e0]">
      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 font-bold text-white">
            <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-accent to-teal" />
            {profile.name}
          </div>
          <nav className="flex flex-wrap gap-5 text-sm">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex gap-3">
            {profile.socials.slice(0, 3).map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#333a4a] text-[#cbd2e0] transition-colors hover:bg-accent hover:text-white"
              >
                {s.label === "Email" && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                )}
                {s.label === "GitHub" && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                )}
                {s.label === "Zalo" && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                )}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#333a4a] pt-5 text-[13px] text-muted">
          <span>© 2026 {profile.name}. Built with Next.js + Lottie.</span>
          <a href="#hero" className="hover:text-white">
            ↑ Về đầu trang
          </a>
        </div>
      </div>
    </footer>
  );
}
