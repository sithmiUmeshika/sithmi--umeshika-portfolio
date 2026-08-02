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
      "Building predictive models and intelligent systems for practical real-world problems.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Data Analytics",
    description:
      "Transforming raw data into meaningful insights for better decision-making.",
  },
  {
    icon: Database,
    title: "Data Science",
    description:
      "Working with data collection, cleaning, visualization, modelling, and evaluation.",
  },
  {
    icon: CodeXml,
    title: "Application Development",
    description:
      "Developing interactive applications that make data-driven solutions accessible.",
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
  {
    value: "100%",
    label: "Passion",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#050816] px-6 py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-purple-600/10 blur-[150px]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-black text-white sm:text-5xl">
            About <span className="gradient-text">Me</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
            Turning data into intelligent solutions through machine learning,
            artificial intelligence, analytics, and modern application
            development.
          </p>
        </motion.div>

        <div className="mt-16 grid items-start gap-12 lg:grid-cols-[1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="glass relative overflow-hidden rounded-3xl p-7 sm:p-9"
          >
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative">
              <div className="mb-7 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                <GraduationCap size={28} />
              </div>

              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Data Science Undergraduate
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                I am a fourth-year BSc (Hons) Data Science undergraduate at
                SLTC Research University with a strong interest in artificial
                intelligence, machine learning, deep learning, data analytics,
                and software development.
              </p>

              <p className="mt-5 leading-8 text-slate-400">
                I enjoy building complete data-driven solutions, from data
                preparation and model development to evaluation, dashboards,
                deployment, and interactive web applications.
              </p>

              <p className="mt-5 leading-8 text-slate-400">
                My goal is to continue developing practical intelligent systems
                that solve real-world problems and support better
                decision-making.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-500">University</p>

                  <p className="mt-1 font-semibold text-slate-200">
                    SLTC Research University
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-500">Degree</p>

                  <p className="mt-1 font-semibold text-slate-200">
                    BSc (Hons) Data Science
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-500">Current Year</p>

                  <p className="mt-1 font-semibold text-slate-200">
                    4th Year
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-slate-300">
                    <MapPin size={17} className="text-cyan-400" />

                    <span>Sri Lanka</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center gap-3 rounded-2xl border border-purple-400/20 bg-purple-400/10 p-4">
                <Rocket size={21} className="text-purple-300" />

                <div>
                  <p className="text-sm text-slate-400">Career Goal</p>

                  <p className="font-semibold text-white">
                    Data Scientist & Machine Learning Engineer
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8 }}
              className="grid gap-5 sm:grid-cols-2"
            >
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.1,
                    }}
                    whileHover={{ y: -7 }}
                    className="glass group rounded-3xl p-6 transition duration-300 hover:border-cyan-400/30"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-cyan-400 transition group-hover:border-cyan-400/30 group-hover:bg-cyan-400/10">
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
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass rounded-2xl p-5 text-center"
                >
                  <p className="text-2xl font-black text-cyan-400">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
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