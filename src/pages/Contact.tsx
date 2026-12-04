
import {
  Mail,
  Phone,
  MapPin,
  Building2,
  Users,
  Tractor,
  Handshake,
  ArrowUpRight,
  ArrowRight,
  Leaf,
  Clock3,
} from "lucide-react";

import PageIntro from "../components/PageIntro";
import SectionHeading from "../components/SectionHeading";
import FeatureCard from "../components/FeatureCard";
import Reveal from "../components/Reveal";

/* ==========================================
   OFFICIAL CONTACT INFORMATION
========================================== */

const contactInfo = {
  companyName: "Sphoorthi Bioenergy Private Limited",

  email: "Sphoorthibb@yahoo.com",

  phoneNumbers: [
    {
      display: "+91 6304867369",
      href: "tel:+916304867369",
    },
    {
      display: "+91 9371083969",
      href: "tel:+919371083969",
    },
  ],

  offices: [
    {
      number: "01",

      title: "Registered Office",

      address:
        "376, Dhyana Spoorthi Awas, Bokara Road, Godhani Satrapur, Kamthi, Mahadula, Nagpur - 441111, Maharashtra, India.",

      icon: MapPin,

      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=376%2C%20Dhyana%20Spoorthi%20Awas%2C%20Bokara%20Road%2C%20Godhani%20Satrapur%2C%20Kamthi%2C%20Mahadula%2C%20Nagpur%20-%20441111%2C%20Maharashtra%2C%20India.",

      mapLabel: "View Nagpur Office",

      approximate: false,
    },
    {
      number: "02",

      title: "Administration Office",

      address:
        "Flat No. G3, Banjara Springs, Road No. 10, Banjara Hills, Hyderabad - 500034, Telangana, India.",

      icon: Building2,

      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=Flat%20No.%20G3%2C%20Banjara%20Springs%2C%20Road%20No.%2010%2C%20Banjara%20Hills%2C%20Hyderabad%20-%20500034%2C%20Telangana%2C%20India.",

      mapLabel: "View Hyderabad Office",

      approximate: false,
    },
  ],
};

/* ==========================================
   CONTACT PAGE
========================================== */

export default function Contact() {
  return (
    <>

      {/* ======================================
          1. PAGE INTRO
      ====================================== */}

      <PageIntro
        eyebrow="Contact & Partnerships"
        title="Connect With Sphoorthi"
        description="Building a greener future through meaningful connections with farmers, research institutions, industries, and sustainability-focused organizations."
      />

      {/* ======================================
          2. PARTNERSHIPS SECTION
      ====================================== */}

      <section className="relative overflow-hidden bg-white py-12 lg:py-16">

        <div className="container-site">

          <SectionHeading
            eyebrow="Let's Connect"
            title="Building Meaningful Partnerships"
            description="We welcome conversations that align with our vision for sustainable bioenergy, agriculture, and rural prosperity."
          />

          <div className="grid gap-5 md:grid-cols-3">

            <FeatureCard
              icon={Tractor}
              title="Farmer Organizations"
              description="Exploring participation in agriculture-linked bioenergy ecosystems and responsible feedstock partnerships."
            />

            <FeatureCard
              icon={Users}
              title="Industry & Institutions"
              description="Connecting with organizations interested in sustainable energy and bioeconomy initiatives."
            />

            <FeatureCard
              icon={Handshake}
              title="Research & Partnerships"
              description="Encouraging collaboration in biological sciences, engineering, and sustainable agricultural practices."
            />

          </div>

        </div>

      </section>

      {/* ======================================
          3. CONTACT INFORMATION
      ====================================== */}

      <section className="soft-background relative overflow-hidden py-12 lg:py-16">

        {/* SOFT BACKGROUND */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 h-[400px] w-[400px] rounded-full bg-[#e0f0d9]/65 blur-[100px]"
        />

        <div className="container-site relative">

          <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">

            {/* =================================
                LEFT — INTRODUCTION
            ================================= */}

            <Reveal>

              <div className="max-w-[570px]">

                {/* LABEL */}

                <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#d9e8d5] bg-white/80 px-4 py-2.5 shadow-sm">

                  <Leaf
                    size={17}
                    className="text-[#468846]"
                  />

                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4b8052]">
                    Get in Touch
                  </span>

                </div>

                {/* HEADING */}

                <h2 className="font-serif text-[clamp(2.4rem,4vw,4.4rem)] font-semibold leading-[1.16] tracking-[-0.035em] text-[#174530]">

                  Let's Build a

                  <span className="block text-[#4c8c4b]">
                    Greener Tomorrow
                  </span>

                </h2>

                {/* SUBHEADING */}

                <p className="mt-6 font-serif text-xl leading-relaxed text-[#456b4c]">
                  Meaningful partnerships begin
                  with meaningful conversations.
                </p>

                {/* DESCRIPTION */}

                <p className="mt-5 max-w-[520px] text-[16px] leading-[1.9] text-[#66776a]">
                  Sphoorthi Bioenergy Private Limited
                  brings together renewable energy,
                  sustainable agriculture, and rural
                  empowerment through its integrated
                  Fuel, Fertilizer, and Food vision.
                </p>

                <p className="mt-4 max-w-[520px] text-[16px] leading-[1.9] text-[#66776a]">
                  Reach out to explore collaboration,
                  research opportunities, bioenergy
                  initiatives, or general enquiries.
                </p>

                {/* ENQUIRY BUTTON */}

                <a
                  href={`mailto:${contactInfo.email}?subject=${encodeURIComponent(
                    "Sphoorthi Bioenergy Enquiry"
                  )}`}
                  className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#174f37] px-7 py-4 text-[15px] font-semibold text-white shadow-[0_12px_30px_rgba(20,78,45,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#286b46]"
                >

                  Send an Enquiry

                  <ArrowUpRight
                    size={19}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />

                </a>

                {/* NOTE */}

                <div className="mt-8 flex items-start gap-3 border-t border-[#dbe8d6] pt-6">

                  <Clock3
                    size={19}
                    className="mt-0.5 shrink-0 text-[#589157]"
                  />

                  <p className="text-sm leading-7 text-[#69806d]">
                    For business discussions and
                    partnership enquiries, contact
                    our team through the official
                    email or phone numbers.
                  </p>

                </div>

              </div>

            </Reveal>

            {/* =================================
                RIGHT — CONTACT DETAILS
            ================================= */}

            <Reveal>

              <div className="relative overflow-hidden rounded-[30px] border border-white/85 bg-white/75 p-6 shadow-[0_20px_65px_rgba(20,70,38,0.08)] backdrop-blur-xl sm:p-8 lg:p-9">

                {/* PANEL HEADING */}

                <div className="mb-7 flex items-center justify-between gap-4">

                  <div>

                    <p className="eyebrow mb-2">
                      Official Contact Details
                    </p>

                    <h3 className="font-serif text-[28px] font-semibold text-[#174530]">
                      Connect With Our Team
                    </h3>

                  </div>

                  <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#edf6e9] text-[#48894a] sm:flex">
                    <Leaf size={27} />
                  </div>

                </div>

                {/* EMAIL CARD */}

                <div className="group flex items-start gap-4 rounded-[20px] border border-[#e1ecdd] bg-white p-5 transition-all duration-300 hover:border-[#b9d7b7] hover:shadow-md">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#edf6e9] text-[#488b4c]">

                    <Mail
                      size={23}
                      strokeWidth={1.7}
                    />

                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#86a088]">
                      Email Address
                    </p>

                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="mt-2 block break-all text-[15px] font-semibold text-[#215c3a] transition-colors hover:text-[#4b9550] hover:underline"
                    >
                      {contactInfo.email}
                    </a>

                    <p className="mt-2 text-sm text-[#859086]">
                      General enquiries & partnerships
                    </p>

                  </div>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-[#82aa83] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />

                </div>

                {/* PHONE CARD */}

                <div className="group mt-4 flex items-start gap-4 rounded-[20px] border border-[#e1ecdd] bg-white p-5 transition-all duration-300 hover:border-[#b9d7b7] hover:shadow-md">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#edf6e9] text-[#488b4c]">

                    <Phone
                      size={23}
                      strokeWidth={1.7}
                    />

                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#86a088]">
                      Phone Numbers
                    </p>

                    <div className="mt-2 flex flex-col gap-2">

                      {contactInfo.phoneNumbers.map(
                        (phone) => (
                          <a
                            key={phone.href}
                            href={phone.href}
                            className="w-fit text-[15px] font-semibold text-[#215c3a] transition-colors hover:text-[#4b9550] hover:underline"
                          >
                            {phone.display}
                          </a>
                        )
                      )}

                    </div>

                    <p className="mt-3 text-sm text-[#859086]">
                      Tap a number to call
                    </p>

                  </div>

                </div>

                {/* 3F TAGS */}

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#e3ecdf] pt-5">

                  {["Fuel", "Fertilizer", "Food"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#dcebd7] bg-[#f2f8ef] px-4 py-2 font-serif text-sm font-semibold text-[#508355]"
                      >
                        {item}
                      </span>
                    )
                  )}

                </div>

              </div>

            </Reveal>

          </div>

        </div>

      </section>

      {/* ======================================
          4. OFFICE LOCATIONS
      ====================================== */}

      <section className="relative bg-white py-12 lg:py-16">

        <div className="container-site">

          {/* SECTION HEADING */}

          <Reveal>

            <div className="mx-auto mb-9 max-w-[750px] text-center">

              <p className="eyebrow mb-4">
                Visit & Locate
              </p>

              <h2 className="font-serif text-[clamp(2.3rem,3.8vw,4rem)] font-semibold leading-[1.16] tracking-[-0.035em] text-[#174530]">
                Our Office Locations
              </h2>

              <p className="mx-auto mt-5 max-w-[620px] text-[16px] leading-[1.8] text-[#6d7d70]">
                Find our registered office in Nagpur and administration office in Hyderabad,
                Telangana.
              </p>

            </div>

          </Reveal>

          {/* OFFICE CARDS */}

          <div className="grid gap-6 md:grid-cols-2">

            {contactInfo.offices.map(
              (office, index) => {
                const Icon = office.icon;

                return (
                  <Reveal
                    key={office.number}
                    delay={index * 0.1}
                  >

                    <article className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-[#dfe9db] bg-[#fbfdf9] p-7 shadow-[0_12px_40px_rgba(20,65,38,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(20,65,38,0.11)] sm:p-9">

                      {/* ICON AND NUMBER */}

                      <div className="mb-7 flex items-start justify-between">

                        <div className="flex h-[66px] w-[66px] items-center justify-center rounded-[20px] border border-[#deebd9] bg-[#eaf5e5] text-[#448548]">

                          <Icon
                            size={29}
                            strokeWidth={1.6}
                          />

                        </div>

                        <span className="font-serif text-[25px] text-[#a1b9a2]">
                          {office.number}
                        </span>

                      </div>

                      {/* OFFICE NAME */}

                      <h3 className="font-serif text-[27px] font-semibold text-[#194a32]">
                        {office.title}
                      </h3>

                      {/* ADDRESS */}

                      <p className="mt-4 max-w-[450px] flex-1 text-[16px] leading-[1.9] text-[#687b6d]">
                        {office.address}
                      </p>

                      {/* GOOGLE MAPS LINK */}

                      <a
                        href={office.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-7 inline-flex w-fit items-center gap-3 border-t border-[#deead9] pt-5 text-[15px] font-semibold text-[#3b8246] transition-colors hover:text-[#205f38]"
                      >

                        <MapPin size={18} />

                        {office.mapLabel}

                        <ArrowUpRight
                          size={19}
                          className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                        />

                      </a>

                      

                      {/* BOTTOM HOVER LINE */}

                      <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#4a9850] transition-all duration-500 group-hover:w-full" />

                    </article>

                  </Reveal>
                );
              }
            )}

          </div>

        </div>

      </section>

      {/* ======================================
          5. PARTNERSHIP CALL TO ACTION
      ====================================== */}

      <section className="border-t border-[#e2eadd] bg-[#eef7e9] py-12 lg:py-16">

        <div className="container-site">

          <Reveal>

            <div className="mx-auto max-w-[850px] text-center">

              {/* ICON */}

              <div className="mx-auto mb-6 flex h-[65px] w-[65px] items-center justify-center rounded-[22px] border border-[#daead5] bg-white text-[#488a49] shadow-sm">

                <Handshake
                  size={30}
                  strokeWidth={1.6}
                />

              </div>

              {/* LABEL */}

              <p className="eyebrow mb-4">
                Let's Collaborate
              </p>

              {/* HEADING */}

              <h2 className="font-serif text-[clamp(2.3rem,4vw,4.3rem)] font-semibold leading-[1.17] tracking-[-0.035em] text-[#174530]">

                Together for a

                <span className="block text-[#4c8b4c]">
                  Sustainable Future
                </span>

              </h2>

              {/* DESCRIPTION */}

              <p className="mx-auto mt-5 max-w-[650px] text-[16px] leading-[1.9] text-[#5f7765]">
                Whether you're a farmer organization,
                research institution, or industry
                partner, we welcome opportunities
                to explore a greener and more
                self-reliant tomorrow.
              </p>

              {/* CTA */}

              <a
                href={`mailto:${contactInfo.email}?subject=${encodeURIComponent(
                  "Partnership Enquiry - Sphoorthi Bioenergy"
                )}`}
                className="group mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#174f37] px-8 py-4 text-[15px] font-semibold text-white shadow-lg shadow-green-950/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#286b46]"
              >

                Start a Conversation

                <ArrowRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </a>

            </div>

          </Reveal>

        </div>

      </section>

    </>
  );
}
