
import { useState } from "react";

type ProfilePhotoProps = {
  name: string;
  slug: string;
  size?: "card" | "detail";
};

export default function ProfilePhoto({
  name,
  slug,
  size = "card",
}: ProfilePhotoProps) {
  const [imageError, setImageError] = useState(false);

  const imagePath = `/images/${slug}.png`;

  const initials = name
    .replace(/^(Mr\.|Dr\.)\s*/, "")
    .split(" ")
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("");

  const dimensions =
    size === "detail"
      ? "h-36 w-36 md:h-44 md:w-44"
      : "h-24 w-24";

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full border-4 border-white bg-[#eaf4e7] shadow-lg ${dimensions}`}
    >
      {imageError ? (
        <div className="flex h-full w-full items-center justify-center font-serif text-3xl font-semibold text-[#367f38]">
          {initials}
        </div>
      ) : (
        <img
          key={imagePath}
          src={imagePath}
          alt={name}
          className="h-full w-full object-cover object-top"
          loading="lazy"
          onError={() => setImageError(true)}
        />
      )}
    </div>
  );
}
