import { posts } from "@/content/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";

export default function Blog() {
  return (
    <Section id="blog" index="11" eyebrow="Blog" title="Bài viết kỹ thuật" center>
      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <a href={p.href} className="card flex h-full flex-col gap-3 transition-transform hover:-translate-y-1">
              <div className="aspect-[16/9] rounded-xl bg-ph" />
              <h3 className="text-base font-semibold">{p.title}</h3>
              <span className="mt-auto text-[13px] text-muted">
                {p.date} · {p.readMins} phút đọc
              </span>
            </a>
          </Reveal>
        ))}
      </div>
      <div className="mt-7 text-center">
        <a href="#" className="btn btn-ghost">
          Xem tất cả bài viết →
        </a>
      </div>
    </Section>
  );
}
