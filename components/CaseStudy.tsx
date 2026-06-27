"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { caseStudies } from "@/content/profile";
import Section from "./ui/Section";
import LottiePlayer from "./ui/LottiePlayer";

export default function CaseStudy() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const total = caseStudies.length;
  const cs = caseStudies[index];

  const go = (next: number) => {
    setDir(next > index || (index === total - 1 && next === 0) ? 1 : -1);
    setIndex((next + total) % total);
  };

  const cols = [
    { label: "Vấn đề", text: cs.problem },
    { label: "Giải pháp", text: cs.solution },
    { label: "Kết quả", text: cs.result },
  ];

  return (
    <Section id="case" index="08" eyebrow="Case study" title="Câu chuyện đằng sau dự án" alt>
      <div className="relative">
        {/* nút điều hướng */}
        <div className="mb-5 flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-muted">
            {String(index + 1).padStart(2, "0")}
            <span className="text-muted/50"> / {String(total).padStart(2, "0")}</span>
          </span>
          <div className="flex gap-2">
            <button
              aria-label="Trước"
              onClick={() => go(index - 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-lg transition-colors hover:border-accent hover:text-accent"
            >
              ‹
            </button>
            <button
              aria-label="Sau"
              onClick={() => go(index + 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-lg transition-colors hover:border-accent hover:text-accent"
            >
              ›
            </button>
          </div>
        </div>

        {/* slide */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="card p-6 sm:p-8"
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <LottiePlayer
                    src={cs.lottie}
                    label="LOTTIE / Mockup minh hoạ"
                    className="h-16 w-16 shrink-0"
                  />
                  <h3 className="text-xl font-bold">{cs.name}</h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {cols.map((c) => (
                    <div key={c.label} className="rounded-xl bg-bg-alt p-4">
                      <h4 className="text-sm font-semibold">{c.label}</h4>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{c.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {cs.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="flex flex-col items-center gap-1 rounded-xl border border-line bg-white p-4 text-center"
                  >
                    <span className="text-2xl font-bold text-teal">{m.value}</span>
                    <span className="text-[13px] text-muted">{m.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* dots */}
        <div className="mt-6 flex justify-center gap-2">
          {caseStudies.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => go(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-7 bg-accent" : "w-2.5 bg-line hover:bg-muted"
              }`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
