import { profile } from "@/content/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import LottiePlayer from "./ui/LottiePlayer";

export default function About() {
  return (
    <Section id="about" index="02" alt>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <Reveal>
          <LottiePlayer
            src="/lottie/developer.json"
            label="LOTTIE / Avatar"
            className="mx-auto h-[300px] w-full max-w-[420px]"
          />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-4">
          <span className="eyebrow">
            <span className="mr-2 text-muted/70">02</span>Về tôi
          </span>
          <h2 className="h-sec">Một chút về hành trình của tôi</h2>
          <p className="lead">{profile.intro}</p>
          <div className="mt-2 flex flex-wrap gap-2.5">
            {profile.coreChips.map((c) => (
              <span key={c} className="chip">
                {c}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
