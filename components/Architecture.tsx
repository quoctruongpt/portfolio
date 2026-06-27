import { architectureLayers, architectureNote } from "@/content/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";

export default function Architecture() {
  return (
    <Section id="architecture" index="09" eyebrow="Kỹ thuật" title="Kiến trúc hệ thống" center>
      <p className="lead mx-auto mb-9 -mt-4 text-center">{architectureNote}</p>
      <div className="flex flex-col items-stretch justify-center gap-3.5 md:flex-row">
        {architectureLayers.map((l, i) => (
          <Reveal key={l.title} delay={i * 0.1} className="flex flex-1 flex-col items-center gap-3.5 md:flex-row">
            <div className="w-full flex-1 rounded-2xl border border-line bg-white px-4 py-5 text-center font-semibold">
              {l.title}
              <span className="mt-1 block text-xs font-normal text-muted">{l.sub}</span>
            </div>
            {i < architectureLayers.length - 1 && (
              <span className="rotate-90 text-xl text-muted md:rotate-0">→</span>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
