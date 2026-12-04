

// import { Link } from "react-router-dom";
// import { ArrowUpRight, Flame, Sprout, Wheat } from "lucide-react";
// import { motion, useReducedMotion } from "motion/react";
// import Reveal from "../components/Reveal";

// const items = [
//   {
//     id: "01",
//     label: "FUEL",
//     title: "Renewable Energy",
//     copy: "From locally available Bio-Matter to cleaner Bio-CNG and practical energy solutions.",
//     icon: Flame,
//     to: "/bioenergy",
//     tint: "#edf6e6",
//     glow: "#c8e7bd",
//   },
//   {
//     id: "02",
//     label: "FERTILIZER",
//     title: "Healthier Soil",
//     copy: "Recovering organic value to support nutrient cycling, soil life, and regenerative farming.",
//     icon: Sprout,
//     to: "/biofertilizers",
//     tint: "#edf8e9",
//     glow: "#c8ebca",
//   },
//   {
//     id: "03",
//     label: "FOOD",
//     title: "Regenerative Harvests",
//     copy: "Connecting energy and soil health with stronger agriculture and rural livelihoods.",
//     icon: Wheat,
//     to: "/projects",
//     tint: "#f7f7e8",
//     glow: "#e9eac3",
//   },
// ];

// export default function ThreeFModel() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section id="three-f" className="relative scroll-mt-24 overflow-hidden bg-[#f4f9f0] py-11 lg:py-15">
//       <div aria-hidden="true" className="pointer-events-none absolute -left-36 top-0 h-80 w-80 rounded-full bg-[#dcefd6] blur-[90px]" />
//       <div className="container-site relative">
//         <Reveal>
//           <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
//             <div className="max-w-[700px]">
//               <p className="eyebrow mb-3">OUR 3F FRAMEWORK</p>
//               <h2 className="font-serif text-[clamp(2.4rem,4.1vw,4.2rem)] font-semibold leading-[1.13] tracking-[-0.035em] text-[#174530]">
//                 One Ecosystem. <span className="text-[#4c8c4d]">Three Essential Futures.</span>
//               </h2>
//             </div>
//             <p className="max-w-[340px] text-[14px] leading-7 text-[#6b7e6d]">
//               Connecting Fuel, Fertilizer, and Food to help villages become more resilient and self-reliant.
//             </p>
//           </div>
//         </Reveal>

//         <div className="grid gap-4 md:grid-cols-3 lg:gap-5">
//           {items.map((item, index) => {
//             const Icon = item.icon;
//             return (
//               <Reveal key={item.id} delay={index * 0.09}>
//                 <div className="h-full" style={{ perspective: "1000px" }}>
//                   <Link to={item.to} className="group block h-full rounded-[27px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4c9652]">
//                     <motion.article
//                       whileHover={reduceMotion ? undefined : { y: -8, rotateX: 3, rotateY: index % 2 ? 3 : -3 }}
//                       whileTap={reduceMotion ? undefined : { scale: 0.99 }}
//                       transition={{ type: "spring", stiffness: 220, damping: 22 }}
//                       style={{ transformStyle: "preserve-3d" }}
//                       className="relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[27px] border border-[#dce9d7] bg-white/90 p-6 shadow-[0_12px_34px_rgba(25,71,43,0.055)] backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_25px_50px_rgba(25,71,43,0.13)] sm:p-7"
//                     >
//                       <div className="absolute -right-14 -top-14 h-52 w-52 rounded-full opacity-70 blur-3xl" style={{ background: item.glow }} />
//                       <div className="relative flex items-start justify-between">
//                         <div className="relative flex h-[86px] w-[86px] items-center justify-center rounded-[25px] border border-white shadow-sm transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" style={{ background: item.tint, transform: "translateZ(34px)" }}>
//                           <div className="absolute inset-3 rounded-full border border-[#a8cba5]/40" />
//                           <Icon size={42} strokeWidth={1.5} className="relative text-[#3f8447]" />
//                         </div>
//                         <span className="font-serif text-[27px] text-[#9cb79e]">{item.id}</span>
//                       </div>
//                       <div className="relative mt-6 flex-1" style={{ transform: "translateZ(18px)" }}>
//                         <p className="text-[11px] font-bold tracking-[0.2em] text-[#4c9651]">{item.label}</p>
//                         <h3 className="mt-2 font-serif text-[26px] font-semibold leading-tight text-[#1a4a32]">{item.title}</h3>
//                         <p className="mt-3 text-[14px] leading-[1.8] text-[#6a7b6d]">{item.copy}</p>
//                       </div>
//                       <div className="relative mt-5 flex items-center justify-between border-t border-[#e1ebdd] pt-4 text-sm font-semibold text-[#377844]">
//                         Explore {item.label.toLowerCase()}
//                         <ArrowUpRight size={19} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
//                       </div>
//                     </motion.article>
//                   </Link>
//                 </div>
//               </Reveal>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }




import { Link } from "react-router-dom";
import { ArrowUpRight, Flame, Sprout, Wheat } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Reveal from "../components/Reveal";

const items = [
  {
    id: "01",
    label: "FUEL",
    title: "Renewable Energy",
    copy: "From locally available Bio-Matter to cleaner Bio-CNG and practical energy solutions.",
    icon: Flame,
    to: "/bioenergy",
    tint: "#edf6e6",
    glow: "#c8e7bd",
  },
  {
    id: "02",
    label: "FERTILIZER",
    title: "Healthier Soil",
    copy: "Recovering organic value to support nutrient cycling, soil life, and regenerative farming.",
    icon: Sprout,
    to: "/biofertilizers",
    tint: "#edf8e9",
    glow: "#c8ebca",
  },
  {
    id: "03",
    label: "FOOD",
    title: "Regenerative Harvests",
    copy: "Connecting energy and soil health with stronger agriculture and rural livelihoods.",
    icon: Wheat,
    to: "/projects",
    tint: "#f7f7e8",
    glow: "#e9eac3",
  },
];

export default function ThreeFModel() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="three-f" className="relative scroll-mt-24 overflow-hidden bg-[#f4f9f0] py-11 lg:py-15">
      <div aria-hidden="true" className="pointer-events-none absolute -left-36 top-0 h-80 w-80 rounded-full bg-[#dcefd6] blur-[90px]" />
      <div className="container-site relative">
        <Reveal>
          <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[700px]">
              <p className="eyebrow mb-3">OUR 3F FRAMEWORK</p>
              <h2 className="font-serif text-[clamp(2.4rem,4.1vw,4.2rem)] font-semibold leading-[1.13] tracking-[-0.035em] text-[#174530]">
                One Ecosystem. <span className="text-[#4c8c4d]">Three Essential Futures.</span>
              </h2>
            </div>
            <p className="max-w-[340px] text-[14px] leading-7 text-[#6b7e6d]">
              Connecting Fuel, Fertilizer, and Food to help villages become more resilient and self-reliant.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3 lg:gap-5">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={index * 0.09}>
                <div className="h-full" style={{ perspective: "1000px" }}>
                  <Link to={item.to} className="group block h-full rounded-[27px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4c9652]">
                    <motion.article
                      whileHover={reduceMotion ? undefined : { y: -8, rotateX: 3, rotateY: index % 2 ? 3 : -3 }}
                      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                      transition={{ type: "spring", stiffness: 220, damping: 22 }}
                      style={{ transformStyle: "preserve-3d" }}
                      className="relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[27px] border border-[#dce9d7] bg-white/90 p-6 shadow-[0_12px_34px_rgba(25,71,43,0.055)] backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_25px_50px_rgba(25,71,43,0.13)] sm:p-7"
                    >
                      <div className="absolute -right-14 -top-14 h-52 w-52 rounded-full opacity-70 blur-3xl" style={{ background: item.glow }} />
                      <div className="relative flex items-start justify-between">
                        <div className="relative flex h-[86px] w-[86px] items-center justify-center rounded-[25px] border border-white shadow-sm transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" style={{ background: item.tint, transform: "translateZ(34px)" }}>
                          <div className="absolute inset-3 rounded-full border border-[#a8cba5]/40" />
                          <Icon size={42} strokeWidth={1.5} className="relative text-[#3f8447]" />
                        </div>
                        <span className="font-serif text-[27px] text-[#9cb79e]">{item.id}</span>
                      </div>
                      <div className="relative mt-6 flex-1" style={{ transform: "translateZ(18px)" }}>
                        <p className="text-[11px] font-bold tracking-[0.2em] text-[#4c9651]">{item.label}</p>
                        <h3 className="mt-2 font-serif text-[26px] font-semibold leading-tight text-[#1a4a32]">{item.title}</h3>
                        <p className="mt-3 text-[14px] leading-[1.8] text-[#6a7b6d]">{item.copy}</p>
                      </div>
                      <div className="relative mt-5 flex items-center justify-between border-t border-[#e1ebdd] pt-4 text-sm font-semibold text-[#377844]">
                        Explore {item.label.toLowerCase()}
                        <ArrowUpRight size={19} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                      </div>
                    </motion.article>
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
