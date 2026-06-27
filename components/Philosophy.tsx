"use client";

import { principles } from "@/content/profile";
import Section from "./ui/Section";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MdCode, MdOpenInFull, MdSpeed, MdStar, MdLightbulb,
} from "react-icons/md";

const icons = [MdCode, MdOpenInFull, MdSpeed, MdStar, MdLightbulb];
const gradients = [
  "from-violet-500 to-indigo-500",
  "from-blue-500 to-cyan-500",
  "from-orange-500 to-amber-500",
  "from-rose-500 to-pink-500",
  "from-emerald-500 to-teal-500",
];
const softBg = [
  "bg-violet-50 border-violet-100",
  "bg-blue-50 border-blue-100",
  "bg-orange-50 border-orange-100",
  "bg-rose-50 border-rose-100",
  "bg-emerald-50 border-emerald-100",
];
const textAccent = [
  "text-violet-600",
  "text-blue-600",
  "text-orange-600",
  "text-rose-600",
  "text-emerald-600",
];
const dotColor = [
  "bg-violet-500",
  "bg-blue-500",
  "bg-orange-500",
  "bg-rose-500",
  "bg-emerald-500",
];

export default function Philosophy() {
  const [active, setActive] = useState(0);
  const p = principles[active];
  const Icon = icons[active];

  return (
    <Section id="philosophy" index="06" eyebrow="Triết lý" title="Nguyên tắc làm việc" alt>
      <div className="grid gap-4 md:grid-cols-[260px_1fr]">

        {/* Left: tab list */}
        <div className="flex flex-col gap-2">
          {principles.map((item, i) => {
            const TabIcon = icons[i];
            const isActive = i === active;
            return (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`group flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-200 ${
                  isActive
                    ? `${softBg[i]} shadow-sm`
                    : "border-transparent hover:bg-white hover:border-line"
                }`}
              >
                <span
                  className={`flex h-8 w-8 flex-none items-center justify-center rounded-xl transition-all ${
                    isActive
                      ? `bg-gradient-to-br ${gradients[i]} text-white shadow-sm`
                      : "bg-line/60 text-muted group-hover:bg-line"
                  }`}
                >
                  <TabIcon className="h-4 w-4" />
                </span>
                <span
                  className={`text-sm font-medium transition-colors ${
                    isActive ? textAccent[i] : "text-ink/70 group-hover:text-ink"
                  }`}
                >
                  {item.title}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="tab-indicator"
                    className={`ml-auto h-1.5 w-1.5 rounded-full ${dotColor[i]}`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right: content */}
        <div className="relative overflow-hidden rounded-2xl border border-line bg-white">
          {/* large bg number */}
          <span
            className={`pointer-events-none absolute -right-4 -top-6 select-none text-[120px] font-black leading-none opacity-[0.04] ${textAccent[active]}`}
          >
            {String(active + 1).padStart(2, "0")}
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col gap-5 p-8"
            >
              {/* Header */}
              <div className="flex items-center gap-4">
                <span
                  className={`flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-gradient-to-br ${gradients[active]} text-white shadow-md`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-medium text-muted">
                    {String(active + 1).padStart(2, "0")} / {String(principles.length).padStart(2, "0")}
                  </p>
                  <h3 className="text-xl font-bold text-ink">{p.title}</h3>
                </div>
              </div>

              {/* Divider */}
              <div className={`h-px w-full bg-gradient-to-r ${gradients[active]} opacity-20`} />

              {/* Desc */}
              {p.desc && (
                <p className="text-[15px] leading-relaxed text-ink/70">{p.desc}</p>
              )}

              {/* Items */}
              {p.items && (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {p.items.map((item) => (
                    <li key={item} className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium ${softBg[active]} ${textAccent[active]}`}>
                      <span className={`h-1.5 w-1.5 rounded-full flex-none ${dotColor[active]}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
