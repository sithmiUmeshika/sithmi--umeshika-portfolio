"use client";

import { motion } from "framer-motion";
import {
  Award,
  Edit3,
  Users,
  Sparkles,
} from "lucide-react";

const leadershipItems = [
  {
    role: "Co-Editor",
    organization: "Rotaract Club",
    period: "Leadership Role",
    icon: Edit3,
    description:
      "Contributed to club communications, content preparation, event promotions, documentation, and media-related activities.",
  },
  {
    role: "Director",
    organization: "Rotaract Club",
    period: "Leadership Role",
    icon: Users,
    description:
      "Supported the planning and coordination of club activities while working with team members to deliver successful programmes and initiatives.",
  },
  {
    role: "Member",
    organization: "InspiHer{TECH}",
    period: "Current Activity",
    icon: Sparkles,
    description:
      "Participates in a technology-focused community that encourages women in technology, innovation, collaboration, and professional growth.",
  },
];

export default function Leadership() {
  return (
    <section
      id="leadership"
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
            Beyond academics
          </p>

          <h2 className="text-4xl font-black text-white sm:text-5xl">
            Leadership &{" "}
            <span className="gradient-text">Activities</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
            Experiences that have strengthened my teamwork, communication,
            creativity, coordination, and leadership abilities.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {leadershipItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={`${item.role}-${item.organization}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -8 }}
                className="glass group rounded-3xl p-7 transition duration-300 hover:border-cyan-400/30"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                    <Icon size={27} />
                  </div>

                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-300">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-bold leading-tight text-white">
                  {item.role}
                </h3>

                <p className="mt-2 font-semibold text-cyan-400">
                  {item.organization}
                </p>

                <p className="mt-4 leading-7 text-slate-400">
                  {item.description}
                </p>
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
              Leadership through collaboration
            </h3>

            <p className="mt-2 leading-7 text-slate-400">
              These experiences have helped me improve my communication,
              responsibility, teamwork, creativity, and ability to contribute
              effectively within different teams.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}