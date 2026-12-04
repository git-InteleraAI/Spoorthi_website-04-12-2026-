
import type { LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  number?: string;
  label?: string;
};

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  number,
  label,
}: FeatureCardProps) {
  return (
    <Reveal className="h-full">
      <article className="premium-card group flex h-full flex-col p-7 lg:p-8">
        <div className="mb-7 flex items-center justify-between">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eaf4e6] text-leaf transition-transform duration-300 group-hover:scale-110">
            <Icon size={29} strokeWidth={1.7} />
          </div>

          {number && (
            <span className="font-serif text-xl text-[#a1b49d]">
              {number}
            </span>
          )}
        </div>

        {label && (
          <p className="eyebrow mb-3">
            {label}
          </p>
        )}

        <h3 className="font-serif text-[22px] font-semibold text-forest">
          {title}
        </h3>

        <p className="mt-4 text-sm leading-7 text-[#607164]">
          {description}
        </p>
      </article>
    </Reveal>
  );
}
