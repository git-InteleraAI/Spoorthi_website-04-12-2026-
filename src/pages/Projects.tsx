import {
  portfolioStats,
  stateProjects,
  internationalCollaborations,
} from "../data/projectPortfolio";

import { useState } from "react";

import {
  ArrowRight,
  Factory,
  Sprout,
  Users,
  Recycle,
  MapPin,
  Layers,
  Plus,
  Minus,
  Globe2,
  Handshake,
  Leaf,
} from "lucide-react";
import { Link } from "react-router-dom";

import PageIntro from "../components/PageIntro";
import SectionHeading from "../components/SectionHeading";
import FeatureCard from "../components/FeatureCard";
import Reveal from "../components/Reveal";

import { projectAreas } from "../data/content";

export default function Projects() {
  const [expandedStates, setExpandedStates] = useState<string[]>([
    "Telangana",
  ]);

  const toggleState = (state: string) => {
    setExpandedStates((previous) =>
      previous.includes(state)
        ? previous.filter((item) => item !== state)
        : [...previous, state]
    );
  };

  const statIcons = [Factory, Layers, Sprout, MapPin];

  const stages = [
    {
      number: "01",
      title: "Resource Planning",
      text: "Understanding local agricultural resources, site requirements, and supply feasibility.",
    },
    {
      number: "02",
      title: "Engineering",
      text: "Developing appropriate process and infrastructure configurations.",
    },
    {
      number: "03",
      title: "Integration",
      text: "Connecting biological conversion, fuel production, and nutrient recovery.",
    },
    {
      number: "04",
      title: "Sustainable Operations",
      text: "Planning for reliable operation, resource efficiency, and agricultural integration.",
    },
  ];

  return (
    <>
      <PageIntro
        eyebrow="Sphoorthi Bioenergy Private Limited"
        title="Projects & Collaborations"
        description="Building sustainable infrastructure across India through renewable energy, organic fertilizers, and international technology collaborations."
      />

            {/* ==========================================
          01. PROJECT PORTFOLIO
      ========================================== */}

      <section
        id="phase-one-projects"
        className="relative overflow-hidden bg-white py-14 lg:py-20"
      >
        <div className="container-site">

          <SectionHeading
            eyebrow="01 / Project Portfolio"
            title="Our Growth in Numbers"
            description="Building a sustainable project portfolio across renewable energy, organic fertilizers, and agricultural infrastructure."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {portfolioStats.map((item, index) => {
              const Icon = statIcons[index];

              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.1}
                  className="h-full"
                >
                  <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[26px] border border-[#dfe9da] bg-[#f8fbf6] p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#a9cba4] hover:bg-white hover:shadow-[0_18px_50px_rgba(25,75,40,0.09)] lg:p-7">

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e7f2e2] text-[#48894a] transition-transform duration-300 group-hover:scale-110">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>

                    <h3 className="mt-6 font-serif text-[clamp(2.8rem,4vw,4.5rem)] font-semibold leading-none tracking-tight text-[#174530]">
                      {item.value}
                    </h3>

                    <h4 className="mt-4 font-serif text-xl font-semibold text-[#245b3b]">
                      {item.title}
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-[#687b6d]">
                      {item.description}
                    </p>

                    <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#589653] transition-all duration-500 group-hover:w-full" />

                  </article>
                </Reveal>
              );
            })}

          </div>

        </div>
      </section>

      {/* ==========================================
          02. STATE-WISE PROJECT LOCATIONS
      ========================================== */}

      <section
        id="project-locations"
        className="relative overflow-hidden bg-[#f3f8ef] py-14 lg:py-20"
      >
        <div className="container-site">

          <SectionHeading
            eyebrow="02 / Project Locations"
            title="Expanding Our Presence"
            description="Explore our listed project locations across Telangana, Andhra Pradesh, Karnataka, Chhattisgarh, and Maharashtra."
          />

          <div className="mx-auto max-w-[1100px] space-y-4">

            {stateProjects.map((item, index) => {
              const isExpanded = expandedStates.includes(item.state);
              const panelId = `project-state-panel-${index}`;

              return (
                <Reveal
                  key={item.state}
                  delay={index * 0.06}
                >

                  <article className={`overflow-hidden rounded-[22px] border bg-white transition-all duration-300 ${
                    isExpanded
                      ? "border-[#a9cba4] shadow-[0_12px_32px_rgba(25,75,40,0.06)]"
                      : "border-[#dce8d6] hover:border-[#a9cba4]"
                  }`}>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      onClick={() => toggleState(item.state)}
                      className="group flex w-full items-center gap-4 px-5 py-5 text-left transition-colors hover:bg-[#f8fbf6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#48894a] sm:gap-6 sm:px-7 sm:py-6"
                    >

                      <span className="font-serif text-2xl font-semibold text-[#88ab80] sm:text-3xl">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="flex min-w-0 flex-1 items-center gap-3">

                        <MapPin
                          size={22}
                          className="hidden shrink-0 text-[#589653] sm:block"
                        />

                        <h3 className="font-serif text-xl font-semibold text-[#174530] sm:text-2xl">
                          {item.state}
                        </h3>

                      </div>

                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isExpanded
                          ? "bg-[#174c35] text-white"
                          : "bg-[#edf5e8] text-[#48894a]"
                      }`}>

                        {isExpanded
                          ? <Minus size={20} />
                          : <Plus size={20} />
                        }

                      </span>

                    </button>

                    <div
                      id={panelId}
                      className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
                        isExpanded
                          ? "grid-rows-[1fr]"
                          : "grid-rows-[0fr]"
                      }`}
                      aria-hidden={!isExpanded}
                    >

                      <div className="overflow-hidden">

                        <div className="border-t border-[#e4ede0] px-5 pb-6 pt-5 sm:px-7">

                          {item.locations.length > 0 ? (

                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

                              {item.locations.map((location, locationIndex) => (

                                <div
                                  key={`${item.state}-${locationIndex}`}
                                  className="flex min-w-0 items-start gap-3 rounded-xl border border-[#e3ecdf] bg-[#f7faf5] p-4 transition-colors hover:border-[#b7d3b1] hover:bg-[#eef6e9]"
                                >

                                  <MapPin
                                    size={18}
                                    className="mt-0.5 shrink-0 text-[#579453]"
                                  />

                                  <div className="min-w-0">

                                    {location.tehsil && (
                                      <p className="mb-1 text-xs font-semibold text-[#699565]">
                                        Tehsil: {location.tehsil}
                                      </p>
                                    )}

                                    <p className="break-words text-sm font-semibold leading-6 text-[#285b39]">
                                      {location.tehsil && "District: "}
                                      {location.district}
                                    </p>

                                  </div>

                                </div>

                              ))}

                            </div>

                          ) : (

                            <p className="rounded-xl bg-[#f7faf5] p-4 text-sm leading-7 text-[#687b6d]">
                              Specific project location details will be updated when available.
                            </p>

                          )}

                        </div>

                      </div>

                    </div>

                  </article>

                </Reveal>
              );
            })}

          </div>

        </div>
      </section>

      {/* ==========================================
          03. ORGANIC FERTILIZERS
      ========================================== */}

      <section
        id="organic-fertilizer-projects"
        className="bg-white py-14 lg:py-20"
      >

        <div className="container-site">

          <SectionHeading
            eyebrow="03 / Organic Fertilizers"
            title="Supporting Sustainable Agriculture"
          />

          <Reveal>

            <article className="relative overflow-hidden rounded-[32px] border border-[#d6e8d0] bg-gradient-to-br from-[#edf6e8] to-[#f7fbf4] p-7 sm:p-10 lg:p-12">

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-[320px] w-[320px] rounded-full bg-[#d3e9cb]/60 blur-[70px]"
              />

              <div className="relative grid items-center gap-9 lg:grid-cols-[1.1fr_0.9fr]">

                <div>

                  <div className="flex h-[70px] w-[70px] items-center justify-center rounded-[22px] border border-[#d4e8ce] bg-white text-[#48894a]">
                    <Sprout size={36} strokeWidth={1.6} />
                  </div>

                  <h3 className="mt-6 font-serif text-[clamp(2rem,3vw,3rem)] font-semibold leading-tight text-[#174530]">
                    Fermented Organic Fertilizer Units
                  </h3>

                  <p className="mt-5 max-w-[600px] text-base leading-8 text-[#607165]">
                    20 units for fortification of FOM and LFOM
                    with an investment of 200 Crore.
                  </p>

                </div>

                <div className="grid gap-4 sm:grid-cols-2">

                  <div className="rounded-[24px] border border-white bg-white/80 p-6 shadow-sm">

                    <p className="font-serif text-5xl font-semibold text-[#174530]">
                      20
                    </p>

                    <p className="mt-3 text-sm font-semibold text-[#527858]">
                      Fertilizer Units
                    </p>

                  </div>

                  <div className="rounded-[24px] border border-white bg-white/80 p-6 shadow-sm">

                    <p className="font-serif text-4xl font-semibold text-[#174530]">
                      {"\u20B9"}200 Cr
                    </p>

                    <p className="mt-3 text-sm font-semibold text-[#527858]">
                      Investment
                    </p>

                  </div>

                </div>

              </div>

            </article>

          </Reveal>

        </div>

      </section>

      {/* ==========================================
          04. INTERNATIONAL COLLABORATIONS
      ========================================== */}

      <section
        id="international-collaborations"
        className="relative overflow-hidden bg-[#f5f8f2] py-14 lg:py-20"
      >

        <div className="container-site">

          <SectionHeading
            eyebrow="04 / International Collaborations"
            title="Global Expertise. Shared Vision."
            description="Technology, investment, and joint venture collaborations supporting sustainable bioenergy and organic fertilizer development."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">

            {internationalCollaborations.map((partner, index) => (

              <Reveal
                key={partner.name}
                delay={index * 0.08}
                className={`h-full ${
                  index < 3
                    ? "lg:col-span-2"
                    : "lg:col-span-3"
                } ${index === 4 ? "md:col-span-2" : ""}`}
              >

                <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[28px] border border-[#dce8d6] bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#a5c7a0] hover:shadow-[0_20px_50px_rgba(25,75,40,0.09)] lg:p-8">

                  <div className="flex items-start justify-between gap-4">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#edf5e8] text-[#48894a] transition-transform duration-300 group-hover:scale-110">
                      <Handshake size={28} strokeWidth={1.6} />
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-[#deead9] bg-[#f5f9f2] px-3 py-2 text-xs font-semibold text-[#54874f]">

                      <Globe2 size={14} />

                      {partner.country}

                    </div>

                  </div>

                  <h3 className="mt-6 break-words font-serif text-[23px] font-semibold leading-snug text-[#174530]">
                    {partner.name}
                  </h3>

                  <p className="mt-3 text-xs font-semibold uppercase leading-6 tracking-wide text-[#609657]">
                    {partner.category}
                  </p>

                  <div className="my-5 h-px w-full bg-[#e2ebde]" />

                  <p className="flex-1 text-[15px] leading-8 text-[#687b6d]">
                    {partner.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#589653] transition-all duration-500 group-hover:w-full" />

                </article>

              </Reveal>

            ))}

          </div>

        </div>

      </section>


<section className="bg-white py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Development Focus"
            title="Connected Solutions for a Sustainable Future"
            description="Our integrated cluster approach brings together complementary activities that support renewable energy and sustainable agriculture."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {projectAreas.map((item, index) => (
              <FeatureCard
                key={item.title}
                icon={item.icon}
                number={`0${index + 1}`}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="soft-background py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Project Philosophy"
            title="An Integrated Cluster Approach"
          />

          <div className="grid gap-6 lg:grid-cols-4">
            {[
              {
                icon: Sprout,
                title: "Agriculture",
                text: "Cultivation and biological resources.",
              },
              {
                icon: Factory,
                title: "Bioenergy",
                text: "Renewable fuel infrastructure.",
              },
              {
                icon: Recycle,
                title: "Nutrient Recovery",
                text: "Useful organic agricultural inputs.",
              },
              {
                icon: Users,
                title: "Communities",
                text: "Farmer participation and rural opportunities.",
              },
            ].map((item) => (
              <FeatureCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.text}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Development Methodology"
            title="From Planning to Sustainable Operations"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stages.map((stage) => (
              <Reveal key={stage.number}>
                <div className="h-full rounded-[24px] border border-[#e3eadf] bg-[#fafcf8] p-7">
                  <div className="mb-7 font-serif text-4xl text-leaf">
                    {stage.number}
                  </div>

                  <h3 className="font-serif text-2xl text-forest">
                    {stage.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#607165]">
                    {stage.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-9 text-center text-sm leading-7 text-[#687b6a]">
            Project development integrates resource planning, engineering, biological conversion, and sustainable operations.
          </p>
        </div>
      </section>

      <section className="bg-[#f0f7ec] py-20 text-center">
        <Reveal className="container-site">
          <Leaf size={34} className="mx-auto mb-5 text-[#589653]" />
<h2 className="heading-section text-forest">
            Together for a Greener Tomorrow
          </h2>

          <p className="body-copy mx-auto mt-5 max-w-[650px]">
            Integrating engineering, biological resources,
            soil enrichment, and community participation.
          </p>

          <Link to="/contact" className="btn-primary mt-8">
            Explore Partnerships
            <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
