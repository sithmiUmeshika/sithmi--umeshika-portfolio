"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  ChartNoAxesCombined,
  CodeXml,
  Database,
  GraduationCap,
  MapPin,
  Rocket,
} from "lucide-react";

const highlights = [
  {
    icon: BrainCircuit,
    title: "Machine Learning",
    description:
      "Developing predictive models and intelligent systems for practical real-world problems.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Data Analytics",
    description:
      "Transforming raw data into meaningful insights that support better decision-making.",
  },
  {
    icon: Database,
    title: "Data Science",
    description:
      "Working with data preparation, visualization, modelling, evaluation, and deployment.",
  },
  {
    icon: CodeXml,
    title: "Application Development",
    description:
      "Building interactive applications that make data-driven solutions accessible and useful.",
  },
];

const stats = [
  {
    value: "7",
    label: "Projects",
  },
  {
    value: "10+",
    label: "Technologies",
  },
  {
    value: "4th",
    label: "Academic Year",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#07101d] px-6 py-24 sm:px-8 sm:py-28 lg:px-10 xl:px-12"
    >
      <div className="pointer-events-none absolute -left-44 top-20 h-[380px] w-[380px] rounded-full bg-cyan-500/[0.07] blur-[150px]" />

      <div className="pointer-events-none absolute -right-44 bottom-16 h-[420px] w-[420px] rounded-full bg-violet-600/[0.07] blur-[160px]" />

      <div className="relative mx-auto w-full max-w-[1340px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            About{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
            A Data Science undergraduate focused on building practical,
            intelligent, and data-driven solutions.
          </p>
        </motion.div>

        <div className="mt-16 grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          {/* Introduction */}
          <motion.article
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 shadow-[0_25px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:p-9"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                <GraduationCap size={28} />
              </div>

              <h3 className="mt-7 text-2xl font-black text-white sm:text-3xl">
                Data Science Undergraduate
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                I am a fourth-year BSc (Hons) Data Science undergraduate at
                SLTC Research University with a strong interest in artificial
                intelligence, machine learning, deep learning, data analytics,
                and software development.
              </p>

              <p className="mt-5 leading-8 text-slate-400">
                I enjoy working across the complete data science process,
                including data preparation, exploratory analysis, model
                development, evaluation, visualization, deployment, and
                interactive application development.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                  <p className="text-sm text-slate-500">University</p>

                  <p className="mt-1 font-semibold text-slate-200">
                    SLTC Research University
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                  <p className="text-sm text-slate-500">Degree</p>

                  <p className="mt-1 font-semibold text-slate-200">
                    BSc (Hons) Data Science
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                  <p className="text-sm text-slate-500">Current Year</p>

                  <p className="mt-1 font-semibold text-slate-200">4th Year</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                  <div className="flex items-center gap-2 text-slate-300">
                    <MapPin size={17} className="text-cyan-400" />
                    <span>Sri Lanka</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-start gap-3 rounded-2xl border border-violet-400/20 bg-violet-400/[0.08] p-5">
                <Rocket
                  size={21}
                  className="mt-0.5 shrink-0 text-violet-300"
                />

                <div>
                  <p className="text-sm text-slate-400">Career Goal</p>

                  <p className="mt-1 font-semibold text-white">
                    Data Scientist and Machine Learning Engineer
                  </p>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Expertise */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75 }}
              className="grid gap-5 sm:grid-cols-2"
            >
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    whileHover={{ y: -6 }}
                    className="group min-h-[220px] rounded-[1.7rem] border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:border-cyan-400/30 hover:bg-cyan-400/[0.035]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-cyan-400 transition duration-300 group-hover:border-cyan-400/30 group-hover:bg-cyan-400/10">
                      <Icon size={23} />
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 leading-7 text-slate-400">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="mt-6 grid grid-cols-3 gap-4"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-5 text-center"
                >
                  <p className="text-2xl font-black text-cyan-400">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}