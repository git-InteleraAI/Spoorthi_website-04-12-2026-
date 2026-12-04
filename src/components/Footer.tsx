
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Building2,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Sprout,
} from "lucide-react";

/* ==========================================
   COMPANY INFORMATION
========================================== */

const company = {
  name: "Sphoorthi Bioenergy Private Limited",

  logo: "/images/logo-transparent.png",

  email: "Sphoorthibb@yahoo.com",

  phones: [
    {
      display: "+91 6304867369",
      link: "tel:+916304867369",
    },
    {
      display: "+91 9371083969",
      link: "tel:+919371083969",
    },
  ],

  offices: [
    {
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
   FOOTER NAVIGATION LINKS
========================================== */

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Bioenergy", path: "/bioenergy" },
  { label: "Biofertilizers", path: "/biofertilizers" },
  { label: "Projects & Collaborations", path: "/projects" },
  { label: "R&D & Innovation", path: "/research" },
  { label: "Contact Us", path: "/contact" },
];

/* ==========================================
   FOOTER COMPONENT
========================================== */

export default function Footer() {
  const currentYear = new Date().getFullYear();


  return (
    <footer className="relative overflow-hidden border-t border-[#dce9d7] bg-[#f7fbf5]">

      {/* BACKGROUND DECORATION */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[360px] w-[360px] rounded-full bg-[#e6f3df]/70 blur-[90px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-0 h-[320px] w-[320px] rounded-full bg-[#eaf5e5]/80 blur-[90px]"
      />

      <div className="container-site relative">

        {/* =====================================
            MAIN FOOTER GRID
        ===================================== */}

        <div className="grid gap-9 py-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.75fr_1fr_1.25fr] lg:gap-9 lg:py-14">

          {/* =====================================
              COLUMN 1 — COMPANY
          ===================================== */}

          <div className="min-w-0">

            {/* COMPANY LOGO */}

            <Link
              to="/"
              aria-label="Sphoorthi Bioenergy Homepage"
              className="inline-flex max-w-full items-center"
            >
              <div className="flex max-w-full shrink-0 items-center gap-1.5">

  <img
    src="/images/sbpl-brand-logo.png"
    alt="SBPL"
    className="h-[52px] w-[65px] shrink-0 object-contain mix-blend-multiply sm:h-[62px] sm:w-[78px]"
  />

  <div className="flex min-w-0 flex-col justify-center">

    <span
      className="whitespace-nowrap bg-gradient-to-b from-[#399b20] to-[#073c1d] bg-clip-text text-[21px] font-black leading-none tracking-[-0.8px] text-transparent sm:text-[26px]"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      SPHOORTHI
    </span>

    <span
      className="mt-1 whitespace-nowrap text-center text-[10px] font-semibold leading-none tracking-[3.5px] text-[#164b35] sm:text-[12px] sm:tracking-[4.5px]"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      BIO ENERGY
    </span>

  </div>

</div>
            </Link>

            {/* COMPANY DESCRIPTION */}

            <p className="mt-5 max-w-[340px] text-[14px] leading-[1.9] text-[#667869]">
              Advancing rural self-reliance through
              renewable bioenergy, soil-regenerating
              bio-fertilizers, and sustainable
              agricultural practices.
            </p>

            {/* 3F FRAMEWORK */}

            <div className="mt-6 flex flex-wrap gap-2">

              {["Fuel", "Fertilizer", "Food"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#d8e8d2] bg-white/85 px-3.5 py-2 text-xs font-semibold text-[#468248]"
                  >
                    {item}
                  </span>
                )
              )}

            </div>

            {/* COMPANY VISION */}

            <div className="mt-6 flex items-start gap-3">

              <Sprout
                size={19}
                className="mt-1 shrink-0 text-[#4b8f4d]"
              />

              <p className="max-w-[290px] font-serif text-[15px] italic leading-7 text-[#527858]">
                Growing a greener and more
                self-reliant tomorrow.
              </p>

            </div>

          </div>

          {/* =====================================
              COLUMN 2 — QUICK LINKS
              NO ARROW ICONS
          ===================================== */}

          <div className="min-w-0">

            <h3 className="font-serif text-[21px] font-semibold text-[#194c33]">
              Quick Links
            </h3>

            <div className="mt-3 h-[2px] w-10 rounded-full bg-[#5d9b59]" />

            <nav
              aria-label="Footer navigation"
              className="mt-6 flex flex-col gap-3"
            >

              {quickLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="w-fit text-[14px] font-medium text-[#617566] transition-colors duration-300 hover:text-[#2d7a40]"
                >
                  {item.label}
                </Link>
              ))}

            </nav>

          </div>

          {/* =====================================
              COLUMN 3 — CONTACT INFO
          ===================================== */}

          <div className="min-w-0">

            <h3 className="font-serif text-[21px] font-semibold text-[#194c33]">
              Contact Info
            </h3>

            <div className="mt-3 h-[2px] w-10 rounded-full bg-[#5d9b59]" />

            <div className="mt-6 space-y-6">

              {/* EMAIL */}

              <div className="flex items-start gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#dcebd8] bg-white text-[#4d8d4d]">
                  <Mail size={19} />
                </div>

                <div className="min-w-0">

                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#859d85]">
                    Email
                  </p>

                  <a
                    href={`mailto:${company.email}`}
                    className="break-all text-[14px] font-medium leading-7 text-[#315e3d] transition-colors hover:text-[#4b954f] hover:underline"
                  >
                    {company.email}
                  </a>

                </div>

              </div>

              {/* PHONE NUMBERS */}

              <div className="flex items-start gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#dcebd8] bg-white text-[#4d8d4d]">
                  <Phone size={19} />
                </div>

                <div className="min-w-0">

                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#859d85]">
                    Phone
                  </p>

                  <div className="flex flex-col gap-2">

                    {company.phones.map((phone) => (
                      <a
                        key={phone.link}
                        href={phone.link}
                        className="w-fit text-[14px] font-medium text-[#315e3d] transition-colors hover:text-[#4b954f] hover:underline"
                      >
                        {phone.display}
                      </a>
                    ))}

                  </div>

                </div>

              </div>

              {/* ENQUIRY BUTTON */}

              <a
                href={`mailto:${company.email}?subject=${encodeURIComponent(
                  "Enquiry - Sphoorthi Bioenergy"
                )}`}
                className="group inline-flex items-center gap-2 rounded-full border border-[#cee2c8] bg-white px-5 py-3 text-[13px] font-semibold text-[#32713d] transition-all duration-300 hover:border-[#9bc899] hover:bg-[#edf7e9]"
              >

                Send an Enquiry

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />

              </a>

            </div>

          </div>

          {/* =====================================
              COLUMN 4 — OFFICE ADDRESSES
          ===================================== */}

          <div className="min-w-0">

            <h3 className="font-serif text-[21px] font-semibold text-[#194c33]">
              Our Offices
            </h3>

            <div className="mt-3 h-[2px] w-10 rounded-full bg-[#5d9b59]" />

            <div className="mt-6 space-y-5">

              {company.offices.map((office) => {
                const Icon = office.icon;

                return (
                  <div
                    key={office.title}
                    className="group rounded-[20px] border border-[#e0ebdb] bg-white/75 p-4 transition-all duration-300 hover:border-[#bedabd] hover:bg-white hover:shadow-[0_10px_28px_rgba(20,65,38,0.06)]"
                  >

                    <div className="flex items-start gap-3">

                      {/* OFFICE ICON */}

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf6e8] text-[#4b8d4b]">
                        <Icon
                          size={20}
                          strokeWidth={1.7}
                        />
                      </div>

                      {/* OFFICE DETAILS */}

                      <div className="min-w-0 flex-1">

                        <h4 className="text-[14px] font-bold text-[#245b3b]">
                          {office.title}
                        </h4>

                        <p className="mt-2 text-[13px] leading-[1.8] text-[#718175]">
                          {office.address}
                        </p>

                        {/* MAP LINK */}

                        <a
                          href={office.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-2 text-[12px] font-semibold text-[#448448] transition-colors hover:text-[#246b37]"
                        >

                          {office.mapLabel}

                          <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />

                        </a>

                        

                        

                      </div>

                    </div>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

        {/* =====================================
            BOTTOM COPYRIGHT BAR
        ===================================== */}

        <div className="flex flex-col gap-4 border-t border-[#dbe8d5] py-6 text-center md:flex-row md:items-center md:justify-between md:text-left">

          <p className="text-[13px] leading-6 text-[#788b79]">
            © {currentYear} Sphoorthi Bioenergy Private Limited.
            All rights reserved.
          </p>

          <div className="flex items-center justify-center gap-2 md:justify-end">

            <Leaf
              size={16}
              className="text-[#5e9a5c]"
            />

            <p className="text-[13px] font-medium text-[#66836a]">
              Rooted in Nature. Driven by Sustainability.
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
}
