
import {
  ArrowRight,
  Factory,
  Sprout,
  Users,
  Recycle,
} from "lucide-react";
import { Link } from "react-router-dom";

import PageIntro from "../components/PageIntro";
import SectionHeading from "../components/SectionHeading";
import FeatureCard from "../components/FeatureCard";
import Reveal from "../components/Reveal";

import { projectAreas } from "../data/content";

export default function Projects() {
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
        eyebrow="Project Development & Partnerships"
        title="Projects & Collaborations"
        description="Our project development approach connects renewable fuel infrastructure with agriculture, organic nutrient recovery, and long-term resource planning."
      />

      <section
  id="phase-one-projects"
  className="bg-[#f7faf5] py-12 lg:py-16"
>
  <div className="container-site">

    <SectionHeading
      eyebrow="Our Project Portfolio"
      title="Phase I - Telangana Bio-CBG Projects"
      description="Developing integrated renewable energy infrastructure across Telangana."
    />

    {/* PROJECT STATISTICS */}

    <Reveal>
      <div className="overflow-hidden rounded-[24px] bg-[#174c35] px-6 py-7 lg:px-10 lg:py-9">

        <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">

          {[
            {
              value: "07",
              label: "Bio-CBG Units",
            },
            {
              value: "15 TPD",
              label: "Capacity per Unit",
            },
            {
              value: "105 TPD",
              label: "Total Planned Capacity",
            },
          ].map((item) => (

            <div
              key={item.label}
              className="px-4 py-5 text-center sm:py-2"
            >

              <h3 className="font-serif text-4xl font-semibold text-white lg:text-5xl">
                {item.value}
              </h3>

              <p className="mt-3 text-sm font-medium text-[#c8dfc2]">
                {item.label}
              </p>

            </div>

          ))}

        </div>

      </div>
    </Reveal>

    {/* PROJECT OVERVIEW */}

    <Reveal>
      <article className="mt-6 rounded-[24px] border border-[#dfe8da] bg-white p-6 shadow-sm lg:p-8">

        <div className="flex items-start gap-4">

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e9f3e3]">

            <Factory
              size={27}
              className="text-[#367845]"
            />

          </div>

          <div>

            <p className="text-xs font-semibold uppercase tracking-wider text-leaf">
              Phase I - Project Development
            </p>

            <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight text-forest lg:text-3xl">
              Telangana Project Development
            </h3>

          </div>

        </div>

        <p className="mt-5 text-sm leading-7 text-[#607165] lg:text-base">
          Sphoorthi Bioenergy Private Limited has undertaken project
          incubation and land aggregation for feedstock supply for
          seven Bio-CBG units of 15 TPD capacity each in Telangana
          through Joint Venture and Special Purpose Vehicle models.
        </p>

        <div className="mt-6 grid gap-5 border-t border-[#e3eadf] pt-6 sm:grid-cols-2">

          <div className="sm:border-r sm:border-[#e3eadf]">

            <p className="text-xs font-semibold uppercase tracking-wider text-[#788779]">
              Project Region
            </p>

            <p className="mt-2 text-lg font-semibold text-forest">
              Telangana, India
            </p>

          </div>

          <div className="sm:pl-5">

            <p className="text-xs font-semibold uppercase tracking-wider text-[#788779]">
              Development Model
            </p>

            <p className="mt-2 text-lg font-semibold text-forest">
              Joint Venture / SPV
            </p>

          </div>

        </div>

      </article>
    </Reveal>

    {/* PROJECT TIMELINES */}

    <div className="mt-6 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">

      {[
        {
          number: "01",
          value: "15 Months",
          title: "Projected Completion",
          description: "Estimated development period stated in the company profile.",
        },
        {
          number: "02",
          value: "15-18 Months",
          title: "Revenue Commencement",
          description: "Expected revenue commencement after fund sanction.",
        },
      ].map((item, index) => (

        <Reveal
          key={item.number}
          delay={index * 0.1}
          className="h-full"
        >

          <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[#dfe8da] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md lg:p-8">

            <div className="absolute inset-y-0 left-0 w-1 bg-[#73a56a]" />

            <span className="text-xs font-semibold uppercase tracking-widest text-leaf">
              {item.title}
            </span>

            <h3 className="mt-4 font-serif text-3xl font-semibold text-forest lg:text-4xl">
              {item.value}
            </h3>

            <p className="mt-3 text-sm leading-6 text-[#607165]">
              {item.description}
            </p>

          </article>

        </Reveal>

      ))}

    </div>

    <p className="mt-5 text-center text-xs leading-6 text-[#788779]">
      Project capacities and timelines represent planned development
      as stated in the company profile.
    </p>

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
            The Phase I project portfolio includes seven planned Bio-CBG units in Telangana. Individual project details will be published as they become available.
          </p>
        </div>
      </section>

      <section className="bg-[#f0f7ec] py-20 text-center">
        <Reveal className="container-site">
          <h2 className="heading-section text-forest">
            Renewable Energy with Rural Purpose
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
