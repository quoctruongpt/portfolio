"use client";

import { profile } from "@/content/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import LottiePlayer from "./ui/LottiePlayer";

export default function Contact() {
  return (
    <Section id="contact" index="14" alt>
      <div className="grid items-start gap-12 md:grid-cols-2">
        <Reveal className="flex flex-col gap-4">
          <span className="eyebrow">
            <span className="mr-2 text-muted/70">14</span>Liên hệ
          </span>
          <h2 className="h-sec">Cùng làm việc nhé!</h2>
          {/* UI form — nối Formspree/API route để gửi thật ở bước sau */}
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#4b5266]">
              Tên
              <input className="h-11 rounded-[10px] border border-line bg-white px-3" type="text" />
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#4b5266]">
              Email
              <input className="h-11 rounded-[10px] border border-line bg-white px-3" type="email" />
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#4b5266]">
              Lời nhắn
              <textarea className="min-h-[110px] rounded-[10px] border border-line bg-white p-3" />
            </label>
            <button type="submit" className="btn btn-primary self-start">
              Gửi tin nhắn
            </button>
          </form>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-4">
          <LottiePlayer
            src="/lottie/Contact us.json"
            label="LOTTIE: contact / mail"
            className="mx-auto h-[200px] w-full max-w-[360px]"
          />
          <div className="mt-2 flex flex-col gap-3">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} className="flex items-center gap-3 font-medium">
                <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-ph2">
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
                </span>
                {s.handle}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
