
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ImageOff,
  Leaf,
  Sprout,
  FlaskConical,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import Reveal from "../components/Reveal";

import {
  biofertilizerServices,
} from "../data/serviceDetails";

/* ==========================================
   SMALL SERVICE IMAGE
========================================== */

type ImageProps = {
  slug: string;
  title: string;
};

function ServiceImage({
  slug,
  title,
}: ImageProps) {
  const [failed, setFailed] = useState(false);

  const imagePath =
    `/images/biofertilizer-${slug}.png`;

  return (
    <div
      className="
        relative
        aspect-square
        w-[100px]
        shrink-0
        overflow-hidden
        rounded-[17px]
        border
        border-[#e0ebda]
        bg-[#f2f7ee]
        sm:w-[145px]
        xl:w-[150px]
        2xl:w-[165px]
      "
    >
      {/* SOFT IMAGE BACKGROUND */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff_0%,#e9f3e4_100%)]"
      />

      {!failed ? (
        <img
          src={imagePath}
          alt={`${title} illustration`}
          loading="lazy"
          decoding="async"
          className="
            relative z-10
            block h-full w-full
            object-contain object-center
            p-1.5
            transition-transform
            duration-500
            ease-out
            group-hover:scale-105
          "
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="relative z-10 flex h-full flex-col items-center justify-center gap-2 p-2 text-center text-[#78967b]">
          <ImageOff size={22} />
          <span className="text-[10px]">
            Image unavailable
          </span>
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[17px] ring-1 ring-inset ring-white/40"
      />
    </div>
  );
}

/* ==========================================
   BIOFERTILIZERS PAGE
========================================== */

export default function Biofertilizers() {
  const reduceMotion = useReducedMotion();

  return (
    <>

      {/* =====================================
          1. COMPACT PAGE INTRO
      ===================================== */}

      <section className="relative overflow-hidden border-b border-[#e0eadc] bg-[#f7fbf5] py-9 sm:py-11 lg:py-12">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-[360px] w-[360px] rounded-full bg-[#e4f1dd]/75 blur-[90px]"
        />

        <div className="container-site relative">

          <div className="grid items-center gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">

            {/* LEFT INTRO */}

            <Reveal>
              <div className="max-w-[680px]">

                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#dce9d6] bg-white/75 px-4 py-2 backdrop-blur-xl">
                  <Sprout
                    size={16}
                    className="text-[#4b8d4d]"
                  />

                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4d8053]">
                    Organic Soil Regeneration
                  </span>
                </div>

                <h1 className="font-serif text-[clamp(2.7rem,4.6vw,4.8rem)] font-semibold leading-[1.1] tracking-[-0.04em] text-[#174530]">
                  Biofertilizers

                  <span className="block text-[#4b8b49]">
                    For Living Soil
                  </span>
                </h1>

                <p className="mt-4 max-w-[610px] text-[15px] leading-[1.85] text-[#627567]">
                  Supporting healthy soil,
                  plant vitality, and regenerative
                  agriculture through organic
                  matter and biologically
                  inspired solutions.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">

                  {[
                    "Soil Health",
                    "Plant Growth",
                    "Regenerative Farming",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#d8e8d2] bg-white px-3.5 py-2 text-xs font-semibold text-[#46814c]"
                    >
                      {item}
                    </span>
                  ))}

                </div>

              </div>
            </Reveal>

            {/* RIGHT GLASS PANEL */}

            <Reveal delay={0.1}>

              <motion.div
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -4 }
                }
                transition={{ duration: 0.3 }}
                className="rounded-[24px] border border-white/90 bg-white/75 p-5 shadow-[0_12px_40px_rgba(20,70,38,0.07)] backdrop-blur-xl sm:p-6"
              >

                <div className="mb-3 flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5e5] text-[#4a8d4d]">
                    <FlaskConical size={22} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#8fa790]">
                      Our Approach
                    </p>

                    <h2 className="font-serif text-[21px] font-semibold text-[#20513a]">
                      Regenerative Value
                    </h2>
                  </div>

                </div>

                <p className="text-[13px] leading-[1.75] text-[#687d6c]">
                  Connecting biological innovation
                  with nutrient cycling, healthy
                  soils, and sustainable
                  agricultural growth.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2">

                  {[
                    "Organic Matter",
                    "Beneficial Biology",
                    "Plant Vitality",
                    "Soil Restoration",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 rounded-xl border border-[#e0ebdc] bg-white/75 p-2.5"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-[#529053]"
                      />

                      <span className="text-[11px] font-medium leading-5 text-[#527259]">
                        {item}
                      </span>
                    </div>
                  ))}

                </div>

              </motion.div>
            </Reveal>

          </div>

        </div>
      </section>

      {/* =====================================
          2. FOUR COMPACT IMAGE CARDS
      ===================================== */}

      <section
        id="biofertilizer-services"
        className="relative scroll-mt-24 bg-white py-9 lg:py-12"
      >

        <div className="container-site">

          {/* SECTION HEADING */}

          <Reveal>
            <div className="mb-6 max-w-[720px]">

              <p className="eyebrow mb-3">
                OUR BIOFERTILIZER SOLUTIONS
              </p>

              <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.7rem)] font-semibold leading-[1.14] tracking-[-0.035em] text-[#174530]">
                Nurturing Soil.

                <span className="block text-[#4c8b4b]">
                  Empowering Growth.
                </span>
              </h2>

              <p className="mt-3 text-[15px] leading-[1.8] text-[#68796b]">
                Explore four specialized areas
                focused on soil enrichment,
                plant protection, and
                regenerative agriculture.
              </p>

            </div>
          </Reveal>

          {/* TWO COLUMNS ON DESKTOP */}

          <div className="grid gap-4 xl:grid-cols-2">

            {biofertilizerServices.map(
              (service, index) => {
                const Icon = service.icon;

                return (
                  <Reveal
                    key={service.slug}
                    delay={(index % 2) * 0.07}
                  >

                    <Link
                      to={`/biofertilizers/${service.slug}`}
                      aria-label={`Explore ${service.title}`}
                      className="group block h-full rounded-[24px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4b9450]"
                    >

                      <motion.article
                        whileHover={
                          reduceMotion
                            ? undefined
                            : { y: -5 }
                        }
                        whileTap={
                          reduceMotion
                            ? undefined
                            : { scale: 0.99 }
                        }
                        transition={{
                          duration: 0.3,
                          ease: "easeOut",
                        }}
                        className="relative flex h-full items-start gap-3 overflow-hidden rounded-[24px] border border-[#e0eadc] bg-[#fcfdfa] p-3.5 shadow-[0_8px_28px_rgba(20,70,38,0.04)] transition-all duration-300 hover:border-[#bad9b7] hover:bg-white hover:shadow-[0_18px_42px_rgba(20,70,38,0.11)] sm:gap-5 sm:p-5"
                      >

                        {/* SMALL IMAGE LEFT */}

                        <div className="relative shrink-0">

                          <ServiceImage
                            slug={service.slug}
                            title={service.title}
                          />

                          {/* SERVICE NUMBER */}

                          <span className="absolute left-2 top-2 z-20 rounded-md border border-white/85 bg-white/85 px-2 py-1 text-[10px] font-bold text-[#3e7c45] shadow-sm backdrop-blur-lg">
                            {service.number}
                          </span>

                        </div>

                        {/* CONTENT RIGHT */}

                        <div className="flex min-w-0 flex-1 flex-col self-stretch">

                          {/* SMALL ICON & CATEGORY */}

                          <div className="mb-2 flex items-center gap-2">

                            <Icon
                              size={18}
                              strokeWidth={1.7}
                              className="shrink-0 text-[#4b8a4d]"
                            />

                            <span className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#7d9b7e]">
                              Biofertilizer Solution
                            </span>

                          </div>

                          {/* TITLE */}

                          <h3 className="font-serif text-[19px] font-semibold leading-[1.2] text-[#1b4e35] sm:text-[24px]">
                            {service.title}
                          </h3>

                          {/* SUBTITLE */}

                          <p className="mt-1.5 text-[12px] font-semibold leading-5 text-[#57915c]">
                            {service.subtitle}
                          </p>

                          {/* DESCRIPTION */}

                          <p className="mt-2.5 line-clamp-3 text-[12px] leading-[1.65] text-[#6e7d70] sm:text-[13px]">
                            {service.description}
                          </p>

                          {/* LINK */}

                          <div className="mt-auto flex items-center gap-2 pt-3 text-[12px] font-semibold text-[#3e8249] sm:text-[13px]">

                            Explore Solution

                            <ArrowRight
                              size={16}
                              className="transition-transform duration-300 group-hover:translate-x-1"
                            />

                          </div>

                        </div>

                        {/* BOTTOM ACCENT */}

                        <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#4c9651] transition-all duration-500 group-hover:w-full" />

                      </motion.article>

                    </Link>

                  </Reveal>
                );
              }
            )}

          </div>

        </div>
      </section>

      {/* =====================================
          3. COMPACT CLOSING CTA
      ===================================== */}

      <section className="border-t border-[#e0eada] bg-[#eef7e9] py-9 lg:py-12">

        <div className="container-site">

          <Reveal>
            <div className="mx-auto max-w-[780px] text-center">

              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -5, 0] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mx-auto mb-4 flex h-13 w-13 items-center justify-center rounded-[17px] border border-[#dcebd6] bg-white text-[#488a49] shadow-sm"
              >
                <Leaf size={26} />
              </motion.div>

              <p className="eyebrow mb-3">
                FERTILIZER · FOOD · FUTURE
              </p>

              <h2 className="font-serif text-[clamp(2.4rem,4vw,4.1rem)] font-semibold leading-[1.14] text-[#174530]">
                Healthy Soil.

                <span className="block text-[#4c8b4b]">
                  Thriving Harvests.
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[620px] text-[15px] leading-[1.8] text-[#627967]">
                Supporting regenerative agricultural
                practices and healthier soils
                as part of our vision for
                rural self-reliance.
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">

                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#174f37] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#266a46]"
                >
                  Discuss a Collaboration
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/bioenergy"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d2e3cd] bg-white px-6 py-3.5 text-sm font-semibold text-[#346c40] transition-colors hover:bg-[#f8fcf6]"
                >
                  Explore Bioenergy
                  <ArrowUpRight size={17} />
                </Link>

              </div>

            </div>
          </Reveal>

        </div>
      </section>

    </>
  );
}
