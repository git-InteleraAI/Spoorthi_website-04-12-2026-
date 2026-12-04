
import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

import {
  ArrowUpRight,
  Leaf,
  Menu,
  X,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

/* ==========================================
   NAVIGATION ITEMS
========================================== */

const navItems = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "About Us",
    path: "/about",
  },
  {
    label: "Bioenergy",
    path: "/bioenergy",
  },
  {
    label: "Biofertilizers",
    path: "/biofertilizers",
  },
  {
    label: "Projects & Collaborations",
    path: "/projects",
  },
  {
    label: "R&D & Innovation",
    path: "/research",
  },
  {
    label: "Contact",
    path: "/contact",
  },
];

/* ==========================================
   WEBSITE LOGO
========================================== */


/* ==========================================
   HEADER COMPONENT
========================================== */

export default function Header() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  const [menuOpen, setMenuOpen] = useState(false);

  /* CLOSE MENU ON PAGE CHANGE */
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  /* CLOSE MENU ON ESCAPE */
  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e4eee0]/70 bg-[#f8fbf6]/85 shadow-[0_5px_25px_rgba(16,62,45,0.04)] backdrop-blur-xl">

      {/* =====================================
          HEADER CONTAINER
      ===================================== */}

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 2xl:px-10">

        <div className="grid min-h-[88px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2 xl:grid-cols-[minmax(230px,1fr)_auto_minmax(125px,1fr)] xl:gap-4">

          {/* =====================================
              LEFT â€” FULL COMPANY LOGO ONLY
          ===================================== */}

          <Link
            to="/"
            aria-label="Sphoorthi Bioenergy Private Limited - Home"
            className="group flex min-w-0 items-center justify-start"
          >
            <motion.div
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      scale: 1.025,
                    }
              }
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
              className="relative flex h-[68px] w-[220px] max-w-full shrink-0 items-center justify-start sm:h-[76px] sm:w-[290px] xl:w-[260px] 2xl:h-[82px] 2xl:w-[320px]"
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
            </motion.div>
          </Link>

          {/* =====================================
              CENTER â€” GLASS NAVIGATION BAR
          ===================================== */}

          <div className="hidden items-center justify-center xl:flex">

            <nav
              aria-label="Main navigation"
              className="relative flex items-center gap-0.5 rounded-full border border-white/85 bg-white/55 p-1.5 shadow-[0_8px_35px_rgba(25,76,43,0.09)] ring-1 ring-[#dfead9]/60 backdrop-blur-2xl"
            >
              {/* GLASS HIGHLIGHT */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
              />

              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    [
                      "group relative inline-flex items-center justify-center",
                      "whitespace-nowrap rounded-full",
                      "px-3 py-3 text-[12px] font-semibold",
                      "2xl:px-4 2xl:text-[13px]",
                      "transition-all duration-300",
                      "focus-visible:outline focus-visible:outline-2",
                      "focus-visible:outline-offset-2",
                      "focus-visible:outline-[#4d9850]",

                      isActive
                        ? "bg-[#e5f2e1] text-[#22623c] shadow-sm"
                        : "text-[#4f6855] hover:bg-white/85 hover:text-[#246e42]",
                    ].join(" ")
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="relative z-10">
                        {item.label}
                      </span>

                      {isActive && (
                        <motion.span
                          layoutId="active-header-link"
                          className="absolute bottom-[5px] h-[3px] w-3 rounded-full bg-[#4a9550]"
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : {
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 35,
                                }
                          }
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

          </div>

          {/* =====================================
              RIGHT â€” CONTACT BUTTON
          ===================================== */}

          <div className="hidden justify-self-end xl:flex">

            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#174f37] px-5 py-3.5 text-[13px] font-semibold text-white shadow-[0_7px_22px_rgba(16,62,45,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#286b46] hover:shadow-[0_12px_28px_rgba(16,62,45,0.2)]"
            >
              Get in Touch

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

          </div>

          {/* =====================================
              MOBILE MENU BUTTON
          ===================================== */}

          <div className="flex justify-self-end xl:hidden">

            <button
              type="button"
              aria-label={
                menuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => {
                setMenuOpen((previous) => !previous);
              }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#dce9d7] bg-white/80 text-[#20583a] shadow-sm backdrop-blur-xl transition-all duration-300 hover:bg-[#eaf5e6]"
            >
              {menuOpen ? (
                <X
                  size={23}
                  strokeWidth={1.8}
                />
              ) : (
                <Menu
                  size={23}
                  strokeWidth={1.8}
                />
              )}
            </button>

          </div>

        </div>

      </div>

      {/* =====================================
          MOBILE NAVIGATION DROPDOWN
      ===================================== */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: -12,
                    scale: 0.98,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={
              reduceMotion
                ? undefined
                : {
                    opacity: 0,
                    y: -10,
                    scale: 0.98,
                  }
            }
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
            className="absolute left-3 right-3 top-[calc(100%-1px)] z-50 sm:left-6 sm:right-6 xl:hidden"
          >
            {/* GLASS PANEL */}
            <nav
              aria-label="Mobile navigation"
              className="max-h-[calc(100dvh-115px)] overflow-y-auto rounded-[26px] border border-white/85 bg-[#f9fcf7]/95 p-3 shadow-[0_20px_60px_rgba(16,62,45,0.16)] ring-1 ring-[#dce9d7]/60 backdrop-blur-2xl"
            >

              {/* LINKS */}
              <div className="flex flex-col gap-1">

                {navItems.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={
                      reduceMotion
                        ? false
                        : {
                            opacity: 0,
                            x: -12,
                          }
                    }
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: 0.25,
                      delay: reduceMotion
                        ? 0
                        : index * 0.035,
                    }}
                  >
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      onClick={() => {
                        setMenuOpen(false);
                      }}
                      className={({ isActive }) =>
                        [
                          "flex w-full items-center justify-between",
                          "rounded-2xl px-5 py-3.5",
                          "text-[15px] font-semibold",
                          "transition-colors duration-200",

                          isActive
                            ? "bg-[#e4f1e0] text-[#1f653e]"
                            : "text-[#425b48] hover:bg-white hover:text-[#246d40]",
                        ].join(" ")
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>

                          {isActive ? (
                            <span className="h-2 w-2 rounded-full bg-[#4c9650]" />
                          ) : (
                            <ArrowUpRight
                              size={17}
                              className="text-[#8ca891]"
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  </motion.div>
                ))}

              </div>

              {/* MOBILE FOOTER */}
              <div className="mt-3 border-t border-[#deebd9] px-4 pb-2 pt-5">

                <div className="mb-4 flex items-center gap-2">
                  <Leaf
                    size={18}
                    className="text-[#498b4c]"
                  />

                  <p className="text-xs font-medium text-[#66836a]">
                    Fuel Â· Fertilizer Â· Food
                  </p>
                </div>

                <Link
                  to="/contact"
                  onClick={() => {
                    setMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 rounded-full bg-[#174f37] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#286b46]"
                >
                  Connect With Sphoorthi

                  <ArrowUpRight size={18} />
                </Link>

              </div>

            </nav>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
