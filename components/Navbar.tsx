"use client";

import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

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
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      let currentSection = "home";

      links.forEach((link) => {
        const section = document.querySelector(link.href);

        if (section instanceof HTMLElement) {
          const top = section.offsetTop - 150;

          if (window.scrollY >= top) {
            currentSection = section.id;
          }
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#050816]/95 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
          : "border-b border-white/[0.06] bg-[#050816]/85 backdrop-blur-xl"
      }`}
    >
      <nav className="mx-auto flex h-[82px] w-full max-w-[1440px] items-center justify-between px-6 lg:px-10 xl:px-12">
        {/* Logo */}
        <Link
          href="#home"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-400/15 to-violet-500/15 text-sm font-black text-white">
            SU
          </div>

          <div className="hidden sm:block">
            <p className="text-base font-bold leading-none text-white">
              Sithmi Umeshika
            </p>

            <p className="mt-1.5 text-xs text-slate-500">
              Data Science Undergraduate
            </p>
          </div>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1.5 2xl:flex">
          {links.map((link) => {
            const sectionName = link.href.replace("#", "");
            const isActive = activeSection === sectionName;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative rounded-xl px-3.5 py-2.5 text-[13px] font-medium transition duration-300 ${
                  isActive
                    ? "bg-cyan-400/[0.08] text-cyan-300"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {link.name}

                <span
                  className={`absolute inset-x-4 -bottom-[1px] h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 transition-all duration-300 ${
                    isActive
                      ? "scale-x-100 opacity-100"
                      : "scale-x-0 opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Desktop CV */}
        <a
          href="/Sithmi_Umeshika_Dissanayaka_CV.pdf"
          download="Sithmi_Umeshika_Dissanayaka_CV.pdf"
          className="hidden shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_10px_30px_rgba(34,211,238,0.18)] transition duration-300 hover:-translate-y-0.5 2xl:inline-flex"
        >
          Download CV
          <Download size={17} />
        </a>

        {/* Mobile / tablet menu */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white transition hover:border-cyan-400/30 hover:text-cyan-300 2xl:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile / tablet dropdown */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-[#050816]/98 backdrop-blur-2xl transition-all duration-300 2xl:hidden ${
          menuOpen
            ? "max-h-[720px] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto grid max-w-[900px] gap-2 px-6 py-6 sm:grid-cols-2">
          {links.map((link) => {
            const sectionName = link.href.replace("#", "");
            const isActive = activeSection === sectionName;

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-cyan-400/[0.08] text-cyan-300"
                    : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {link.name}

                {isActive && (
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                )}
              </Link>
            );
          })}

          <a
            href="/Sithmi_Umeshika_Dissanayaka_CV.pdf"
            download="Sithmi_Umeshika_Dissanayaka_CV.pdf"
            onClick={closeMenu}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 text-sm font-semibold text-slate-950 sm:col-span-2"
          >
            Download CV
            <Download size={17} />
          </a>
        </div>
      </div>
    </header>
  );
}