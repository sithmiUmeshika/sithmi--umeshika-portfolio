"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Leadership", href: "#leadership" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#03050d] px-6 py-10">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="#home" className="text-2xl font-black text-white">
              Sithmi<span className="text-cyan-400">.</span>
            </Link>

            <p className="mt-4 max-w-sm leading-7 text-slate-500">
              Data Science undergraduate building intelligent solutions using
              machine learning, analytics, AI, and modern application
              development.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Quick Links
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-slate-400 transition hover:text-cyan-300"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Connect
            </p>

            <div className="mt-4 flex gap-3">
              <a
                href="https://github.com/sithmiUmeshika"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-white/10 bg-white/[0.04] p-3 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/sithmi-umeshika-98973033a"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-white/10 bg-white/[0.04] p-3 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
              >
                <FaLinkedinIn size={18} />
              </a>

              <a
                href="mailto:sithmiumeshika@gmail.com"
                aria-label="Email"
                className="rounded-full border border-white/10 bg-white/[0.04] p-3 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
              >
                <Mail size={18} />
              </a>

              <a
                href="#home"
                aria-label="Back to top"
                className="rounded-full bg-cyan-400 p-3 text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                <ArrowUp size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-slate-600">
            © {currentYear} Sithmi Umeshika Dissanayaka. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}