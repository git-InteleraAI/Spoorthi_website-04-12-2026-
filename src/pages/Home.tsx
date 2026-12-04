

// import { useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   CheckCircle2,
//   ImageOff,
//   Leaf,
//   Microscope,
//   FlaskConical,
//   Recycle,
//   Sprout,
//   Sparkles,
// } from "lucide-react";
// import {
//   motion,
//   useReducedMotion,
//   useScroll,
//   useSpring,
// } from "motion/react";

// import HomeHero from "../sections/HomeHero";
// import ThreeFModel from "../sections/ThreeFModel";
// import Reveal from "../components/Reveal";
// import ruralImage from "../assets/rural-landscape.png";
// import { bioenergyServices } from "../data/serviceDetails";
// import { impactAreas } from "../data/content";

// const researchAreas = [
//   {
//     title: "Microbial Technologies",
//     text: "Exploring biological approaches to efficient Bio-Matter processing.",
//     icon: Microscope,
//   },
//   {
//     title: "CBG Process Engineering",
//     text: "Supporting renewable-energy processes through technical innovation.",
//     icon: FlaskConical,
//   },
//   {
//     title: "Organic Nutrient Recovery",
//     text: "Linking renewable energy with nutrient cycling and soil health.",
//     icon: Sprout,
//   },
// ];

// /* Use the six PNG filenames from the corrected image pack:
//    public/images/incubation.png
//    public/images/technology-epc.png
//    public/images/operations-maintenance.png
//    public/images/revamp-existing-plants.png
//    public/images/bio-enzymes.png
//    public/images/bio-nutrients.png
// */
// function ServiceIllustration({ slug, title }: { slug: string; title: string }) {
//   const [failed, setFailed] = useState(false);

//   return (
//     <div className="relative flex h-[185px] items-center justify-center overflow-hidden rounded-[19px] border border-[#e2ebde] bg-[#f0f7eb] sm:h-[200px]">
//       <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff_0%,#e9f4e5_100%)]" />
//       {failed ? (
//         <div className="relative z-10 flex flex-col items-center gap-2 p-3 text-center text-[#77967a]">
//           <ImageOff size={27} strokeWidth={1.5} />
//           <span className="text-xs">Image missing: /images/{slug}.png</span>
//         </div>
//       ) : (
//         <img
//           src={`/images/${slug}.png`}
//           alt={`${title} bioenergy illustration`}
//           loading="lazy"
//           decoding="async"
//           onError={() => setFailed(true)}
//           className="relative z-10 h-full w-full object-contain object-center p-2 transition-transform duration-700 ease-out group-hover:scale-[1.08]"
//         />
//       )}
//       <span className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full border border-white/80 bg-white/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#4a874d] shadow-sm backdrop-blur-md">
//         Bioenergy
//       </span>
//     </div>
//   );
// }

// export default function Home() {
//   const reduceMotion = useReducedMotion();
//   const { scrollYProgress } = useScroll();
//   const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

//   return (
//     <>
//       {/* Reading progress — lightweight and unobtrusive */}
//       <motion.div aria-hidden="true" style={{ scaleX: progress }} className="fixed left-0 top-0 z-[90] h-[3px] w-full origin-left bg-[#4b9652]" />

//       {/* 1. INTERACTIVE HERO */}
//       <HomeHero />

//       {/* 2. PAADI PANTALU STORY */}
//       <section id="purpose" className="scroll-mt-24 overflow-hidden bg-white py-11 lg:py-15">
//         <div className="container-site grid items-center gap-7 md:grid-cols-2 lg:gap-12">
//           <Reveal>
//             <div className="relative mx-auto w-full max-w-[560px]" style={{ perspective: "1000px" }}>
//               <div aria-hidden="true" className="absolute -bottom-3 -left-3 right-7 top-6 rounded-[28px] bg-[#e8f2e1]" />
//               <motion.div
//                 whileHover={reduceMotion ? undefined : { rotateY: -3, rotateX: 2, y: -5 }}
//                 transition={{ type: "spring", stiffness: 170, damping: 20 }}
//                 className="relative overflow-hidden rounded-[25px] border border-[#dce9d6] bg-[#f6faf3] shadow-[0_20px_48px_rgba(19,66,39,0.11)]"
//               >
//                 <img src={ruralImage} alt="Farming communities, livestock and rural agriculture" loading="lazy" decoding="async" className="block h-auto w-full object-contain" />
//                 <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-3 py-2 text-[11px] font-semibold text-[#49764d] shadow-sm backdrop-blur-lg sm:bottom-4 sm:left-4">
//                   <Leaf size={15} /> Land · Livestock · Life
//                 </div>
//               </motion.div>
//             </div>
//           </Reveal>

//           <Reveal delay={0.1}>
//             <div className="max-w-[585px]">
//               <p className="eyebrow mb-3">OUR ROOTS · OUR PURPOSE</p>
//               <h2 className="font-serif text-[clamp(2.2rem,3.5vw,3.8rem)] font-semibold leading-[1.13] tracking-[-0.035em] text-[#174530]">
//                 Restoring the Spirit <span className="block text-[#4b8c4d]">of Paadi Pantalu</span>
//               </h2>
//               <p className="mt-4 font-serif text-lg leading-relaxed text-[#416949]">
//                 A living relationship between nature, agriculture, and rural communities.
//               </p>
//               <p className="mt-3 text-[15px] leading-[1.85] text-[#66796b]">
//                 Paadi Pantalu celebrates the connection between indigenous cattle, fertile soil,
//                 thriving crops, and rural well-being. We bring that philosophy together with
//                 renewable energy and scientific innovation.
//               </p>
//               <div className="mt-5 flex flex-wrap gap-2">
//                 {["Clean Energy", "Living Soil", "Rural Prosperity"].map((tag) => (
//                   <span key={tag} className="inline-flex items-center gap-1.5 rounded-full border border-[#dce9d6] bg-[#f6faf3] px-3 py-2 text-xs font-semibold text-[#4b8050]">
//                     <CheckCircle2 size={14} /> {tag}
//                   </span>
//                 ))}
//               </div>
//               <Link to="/about" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#317944]">
//                 Discover Our Story <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
//               </Link>
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* 3. 3F MODEL WITH 3D DEPTH */}
//       <ThreeFModel />

//       {/* 4. BIOENERGY SERVICES */}
//       <section id="bioenergy-services" className="relative scroll-mt-24 overflow-hidden bg-white py-11 lg:py-15">
//         <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[420px] w-[420px] rounded-full bg-[#e9f5e4]/70 blur-[90px]" />
//         <div className="container-site relative">
//           <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
//             <Reveal>
//               <div className="max-w-[720px]">
//                 <p className="eyebrow mb-3">OUR BIOENERGY EXPERTISE</p>
//                 <h2 className="font-serif text-[clamp(2.3rem,4vw,4rem)] font-semibold leading-[1.14] tracking-[-0.04em] text-[#174530]">
//                   Purposeful Solutions. <span className="block text-[#4b8c4d]">Lasting Impact.</span>
//                 </h2>
//                 <p className="mt-3 max-w-[640px] text-[15px] leading-[1.8] text-[#68796c]">
//                   Six interconnected capabilities across project development, operations, and biological innovation.
//                 </p>
//               </div>
//             </Reveal>
//             <Link to="/bioenergy" className="group inline-flex items-center gap-2 rounded-full border border-[#d4e5ce] bg-[#f6faf3] px-5 py-3 text-sm font-semibold text-[#347a45] transition-colors hover:bg-[#e9f4e3]">
//               All Services <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
//             </Link>
//           </div>

//           <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:gap-5">
//             {bioenergyServices.map((service, index) => {
//               const Icon = service.icon;
//               return (
//                 <Reveal key={service.slug} delay={(index % 3) * 0.07}>
//                   <div className="h-full" style={{ perspective: "1100px" }}>
//                     <Link to={`/bioenergy/${service.slug}`} className="group block h-full rounded-[25px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4c9652]">
//                       <motion.article
//                         whileHover={reduceMotion ? undefined : { y: -8, rotateX: 2.5, rotateY: index % 2 ? 3 : -3 }}
//                         whileTap={reduceMotion ? undefined : { scale: 0.99 }}
//                         transition={{ type: "spring", stiffness: 210, damping: 22 }}
//                         style={{ transformStyle: "preserve-3d" }}
//                         className="relative flex h-full flex-col overflow-hidden rounded-[25px] border border-[#e0ebdc] bg-[#fcfdfa] p-4 shadow-[0_8px_28px_rgba(20,68,39,0.045)] transition-shadow duration-300 hover:border-[#bed7b9] hover:shadow-[0_22px_46px_rgba(20,68,39,0.12)]"
//                       >
//                         <div style={{ transform: "translateZ(16px)" }}>
//                           <ServiceIllustration slug={service.slug} title={service.title} />
//                         </div>
//                         <div className="relative -mt-4 z-20 ml-3 w-fit rounded-full border border-white/90 bg-white/90 px-3 py-1.5 text-[10px] font-bold tracking-widest text-[#518556] shadow-sm backdrop-blur-md">
//                           SERVICE {service.number}
//                         </div>
//                         <div className="flex flex-1 flex-col px-2 pb-1 pt-4" style={{ transform: "translateZ(12px)" }}>
//                           <div className="mb-3 flex items-center gap-3">
//                             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf5e6] text-[#448649] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
//                               <Icon size={22} strokeWidth={1.7} />
//                             </div>
//                             <h3 className="font-serif text-[22px] font-semibold leading-[1.2] text-[#194c34]">{service.title}</h3>
//                           </div>
//                           <p className="flex-1 text-[14px] leading-[1.75] text-[#6a7b6c]">{service.description}</p>
//                           <div className="mt-4 flex items-center justify-between border-t border-[#e2ebde] pt-3 text-[13px] font-semibold text-[#398044]">
//                             Explore Service <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
//                           </div>
//                         </div>
//                         <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#4c9652] transition-all duration-500 group-hover:w-full" />
//                       </motion.article>
//                     </Link>
//                   </div>
//                 </Reveal>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* 5. IMPACT — SMALLER BALANCED CARDS */}
//       <section className="bg-[#f5faf2] py-11 lg:py-15">
//         <div className="container-site">
//           <Reveal>
//             <div className="mb-6 max-w-[710px]">
//               <p className="eyebrow mb-3">PEOPLE · LAND · NATURE</p>
//               <h2 className="font-serif text-[clamp(2.3rem,3.7vw,3.8rem)] font-semibold leading-tight text-[#174530]">Creating Value Beyond Energy</h2>
//               <p className="mt-3 text-[15px] leading-7 text-[#68796b]">Bringing together cleaner energy, agricultural renewal, and rural prosperity.</p>
//             </div>
//           </Reveal>
//           <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//             {impactAreas.map((item, index) => {
//               const Icon = item.icon;
//               return (
//                 <Reveal key={item.title} delay={(index % 4) * 0.06}>
//                   <motion.article
//                     whileHover={reduceMotion ? undefined : { y: -6, scale: 1.015 }}
//                     transition={{ type: "spring", stiffness: 220, damping: 23 }}
//                     className="flex h-full flex-col rounded-[23px] border border-[#e0ebdc] bg-white p-5 shadow-[0_7px_22px_rgba(22,63,35,0.035)] hover:shadow-[0_17px_35px_rgba(22,63,35,0.1)]"
//                   >
//                     <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ebf6e7] text-[#4b904e]">
//                       <Icon size={25} strokeWidth={1.6} />
//                     </div>
//                     <h3 className="font-serif text-[20px] font-semibold leading-snug text-[#1c4b34]">{item.title}</h3>
//                     <p className="mt-3 flex-1 text-[13px] leading-[1.8] text-[#6c7c6e]">{item.description}</p>
//                     <div className="mt-4 h-[2px] w-10 rounded-full bg-[#7eae7b]" />
//                   </motion.article>
//                 </Reveal>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* 6. RESEARCH & INNOVATION */}
//       <section className="bg-white py-11 lg:py-15">
//         <div className="container-site grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
//           <Reveal>
//             <div className="max-w-[600px]">
//               <p className="eyebrow mb-3 inline-flex items-center gap-2"><Sparkles size={16} /> RESEARCH & INNOVATION</p>
//               <h2 className="font-serif text-[clamp(2.4rem,4vw,4.1rem)] font-semibold leading-[1.13] tracking-[-0.035em] text-[#174530]">
//                 Inspired by Nature. <span className="block text-[#4b8c4d]">Driven by Science.</span>
//               </h2>
//               <p className="mt-4 font-serif text-lg leading-relaxed text-[#456c4b]">Connecting biological research with practical renewable energy solutions.</p>
//               <p className="mt-3 text-[15px] leading-[1.85] text-[#68796c]">
//                 We explore microbial technologies, Bio-CNG process engineering, and organic nutrient recovery to support a more sustainable future.
//               </p>
//               <Link to="/research" className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#175237] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#287046]">
//                 Explore Research <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
//               </Link>
//             </div>
//           </Reveal>

//           <Reveal delay={0.1}>
//             <div className="relative overflow-hidden rounded-[27px] border border-[#deebd9] bg-[linear-gradient(140deg,#f0f8eb,#ffffff)] p-5 sm:p-7">
//               <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#dcf0d5] blur-3xl" />
//               <div className="relative mb-5 flex items-center justify-between gap-4">
//                 <h3 className="font-serif text-[25px] font-semibold text-[#194b33]">Our Research Focus</h3>
//                 <Microscope size={26} className="text-[#4c8d50]" />
//               </div>
//               <div className="relative space-y-3">
//                 {researchAreas.map((area, index) => {
//                   const Icon = area.icon;
//                   return (
//                     <motion.div
//                       key={area.title}
//                       initial={reduceMotion ? false : { opacity: 0, x: 18 }}
//                       whileInView={{ opacity: 1, x: 0 }}
//                       viewport={{ once: true, amount: 0.3 }}
//                       transition={{ duration: 0.45, delay: index * 0.09 }}
//                       whileHover={reduceMotion ? undefined : { x: 5 }}
//                       className="flex items-start gap-3 rounded-[17px] border border-[#e2ecdd] bg-white/90 p-4 shadow-sm"
//                     >
//                       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ebf5e7] text-[#4a8950]">
//                         <Icon size={22} strokeWidth={1.6} />
//                       </div>
//                       <div>
//                         <h4 className="font-serif text-[18px] font-semibold text-[#1e5037]">{area.title}</h4>
//                         <p className="mt-1 text-[13px] leading-6 text-[#728273]">{area.text}</p>
//                       </div>
//                     </motion.div>
//                   );
//                 })}
//               </div>
//               <div className="relative mt-5 flex items-center gap-2 border-t border-[#dce9d6] pt-4 text-xs font-semibold text-[#5b7960]">
//                 <Recycle size={17} className="text-[#4d8e50]" /> Renewable Energy · Healthy Soil · Rural Prosperity
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* 7. FINAL CTA */}
//       <section className="relative overflow-hidden border-t border-[#dfebd9] bg-[#ecf6e8] py-11 lg:py-15">
//         <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-36 h-80 w-80 rounded-full bg-[#d3eacb] blur-[85px]" />
//         <div className="container-site relative text-center">
//           <Reveal>
//             <div className="mx-auto max-w-[830px]">
//               <motion.div
//                 animate={reduceMotion ? undefined : { y: [0, -6, 0], rotate: [0, 5, 0] }}
//                 transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
//                 className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d8e9d2] bg-white text-[#4b8b4d] shadow-sm"
//               >
//                 <Leaf size={28} />
//               </motion.div>
//               <p className="eyebrow mb-3">SPHOORTHI BIOENERGY PRIVATE LIMITED</p>
//               <h2 className="font-serif text-[clamp(2.6rem,4.5vw,4.8rem)] font-semibold leading-[1.11] tracking-[-0.04em] text-[#174530]">
//                 Growing a Greener, <span className="block text-[#4b8b4d]">Self-Reliant Tomorrow.</span>
//               </h2>
//               <p className="mx-auto mt-4 max-w-[660px] text-[15px] leading-[1.85] text-[#607764]">
//                 Together, renewable fuel, soil-regenerating fertilizers, and wholesome harvests can strengthen rural communities.
//               </p>
//               <div className="mt-7 flex flex-wrap justify-center gap-3">
//                 <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-[#175237] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#287046]">
//                   Connect With Sphoorthi <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
//                 </Link>
//                 <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-[#cbdfc4] bg-white px-7 py-3.5 text-sm font-semibold text-[#356f42] transition-colors hover:bg-[#f7fbf4]">
//                   About Our Company <ArrowUpRight size={18} />
//                 </Link>
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>
//     </>
//   );
// }



import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ImageOff,
  Leaf,
  Microscope,
  FlaskConical,
  Recycle,
  Sprout,
  Sparkles,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

import HomeHero from "../sections/HomeHero";
import ThreeFModel from "../sections/ThreeFModel";
import Reveal from "../components/Reveal";
import ruralImage from "../assets/rural-landscape.png";
import { bioenergyServices } from "../data/serviceDetails";
import { impactAreas } from "../data/content";

const researchAreas = [
  {
    title: "Microbial Technologies",
    text: "Exploring biological approaches to efficient Bio-Matter processing.",
    icon: Microscope,
  },
  {
    title: "CBG Process Engineering",
    text: "Supporting renewable-energy processes through technical innovation.",
    icon: FlaskConical,
  },
  {
    title: "Organic Nutrient Recovery",
    text: "Linking renewable energy with nutrient cycling and soil health.",
    icon: Sprout,
  },
];

/* Use the six PNG filenames from the corrected image pack:
   public/images/incubation.png
   public/images/technology-epc.png
   public/images/operations-maintenance.png
   public/images/revamp-existing-plants.png
   public/images/bio-enzymes.png
   public/images/bio-nutrients.png
*/
function ServiceIllustration({ slug, title }: { slug: string; title: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative flex h-[185px] items-center justify-center overflow-hidden rounded-[19px] border border-[#e2ebde] bg-[#f0f7eb] sm:h-[200px]">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff_0%,#e9f4e5_100%)]" />
      {failed ? (
        <div className="relative z-10 flex flex-col items-center gap-2 p-3 text-center text-[#77967a]">
          <ImageOff size={27} strokeWidth={1.5} />
          <span className="text-xs">Image missing: /images/{slug}.png</span>
        </div>
      ) : (
        <img
          src={`/images/${slug}.png`}
          alt={`${title} bioenergy illustration`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="relative z-10 h-full w-full object-contain object-center p-2 transition-transform duration-700 ease-out group-hover:scale-[1.08]"
        />
      )}
      <span className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full border border-white/80 bg-white/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#4a874d] shadow-sm backdrop-blur-md">
        Bioenergy
      </span>
    </div>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <>
      {/* Reading progress — lightweight and unobtrusive */}
      <motion.div aria-hidden="true" style={{ scaleX: progress }} className="fixed left-0 top-0 z-[90] h-[3px] w-full origin-left bg-[#4b9652]" />

      {/* 1. INTERACTIVE HERO */}
      <HomeHero />

      {/* 2. PAADI PANTALU STORY */}
      <section id="purpose" className="scroll-mt-24 overflow-hidden bg-white py-11 lg:py-15">
        <div className="container-site grid items-center gap-7 md:grid-cols-2 lg:gap-12">
          <Reveal>
            <div className="relative mx-auto w-full max-w-[560px]" style={{ perspective: "1000px" }}>
              <div aria-hidden="true" className="absolute -bottom-3 -left-3 right-7 top-6 rounded-[28px] bg-[#e8f2e1]" />
              <motion.div
                whileHover={reduceMotion ? undefined : { rotateY: -3, rotateX: 2, y: -5 }}
                transition={{ type: "spring", stiffness: 170, damping: 20 }}
                className="relative overflow-hidden rounded-[25px] border border-[#dce9d6] bg-[#f6faf3] shadow-[0_20px_48px_rgba(19,66,39,0.11)]"
              >
                <img src={ruralImage} alt="Farming communities, livestock and rural agriculture" loading="lazy" decoding="async" className="block h-auto w-full object-contain" />
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-3 py-2 text-[11px] font-semibold text-[#49764d] shadow-sm backdrop-blur-lg sm:bottom-4 sm:left-4">
                  <Leaf size={15} /> Land · Livestock · Life
                </div>
              </motion.div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="max-w-[585px]">
              <p className="eyebrow mb-3">OUR ROOTS · OUR PURPOSE</p>
              <h2 className="font-serif text-[clamp(2.2rem,3.5vw,3.8rem)] font-semibold leading-[1.13] tracking-[-0.035em] text-[#174530]">
                Restoring the Spirit <span className="block text-[#4b8c4d]">of Paadi Pantalu</span>
              </h2>
              <p className="mt-4 font-serif text-lg leading-relaxed text-[#416949]">
                A living relationship between nature, agriculture, and rural communities.
              </p>
              <p className="mt-3 text-[15px] leading-[1.85] text-[#66796b]">
                Paadi Pantalu celebrates the connection between indigenous cattle, fertile soil,
                thriving crops, and rural well-being. We bring that philosophy together with
                renewable energy and scientific innovation.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Clean Energy", "Living Soil", "Rural Prosperity"].map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1.5 rounded-full border border-[#dce9d6] bg-[#f6faf3] px-3 py-2 text-xs font-semibold text-[#4b8050]">
                    <CheckCircle2 size={14} /> {tag}
                  </span>
                ))}
              </div>
              <Link to="/about" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#317944]">
                Discover Our Story <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. 3F MODEL WITH 3D DEPTH */}
      <ThreeFModel />

      {/* 4. BIOENERGY SERVICES */}
      <section id="bioenergy-services" className="relative scroll-mt-24 overflow-hidden bg-white py-11 lg:py-15">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[420px] w-[420px] rounded-full bg-[#e9f5e4]/70 blur-[90px]" />
        <div className="container-site relative">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
            <Reveal>
              <div className="max-w-[720px]">
                <p className="eyebrow mb-3">OUR BIOENERGY EXPERTISE</p>
                <h2 className="font-serif text-[clamp(2.3rem,4vw,4rem)] font-semibold leading-[1.14] tracking-[-0.04em] text-[#174530]">
                  Purposeful Solutions. <span className="block text-[#4b8c4d]">Lasting Impact.</span>
                </h2>
                <p className="mt-3 max-w-[640px] text-[15px] leading-[1.8] text-[#68796c]">
                  Six interconnected capabilities across project development, operations, and biological innovation.
                </p>
              </div>
            </Reveal>
            <Link to="/bioenergy" className="group inline-flex items-center gap-2 rounded-full border border-[#d4e5ce] bg-[#f6faf3] px-5 py-3 text-sm font-semibold text-[#347a45] transition-colors hover:bg-[#e9f4e3]">
              All Services <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:gap-5">
            {bioenergyServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.slug} delay={(index % 3) * 0.07}>
                  <div className="h-full" style={{ perspective: "1100px" }}>
                    <Link to={`/bioenergy/${service.slug}`} className="group block h-full rounded-[25px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4c9652]">
                      <motion.article
                        whileHover={reduceMotion ? undefined : { y: -8, rotateX: 2.5, rotateY: index % 2 ? 3 : -3 }}
                        whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                        transition={{ type: "spring", stiffness: 210, damping: 22 }}
                        style={{ transformStyle: "preserve-3d" }}
                        className="relative flex h-full flex-col overflow-hidden rounded-[25px] border border-[#e0ebdc] bg-[#fcfdfa] p-4 shadow-[0_8px_28px_rgba(20,68,39,0.045)] transition-shadow duration-300 hover:border-[#bed7b9] hover:shadow-[0_22px_46px_rgba(20,68,39,0.12)]"
                      >
                        <div style={{ transform: "translateZ(16px)" }}>
                          <ServiceIllustration slug={service.slug} title={service.title} />
                        </div>
                        <div className="relative -mt-4 z-20 ml-3 w-fit rounded-full border border-white/90 bg-white/90 px-3 py-1.5 text-[10px] font-bold tracking-widest text-[#518556] shadow-sm backdrop-blur-md">
                          SERVICE {service.number}
                        </div>
                        <div className="flex flex-1 flex-col px-2 pb-1 pt-4" style={{ transform: "translateZ(12px)" }}>
                          <div className="mb-3 flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf5e6] text-[#448649] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                              <Icon size={22} strokeWidth={1.7} />
                            </div>
                            <h3 className="font-serif text-[22px] font-semibold leading-[1.2] text-[#194c34]">{service.title}</h3>
                          </div>
                          <p className="flex-1 text-[14px] leading-[1.75] text-[#6a7b6c]">{service.description}</p>
                          <div className="mt-4 flex items-center justify-between border-t border-[#e2ebde] pt-3 text-[13px] font-semibold text-[#398044]">
                            Explore Service <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                          </div>
                        </div>
                        <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#4c9652] transition-all duration-500 group-hover:w-full" />
                      </motion.article>
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. IMPACT — SMALLER BALANCED CARDS */}
      <section className="bg-[#f5faf2] py-11 lg:py-15">
        <div className="container-site">
          <Reveal>
            <div className="mb-6 max-w-[710px]">
              <p className="eyebrow mb-3">PEOPLE · LAND · NATURE</p>
              <h2 className="font-serif text-[clamp(2.3rem,3.7vw,3.8rem)] font-semibold leading-tight text-[#174530]">Creating Value Beyond Energy</h2>
              <p className="mt-3 text-[15px] leading-7 text-[#68796b]">Bringing together cleaner energy, agricultural renewal, and rural prosperity.</p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {impactAreas.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(index % 4) * 0.06}>
                  <motion.article
                    whileHover={reduceMotion ? undefined : { y: -6, scale: 1.015 }}
                    transition={{ type: "spring", stiffness: 220, damping: 23 }}
                    className="flex h-full flex-col rounded-[23px] border border-[#e0ebdc] bg-white p-5 shadow-[0_7px_22px_rgba(22,63,35,0.035)] hover:shadow-[0_17px_35px_rgba(22,63,35,0.1)]"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ebf6e7] text-[#4b904e]">
                      <Icon size={25} strokeWidth={1.6} />
                    </div>
                    <h3 className="font-serif text-[20px] font-semibold leading-snug text-[#1c4b34]">{item.title}</h3>
                    <p className="mt-3 flex-1 text-[13px] leading-[1.8] text-[#6c7c6e]">{item.description}</p>
                    <div className="mt-4 h-[2px] w-10 rounded-full bg-[#7eae7b]" />
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. RESEARCH & INNOVATION */}
      <section className="bg-white py-11 lg:py-15">
        <div className="container-site grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <Reveal>
            <div className="max-w-[600px]">
              <p className="eyebrow mb-3 inline-flex items-center gap-2"><Sparkles size={16} /> RESEARCH & INNOVATION</p>
              <h2 className="font-serif text-[clamp(2.4rem,4vw,4.1rem)] font-semibold leading-[1.13] tracking-[-0.035em] text-[#174530]">
                Inspired by Nature. <span className="block text-[#4b8c4d]">Driven by Science.</span>
              </h2>
              <p className="mt-4 font-serif text-lg leading-relaxed text-[#456c4b]">Connecting biological research with practical renewable energy solutions.</p>
              <p className="mt-3 text-[15px] leading-[1.85] text-[#68796c]">
                We explore microbial technologies, Bio-CNG process engineering, and organic nutrient recovery to support a more sustainable future.
              </p>
              <Link to="/research" className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#175237] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#287046]">
                Explore Research <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[27px] border border-[#deebd9] bg-[linear-gradient(140deg,#f0f8eb,#ffffff)] p-5 sm:p-7">
              <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#dcf0d5] blur-3xl" />
              <div className="relative mb-5 flex items-center justify-between gap-4">
                <h3 className="font-serif text-[25px] font-semibold text-[#194b33]">Our Research Focus</h3>
                <Microscope size={26} className="text-[#4c8d50]" />
              </div>
              <div className="relative space-y-3">
                {researchAreas.map((area, index) => {
                  const Icon = area.icon;
                  return (
                    <motion.div
                      key={area.title}
                      initial={reduceMotion ? false : { opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.45, delay: index * 0.09 }}
                      whileHover={reduceMotion ? undefined : { x: 5 }}
                      className="flex items-start gap-3 rounded-[17px] border border-[#e2ecdd] bg-white/90 p-4 shadow-sm"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ebf5e7] text-[#4a8950]">
                        <Icon size={22} strokeWidth={1.6} />
                      </div>
                      <div>
                        <h4 className="font-serif text-[18px] font-semibold text-[#1e5037]">{area.title}</h4>
                        <p className="mt-1 text-[13px] leading-6 text-[#728273]">{area.text}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              <div className="relative mt-5 flex items-center gap-2 border-t border-[#dce9d6] pt-4 text-xs font-semibold text-[#5b7960]">
                <Recycle size={17} className="text-[#4d8e50]" /> Renewable Energy · Healthy Soil · Rural Prosperity
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="relative overflow-hidden border-t border-[#dfebd9] bg-[#ecf6e8] py-11 lg:py-15">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-36 h-80 w-80 rounded-full bg-[#d3eacb] blur-[85px]" />
        <div className="container-site relative text-center">
          <Reveal>
            <div className="mx-auto max-w-[830px]">
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -6, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d8e9d2] bg-white text-[#4b8b4d] shadow-sm"
              >
                <Leaf size={28} />
              </motion.div>
              <p className="eyebrow mb-3">SPHOORTHI BIOENERGY PRIVATE LIMITED</p>
              <h2 className="font-serif text-[clamp(2.6rem,4.5vw,4.8rem)] font-semibold leading-[1.11] tracking-[-0.04em] text-[#174530]">
                Growing a Greener, <span className="block text-[#4b8b4d]">Self-Reliant Tomorrow.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-[660px] text-[15px] leading-[1.85] text-[#607764]">
                Together, renewable fuel, soil-regenerating fertilizers, and wholesome harvests can strengthen rural communities.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-[#175237] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#287046]">
                  Connect With Sphoorthi <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-[#cbdfc4] bg-white px-7 py-3.5 text-sm font-semibold text-[#356f42] transition-colors hover:bg-[#f7fbf4]">
                  About Our Company <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

