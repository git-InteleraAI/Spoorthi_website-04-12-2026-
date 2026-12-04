import { useEffect as useStickyNavEffect } from "react";
import { useEffect as useCardEffect } from "react";
import "./About.css";
import { useState } from "react";

import { Link } from "react-router-dom";
import {
  Eye,
  Target,
  Leaf,
  ArrowRight,
} from "lucide-react";

import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ProfilePhoto from "../components/ProfilePhoto";



import { leadershipProfiles } from "../data/leadershipProfiles";


/* EXACT COMPANY DATA START */
const exactCompanyData = {
    "profile":  "The Sphoorthi Bioenergy Private Limited., a company incorporated under the provisions of the Companies Act [2013] and having its registered office at Nagpur and administration office at Hyderabad. The Sphoorthi Bioenergy Private Limited., (SBPL) is working in BioEnergy sector with specialized in production Bio-CNG, Green Hydrogen and Organic fertilizers. Our focus is to replace fossil fuels by supplying CNG to transport vehicles, motor cars, domestic users, hotels, power plants and industries.\n\nWe aimed to establish Biofuel units in selected areas i.e. Taluka’s in the country with a research-based approach to produce high quality and promising yield of biogas to replace usage of fossil fuels Petrol, Disease and LPG. In this identified clusters Farmers association (FPOs) are promoting to produce biomass i.e., “biodegradable feed stocks - Napier grass, alternate sustainable crops, suitable Agri-waste, Paddy straw, Cow Dung, Poultry waste and Algae etc.,” which can grow, available in all seasons of different agro-climatic conditions in India.\n\nIn anticipation to Chemical fertilizers, we projected to developed high-quality premium organic fertilizers with enriched and entrapped bio-fertilizers from manures and succeeded to increase soil fertility, Crop yield and food quality by advocating FPO’s for organic farming practices.",
    "vision":  "Establishment of Bio-CBG projects in India to Development environmentally safe and zero waste Biofuel industry with a holistic approach to develop sustainable integrated circular economy at rural villages to cater the needs of local and urban areas in the form of fuel and fertilizer.",
    "mission":  "The Sphoorthi Bioenergy Private Limited (SBPL) is intended to develop Renewable energy projects in different energy streams in associated sections of CBG, Organic Fertilizers, Diary, Organic Production and generation of employment to Young and experienced farmers/ FPO are administered to develop strong supply chain to the CBG Unit.",
    "problems":  [
                     "According to international energy agency thriving industry and predominant use of petrol and diesel as transportation fuels contributes to environmental pollution and climate change. Higher usage of Fossil fuel combustion is a significant contribution in CO2 emissions and greenhouse gases leads to global warming (India is 4th highest CO2 emitting country). India year importing nearly 80% of total oil \u0026 gas consumption and spending 8.5 lakh Cr per year and demand has been increasing day by day leads depends on imports. The burning of petrol and diesel releases carbon dioxide, nitrogen oxides, sulphur compounds and other pollutants matter which have detrimental effects on air quality and public health.",
                     "Indiscriminate use of chemical fertilizer makes soil infertile (resulted in crop loss of 7.2 M Ton, cost equal to 1.7% of GDP), water and air pollution, produce low quality of food materials with chemical trace causes abnormal health condition like cancer (26.7 million people are suffering and projected 29.8 million by 2025), Neurodegenerative disorders (50 million by 2050), increase sterility in both male and female, respiratory failures etc.,",
                     "Fossil fuels are non-renewable resources and prices of petrol and diesel are subject to market fluctuations, making them vulnerable to geopolitical tensions and supply disruptions. The cost of goods and food highly effect with transportation cost which can’t tolerate by middle class and poor peoples."
                 ],
    "solution":  "Transition to renewable energy by replacing the fossil fuels with renewable, clean, and sustainable energy sources like Bio-CNG, Green Hydrogen and Energy briquettes as alternative affordable fuel. We will produce clean compressed natural gas, H2 and organic fertilizer to address above problems. We can be Atam Nirbhar with help of 3F, when we will be self-sufficient in",
    "solutionBottom":  "Convert organic waste into high-quality organic fertilizers, supporting a circular economy and promotes organic farming for enriched nutritional food.",
    "scope":  "India has an expanding economy with population, rapid urbanization and industrialization that mean India going to see the largest increase in energy demand as compared to any other country. We aimed to provide at least 2-5% of alternative fuel Bio-CNG as cheaper to petrol and diesel and high-quality organic fertilizers and Generates Circular economy to the farmers with large-scale biomass production.\n\nWe encourage farmers to adopt organic farming practices, reducing dependence on pesticides, chemical and synthetic fertilizers to promote good organic food and health. To meet the various scientifically proven customized applications and value addition done to CBG to CNG, LNG, Green energy with increased quality and quantity of Methane to offer the same energy output as fossil fuels to customers, providing a viable alternative for various customized applications of CNG.\n\nWith this scope and demand in future our team aimed to establish Bio-CBG cluster Units in India with advance CBG production technology and unstoppable business model with great expansion vision to develop continuous revenue and to accelerate economic life of Farmer community, Rural employment, high quality nutritional organic food materials and best health practice at Rural and Urban.",
    "objectives":  [
                       "Establishment of Bio-CBG Plants – CBG (10 TPD upto 20 TPD)",
                       "Developed strong Supply chain to every Unit with aggregation machinery and equipment’s for Surplus feed stocks production and harvesting. supply of agriculture residues around the from surrounding fields.",
                       "Development of Indigenous Cattle Breading and raring Centers.",
                       "Fortification of FOM and LOM to develop Organic Manure and soil enrichments – Formulation Unit.",
                       "Composite Cylinder Manufacture Unit -1",
                       "Rural economy development: Our expert team provides guidance and Promoting Farmar Producing Organizations with Diary technology and Organic Food processing Units and high nutritional cattle feed processing Units to improving farmer’s income and local employment generation.",
                       "We also focusing on Practice of Sustainable agriculture methods and the Environmental Protection, Carbon credits, Power Generation from Bio-Gas are the promising approach for promoting the farmers socioeconomically status at rural level."
                   ],
    "partners":  [
                     "The Sphoorthi Bioenergy Private limited provide technology and financial support to setup CBG Units, own R\u0026D Centre, Scale-up R\u0026D plant, Training Centre for manufacture of high-quality CNG and promising economic growth of as Biofuel Clusters in selected Areas/Talukas in selected areas in India. R\u0026D Centre, Scale-up R\u0026D plants aimed to process and make SOPs for various types of raw materials, cultures, enzyme’s, optimization of process and different parameters exercised are more economic than currently available technology. The experimentation leads us to establish own innovate Biofuel technology and IPR. In association of large Farmers Producing Organizations segregation of sufficient feed stock and cultivation made us self-sustainable raw materials.",
                     "Technology: SBPL have Global Technological partners with advance CBG technologies, The joint venture partners and our team is have strong aggregators capacity to establish continuous feed stock supply chain, Scientific team develop own varieties of 3G and 4G higher yielding Feed stocks.",
                     "Innovation: To develop our own Innovative Technology and Production Process in Biofuel sector particularly in BioGas, CBG/CNG, LNG, Organic Fertilizers, Bio-fertilizers/Bio-pesticides etc., We have established Regional Research Center as per specific requirement of the clusters mentioned with climate and geographical monitoring. Basic research and ground level work has been initiated by the respective directors on different feed stocks combinations and other requisite areas.",
                     "Technology development support: Sphoorthi Bioenergy Pvt. Ltd., Directors developed a wide range of connections with technology provides from German, UK, Switzerland, Taiwan and pioneers in India. From techno provides our team switched to develop our own technology with intended Indian conditions on large scale."
                 ],
    "moa":  [
                "Incubation:",
                "Construction:",
                "EPC \u0026 Technology",
                "Operation and Maintenance",
                "Feed stock development and supply channel.",
                "Digester technology – Fully Automated and AI based own monitoring technology.",
                "Gasification – Adopted advanced technologies with internal expert team of Director’s.",
                "EPC \u0026 Om– Patent based technology developed by Joint partners.",
                "Pre-treatment and Digester technology to utilize maximum nutritional source to release energy and Advanced Biogas purification technology is an asset and promotes CNG separation at higher quality. Purification is cost effective process to decrease expenses on Gas separation a combination technology will develop with Membrane Separation followed by swing absorption and cryogenic LNG and ion exchangers, CO2 absorbents are applying.",
                "We promoting Environmentally safe and Zero waste Industry. Value added products development from organic manure by high enriched and entrapped NPK mobilizing Bio-fertilizers in Solid, Pallets, Capsules and Liquid, Plant saline forms."
            ],
    "capabilityIntro":  "The Directors of Sphoorthi Bioenergy are versatile and developed new avenues to address challenges in CBG sector, in association with the Technologists, Corporates and key player in CBG sector, we have done extensive work on the following.,",
    "capabilities":  [
                         "Complete survey on Land banks for production of feed stocks in different states.",
                         "Incubation of CBG projects sites.",
                         "Complete CBG projects solutions and Gasification technology for more 95% purity.",
                         "Technologies for High Pressure Compressed Gas Storage and Transportation Cylinders manufacturing in association with VIPL JV partner.",
                         "CNG Retrofit for the Heavy Diesel Vehicles and Diesel Generators under VSRI Energy Solutions."
                     ]
};
/* EXACT COMPANY DATA END */








/* ABOUT CARD INTERACTION START */

function useAboutCardInteraction() {

  useCardEffect(() => {

    const root =
      document.querySelector<HTMLElement>(".about-clean");

    if (!root) return;

    const cardSelector = [
      ".ac-vision-card",
      ".ac-mission-card",
      ".ac-problem-row",
      ".ac-f-item",
      ".ac-objective-card",
      ".ac-accordion",
      ".ac-agreements",
      ".ac-capabilities",
      ".about-clean-leadership article"
    ].join(", ");

    const clearSelection = () => {

      root.querySelectorAll(".ac-card-selected")
        .forEach((card) => {

          card.classList.remove("ac-card-selected");

        });

    };

    const selectCard = (card: HTMLElement) => {

      const alreadySelected =
        card.classList.contains("ac-card-selected");

      clearSelection();

      if (!alreadySelected) {

        card.classList.add("ac-card-selected");

      }

    };

    const handleClick = (event: MouseEvent) => {

      if (!(event.target instanceof Element)) return;

      if (
        event.target.closest(
          "a, button, input, textarea, select"
        )
      ) {
        return;
      }

      const card =
        event.target.closest<HTMLElement>(cardSelector);

      if (!card || !root.contains(card)) {

        clearSelection();

        return;

      }

      selectCard(card);

    };

    const handleEscape = (event: KeyboardEvent) => {

      if (event.key === "Escape") {

        clearSelection();

      }

    };

    root.addEventListener("click", handleClick);

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {

      root.removeEventListener(
        "click",
        handleClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );

      clearSelection();

    };

  }, []);

}

/* ABOUT CARD INTERACTION END */


/* ABOUT STICKY NAV START */

function useAboutStickyNav() {

  useStickyNavEffect(() => {

    const root =
      document.querySelector<HTMLElement>(".about-clean");

    const header =
      document.querySelector<HTMLElement>("header");

    const navigation =
      root?.querySelector<HTMLElement>(".ac-navigation");

    if (!root || !navigation) return;

    const links = Array.from(
      navigation.querySelectorAll<HTMLAnchorElement>(
        'a[href^="#"]'
      )
    );

    const sections = links.flatMap((link) => {

      const target = document.getElementById(
        link.hash.slice(1)
      );

      return target && root.contains(target)
        ? [target]
        : [];

    });

    let frame = 0;

    const update = () => {

      const headerBottom = header
        ? Math.max(0, header.getBoundingClientRect().bottom)
        : 0;

      root.style.setProperty(
        "--ac-sticky-top",
        `${headerBottom}px`
      );

      const offset =
        headerBottom + navigation.offsetHeight + 20;

      root.style.setProperty(
        "--ac-anchor-offset",
        `${offset}px`
      );

      const isSticky =
        navigation.getBoundingClientRect().top
          <= headerBottom + 1;

      navigation.classList.toggle(
        "ac-is-sticky",
        isSticky
      );

      let activeSection = "";

      sections.forEach((section) => {

        if (
          section.getBoundingClientRect().top
            <= offset + 30
        ) {

          activeSection = section.id;

        }

      });

      links.forEach((link) => {

        const isActive =
          link.hash === `#${activeSection}`;

        link.classList.toggle(
          "ac-nav-active",
          isActive
        );

        if (isActive) {

          link.setAttribute(
            "aria-current",
            "location"
          );

        } else {

          link.removeAttribute("aria-current");

        }

      });

    };

    const onScroll = () => {

      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(update);

    };

    window.addEventListener(
      "scroll",
      onScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      onScroll
    );

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(onScroll)
        : null;

    if (header) observer?.observe(header);

    observer?.observe(navigation);

    update();

    return () => {

      cancelAnimationFrame(frame);

      observer?.disconnect();

      window.removeEventListener(
        "scroll",
        onScroll
      );

      window.removeEventListener(
        "resize",
        onScroll
      );

      root.style.removeProperty("--ac-sticky-top");
      root.style.removeProperty("--ac-anchor-offset");

    };

  }, []);

}

/* ABOUT STICKY NAV END */

export default function About() {
  useAboutStickyNav();

  useAboutCardInteraction();



  const [showMore, setShowMore] = useState(false);

  const orderedSlugs = [
    "m-vishnu-vardhan-rao",
    "dr-peera-kutagolla",
    "ceo",
    "dr-madhavi-vedulla",
    "dr-srinivas-jukuri",
    "l-hussain",
    "krupa-madhur-kokku",
    "vineel",
    "k-nanda-kishore",
    "vishnu-sandilya",
  ];

  const orderedProfiles = orderedSlugs.flatMap((slug) => {
    if (slug === "ceo") {
      return [{
        slug: "ceo",
        name: "CEO",
        designation: "Chief Executive Officer",
        experience: "Profile Coming Soon",
        summary: "Details will be updated soon.",
        highlights: [],
        expertise: [],
        biography: [],
      }];
    }

    return leadershipProfiles.filter(
      (person) => person.slug === slug
    );
  });

  const visibleProfiles = showMore
    ? orderedProfiles
    : orderedProfiles.slice(0, 5);

  return (
    
<div className="about-clean">

  {/* PAGE INTRODUCTION */}

  <section className="ac-intro soft-background">

    <div className="ac-container container-site">

      <Reveal>

        <p className="ac-eyebrow eyebrow">About Us</p>

        <h1 className="heading-display text-[clamp(2.6rem,5.5vw,5rem)] text-forest">
          Sphoorthi Bioenergy Private Limited
        </h1>

        <div className="ac-accent-line" />

      </Reveal>

    </div>

  </section>

  {/* SECTION NAVIGATION */}

  <div className="ac-navigation">

    <nav
      className="ac-container ac-navigation-inner container-site"
      aria-label="About page navigation"
    >

      {[
        ["company-profile", "Company Profile"],
        ["vision-mission", "Vision & Mission"],
        ["problems", "Problems"],
        ["solution", "Solution"],
        ["project-scope", "Project Scope"],
        ["objectives", "Objectives"],
        ["technology", "Technology"],
        ["leadership", "Leadership"],
      ].map(([id, label]) => (

        <a key={id} href={`#${id}`}>
          {label}
        </a>

      ))}

    </nav>

  </div>

  {/* COMPANY PROFILE */}

  <section id="company-profile" className="ac-section">

    <div className="ac-container ac-editorial container-site">

      <Reveal>

        <div className="ac-section-heading">

          <span className="ac-section-number">01</span>

          <h2 className="heading-section text-forest">Company Profile:</h2>

        </div>

      </Reveal>

      <Reveal>

        <div className="ac-editorial-copy premium-card">

          {exactCompanyData.profile
            .split(/\r?\n\s*\r?\n/)
            .map((paragraph, index) => (

              <p key={index} className="body-copy">{paragraph}</p>

            ))}

        </div>

      </Reveal>

    </div>

  </section>

  {/* VISION AND MISSION */}

  <section
    id="vision-mission"
    className="ac-section ac-soft"
  >

    <div className="ac-container ac-vision-grid container-site">

      <Reveal className="h-full">

        <article className="ac-vision-card premium-card">

          <div className="ac-icon">
            <Eye size={27} />
          </div>

          <h2 className="font-serif text-[22px] font-semibold text-forest">Vision:</h2>

          <p className="text-sm leading-7 text-[#607164]">{exactCompanyData.vision}</p>

        </article>

      </Reveal>

      <Reveal className="h-full" delay={0.08}>

        <article className="ac-mission-card premium-card">

          <div className="ac-icon">
            <Target size={27} />
          </div>

          <h2 className="font-serif text-[22px] font-semibold text-forest">Mission:</h2>

          <p className="text-sm leading-7 text-[#607164]">{exactCompanyData.mission}</p>

        </article>

      </Reveal>

    </div>

  </section>

  {/* PROBLEM ADDRESSED */}

  <section id="problems" className="ac-section">

    <div className="ac-container container-site">

      <Reveal>

        <div className="ac-section-heading">

          <span className="ac-section-number">02</span>

          <h2 className="heading-section text-forest">Problem addressed:</h2>

        </div>

      </Reveal>

      <div className="ac-problem-list">

        {exactCompanyData.problems.map(
          (problem, index) => (

            <Reveal
              key={index}
              delay={index * 0.06}
            >

              <article className="ac-problem-row premium-card">

                <span className="ac-row-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="body-copy">{problem}</p>

              </article>

            </Reveal>

          )
        )}

      </div>

    </div>

  </section>

  {/* SOLUTION */}

  <section
    id="solution"
    className="ac-section ac-dark"
  >

    <div className="ac-container container-site">

      <Reveal>

        <div className="ac-section-heading">

          <span className="ac-section-number">03</span>

          <h2 className="heading-section text-forest">Solution:</h2>

        </div>

        <p className="body-copy">{exactCompanyData.solution}</p>

      </Reveal>

      <div className="ac-three-f">

        {[
          "F – Food,",
          "F – Fuel",
          "F – Fertilizer",
        ].map((item, index) => (

          <Reveal
            key={item}
            delay={index * 0.08}
          >

            <div className="ac-f-item premium-card">

              <Leaf size={30} strokeWidth={1.6} />

              <h3 className="font-serif text-[22px] font-semibold leading-tight text-[#194b33] xl:text-[24px]">{item}</h3>

            </div>

          </Reveal>

        ))}

      </div>

      <Reveal>

        <p className="body-copy">{exactCompanyData.solutionBottom}</p>

      </Reveal>

    </div>

  </section>

  {/* PROJECT SCOPE */}

  <section
    id="project-scope"
    className="ac-section ac-soft"
  >

    <div className="ac-container container-site">

      <Reveal>

        <div className="ac-section-heading">

          <span className="ac-section-number">04</span>

          <h2 className="heading-section text-forest">Scope of the project:</h2>

        </div>

      </Reveal>

      <div className="ac-scope-content premium-card">

        {exactCompanyData.scope
          .split(/\r?\n\s*\r?\n/)
          .map((paragraph, index) => (

            <Reveal key={index}>

              <p className="body-copy">{paragraph}</p>

            </Reveal>

          ))}

      </div>

    </div>

  </section>

  {/* OBJECTIVES */}

  <section
    id="objectives"
    className="ac-section"
  >

    <div className="ac-container container-site">

      <Reveal>

        <div className="ac-section-heading">

          <span className="ac-section-number">05</span>

          <h2 className="heading-section text-forest">Objectives:</h2>

        </div>

      </Reveal>

      <div className="ac-objective-grid">

        {exactCompanyData.objectives.map(
          (objective, index) => (

            <Reveal
              key={index}
              delay={(index % 3) * 0.06}
              className="h-full"
            >

              <article className="ac-objective-card premium-card">

                <span className="ac-objective-number">

                  {String(index + 1).padStart(2, "0")}

                </span>

                <p className="text-sm leading-7 text-[#607164]">{objective}</p>

              </article>

            </Reveal>

          )
        )}

      </div>

    </div>

  </section>

  {/* WHY CHOOSE SBPL */}

  <section
    id="technology"
    className="ac-section ac-soft"
  >

    <div className="ac-container container-site">

      <Reveal>

        <div className="ac-section-heading">

          <span className="ac-section-number">06</span>

          <h2 className="heading-section text-forest">
            Why to Choose SBPL as CBG Partner:
            Role of the Company
          </h2>

        </div>

      </Reveal>

      <div className="ac-accordion-list">

        {exactCompanyData.partners.map(
          (paragraph, index) => (

            <Reveal key={index}>

              <details
                className="ac-accordion premium-card"
                open={index === 0}
              >

                <summary>

                  <span className="ac-row-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span>

                    {index === 0
                      ? "Role of the Company"
                      : paragraph.includes(":")
                        ? paragraph.slice(
                            0,
                            paragraph.indexOf(":")
                          )
                        : `Section ${index + 1}`}

                  </span>

                  <span
                    className="ac-expand-icon"
                    aria-hidden="true"
                  />

                </summary>

                <div className="ac-accordion-body">

                  <p className="body-copy">{paragraph}</p>

                </div>

              </details>

            </Reveal>

          )
        )}

      </div>

      {/* TECHNOLOGY AGREEMENTS */}

      <Reveal>

        <div className="ac-agreements premium-card">

          <h3 className="font-serif text-[22px] font-semibold leading-tight text-[#194b33] xl:text-[24px]">

            SBPL done MoA with reputed companies and
            Technologist in the following areas

          </h3>

          <ul className="ac-checklist">

            {exactCompanyData.moa.map(
              (item, index) => (

                <li key={index}>

                  <span aria-hidden="true">
                    &#10003;
                  </span>

                  <p className="text-sm leading-7 text-[#607164]">{item}</p>

                </li>

              )
            )}

          </ul>

        </div>

      </Reveal>

      {/* CAPABILITIES */}

      <Reveal>

        <div className="ac-capabilities premium-card">

          <p className="ac-capability-intro body-copy">

            {exactCompanyData.capabilityIntro}

          </p>

          <ol>

            {exactCompanyData.capabilities.map(
              (item, index) => (

                <li key={index}>

                  <span aria-hidden="true">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                  <p className="text-sm leading-7 text-[#607164]">{item}</p>

                </li>

              )
            )}

          </ol>

        </div>

      </Reveal>

    </div>

  </section>

{/* LEADERSHIP SECTION */}
      <section
        id="leadership"
        className="about-clean-leadership scroll-mt-24 bg-white py-12 lg:py-16"
      >
        <div className="container-site">

          <SectionHeading
            eyebrow="Our Leadership"
            title="The People Behind Our Vision"
            description="Experienced leaders combining entrepreneurship, scientific research, renewable energy, engineering and professional expertise."
          />

          <div className="flex flex-wrap justify-center gap-5">

            {visibleProfiles.map((person, index) => (

              <Reveal
                key={person.slug}
                delay={(index % 5) * 0.08}
                className="w-full max-w-[310px] md:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
              >

                <article className="premium-card group flex h-full flex-col overflow-hidden p-4 lg:p-5">

                  {/* PROFILE PHOTO */}

                  <div className="mb-4 flex justify-center">
                    <div className="relative flex h-[120px] w-[120px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#edf5e9] transition-transform [&>div]:!m-0 [&>div]:!flex [&>div]:!h-full [&>div]:!w-full [&>div]:!items-center [&>div]:!justify-center [&_img]:!absolute [&_img]:!inset-0 [&_img]:!m-auto [&_img]:!h-[104px] [&_img]:!w-[104px] [&_img]:!translate-x-0 [&_img]:!translate-y-0 [&_img]:!rounded-full [&_img]:!object-cover [&_img]:!object-center duration-300 group-hover:scale-105">

                      <ProfilePhoto
                        name={person.name}
                        slug={person.slug}
                        size="card"
                      />

                    </div>
                  </div>

                  {/* PROFILE NAME */}

                  <h3 className="text-center font-serif text-[20px] font-semibold leading-snug text-forest">
                    {person.name}
                  </h3>

                  {/* DESIGNATION */}

                  <p className="mt-2 min-h-[36px] text-center text-xs font-semibold leading-5 text-leaf">
                    {person.designation}
                  </p>

                  {/* EXPERIENCE */}

                  <div className="mt-3 flex justify-center">

                    <span className="rounded-full border border-[#d9e8d4] bg-[#edf5e9] px-3 py-1.5 text-center text-[11px] font-semibold text-[#4a8050]">
                      {person.experience}
                    </span>

                  </div>

                  {/* SHORT DESCRIPTION */}

                  <p className="mt-3 flex-1 text-center text-[13px] leading-5 line-clamp-3 text-[#617165]">
                    {person.summary}
                  </p>

                  {/* PROFILE BUTTON */}

                  {person.slug === "ceo" ? (

                    <span className="mt-4 rounded-full bg-[#edf5e9] px-4 py-2.5 text-center text-xs font-semibold text-forest">
                      Profile Coming Soon
                    </span>

                  ) : (

                    <Link
                      to={`/about/leadership/${person.slug}`}
                      className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#176344] hover:shadow-lg"
                      aria-label={`View full profile of ${person.name}`}
                    >
                      View Full Profile
                      <ArrowRight size={17} />
                    </Link>

                  )}

                </article>

              </Reveal>

            ))}

          </div>

          {/* VIEW MORE / VIEW LESS BUTTON */}

          <div className="mt-7 flex justify-center">

            <button
              type="button"
              aria-expanded={showMore}
              onClick={() => setShowMore((previous) => !previous)}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-forest px-7 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#176344] hover:shadow-lg"
            >

              {showMore ? "View Less" : "View More"}

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-300 ${showMore ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>

            </button>

          </div>

        </div>
      </section>

{/* BOTTOM SECTION */}
      <section className="bg-[#f0f7ec] py-20 text-center">
        <Reveal className="container-site">
          <Leaf
            size={38}
            className="mx-auto mb-6 text-leaf"
          />

          

          <Link
            to="/contact"
            className="btn-primary mt-8"
          >
            Connect With Sphoorthi
            <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
