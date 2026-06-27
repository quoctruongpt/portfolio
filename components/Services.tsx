import { services } from "@/content/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import LottiePlayer from "./ui/LottiePlayer";

export default function Services() {
  return (
    <Section
      id="what"
      index="04"
      eyebrow="Dịch vụ"
      title="Tôi làm gì?"
      alt
      center
    >
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.1}>
            <div className="card flex h-full flex-col gap-4">
              <LottiePlayer
                src={s.lottie}
                label={s.title}
                className="h-24 w-24"
              />
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <ul className="flex flex-wrap items-center gap-x-1 gap-y-2">
                {s.items.map((item, idx) => (
                  <>
                    <li key={item} className="text-sm text-muted">
                      {item}
                    </li>
                    {idx < s.items.length - 1 && (
                      <span
                        key={`dot-${idx}`}
                        className="text-muted select-none"
                      >
                        ·
                      </span>
                    )}
                  </>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
