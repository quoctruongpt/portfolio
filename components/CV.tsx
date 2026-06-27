import { profile } from "@/content/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import LottiePlayer from "./ui/LottiePlayer";

export default function CV() {
  return (
    <Section id="cv" index="13">
      <Reveal>
        <div className="flex flex-col items-center gap-8 rounded-3xl border border-line bg-gradient-to-br from-accent-soft to-coral-soft p-9 md:flex-row">
          <LottiePlayer
            src="/lottie/my_cv.json"
            label="LOTTIE: document"
            className="h-40 w-40 flex-none"
          />
          <div className="flex flex-col gap-3 text-center md:text-left">
            <h2 className="h-sec">Tải CV của tôi</h2>
            <p className="lead">Bản PDF đầy đủ kinh nghiệm, kỹ năng và dự án.</p>
            <div className="flex flex-wrap justify-center gap-3 md:justify-start">
              <a href={profile.cv.href} download className="btn btn-primary">
                ⬇ Tải CV (PDF)
              </a>
              <a href={profile.cv.viewHref} target="_blank" className="btn btn-ghost">
                Xem online
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
