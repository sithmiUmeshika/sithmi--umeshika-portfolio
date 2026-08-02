"use client";

import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  BookOpenCheck,
  ExternalLink,
  Medal,
} from "lucide-react";

const certifications = [
  {
    title: "Microsoft Applied Skills",
    issuer: "Microsoft",
    year: "2026",
    status: "Completed",
    description:
      "Completed Microsoft Applied Skills learning focused on practical technical knowledge and hands-on problem solving.",
    credential: "#",
    icon: BadgeCheck,
  },
  {
    title: "Get Started with Classes, Properties, and Methods in C#",
    issuer: "Microsoft",
    year: "2026",
    status: "Completed",
    description:
      "Developed foundational object-oriented programming knowledge using C# classes, properties, and methods.",
    credential: "#",
    icon: BookOpenCheck,
  },
  {
    title: "Data Science and Analytics Learning",
    issuer: "Professional Development",
    year: "Current",
    status: "In Progress",
    description:
      "Continuously developing knowledge in data science, machine learning, analytics, visualization, and modern cloud technologies.",
    credential: "#",
    icon: Medal,
  },
];

function getStatusStyle(status: string) {
  if (status === "Completed") {
    return "border-emerald-400/20 bg-emerald-400/10 text-emerald-300";
  }

  return "border-amber-400/20 bg-amber-400/10 text-amber-300";
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-[#050816] px-6 py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-purple-600/10 blur-[150px]" />

      <div className="relative mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Continuous learning
          </p>

          <h2 className="text-4xl font-black text-white sm:text-5xl">
            Certifications &{" "}
            <span className="gradient-text">Credentials</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
            Professional learning and credentials that support my development
            in data science, software development, analytics, and emerging
            technologies.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((certificate, index) => {
            const Icon = certificate.icon;

            return (
              <motion.article
                key={certificate.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -8 }}
                className="glass group flex h-full flex-col rounded-3xl p-7 transition duration-300 hover:border-cyan-400/30"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                    <Icon size={27} />
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                      certificate.status
                    )}`}
                  >
                    {certificate.status}
                  </span>
                </div>

                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.15em] text-cyan-400">
                  {certificate.issuer}
                </p>

                <h3 className="mt-3 text-2xl font-bold leading-tight text-white">
                  {certificate.title}
                </h3>

                <p className="mt-3 text-sm font-medium text-slate-500">
                  {certificate.year}
                </p>

                <p className="mt-4 flex-1 leading-7 text-slate-400">
                  {certificate.description}
                </p>

                <div className="mt-7 border-t border-white/10 pt-5">
                  {certificate.credential === "#" ? (
                    <button
                      type="button"
                      disabled
                      className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-500"
                    >
                      Credential Coming Soon
                    </button>
                  ) : (
                    <a
                      href={certificate.credential}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
                    >
                      View Credential
                      <ExternalLink size={17} />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass mx-auto mt-10 flex max-w-3xl flex-col items-center gap-4 rounded-3xl p-7 text-center sm:flex-row sm:text-left"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-400/10 text-purple-300">
            <Award size={27} />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white">
              Committed to continuous professional development
            </h3>

            <p className="mt-2 leading-7 text-slate-400">
              I continuously improve my technical knowledge through practical
              projects, professional learning programmes, certifications, and
              independent study.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}