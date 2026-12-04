import {
  ArrowRight,
  ArrowDown,
  Atom,
  BrainCircuit,
  CheckCircle2,
  Factory,
  Filter,
  FlaskConical,
  GraduationCap,
  Leaf,
  Microscope,
  Sprout,
  Settings,
} from "lucide-react";

import { Link } from "react-router-dom";

import PageIntro from "../components/PageIntro";
import SectionHeading from "../components/SectionHeading";
import FeatureCard from "../components/FeatureCard";
import Reveal from "../components/Reveal";

const researchAreas = [
  {
    icon: Sprout,
    title: "Advanced Feedstock Research",
    description:
      "Research into 3G and 4G high-yielding Napier grass variants, sustainable energy crops and agricultural residues for continuous biomass supply and improved Bio-CBG production.",
  },
  {
    icon: Microscope,
    title: "Microbial Technology",
    description:
      "Development of specialized microbial cultures and hydrolytic, acidogenic, acetogenic and methanogenic consortia for efficient anaerobic digestion and biomethanation.",
  },
  {
    icon: Factory,
    title: "Advanced Digester Technology",
    description:
      "Research into four-stage digestion, biological pretreatment of lignocellulosic biomass, feedstock utilization and biological process optimization.",
  },
  {
    icon: Filter,
    title: "Biogas Purification",
    description:
      "Exploration of membrane separation, swing absorption, cryogenic LNG technology, ion exchangers and carbon dioxide absorbents for advanced gas purification.",
  },
  {
    icon: Leaf,
    title: "Bioorganic Research",
    description:
      "Development of enriched solid and liquid organic fertilizers, NPK-mobilizing microbial formulations, encapsulated biofertilizers and digestate valorisation.",
  },
  {
    icon: Atom,
    title: "Green Hydrogen Research",
    description:
      "Research and technology development for the conversion of CBG into Green Hydrogen and other value-added renewable energy products.",
  },
];

const processSteps = [
  {
    title: "Napier Grass",
    description: "Primary biomass feedstock",
  },
  {
    title: "Pre-Digester",
    description: "Feedstock preparation",
  },
  {
    title: "Anaerobic Digester",
    description: "CSTR biological conversion",
  },
  {
    title: "Gas Holder",
    description: "Biogas collection",
  },
  {
    title: "H2S Removal",
    description: "Hydrogen sulphide removal",
  },
  {
    title: "CO2 Removal",
    description: "Biogas purification",
  },
  {
    title: "Compression",
    description: "Compressed biomethane",
  },
  {
    title: "Cascade Storage",
    description: "Gas storage infrastructure",
  },
];

const infrastructure = [
  {
    icon: FlaskConical,
    title: "Research & Development Centres",
    description:
      "Fundamental research on feedstocks, microbial cultures, enzymes, biofuel production and process optimization. Regional research activities address climatic and geographical requirements.",
  },
  {
    icon: Factory,
    title: "Scale-up R&D Plants",
    description:
      "Scaling research processes towards industrial applications, developing standard operating procedures and evaluating production parameters under Indian conditions.",
  },
  {
    icon: GraduationCap,
    title: "Training & Innovation Centres",
    description:
      "Technology transfer, industrial training and scientific capacity building for farmers, entrepreneurs, students and industry professionals.",
  },
];

export default function Research() {
  return (
    <>
      {/* PAGE INTRODUCTION */}

      <PageIntro
        eyebrow="Research & Innovation"
        title="Science for a Sustainable Tomorrow"
        description="Advancing renewable energy through microbial biotechnology, biological process optimization, engineering innovation and sustainable resource utilization."
      />

      {/* RESEARCH FOCUS AREAS */}

      <section className="bg-white py-14 lg:py-20">

        <div className="container-site">

          <SectionHeading
            eyebrow="Our Research Focus"
            title="Core Research Areas"
            description="Integrating biological science and engineering to develop efficient and sustainable bioenergy technologies."
          />

          <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">

            {researchAreas.map((area) => (

              <FeatureCard
                key={area.title}
                icon={area.icon}
                title={area.title}
                description={area.description}
              />

            ))}

          </div>

        </div>

      </section>

      {/* AI-BASED DIGESTER MONITORING */}

      <section className="bg-[#f3f8ef] py-14 lg:py-20">

        <div className="container-site">

          <Reveal>

            <article className="overflow-hidden rounded-[28px] bg-[#174c35] p-7 lg:p-12">

              <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">

                <div>

                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">

                    <BrainCircuit
                      size={30}
                      className="text-[#c5e0bc]"
                    />

                  </div>

                  <p className="text-xs font-semibold uppercase tracking-widest text-[#bdd8b8]">
                    AI-Enabled Innovation
                  </p>

                  <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white lg:text-4xl">
                    Real-time Biodigester Health Monitoring
                  </h2>

                  <p className="mt-3 text-lg font-medium text-[#c5e0bc]">
                    RBHM Technology
                  </p>

                  <p className="mt-5 text-sm leading-7 text-[#deeadb] lg:text-base">
                    The company profile describes the AI-enabled RBHM
                    technology developed through the research of
                    Dr. Srinivas Jukuri. It integrates simplified
                    biological monitoring with predictive analytics
                    to identify process instability at an early stage.
                  </p>

                </div>

                <div className="grid gap-3 sm:grid-cols-2">

                  {[
                    "Early detection of process instability",
                    "Methane production optimization",
                    "Improved operational reliability",
                    "Reduced plant downtime",
                  ].map((item) => (

                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/5 p-4"
                    >

                      <CheckCircle2
                        size={20}
                        className="mt-0.5 shrink-0 text-[#bdd8b8]"
                      />

                      <p className="text-sm leading-6 text-white">
                        {item}
                      </p>

                    </div>

                  ))}

                </div>

              </div>

            </article>

          </Reveal>

        </div>

      </section>

      {/* TECHNOLOGY PROCESS FLOW */}

      <section className="bg-white py-14 lg:py-20">

        <div className="container-site">

          <SectionHeading
            eyebrow="Technology Overview"
            title="10 TPD Bio-CBG Plant Process"
            description="The proposed plant configuration integrates biological conversion, gas purification, compression and storage."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {processSteps.map((step, index) => (

              <Reveal
                key={step.title}
                delay={index * 0.05}
                className="h-full"
              >

                <article className="relative flex h-full flex-col rounded-2xl border border-[#dfe9d9] bg-[#f7faf5] p-5">

                  <div className="mb-4 flex items-center justify-between">

                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e3efdd] text-sm font-bold text-[#397845]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {index < processSteps.length - 1 && (

                      <>

                        <ArrowRight
                          size={20}
                          className="hidden text-[#76a36b] lg:block"
                        />

                        <ArrowDown
                          size={20}
                          className="text-[#76a36b] lg:hidden"
                        />

                      </>

                    )}

                  </div>

                  <h3 className="font-serif text-xl font-semibold text-forest">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#607165]">
                    {step.description}
                  </p>

                </article>

              </Reveal>

            ))}

          </div>

          {/* PLANT TECHNICAL FEATURES */}

          <Reveal>

            <div className="mt-8 rounded-2xl border border-[#dfe9d9] bg-white p-6 lg:p-8">

              <div className="mb-6 flex items-center gap-3">

                <Settings
                  size={25}
                  className="text-leaf"
                />

                <h3 className="font-serif text-2xl font-semibold text-forest">
                  Key Technology Features
                </h3>

              </div>

              <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">

                {[
                  "Thermophilic and mesophilic digestion",
                  "Double membrane gas dome",
                  "IoT-based automation",
                  "SCADA monitoring",
                  "Solid-liquid separation",
                  "LFOM recycling to agricultural fields",
                ].map((feature) => (

                  <div
                    key={feature}
                    className="flex items-start gap-3"
                  >

                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-leaf"
                    />

                    <p className="text-sm leading-6 text-[#607165]">
                      {feature}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </Reveal>

        </div>

      </section>

      {/* RESEARCH INFRASTRUCTURE */}

      <section className="soft-background py-14 lg:py-20">

        <div className="container-site">

          <SectionHeading
            eyebrow="Research Infrastructure"
            title="From Research to Industrial Application"
            description="Our research and development approach connects scientific investigation, process development, industrial scale-up and knowledge transfer."
          />

          <div className="grid items-stretch gap-5 md:grid-cols-3">

            {infrastructure.map((item) => (

              <FeatureCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
              />

            ))}

          </div>

        </div>

      </section>

      {/* BIOORGANIC INNOVATION */}

      <section className="bg-white py-14 lg:py-20">

        <div className="container-site">

          <SectionHeading
            eyebrow="Microbial & Bioorganic Innovation"
            title="Transforming Biological Resources"
            description="Research into microbial formulations and digestate-derived products for sustainable agriculture and bioenergy."
          />

          <div className="grid items-stretch gap-5 lg:grid-cols-2">

            {[
              {
                title: "Microbial Culture Development",
                points: [
                  "Specialized microbial strain development",
                  "Biological pretreatment of Napier grass and paddy straw",
                  "CBG microbial inoculants",
                  "Fermentation technology and industrial scale-up",
                ],
              },
              {
                title: "Organic Fertilizer Innovation",
                points: [
                  "Solid and liquid organic fertilizer enrichment",
                  "Macro and micronutrient mobilization",
                  "Carrier-based and encapsulated biofertilizers",
                  "Biofertilizer and biopesticide formulations",
                ],
              },
              {
                title: "Quality and Product Development",
                points: [
                  "Microbial isolation and characterization",
                  "CFU quality evaluation",
                  "Shelf-life studies",
                  "Formulation and analytical microbiology",
                ],
              },
              {
                title: "Technology Transfer",
                points: [
                  "Laboratory-to-industrial process development",
                  "Quality assurance and regulatory compliance",
                  "Commercialization of biological products",
                  "Training and scientific capacity building",
                ],
              },
            ].map((item, index) => (

              <Reveal
                key={item.title}
                delay={index * 0.08}
                className="h-full"
              >

                <article className="h-full rounded-[22px] border border-[#dfe9d9] bg-[#f9fcf7] p-6">

                  <h3 className="font-serif text-2xl font-semibold text-forest">
                    {item.title}
                  </h3>

                  <div className="mt-5 space-y-3">

                    {item.points.map((point) => (

                      <div
                        key={point}
                        className="flex items-start gap-3"
                      >

                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0 text-leaf"
                        />

                        <p className="text-sm leading-6 text-[#607165]">
                          {point}
                        </p>

                      </div>

                    ))}

                  </div>

                </article>

              </Reveal>

            ))}

          </div>

        </div>

      </section>

      {/* GREEN HYDROGEN ROADMAP */}

      <section className="bg-[#f3f8ef] py-14 lg:py-20">

        <div className="container-site">

          <Reveal>

            <article className="grid items-center gap-6 rounded-[26px] border border-[#dfe9d9] bg-white p-7 lg:grid-cols-[auto_1fr] lg:p-10">

              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#eaf3e5]">

                <Atom
                  size={42}
                  className="text-leaf"
                />

              </div>

              <div>

                <p className="text-xs font-semibold uppercase tracking-wider text-leaf">
                  Future Research Direction
                </p>

                <h2 className="mt-3 font-serif text-3xl font-semibold text-forest">
                  Green Hydrogen
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#607165] lg:text-base">
                  SBPL's research roadmap includes technologies
                  for Green Hydrogen production from CBG.
                  This direction supports the development of
                  alternative clean fuels and value-added
                  renewable energy applications.
                </p>

                <p className="mt-3 text-xs leading-6 text-[#788779]">
                  Presented as a research and development direction,
                  not as a confirmed commercial production facility.
                </p>

              </div>

            </article>

          </Reveal>

        </div>

      </section>

      {/* RESEARCH COLLABORATION CTA */}

      <section className="bg-white py-14 lg:py-16">

        <div className="container-site">

          <Reveal>

            <div className="rounded-[26px] bg-[#eaf3e5] px-6 py-10 text-center lg:px-12">

              <h2 className="font-serif text-3xl font-semibold text-forest">
                Research Collaborations
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#607165] lg:text-base">
                Connect with Sphoorthi Bioenergy to explore
                collaboration opportunities in renewable energy,
                microbial biotechnology, industrial research
                and sustainable technology development.
              </p>

              <Link
                to="/contact"
                className="btn-primary mt-7 inline-flex"
              >
                Partner With Us
                <ArrowRight size={18} />
              </Link>

            </div>

          </Reveal>

        </div>

      </section>

    </>
  );
}