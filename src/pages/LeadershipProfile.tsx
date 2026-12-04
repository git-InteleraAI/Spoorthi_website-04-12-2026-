
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  Leaf,
  BookOpen,
} from "lucide-react";

import Reveal from "../components/Reveal";
import ProfilePhoto from "../components/ProfilePhoto";
import NotFound from "./NotFound";

import { leadershipProfiles } from "../data/leadershipProfiles";

const careerSections = [
  "Professional Background",
  "Career Milestones",
  "Leadership & Contributions",
];

export default function LeadershipProfile() {
  const { slug } = useParams<{ slug: string }>();

  const profile = leadershipProfiles.find(
    (person) => person.slug === slug
  );

  if (!profile) {
    return <NotFound />;
  }

  const otherLeaders = leadershipProfiles.filter(
    (person) => person.slug !== profile.slug
  );

  return (
    <>
      {/* EXECUTIVE PROFILE HEADER */}
      <section className="soft-background border-b border-[#e1eadc] py-12 lg:py-20">
        <div className="container-site">

          <Link
            to="/about#leadership"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-leaf transition hover:gap-3"
          >
            <ArrowLeft size={17} />
            Back to Leadership
          </Link>

          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] border border-[#e0ebdc] bg-white p-7 shadow-[0_20px_60px_rgba(8,59,41,0.05)] md:p-10 lg:p-14">

              {/* Decorative background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#e5f2de] opacity-70 blur-3xl"
              />

              <div className="relative grid items-center gap-10 md:grid-cols-[180px_1fr] lg:grid-cols-[220px_1fr] lg:gap-14">

                {/* DIRECTOR PHOTOGRAPH */}
                <div className="flex justify-center md:justify-start">
                  <div className="rounded-full bg-[#e8f3e4] p-4 shadow-lg shadow-green-950/5">
                    <ProfilePhoto
                      name={profile.name}
                      slug={profile.slug}
                      size="detail"
                    />
                  </div>
                </div>

                {/* DIRECTOR INFORMATION */}
                <div className="text-center md:text-left">

                  <p className="eyebrow mb-4">
                    EXECUTIVE LEADERSHIP
                  </p>

                  <h1 className="heading-section text-forest">
                    {profile.name}
                  </h1>

                  <p className="mt-4 text-base font-semibold leading-7 text-leaf lg:text-xl">
                    {profile.designation}
                  </p>

                  <p className="mt-2 text-sm text-[#6e7c70]">
                    Sphoorthi Bioenergy Private Limited
                  </p>

                  <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#dce8d7] bg-[#f2f8ef] px-5 py-3">
                    <BriefcaseBusiness
                      size={18}
                      className="text-leaf"
                    />

                    <span className="text-sm font-semibold text-forest">
                      {profile.experience}
                    </span>
                  </div>

                  {/* EXECUTIVE SUMMARY */}
                  <p className="mt-7 max-w-[800px] text-[15px] leading-8 text-[#596d60] lg:text-base">
                    {profile.summary}
                  </p>

                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* KEY ACHIEVEMENTS */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-site">

          <Reveal className="mb-10 text-center">
            <div className="mb-4 flex justify-center">
              <Award size={34} className="text-leaf" />
            </div>

            <p className="eyebrow mb-4">
              EXPERIENCE & ACHIEVEMENTS
            </p>

            <h2 className="heading-section text-forest">
              Leadership Highlights
            </h2>

            <p className="body-copy mx-auto mt-4 max-w-[650px]">
              Key accomplishments, professional
              experience, and areas of contribution.
            </p>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {profile.highlights.map((highlight, index) => (
              <Reveal
                key={highlight}
                delay={(index % 2) * 0.08}
                className="h-full"
              >
                <article className="premium-card group flex h-full items-start gap-5 p-6 lg:p-7">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eaf4e6] font-serif text-lg font-semibold text-leaf transition-transform duration-300 group-hover:scale-105">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <p className="pt-1.5 text-sm font-medium leading-7 text-[#405b48] lg:text-[15px]">
                    {highlight}
                  </p>

                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER AND EXPERTISE */}
      <section className="soft-background py-16 lg:py-24">
        <div className="container-site">

          <Reveal className="mb-12">
            <p className="eyebrow mb-4">
              PROFESSIONAL JOURNEY
            </p>

            <h2 className="heading-section text-forest">
              Career & Contributions
            </h2>

            <p className="body-copy mt-5 max-w-[700px]">
              A concise overview of professional
              background, achievements, and
              contributions to Sphoorthi Bioenergy.
            </p>
          </Reveal>

          <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_0.85fr]">

            {/* SHORT CAREER INFORMATION */}
            <div className="space-y-5">
              {profile.biography.map((paragraph, index) => (
                <Reveal key={`${profile.slug}-career-${index}`}>
                  <article className="rounded-[25px] border border-[#e0eadc] bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-md lg:p-8">

                    <div className="mb-5 flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4e6] text-xs font-bold text-leaf">
                        0{index + 1}
                      </span>

                      <h3 className="font-serif text-xl font-semibold text-forest lg:text-2xl">
                        {careerSections[index] ??
                          "Additional Contributions"}
                      </h3>
                    </div>

                    <p className="text-sm leading-8 text-[#5d7061] lg:text-[15px]">
                      {paragraph}
                    </p>

                  </article>
                </Reveal>
              ))}
            </div>

            {/* EXPERTISE PANEL */}
            <Reveal>
              <aside className="rounded-[28px] border border-[#dce8d6] bg-[#edf6e9] p-7 lg:sticky lg:top-28 lg:p-9">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-leaf">
                  <BookOpen size={27} strokeWidth={1.7} />
                </div>

                <p className="eyebrow mb-3">
                  SPECIALIZATIONS
                </p>

                <h3 className="font-serif text-2xl font-semibold text-forest">
                  Areas of Expertise
                </h3>

                <div className="mt-7 space-y-3">
                  {profile.expertise.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-start gap-3 rounded-xl border border-[#e4eddf] bg-white px-4 py-3.5"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-leaf"
                      />

                      <span className="text-sm font-medium leading-6 text-[#47644e]">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#d4e4cf] pt-6">
                  <p className="font-serif text-lg leading-relaxed text-[#416b43]">
                    Advancing sustainable energy,
                    innovation, and rural prosperity.
                  </p>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OTHER LEADERS */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-site">

          <Reveal className="mb-10 text-center">
            <p className="eyebrow mb-4">
              OUR TEAM
            </p>

            <h2 className="heading-section text-forest">
              Meet Our Other Leaders
            </h2>
          </Reveal>

          <div className="mx-auto grid max-w-[1000px] gap-6 md:grid-cols-2">
            {otherLeaders.map((person) => (
              <Reveal key={person.slug} className="h-full">
                <Link
                  to={`/about/leadership/${person.slug}`}
                  className="group flex h-full items-center justify-between gap-4 rounded-[22px] border border-[#e1eade] bg-[#fafcf8] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c6dfc3] hover:shadow-lg"
                >
                  <div className="min-w-0">
                    <h3 className="font-serif text-xl font-semibold text-forest">
                      {person.name}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-[#608166]">
                      {person.designation}
                    </p>
                  </div>

                  <ArrowRight
                    size={21}
                    className="shrink-0 text-leaf transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-[#e1e9dc] bg-[#f2f8ee] py-16 lg:py-20">
        <Reveal className="container-site text-center">

          <Leaf
            size={35}
            className="mx-auto mb-6 text-leaf"
          />

          <h2 className="heading-section text-forest">
            Building a Greener Tomorrow
          </h2>

          <p className="body-copy mx-auto mt-5 max-w-[680px]">
            Our leadership combines experience,
            research, and engineering expertise
            to advance sustainable bioenergy.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <Link
              to="/about#leadership"
              className="btn-primary"
            >
              <ArrowLeft size={18} />
              All Leadership Profiles
            </Link>

            <Link
              to="/contact"
              className="btn-outline"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>

          </div>
        </Reveal>
      </section>
    </>
  );
}
