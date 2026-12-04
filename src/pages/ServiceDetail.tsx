
import { useEffect, useState } from "react";
import {
  Link,
  useParams,
} from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ImageOff,
  Leaf,
  Sprout,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import Reveal from "../components/Reveal";

import {
  bioenergyServices,
  biofertilizerServices,
  getService,
} from "../data/serviceDetails";

/* ==========================================
   TYPES
========================================== */

type ServiceCategory = "bioenergy" | "biofertilizers";

type ServiceDetailProps = {
  category: ServiceCategory;
};

/* ==========================================
   IMAGE URL HELPER
========================================== */

function getServiceImage(
  category: ServiceCategory,
  slug: string
) {
  if (category === "biofertilizers") {
    return `/images/biofertilizer-${slug}.png`;
  }

  return `/images/${slug}.png`;
}

/* ==========================================
   FOCUS AREA CONTENT HELPER
========================================== */

function getFocusContent(value: unknown): {
  title: string;
  description: string;
} {
  if (typeof value === "string") {
    return {
      title: value,
      description: "",
    };
  }

  if (
    typeof value === "object" &&
    value !== null
  ) {
    const item = value as Record<string, unknown>;

    return {
      title:
        typeof item.title === "string"
          ? item.title
          : "Focus Area",

      description:
        typeof item.description === "string"
          ? item.description
          : "",
    };
  }

  return {
    title: "Focus Area",
    description: "",
  };
}

/* ==========================================
   SERVICE DETAIL PAGE
========================================== */

export default function ServiceDetail({
  category,
}: ServiceDetailProps) {
  const { slug } = useParams<{ slug: string }>();

  const reduceMotion = useReducedMotion();

  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [slug, category]);

  const basePath =
    category === "bioenergy"
      ? "/bioenergy"
      : "/biofertilizers";

  const categoryName =
    category === "bioenergy"
      ? "Bioenergy"
      : "Biofertilizers";

  const services =
    category === "bioenergy"
      ? bioenergyServices
      : biofertilizerServices;

  const service = slug
    ? getService(category, slug)
    : undefined;

  /* ======================================
      INVALID SERVICE
  ====================================== */

  if (!service) {
    return (
      <section className="flex min-h-[65vh] items-center justify-center bg-[#f8fbf6] px-5 py-16">

        <div className="max-w-[580px] text-center">

          <Leaf
            size={48}
            className="mx-auto mb-6 text-[#4c8b4c]"
          />

          <h1 className="font-serif text-4xl font-semibold text-[#174530]">
            Service Not Found
          </h1>

          <p className="mt-5 text-[16px] leading-8 text-[#6a796c]">
            The requested service is not available.
            Please return to the services page.
          </p>

          <Link
            to={basePath}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#174f37] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#286b46]"
          >
            <ArrowLeft size={18} />
            Back to {categoryName}
          </Link>

        </div>

      </section>
    );
  }

  const Icon = service.icon;

  const imageSrc = getServiceImage(
    category,
    service.slug
  );

  const relatedServices = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  const focusAreas = Array.isArray(service.focusAreas)
    ? service.focusAreas
    : [];

  return (
    <>

      {/* ======================================
          1. SERVICE INTRODUCTION
      ====================================== */}

      <section className="relative isolate overflow-hidden border-b border-[#e2ecdd] bg-[#f7fbf4] py-10 lg:py-14">

        {/* BACKGROUND GLOW */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[450px] w-[450px] rounded-full bg-[#e4f2dd] blur-[90px]"
        />

        <div className="container-site">

          {/* BACK NAVIGATION */}
          <Link
            to={basePath}
            className="group mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#4a8051] transition-colors hover:text-[#225d38]"
          >
            <ArrowLeft
              size={17}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />

            Back to {categoryName}
          </Link>

          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

            {/* LEFT — SERVICE TEXT */}

            <Reveal>
              <div className="max-w-[670px]">

                {/* EYEBROW */}
                <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#dce9d7] bg-white/80 px-4 py-2.5 backdrop-blur-xl">

                  <Icon
                    size={18}
                    className="text-[#498a4c]"
                  />

                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4b8051]">
                    {categoryName} · Service {service.number}
                  </span>

                </div>

                {/* HEADING */}
                <h1 className="font-serif text-[clamp(2.6rem,4.5vw,4.8rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-[#174530]">
                  {service.title}
                </h1>

                {/* SUBTITLE */}
                <p className="mt-5 font-serif text-[20px] leading-relaxed text-[#4b8c4d]">
                  {service.subtitle}
                </p>

                {/* DESCRIPTION */}
                <p className="mt-5 max-w-[620px] text-[16px] leading-[1.85] text-[#68796b]">
                  {service.description}
                </p>

                {/* TAGS */}
                {service.tags && service.tags.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">

                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#d9e7d4] bg-white/85 px-4 py-2 text-[12px] font-semibold text-[#4d8053]"
                      >
                        {tag}
                      </span>
                    ))}

                  </div>
                )}

                {/* CTA */}
                <div className="mt-7 flex flex-wrap gap-3">

                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#174f37] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#286b46]"
                  >
                    Discuss This Service

                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                </div>

              </div>
            </Reveal>

            {/* RIGHT — FULL SERVICE IMAGE */}

            <Reveal delay={0.12}>
              <motion.div
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -5 }
                }
                transition={{
                  duration: 0.4,
                }}
                className="relative mx-auto w-full max-w-[510px]"
              >

                {/* IMAGE CONTAINER */}
                <div className="relative aspect-square overflow-hidden rounded-[28px] border border-[#dce9d8] bg-[#f0f7eb] shadow-[0_20px_55px_rgba(17,67,38,0.10)]">

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff_0%,#edf6e8_100%)]"
                  />

                  {!imageFailed ? (
                    <motion.img
                      src={imageSrc}
                      alt={`${service.title} illustration`}
                      className="relative z-10 block h-full w-full object-contain object-center"
                      loading="eager"
                      decoding="async"
                      whileHover={
                        reduceMotion
                          ? undefined
                          : { scale: 1.04 }
                      }
                      transition={{
                        duration: 0.6,
                      }}
                      onError={() => {
                        setImageFailed(true);
                      }}
                    />
                  ) : (
                    <div className="relative z-10 flex h-full flex-col items-center justify-center gap-3 p-5 text-center text-[#719476]">

                      <ImageOff size={42} />

                      <p className="text-sm font-medium">
                        Image not found
                      </p>

                      <p className="break-all text-xs">
                        {imageSrc}
                      </p>

                    </div>
                  )}

                  {/* FLOATING CATEGORY LABEL */}
                  <div className="absolute bottom-5 left-5 z-20 rounded-full border border-white/90 bg-white/85 px-5 py-2.5 text-xs font-semibold text-[#477d4e] shadow-sm backdrop-blur-xl">
                    {categoryName}
                  </div>

                </div>

              </motion.div>
            </Reveal>

          </div>

        </div>
      </section>

      {/* ======================================
          2. SERVICE OVERVIEW
      ====================================== */}

      <section className="bg-white py-10 lg:py-14">

        <div className="container-site">

          <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">

            {/* LEFT HEADING */}
            <Reveal>

              <div>

                <p className="eyebrow mb-3">
                  SERVICE OVERVIEW
                </p>

                <h2 className="font-serif text-[clamp(2.3rem,3.8vw,3.8rem)] font-semibold leading-[1.15] text-[#174530]">

                  Exploring

                  <span className="block text-[#4b8b49]">
                    {service.title}
                  </span>

                </h2>

                <div className="mt-6 h-[3px] w-16 rounded-full bg-[#5b9a5c]" />

              </div>

            </Reveal>

            {/* RIGHT DESCRIPTION */}
            <Reveal delay={0.1}>

              <div className="rounded-[25px] border border-[#e0eadc] bg-[#f8fbf6] p-6 sm:p-8">

                <p className="text-[16px] leading-[1.95] text-[#647768]">
                  {service.overview}
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-[#dfebda] pt-5">

                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-[#4b8e4e]"
                  />

                  <p className="text-sm font-semibold text-[#527959]">
                    Supporting sustainable innovation
                    and responsible resource utilization
                  </p>

                </div>

              </div>

            </Reveal>

          </div>

        </div>
      </section>

      {/* ======================================
          3. FOCUS AREAS
      ====================================== */}

      {focusAreas.length > 0 && (
        <section className="bg-[#f7fbf5] py-10 lg:py-14">

          <div className="container-site">

            {/* SECTION HEADING */}
            <Reveal>
              <div className="mb-7">

                <p className="eyebrow mb-3">
                  KEY FOCUS AREAS
                </p>

                <h2 className="font-serif text-[clamp(2.3rem,3.8vw,3.8rem)] font-semibold leading-[1.15] text-[#174530]">
                  Areas of Focus
                </h2>

              </div>
            </Reveal>

            {/* FOCUS GRID */}
            <div className="grid gap-4 sm:grid-cols-2">

              {focusAreas.map((focus, index) => {
                const item = getFocusContent(focus);

                return (
                  <Reveal
                    key={index}
                    delay={(index % 2) * 0.08}
                  >

                    <motion.div
                      whileHover={
                        reduceMotion
                          ? undefined
                          : { y: -5 }
                      }
                      transition={{
                        duration: 0.3,
                      }}
                      className="group flex h-full items-start gap-4 rounded-[24px] border border-[#dfe9dc] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg"
                    >

                      {/* NUMBER */}
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eaf5e5] font-serif text-lg font-semibold text-[#49874c]">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div className="min-w-0">

                        <h3 className="font-serif text-[21px] font-semibold text-[#1e5037]">
                          {item.title}
                        </h3>

                        {item.description && (
                          <p className="mt-3 text-[14px] leading-[1.8] text-[#697b6c]">
                            {item.description}
                          </p>
                        )}

                      </div>

                    </motion.div>

                  </Reveal>
                );
              })}

            </div>

          </div>
        </section>
      )}

      {/* ======================================
          4. OPTIONAL SERVICE NOTE
      ====================================== */}

      {service.note && (
        <section className="bg-white py-8">

          <div className="container-site">

            <Reveal>
              <div className="flex items-start gap-4 rounded-[22px] border border-[#dfead9] bg-[#f5faf2] p-5 sm:p-6">

                <Leaf
                  size={22}
                  className="mt-1 shrink-0 text-[#4b8c4c]"
                />

                <p className="text-[14px] leading-[1.8] text-[#617765]">
                  {service.note}
                </p>

              </div>
            </Reveal>

          </div>
        </section>
      )}

      {/* ======================================
          5. RELATED SERVICES
      ====================================== */}

      {relatedServices.length > 0 && (
        <section className="bg-white py-10 lg:py-14">

          <div className="container-site">

            {/* HEADING */}
            <Reveal>
              <div className="mb-7 flex flex-wrap items-end justify-between gap-4">

                <div>

                  <p className="eyebrow mb-3">
                    DISCOVER MORE
                  </p>

                  <h2 className="font-serif text-[clamp(2.3rem,3.8vw,3.7rem)] font-semibold leading-[1.15] text-[#174530]">
                    Explore Related Services
                  </h2>

                </div>

                <Link
                  to={basePath}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#3e8046]"
                >
                  View All Services

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

              </div>
            </Reveal>

            {/* RELATED CARDS */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {relatedServices.map((related, index) => {
                const RelatedIcon = related.icon;

                return (
                  <Reveal
                    key={related.slug}
                    delay={(index % 3) * 0.07}
                  >

                    <Link
                      to={`${basePath}/${related.slug}`}
                      className="group block h-full"
                    >

                      <motion.article
                        whileHover={
                          reduceMotion
                            ? undefined
                            : { y: -5 }
                        }
                        transition={{
                          duration: 0.3,
                        }}
                        className="flex h-full flex-col rounded-[24px] border border-[#e0e9dc] bg-[#fbfdf9] p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg"
                      >

                        {/* IMAGE */}
                        <div className="aspect-[5/4] overflow-hidden rounded-[18px] bg-[#edf6e9]">

                          <img
                            src={getServiceImage(
                              category,
                              related.slug
                            )}
                            alt={`${related.title} illustration`}
                            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                            decoding="async"
                            onError={(event) => {
                              event.currentTarget.style.display =
                                "none";
                            }}
                          />

                        </div>

                        {/* TITLE */}
                        <div className="mt-5 flex items-center gap-3">

                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf5e5] text-[#4b8c4d]">
                            <RelatedIcon size={21} />
                          </div>

                          <h3 className="font-serif text-[21px] font-semibold leading-snug text-[#194b33]">
                            {related.title}
                          </h3>

                        </div>

                        {/* DESCRIPTION */}
                        <p className="mt-3 flex-1 text-[14px] leading-[1.75] text-[#697a6b]">
                          {related.description}
                        </p>

                        {/* LINK */}
                        <div className="mt-5 flex items-center gap-2 border-t border-[#e1ebdd] pt-4 text-sm font-semibold text-[#43834a]">
                          Explore Service

                          <ArrowRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </div>

                      </motion.article>

                    </Link>

                  </Reveal>
                );
              })}

            </div>

          </div>
        </section>
      )}

      {/* ======================================
          6. SUSTAINABILITY CTA
      ====================================== */}

      <section className="border-t border-[#e0eada] bg-[#eff7ea] py-10 lg:py-14">

        <div className="container-site">

          <Reveal>
            <div className="mx-auto max-w-[800px] text-center">

              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-[18px] border border-[#dcebd6] bg-white text-[#498a4b]">

                <Sprout
                  size={28}
                  strokeWidth={1.6}
                />

              </div>

              <p className="eyebrow mb-3">
                SPHOORTHI BIOENERGY
              </p>

              <h2 className="font-serif text-[clamp(2.4rem,4.2vw,4.3rem)] font-semibold leading-[1.15] text-[#174530]">

                Together for a

                <span className="block text-[#4c8b4b]">
                  Sustainable Future.
                </span>

              </h2>

              <p className="mx-auto mt-4 max-w-[650px] text-[15px] leading-[1.85] text-[#627967]">
                Discover how renewable energy,
                regenerative agriculture, and
                biological innovation can support
                rural self-reliance.
              </p>

              <Link
                to="/contact"
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#174f37] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#286b46]"
              >
                Connect With Our Team

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

            </div>
          </Reveal>

        </div>
      </section>

    </>
  );
}
