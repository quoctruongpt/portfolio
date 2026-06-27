import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  index: string; // số thứ tự hiển thị, vd "03"
  eyebrow?: string;
  title?: string;
  alt?: boolean; // nền xen kẽ
  center?: boolean;
  children: ReactNode;
};

/** Wrapper chuẩn cho mỗi section: padding, container, nền xen kẽ, tiêu đề. */
export default function Section({
  id,
  index,
  eyebrow,
  title,
  alt = false,
  center = false,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-20 sm:py-24 ${alt ? "bg-bg-alt" : "bg-base"}`}
    >
      <div className="container-x">
        {(eyebrow || title) && (
          <Reveal
            className={`mb-9 flex flex-col gap-2 ${center ? "items-center text-center" : ""}`}
          >
            {eyebrow && (
              <span className="eyebrow">
                <span className="mr-2 text-muted/70">{index}</span>
                {eyebrow}
              </span>
            )}
            {title && <h2 className="h-sec">{title}</h2>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
