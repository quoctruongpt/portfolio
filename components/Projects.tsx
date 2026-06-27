import { projects } from "@/content/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";

export default function Projects() {
  return (
    <Section id="projects" index="07" eyebrow="Portfolio" title="Dự án nổi bật" center>
      <div className="space-y-5">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1}>
            <div className="card flex flex-col gap-6 md:flex-row">
              {/* Left: meta */}
              <div className="flex flex-col gap-3 md:w-52 md:shrink-0">
                <div>
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <p className="mt-0.5 text-sm text-muted">{p.period}</p>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex gap-1.5">
                    <span className="text-muted shrink-0">Vai trò:</span>
                    <span>{p.role}</span>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="text-muted shrink-0">Quy mô:</span>
                    <span>{p.teamSize}</span>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="text-muted shrink-0">Nền tảng:</span>
                    <span>{p.platforms.join(", ")}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="hidden w-px shrink-0 bg-border md:block" />

              {/* Right: details */}
              <div className="flex flex-1 flex-col gap-4">
                <div>
                  <p className="mb-1.5 text-sm font-semibold">Bối cảnh</p>
                  <p className="text-sm text-muted">{p.context.purpose}</p>
                  <p className="mt-1.5 text-sm text-muted">
                    <span className="font-medium text-foreground">Vấn đề:</span>{" "}
                    {p.context.problem}
                  </p>
                </div>
                <div>
                  <p className="mb-1.5 text-sm font-semibold">Key Contributions</p>
                  <ul className="space-y-1 text-sm text-muted">
                    {p.myRole.map((r, j) => (
                      <li key={j}>• {r}</li>
                    ))}
                  </ul>
                </div>
                {p.links.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-2 pt-1">
                    {p.links.map((l) => (
                      <a key={l.label} href={l.href} className="btn btn-ghost px-3.5 py-2 text-[13px]">
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
