import { repos } from "@/content/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";

export default function OpenSource() {
  return (
    <Section id="opensource" index="12" eyebrow="GitHub" title="Dự án mã nguồn mở">
      <div className="grid gap-6 md:grid-cols-2">
        {repos.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.1}>
            <a href={r.href} className="card flex h-full flex-col gap-3 transition-transform hover:-translate-y-1">
              <h3 className="font-semibold text-accent">{r.name}</h3>
              <p className="text-sm text-muted">{r.desc}</p>
              <div className="mt-1 flex gap-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                  {r.language}
                </span>
                <span>★ {r.stars}</span>
                <span>⑂ {r.forks}</span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
