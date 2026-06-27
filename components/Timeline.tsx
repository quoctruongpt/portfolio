import { timeline } from "@/content/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";

export default function Timeline() {
  return (
    <Section id="career" index="10" eyebrow="Kinh nghiệm" title="Hành trình sự nghiệp" alt>
      <div className="relative pl-8">
        <span className="absolute left-2 top-1.5 bottom-1.5 w-0.5 bg-line" />
        {timeline.map((t, i) => (
          <Reveal key={t.year} delay={i * 0.1}>
            <div className="relative pb-9 last:pb-0">
              <span className="absolute -left-[31px] top-0.5 h-[18px] w-[18px] rounded-full border-[3px] border-accent bg-white" />
              <div className="font-bold text-accent">{t.year}</div>
              <strong className="text-[15px]">
                {t.role} @ {t.company}
              </strong>
              {t.desc && <p className="mt-2 text-sm text-muted">{t.desc}</p>}
              {t.items && (
                <ul className="mt-2 space-y-1">
                  {t.items.map((item, j) => (
                    <li key={j} className="flex gap-2 text-sm text-muted">
                      <span className="mt-0.5 shrink-0 text-accent">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
