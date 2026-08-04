"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  University,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#050816] px-6 pb-20 pt-40 sm:px-8 sm:pt-44 lg:px-10 lg:pt-36 xl:px-12"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-48 top-24 h-[480px] w-[480px] rounded-full bg-cyan-500/[0.08] blur-[170px]" />

      <div className="pointer-events-none absolute -right-48 bottom-0 h-[520px] w-[520px] rounded-full bg-violet-600/[0.08] blur-[180px]" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.014)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.014)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] w-full max-w-[1340px] items-center gap-16 pt-10 lg:grid-cols-[1fr_0.85fr] lg:gap-20 lg:pt-14 xl:gap-24">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75 }}
          className="mx-auto w-full max-w-[610px] text-center lg:mx-0 lg:text-left"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2">
            <span className="text-sm">👋</span>

            <span className="text-sm font-semibold text-cyan-300">
              Hello, I&apos;m
            </span>
          </div>

          <h1 className="text-5xl font-black leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl xl:text-[4.4rem]">
            Sithmi

            <span className="mt-2 block bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Umeshika
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold leading-relaxed text-slate-300 sm:text-2xl">
            Data Science Undergraduate
          </h2>

          <p className="mx-auto mt-5 max-w-[570px] text-base leading-8 text-slate-400 sm:text-lg lg:mx-0">
            I am a fourth-year Data Science undergraduate interested in machine
            learning, artificial intelligence, deep learning, data analytics,
            and intelligent application development.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3.5 font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(34,211,238,0.24)]"
            >
              About Me
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-3.5 font-semibold text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:text-cyan-300"
            >
              <Mail size={18} />
              Contact Me
            </a>

            <a
              href="/Sithmi_Umeshika_Dissanayaka_Professional_CV.pdf"
              download="Sithmi_Umeshika_Dissanayaka_Professional_CV.pdf"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-3.5 font-semibold text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:text-violet-300"
            >
              <Download size={18} />
              Download CV
            </a>
          </div>

          {/* Social links */}
          <div className="mt-7 flex justify-center gap-3 lg:justify-start">
            <a
              href="https://github.com/sithmiUmeshika"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:text-cyan-300"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/sithmi-umeshika-98973033a"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:text-cyan-300"
            >
              <FaLinkedinIn size={20} />
            </a>

            <a
              href="mailto:sithmiumeshika@gmail.com"
              aria-label="Email Sithmi"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:text-cyan-300"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Education cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex min-h-[82px] items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] px-5 py-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                <GraduationCap size={22} />
              </div>

              <div className="text-left">
                <p className="font-semibold text-white">BSc (Hons)</p>
                <p className="mt-1 text-sm text-slate-400">Data Science</p>
              </div>
            </div>

            <div className="flex min-h-[82px] items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] px-5 py-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                <University size={22} />
              </div>

              <div className="text-left">
                <p className="font-semibold text-white">SLTC</p>
                <p className="mt-1 text-sm text-slate-400">
                  Research University
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right profile card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mx-auto flex w-full max-w-[470px] items-center justify-center lg:translate-y-8 lg:justify-self-center"
        >
          <div className="relative w-full overflow-hidden rounded-[2.4rem] border border-cyan-400/20 bg-[#0a1628] px-7 pb-7 pt-8 shadow-[0_32px_90px_rgba(0,0,0,0.4)] sm:px-9 sm:pb-8">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />

            {/* Circular profile image */}
            <div className="relative mx-auto h-[270px] w-[270px] rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 p-[5px] sm:h-[310px] sm:w-[310px]">
              <div className="relative h-full w-full overflow-hidden rounded-full border-[5px] border-[#07101f] bg-[#07101f]">
                <Image
                  src="/images/sithmi-profile-new.jpeg"
                  alt="Sithmi Umeshika Dissanayaka"
                  fill
                  priority
                  sizes="(max-width: 640px) 270px, 310px"
                  className="object-cover object-[center_15%]"
                />
              </div>
            </div>

            {/* Profile details */}
            <div className="relative mt-7 text-center">
              <h3 className="text-2xl font-black text-white sm:text-3xl">
                Sithmi Umeshika
              </h3>

              <p className="mt-2 text-base font-semibold text-cyan-400 sm:text-lg">
                BSc (Hons) Data Science
              </p>

              <p className="mt-2 text-sm text-slate-400 sm:text-base">
                SLTC Research University
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm text-slate-300">
                <MapPin size={17} className="text-cyan-400" />
                Sri Lanka
              </div>
            </div>

            {/* Bottom information */}
            <div className="relative mt-7 grid grid-cols-3 border-t border-white/10 pt-5 text-center">
              <div>
                <p className="font-semibold text-white">AI</p>
                <p className="mt-1 text-xs text-slate-500">Interest</p>
              </div>

              <div className="border-x border-white/10">
                <p className="font-semibold text-white">ML</p>
                <p className="mt-1 text-xs text-slate-500">Focus</p>
              </div>

              <div>
                <p className="font-semibold text-white">4th Year</p>
                <p className="mt-1 text-xs text-slate-500">Academic</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}