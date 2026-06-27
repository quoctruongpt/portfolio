import { profile } from "@/content/profile";
import Reveal from "./ui/Reveal";
import LottiePlayer from "./ui/LottiePlayer";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pb-20 pt-36"
      style={{
        background:
          "radial-gradient(1200px 400px at 80% -10%, #eef1ff 0%, transparent 60%), radial-gradient(900px 380px at 0% 10%, #fff0f2 0%, transparent 55%)",
      }}
    >
      <div className="container-x grid items-center gap-12 md:grid-cols-2">
        <Reveal className="flex flex-col gap-5">
          <span className="eyebrow">{profile.role}</span>
          <h1 className="text-[clamp(38px,6vw,52px)] font-bold leading-[1.1]">
            Xin chào, tôi là <span className="grad-text">{profile.name}</span>
          </h1>
          <p>{profile.tagline}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              Xem dự án
            </a>
            <a href="#cv" className="btn btn-ghost">
              Tải CV
            </a>
          </div>
          <div className="mt-3 flex items-center gap-3 text-[13px] text-muted">
            <LottiePlayer
              src="/lottie/Scroll down.json"
              label="↓"
              className="h-8 w-8"
              loop
            />
            Cuộn xuống khám phá
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <LottiePlayer
            src="/lottie/coding.json"
            label="LOTTIE: coding"
            className="mx-auto h-[340px] w-full max-w-[460px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
