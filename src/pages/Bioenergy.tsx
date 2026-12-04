
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ImageOff,
  Leaf,
  Recycle,
  Sprout,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import Reveal from "../components/Reveal";
import { bioenergyServices } from "../data/serviceDetails";

/* ==========================================
   SERVICE IMAGE
   FILE: public/images/{slug}.png
========================================== */

function ServiceImage({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative flex h-[220px] w-full items-center justify-center overflow-hidden rounded-[20px] border border-[#e0ebdc] bg-[#f0f7ec] sm:h-[215px]">

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff_0%,#edf6e8_100%)]"
      />

      {!imageFailed ? (
        <img
          src={`/images/${slug}.png`}
          alt={`${title} - Sphoorthi Bioenergy`}
          loading="lazy"
          decoding="async"
          className="relative z-10 block h-full w-full object-contain object-center p-1 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="relative z-10 flex flex-col items-center gap-2 text-[#769878]">
          <ImageOff size={28} strokeWidth={1.5} />

          <span className="text-xs">
            Image not found
          </span>

          <span className="max-w-[180px] break-all text-center text-[10px]">
            /images/{slug}.png
          </span>
        </div>
      )}

      {/* GLASS IMAGE LABEL */}

      <span className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full border border-white/80 bg-white/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#538458] shadow-sm backdrop-blur-xl">
        Bioenergy
      </span>

    </div>
  );
}

/* ==========================================
   BIOENERGY PAGE
========================================== */

export default function Bioenergy() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      {/* ======================================
          1. PAGE INTRODUCTION
      ====================================== */}

      <section className="relative isolate overflow-hidden border-b border-[#e1ebdd] bg-[#f7fbf4] py-10 sm:py-12 lg:py-14">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-32 -z-10 h-[450px] w-[450px] rounded-full bg-[#e4f2dd] opacity-80 blur-[90px]"
        />

        <div className="container-site">

          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">

            {/* LEFT INTRO */}

            <Reveal>
              <div className="max-w-[690px]">

                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d9e8d4] bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#4a8050] backdrop-blur-lg">
                  <Leaf
                    size={16}
                    className="text-[#4a8b4d]"
                  />
                  Renewable Energy & Innovation
                </div>

                <h1 className="font-serif text-[clamp(3rem,5vw,5.3rem)] font-semibold leading-[1.1] tracking-[-0.045em] text-[#174530]">
                  Bio Energy

                  <span className="mt-2 block text-[#4c8c4b]">
                    Solutions
                  </span>
                </h1>

                <p className="mt-5 max-w-[620px] text-[16px] leading-[1.85] text-[#607565]">
                  Supporting renewable bioenergy
                  development through technology,
                  engineering, operational expertise,
                  and biological innovation.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">

                  {[
                    "Fuel",
                    "Fertilizer",
                    "Food",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#d8e8d3] bg-white px-4 py-2 text-[13px] font-semibold text-[#46814c]"
                    >
                      {item}
                    </span>
                  ))}

                </div>

              </div>
            </Reveal>

            {/* RIGHT GLASS INTRO PANEL */}

            <Reveal delay={0.1}>

              <motion.div
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -5 }
                }
                transition={{ duration: 0.35 }}
                className="relative overflow-hidden rounded-[25px] border border-white/90 bg-white/65 p-6 shadow-[0_15px_45px_rgba(17,69,37,0.07)] backdrop-blur-xl sm:p-7"
              >

                <div className="mb-4 flex items-center gap-3">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf5e5] text-[#4b8d4e]">
                    <Recycle size={24} />
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#91a792]">
                      Our Approach
                    </p>

                    <h2 className="font-serif text-[22px] font-semibold text-[#20513a]">
                      Renewable Value
                    </h2>
                  </div>

                </div>

                <p className="text-[14px] leading-[1.8] text-[#687d6c]">
                  Building interconnected pathways
                  that transform valuable Bio-Matter
                  into renewable energy and regenerative
                  agricultural resources.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">

                  {[
                    "Bio-Matter Utilization",
                    "CBG Development",
                    "Biological Innovation",
                    "Nutrient Recovery",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 rounded-xl border border-[#e0ebdc] bg-white/75 p-3"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-[#529053]"
                      />

                      <span className="text-[12px] font-medium leading-5 text-[#527259]">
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

      {/* ======================================
          2. BIOENERGY SERVICES
      ====================================== */}

      <section
        id="services"
        className="scroll-mt-24 bg-white py-10 lg:py-14"
      >

        <div className="container-site">

          {/* SECTION HEADING */}

          <Reveal>
            <div className="mb-7 max-w-[750px]">

              <p className="eyebrow mb-3">
                SIX SPECIALIZED CAPABILITIES
              </p>

              <h2 className="font-serif text-[clamp(2.4rem,4vw,4rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-[#174530]">

                Explore Our

                <span className="block text-[#4b8b49]">
                  Bioenergy Services
                </span>
              </h2>

              <p className="mt-4 max-w-[620px] text-[15px] leading-[1.8] text-[#687a6a]">
                From project development to
                biological solutions, explore our
                six interconnected focus areas.
              </p>

            </div>
          </Reveal>

          {/* SIX SERVICE CARDS */}

          <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">

            {bioenergyServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <Reveal
                  key={service.slug}
                  delay={(index % 2) * 0.08}
                >

                  <Link
                    to={`/bioenergy/${service.slug}`}
                    aria-label={`View ${service.title} details`}
                    className="group block h-full rounded-[26px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4e9450]"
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
                        duration: 0.35,
                        ease: "easeOut",
                      }}
                      className="relative grid h-full gap-4 overflow-hidden rounded-[26px] border border-[#e0e9dc] bg-[#fcfdfa] p-4 shadow-[0_8px_30px_rgba(17,65,38,0.04)] transition-all duration-300 hover:border-[#bed9b7] hover:shadow-[0_20px_48px_rgba(17,65,38,0.12)] sm:grid-cols-[190px_minmax(0,1fr)] xl:grid-cols-[205px_minmax(0,1fr)]"
                    >

                      {/* LEFT — IMAGE */}

                      <div className="relative">

                        <ServiceImage
                          slug={service.slug}
                          title={service.title}
                        />

                        {/* SERVICE NUMBER */}

                        <div className="absolute left-3 top-3 z-20 rounded-full border border-white/80 bg-white/85 px-3 py-1 text-[11px] font-bold text-[#437948] shadow-sm backdrop-blur-lg">
                          {service.number}
                        </div>

                      </div>

                      {/* RIGHT — SERVICE CONTENT */}

                      <div className="flex min-w-0 flex-col p-1 sm:py-2">

                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#deead9] bg-[#edf6e9] text-[#47884a] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                          <Icon
                            size={22}
                            strokeWidth={1.7}
                          />
                        </div>

                        <h3 className="font-serif text-[22px] font-semibold leading-tight text-[#194b33] xl:text-[24px]">
                          {service.title}
                        </h3>

                        <p className="mt-2 text-[12px] font-semibold leading-5 text-[#55915b]">
                          {service.subtitle}
                        </p>

                        <p className="mt-3 flex-1 text-[13px] leading-[1.75] text-[#6b7c6d] xl:text-[14px]">
                          {service.description}
                        </p>

                        <div className="mt-4 flex items-center justify-between border-t border-[#e2ecdf] pt-3">

                          <span className="text-[13px] font-semibold text-[#3e8047]">
                            Explore Service
                          </span>

                          <ArrowRight
                            size={18}
                            className="text-[#46874d] transition-transform duration-300 group-hover:translate-x-1"
                          />

                        </div>

                      </div>

                      {/* HOVER ACCENT */}

                      <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#4e9551] transition-all duration-500 group-hover:w-full" />

                    </motion.article>

                  </Link>

                </Reveal>
              );
            })}

          </div>

        </div>
      </section>

      {/* ======================================
          3. SUSTAINABILITY CTA
      ====================================== */}

      <section className="border-t border-[#e0eada] bg-[#eef7e9] py-10 lg:py-14">

        <div className="container-site">

          <Reveal>
            <div className="mx-auto max-w-[830px] text-center">

              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -7, 0] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-[18px] border border-[#dcebd6] bg-white text-[#498a4b]"
              >
                <Sprout
                  size={28}
                  strokeWidth={1.6}
                />
              </motion.div>

              <p className="eyebrow mb-3">
                FUEL · FERTILIZER · FOOD
              </p>

              <h2 className="font-serif text-[clamp(2.5rem,4.3vw,4.4rem)] font-semibold leading-[1.15] text-[#174530]">

                Clean Energy.

                <span className="block text-[#4c8b4b]">
                  Healthy Soil.
                </span>

              </h2>

              <p className="mx-auto mt-4 max-w-[650px] text-[15px] leading-[1.85] text-[#627967]">
                Connecting renewable energy with
                regenerative agriculture to support
                self-reliant rural communities
                and a more sustainable future.
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-3">

                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#174f37] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#266a46]"
                >
                  Discuss a Collaboration

                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/biofertilizers"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#d2e3cd] bg-white px-7 py-3.5 text-sm font-semibold text-[#346c40] transition-colors hover:bg-[#f8fcf6]"
                >
                  Explore Biofertilizers

                  <ArrowUpRight size={18} />
                </Link>

              </div>

            </div>
          </Reveal>

        </div>
      </section>
    </>
  );
}
