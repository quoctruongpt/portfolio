import { stats } from "@/content/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import AnimatedCounter from "./ui/AnimatedCounter";

export default function Highlights() {
  return (
    <Section id="highlights" index="03" eyebrow="Con số" title="Điểm nổi bật" center>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="card flex flex-col items-center py-7 text-center">
              <div className="text-[34px] font-bold text-accent">
                <AnimatedCounter value={s.value} />
              </div>
              <div className="mt-1.5 text-[13px] text-muted">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
