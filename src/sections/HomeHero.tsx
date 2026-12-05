

// import { type PointerEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowDownRight,
//   ArrowRight,
//   Leaf,
//   ShieldCheck,
//   Sparkles,
//   Sprout,
//   Zap,
// } from "lucide-react";
// import {
//   motion,
//   useMotionValue,
//   useReducedMotion,
//   useSpring,
// } from "motion/react";

// import heroImage from "../assets/sphoorthi-bioenergy-hero.png";

// const springOptions = { stiffness: 110, damping: 22, mass: 0.8 };

// export default function HomeHero() {
//   const reduceMotion = useReducedMotion();
//   const pointerX = useMotionValue(0);
//   const pointerY = useMotionValue(0);
//   const rotateX = useSpring(pointerY, springOptions);
//   const rotateY = useSpring(pointerX, springOptions);

//   function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
//     if (reduceMotion || event.pointerType === "touch") return;
//     const rect = event.currentTarget.getBoundingClientRect();
//     const x = (event.clientX - rect.left) / rect.width - 0.5;
//     const y = (event.clientY - rect.top) / rect.height - 0.5;
//     pointerX.set(x * 9);
//     pointerY.set(-y * 9);
//   }

//   function resetTilt() {
//     pointerX.set(0);
//     pointerY.set(0);
//   }

//   return (
//     <section className="sbpl-home-hero relative isolate overflow-hidden bg-[linear-gradient(145deg,#ffffff_4%,#f5faf1_58%,#eaf4e6_100%)]">
//       <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-44 -z-10 h-[570px] w-[570px] rounded-full bg-[#d9efd4]/65 blur-[95px]" />
//       <div aria-hidden="true" className="pointer-events-none absolute -bottom-52 -left-32 -z-10 h-[470px] w-[470px] rounded-full bg-[#e9f5df] blur-[90px]" />
//       <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.17] [background-image:radial-gradient(#70a673_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_right,transparent,black)]" />

//       <div className="sbpl-hero-grid container-site relative grid items-center gap-6 py-10 sm:py-12 lg:grid-cols-[0.96fr_1.04fr] lg:gap-8 lg:py-14">
//         {/* HERO COPY */}
//         <div className="sbpl-hero-copy relative z-20 max-w-[650px]">
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="sbpl-hero-badge mb-5 inline-flex items-center gap-2 rounded-full border border-[#d6e9d1] bg-white/85 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#41824b] shadow-sm backdrop-blur-md"
//           >
//             <Sparkles size={15} />
//             Nature-Inspired · Science-Driven
//           </motion.div>

//           <motion.h1
//             initial={reduceMotion ? false : { opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.75, delay: 0.08 }}
//             className="font-serif text-[clamp(3rem,5.3vw,6.2rem)] font-semibold leading-[1.06] tracking-[-0.048em] text-[#143e2b]"
//           >
//             A Greener India.
//             <span className="mt-1 block text-[#4b8d4d]">A Stronger Village.</span>
//           </motion.h1>

//           <motion.p
//             initial={reduceMotion ? false : { opacity: 0, y: 18 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.65, delay: 0.2 }}
//             className="sbpl-hero-description mt-5 max-w-[570px] text-[15px] leading-[1.9] text-[#5c7462] sm:text-[17px]"
//           >
//             At Sphoorthi Bioenergy Private Limited, we connect renewable
//             <strong className="font-semibold text-[#245d3c]"> Fuel</strong>, soil-regenerating
//             <strong className="font-semibold text-[#245d3c]"> Fertilizer</strong>, and nourishing
//             <strong className="font-semibold text-[#245d3c]"> Food</strong> to support rural self-reliance.
//           </motion.p>

//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 18 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.28 }}
//             className="sbpl-hero-actions mt-7 flex flex-wrap items-center gap-3"
//           >
//             <Link
//               to="/bioenergy"
//               className="group inline-flex items-center gap-3 rounded-full bg-[#175237] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_26px_rgba(24,80,49,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#287046]"
//             >
//               Explore Bioenergy
//               <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
//             </Link>
//             <Link
//               to="/about"
//               className="inline-flex items-center gap-2 rounded-full border border-[#bdd6b8] bg-white/85 px-6 py-3.5 text-sm font-semibold text-[#2c6a40] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
//             >
//               Our Story
//               <ArrowDownRight size={17} />
//             </Link>
//           </motion.div>

//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 14 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.38 }}
//             className="sbpl-hero-benefits mt-8 grid max-w-[535px] grid-cols-3 gap-2 border-t border-[#d7e5d2] pt-5 sm:gap-4"
//           >
//             {[
//               { label: "Renewable Fuel", icon: Zap },
//               { label: "Living Soil", icon: Sprout },
//               { label: "Rural Prosperity", icon: ShieldCheck },
//             ].map((item) => {
//               const Icon = item.icon;
//               return (
//                 <div key={item.label} className="flex items-center gap-2 text-[11px] font-semibold leading-tight text-[#4d7655] sm:text-xs">
//                   <Icon size={18} className="shrink-0 text-[#4d9953]" />
//                   {item.label}
//                 </div>
//               );
//             })}
//           </motion.div>
//         </div>

//         {/* INTERACTIVE IMAGE STAGE */}
//         <div className="sbpl-hero-image-stage relative mx-auto w-full max-w-[650px]" style={{ perspective: "1100px" }}>
//           <motion.div
//             onPointerMove={handlePointerMove}
//             onPointerLeave={resetTilt}
//             style={{
//               rotateX: reduceMotion ? 0 : rotateX,
//               rotateY: reduceMotion ? 0 : rotateY,
//               transformStyle: "preserve-3d",
//             }}
//             className="relative isolate w-full touch-pan-y"
//           >
//             <motion.div
//               aria-hidden="true"
//               animate={reduceMotion ? undefined : { scale: [1, 1.035, 1], rotate: [0, 2, 0] }}
//               transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
//               className="pointer-events-none absolute inset-[12%] -z-10 rounded-full bg-[#cfe8c7]/65 blur-[55px]"
//             />

//             <motion.img
//               src={heroImage}
//               alt="Sphoorthi Bioenergy sustainable agriculture and renewable Bio-CNG ecosystem"
//               fetchPriority="high"
//               decoding="async"
//               animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
//               transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
//               className="sbpl-hero-image relative z-10 block h-auto w-full object-contain drop-shadow-[0_22px_26px_rgba(31,73,39,0.12)]"
//             />

//             {/* Small floating labels stay clear of the central illustration */}
//             <motion.div
//               animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
//               transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
//               className="absolute left-[1%] top-[15%] z-20 hidden items-center gap-2 rounded-2xl border border-white/90 bg-white/90 px-3 py-2 text-xs font-semibold text-[#3d7845] shadow-[0_12px_30px_rgba(24,71,39,0.10)] backdrop-blur-lg sm:flex"
//             >
//               <Zap size={17} /> Bio-CNG
//             </motion.div>

//             <motion.div
//               animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
//               transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
//               className="absolute bottom-[15%] right-[1%] z-20 hidden items-center gap-2 rounded-2xl border border-white/90 bg-white/90 px-3 py-2 text-xs font-semibold text-[#3d7845] shadow-[0_12px_30px_rgba(24,71,39,0.10)] backdrop-blur-lg sm:flex"
//             >
//               <Leaf size={17} /> Regenerative Farming
//             </motion.div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }


import { type PointerEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowRight,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sprout,
  Zap,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

import heroImage from "../assets/sphoorthi-bioenergy-hero.png";

const springOptions = { stiffness: 110, damping: 22, mass: 0.8 };

export default function HomeHero() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(pointerY, springOptions);
  const rotateY = useSpring(pointerX, springOptions);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x * 9);
    pointerY.set(-y * 9);
  }

  function resetTilt() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section className="sbpl-home-hero relative isolate overflow-hidden bg-[linear-gradient(145deg,#ffffff_4%,#f5faf1_58%,#eaf4e6_100%)]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-44 -z-10 h-[570px] w-[570px] rounded-full bg-[#d9efd4]/65 blur-[95px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-52 -left-32 -z-10 h-[470px] w-[470px] rounded-full bg-[#e9f5df] blur-[90px]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.17] [background-image:radial-gradient(#70a673_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_right,transparent,black)]" />

      <div className="sbpl-hero-grid container-site relative grid items-center gap-6 py-10 sm:py-12 lg:grid-cols-[0.96fr_1.04fr] lg:gap-8 lg:py-14">
        {/* HERO COPY */}
        <div className="sbpl-hero-copy relative z-20 max-w-[650px]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="sbpl-hero-badge mb-5 inline-flex items-center gap-2 rounded-full border border-[#d6e9d1] bg-white/85 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#41824b] shadow-sm backdrop-blur-md"
          >
            <Sparkles size={15} />
            Nature-Inspired · Science-Driven
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="sbpl-hero-title font-serif text-[clamp(2.6rem,4.65vw,5.55rem)] font-semibold leading-[1.06] tracking-[-0.048em] text-[#143e2b]"
          >
            <span className="block">Transforming</span>
            <span className="mt-1 block text-[#4b8d4d]">Biomass into</span>
            <span className="mt-1 block">Clean Energy</span>
            <span className="mt-3 block font-serif text-lg font-semibold leading-snug tracking-normal text-[#4b8d4d] sm:text-xl xl:text-2xl">
              - Creating Value Across the Circular Bioeconomy
            </span>
</motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="sbpl-hero-description mt-5 max-w-[570px] text-[15px] leading-[1.9] text-[#5c7462] sm:text-[17px]"
          >
            At Sphoorthi Bioenergy Private Limited, we connect renewable
            <strong className="font-semibold text-[#245d3c]"> Fuel</strong>, soil-regenerating
            <strong className="font-semibold text-[#245d3c]"> Fertilizer</strong>, and nourishing
            <strong className="font-semibold text-[#245d3c]"> Food</strong> to support rural self-reliance.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="sbpl-hero-actions mt-7 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/bioenergy"
              className="group inline-flex items-center gap-3 rounded-full bg-[#175237] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_26px_rgba(24,80,49,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#287046]"
            >
              Explore Bioenergy
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[#bdd6b8] bg-white/85 px-6 py-3.5 text-sm font-semibold text-[#2c6a40] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Our Story
              <ArrowDownRight size={17} />
            </Link>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="sbpl-hero-benefits mt-8 grid max-w-[535px] grid-cols-3 gap-2 border-t border-[#d7e5d2] pt-5 sm:gap-4"
          >
            {[
              { label: "Renewable Fuel", icon: Zap },
              { label: "Living Soil", icon: Sprout },
              { label: "Rural Prosperity", icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-2 text-[11px] font-semibold leading-tight text-[#4d7655] sm:text-xs">
                  <Icon size={18} className="shrink-0 text-[#4d9953]" />
                  {item.label}
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* INTERACTIVE IMAGE STAGE */}
        <div className="sbpl-hero-image-stage relative mx-auto w-full max-w-[650px]" style={{ perspective: "1100px" }}>
          <motion.div
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            style={{
              rotateX: reduceMotion ? 0 : rotateX,
              rotateY: reduceMotion ? 0 : rotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative isolate w-full touch-pan-y"
          >
            <motion.div
              aria-hidden="true"
              animate={reduceMotion ? undefined : { scale: [1, 1.035, 1], rotate: [0, 2, 0] }}
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-[12%] -z-10 rounded-full bg-[#cfe8c7]/65 blur-[55px]"
            />

            <motion.img
              src={heroImage}
              alt="Sphoorthi Bioenergy sustainable agriculture and renewable Bio-CNG ecosystem"
              fetchPriority="high"
              decoding="async"
              animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="sbpl-hero-image relative z-10 block h-auto w-full object-contain drop-shadow-[0_22px_26px_rgba(31,73,39,0.12)]"
            />

            {/* Small floating labels stay clear of the central illustration */}
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="absolute left-[1%] top-[15%] z-20 hidden items-center gap-2 rounded-2xl border border-white/90 bg-white/90 px-3 py-2 text-xs font-semibold text-[#3d7845] shadow-[0_12px_30px_rgba(24,71,39,0.10)] backdrop-blur-lg sm:flex"
            >
              <Zap size={17} /> Bio-CNG
            </motion.div>

            <motion.div
              animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[15%] right-[1%] z-20 hidden items-center gap-2 rounded-2xl border border-white/90 bg-white/90 px-3 py-2 text-xs font-semibold text-[#3d7845] shadow-[0_12px_30px_rgba(24,71,39,0.10)] backdrop-blur-lg sm:flex"
            >
              <Leaf size={17} /> Regenerative Farming
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
