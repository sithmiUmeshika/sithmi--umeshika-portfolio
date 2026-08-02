"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#050816] px-6 pb-20 pt-32"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-[150px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[480px] w-[480px] rounded-full bg-violet-600/15 blur-[170px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-400">
            Data Science Undergraduate
          </p>

          <h1 className="mt-5 text-5xl font-black leading-tight text-white sm:text-6xl">
            Hi, I&apos;m
            <span className="mt-2 block bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Sithmi Umeshika
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-medium text-slate-300 sm:text-2xl">
            Aspiring Data Scientist and Machine Learning Engineer
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg lg:mx-0">
            I create intelligent, data-driven solutions using machine learning,
            artificial intelligence, data analytics, and modern web
            technologies.
          </p>

          <div className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-500 lg:justify-start">
            <MapPin size={17} className="text-cyan-400" />
            <span>Sri Lanka</span>
            <span>•</span>
            <span>SLTC Research University</span>
          </div>

          <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-7 py-3.5 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300"
            >
              Explore My Work
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-3.5 font-semibold text-white transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex justify-center gap-3 lg:justify-start">
            <a
              href="https://github.com/sithmiUmeshika"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:text-cyan-300"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/sithmi-umeshika-98973033a"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:text-cyan-300"
            >
              <FaLinkedinIn size={20} />
            </a>

            <a
              href="mailto:sithmiumeshika@gmail.com"
              aria-label="Email"
              className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:text-cyan-300"
            >
              <Mail size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto w-full max-w-[430px]"
        >
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-r from-cyan-400/25 to-violet-600/25 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2.7rem] border border-white/10 bg-white/5 p-3">
            <div className="relative h-[500px] overflow-hidden rounded-[2.25rem]">
              <Image
                src="/images/sithmi-profile.png"
                alt="Sithmi Umeshika Dissanayaka"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 430px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}