"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Leadership", href: "#leadership" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = links
        .map((link) => document.querySelector(link.href))
        .filter(Boolean) as HTMLElement[];

      let currentSection = "home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 140;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionBottom
        ) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "px-4 pt-3" : "px-0 pt-0"
        }`}
      >
        <nav
          className={`mx-auto flex w-full items-center justify-between border-white/10 transition-all duration-500 ${
            scrolled
              ? "max-w-6xl rounded-2xl border bg-[#07101f]/80 px-5 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
              : "max-w-7xl border-b bg-[#050816]/75 px-6 py-5 backdrop-blur-xl"
          }`}
        >
          {/* Logo */}
          <Link
            href="#home"
            onClick={handleLinkClick}
            className="group relative text-2xl font-black tracking-tight text-white"
          >
            Sithmi
            <span className="ml-0.5 text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,0.8)]">
              .
            </span>

            <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-300 group-hover:w-full" />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => {
              const sectionId = link.href.replace("#", "");
              const active = activeSection === sectionId;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition duration-300 ${
                    active
                      ? "bg-cyan-400/10 text-cyan-300"
                      : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {link.name}

                  <span
                    className={`absolute inset-x-3 -bottom-0.5 h-px rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-300 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop CV button */}
          <button
            type="button"
            disabled
            title="CV will be available soon"
            className="hidden cursor-not-allowed rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-slate-500 opacity-75 lg:inline-flex"
          >
            CV Coming Soon
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((previous) => !previous)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-200 transition hover:border-cyan-400/30 hover:text-cyan-300 lg:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#03050d]/95 px-6 pb-8 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.3 }}
              className="mx-auto flex h-full max-w-md flex-col"
            >
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
                Navigation
              </p>

              <div className="space-y-2">
                {links.map((link, index) => {
                  const sectionId = link.href.replace("#", "");
                  const active = activeSection === sectionId;

                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                    >
                      <Link
                        href={link.href}
                        onClick={handleLinkClick}
                        className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-lg font-semibold transition ${
                          active
                            ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                            : "border-white/10 bg-white/[0.04] text-slate-200 hover:border-cyan-400/30 hover:text-cyan-300"
                        }`}
                      >
                        <span>{link.name}</span>
                        <span className="text-sm text-slate-500">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-auto pt-8">
                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed rounded-full border border-white/10 bg-white/[0.04] px-5 py-3.5 font-semibold text-slate-500 opacity-75"
                >
                  CV Coming Soon
                </button>

                <p className="mt-5 text-center text-sm text-slate-600">
                  Sithmi Umeshika Dissanayaka
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}