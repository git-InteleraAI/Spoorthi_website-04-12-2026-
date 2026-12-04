
import { Leaf } from "lucide-react";
import Reveal from "./Reveal";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageIntro({
  eyebrow,
  title,
  description,
}: PageIntroProps) {
  return (
    <section className="soft-background relative isolate overflow-hidden border-b border-[#e5ebe0] py-20 lg:py-28">
      <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-80 w-80 rounded-full bg-[#e4f0dd] opacity-60 blur-3xl" />

      <div className="container-site text-center">
        <Reveal className="mx-auto max-w-[920px]">
          <p className="eyebrow mb-5 flex items-center justify-center gap-2">
            <Leaf size={16} />
            {eyebrow}
          </p>

          <h1 className="heading-display text-[clamp(2.6rem,5.5vw,5rem)] text-forest">
            {title}
          </h1>

          <p className="body-copy mx-auto mt-7 max-w-[720px] text-base md:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
