import { type PointerEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  Flame,
  Leaf,
  Recycle,
  Sprout,
  Wheat,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import Reveal from "../components/Reveal";

const pillars = [
  {
    label: "Fuel",
    detail: "Renewable Bio-CNG",
    icon: Flame,
    tint: "#eaf3df",
    foreground: "#427947",
  },
  {
    label: "Fertilizer",
    detail: "Organic nutrient value",
    icon: Sprout,
    tint: "#e4f4ea",
    foreground: "#2e7c59",
  },
  {
    label: "Food",
    detail: "Regenerative harvests",
    icon: Wheat,
    tint: "#f2f1d9",
    foreground: "#817a34",
  },
];

/**
 * Optional About-page 3D storytelling section.
 * Add <About3DExperience /> below your About page introduction.
 * Uses no external image assets and does not replace your existing
 * leadership profiles, verified content, or routes.
 */
export default function About3DExperience() {
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(pointerY, { stiffness: 95, damping: 19 });
  const rotateY = useSpring(pointerX, { stiffness: 95, damping: 19 });

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x * 8);
    pointerY.set(-y * 8);
  }

  function resetMove() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section
      id="our-approach"
      className="relative isolate overflow-hidden border-y border-[#e0ebdd] bg-[linear-gradient(130deg,#f8fcf6_0%,#eef6e8_100%)] py-10 sm:py-12 lg:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 -z-10 h-[350px] w-[350px] rounded-full bg-[#d8ebd1]/70 blur-[85px]"
      />
      <div className="container-site grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <div className="max-w-[620px]">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#dce9d5] bg-white/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#48814d] backdrop-blur-xl">
              <Leaf size={16} /> Our Integrated Approach
            </div>

            <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.8rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-[#174530]">
              One Circular Ecosystem.
              <span className="block text-[#4b8c4d]">Three Paths to Value.</span>
            </h2>

            <p className="mt-4 text-[15px] leading-[1.85] text-[#627568]">
              Sphoorthi Bioenergy brings together locally available Bio-Matter,
              renewable fuel, organic nutrient recovery, and regenerative farming
              to support stronger rural communities.
            </p>

            <div className="mt-5 space-y-2.5">
              {[
                "Science-led renewable energy solutions",
                "Responsible Bio-Matter utilization",
                "A connected Fuel · Fertilizer · Food approach",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-[13px] font-medium text-[#496c51]">
                  <CircleCheck size={18} className="mt-0.5 shrink-0 text-[#499252]" />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/bioenergy"
                className="group inline-flex items-center gap-2 rounded-full bg-[#175237] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#266b44]"
              >
                Discover Our Solutions
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/research"
                className="group inline-flex items-center gap-2 rounded-full border border-[#d1e2cb] bg-white px-5 py-3 text-sm font-semibold text-[#357243] hover:bg-[#f6fbf4]"
              >
                Research & Innovation
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div
            className="relative mx-auto w-full max-w-[580px] touch-pan-y"
            style={{ perspective: "1100px" }}
            onPointerMove={handleMove}
            onPointerLeave={resetMove}
          >
            <motion.div
              style={{
                rotateX: reducedMotion ? 0 : rotateX,
                rotateY: reducedMotion ? 0 : rotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative rounded-[30px] border border-[#dce9d6] bg-white/80 p-5 shadow-[0_28px_65px_rgba(31,84,46,0.11)] backdrop-blur-xl sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  animate={reducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
                  className="h-[245px] w-[245px] rounded-full border border-dashed border-[#a9d1a7]/65 sm:h-[290px] sm:w-[290px]"
                />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-3" style={{ transform: "translateZ(28px)" }}>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#65916a]">
                  Circular Bioeconomy
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-[#eaf6e6] px-3 py-1.5 text-[11px] font-semibold text-[#40804a]">
                  <Recycle size={14} /> 3F Framework
                </span>
              </div>

              <div className="relative z-10 mx-auto my-5 flex h-[110px] w-[110px] flex-col items-center justify-center rounded-[30px] border border-white bg-[linear-gradient(135deg,#e3f4db,#f8fff3)] text-[#3f8548] shadow-[0_17px_38px_rgba(46,103,49,0.13)] sm:my-7 sm:h-[132px] sm:w-[132px]" style={{ transform: "translateZ(56px)" }}>
                <motion.div
                  animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Recycle size={43} strokeWidth={1.45} />
                </motion.div>
                <span className="mt-2 text-xs font-bold">Bio-Matter</span>
              </div>

              <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-3" style={{ transform: "translateZ(24px)" }}>
                {pillars.map((pillar, index) => {
                  const Icon = pillar.icon;
                  return (
                    <motion.div
                      key={pillar.label}
                      animate={reducedMotion ? undefined : { y: [0, index === 1 ? -7 : -4, 0] }}
                      transition={{ duration: 4.8 + index * 0.6, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
                      className="flex min-w-0 flex-col items-center rounded-[19px] border border-[#e4ecdf] bg-white/95 p-3 text-center shadow-[0_10px_23px_rgba(29,75,43,0.06)] sm:p-4"
                    >
                      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl sm:h-12 sm:w-12" style={{ background: pillar.tint, color: pillar.foreground }}>
                        <Icon size={24} strokeWidth={1.7} />
                      </div>
                      <h3 className="font-serif text-[16px] font-semibold text-[#20543a] sm:text-[19px]">{pillar.label}</h3>
                      <p className="mt-1 text-[10px] leading-[1.5] text-[#758774] sm:text-xs">{pillar.detail}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="relative z-10 mt-4 flex items-center justify-center gap-2 rounded-full border border-[#e3eddf] bg-[#f8fbf5] py-2.5 text-[11px] font-semibold text-[#65816a] sm:mt-6 sm:text-xs">
                <Sprout size={15} className="text-[#4b8b4d]" />
                Renewable Energy · Living Soil · Rural Prosperity
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
