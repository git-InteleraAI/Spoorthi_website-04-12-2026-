
import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = true,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`mb-12 ${
        centered
          ? "mx-auto max-w-[780px] text-center"
          : "max-w-[730px]"
      }`}
    >
      {eyebrow && (
        <p className="eyebrow mb-4">{eyebrow}</p>
      )}

      <h2 className="heading-section text-forest">
        {title}
      </h2>

      {description && (
        <p className="body-copy mt-5">
          {description}
        </p>
      )}
    </Reveal>
  );
}
