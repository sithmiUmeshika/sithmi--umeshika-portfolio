"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  School,
} from "lucide-react";

const educationItems = [
  {
    icon: GraduationCap,
    period: "2023 - 2027",
    title: "BSc (Hons) in Data Science",
    institution: "SLTC Research University",
    status: "4th Year Undergraduate",
    description:
      "Currently following an undergraduate degree in Data Science with a focus on machine learning, artificial intelligence, data analytics, deep learning, databases, and software development.",
    tags: [
      "Machine Learning",
      "Data Analytics",
      "Deep Learning",
      "Artificial Intelligence",
      "Database Systems",
    ],
    current: true,
  },
  {
    icon: School,
    period: "Advanced Level",
    title: "Biological Science Stream",
    institution: "Sri Lanka",
    status: "Completed",
    description:
      "Completed the G.C.E. Advanced Level examination in the Biological Science stream, developing a strong foundation in scientific thinking, analysis, and problem-solving.",
    tags: ["Biology", "Chemistry", "Physics"],
    current: false,
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#050816] px-6 py-24 sm:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-24 h-80 w-80 rounded-full bg-blue-500/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-purple-600/10 blur-[150px]" />

      <div className="relative mx-auto w-full max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Academic journey
          </p>

          <h2 className="text-4xl font-black text-white sm:text-5xl">
            My <span className="gradient-text">Education</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
            My academic background has helped me build strong analytical,
            technical, and problem-solving skills.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-16">
          <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-600 sm:block" />

          <div className="space-y-8">
            {educationItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.12,
                  }}
                  className="relative sm:pl-16"
                >
                  {/* Timeline icon */}
                  <div className="absolute left-0 top-8 hidden h-10 w-10 items-center justify-center rounded-full border border-cyan-400/30 bg-[#08101f] text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.2)] sm:flex">
                    <Icon size={20} />
                  </div>

                  {/* Education card */}
                  <div className="glass group rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 sm:p-8">
                    <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                      <div>
                        <div className="mb-4 flex flex-wrap items-center gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
                            <CalendarDays size={16} />
                            {item.period}
                          </span>

                          <span
                            className={`rounded-full px-4 py-2 text-sm font-semibold ${
                              item.current
                                ? "border border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                                : "border border-white/10 bg-white/5 text-slate-300"
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>

                        <h3 className="text-2xl font-bold text-white sm:text-3xl">
                          {item.title}
                        </h3>

                        <div className="mt-3 flex items-center gap-2 text-slate-300">
                          <BookOpen size={18} className="text-cyan-400" />
                          <span className="font-medium">
                            {item.institution}
                          </span>
                        </div>

                        <p className="mt-5 max-w-3xl leading-8 text-slate-400">
                          {item.description}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-cyan-400">
                        <Icon size={27} />
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}