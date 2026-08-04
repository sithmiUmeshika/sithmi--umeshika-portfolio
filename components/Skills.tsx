"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  ChartNoAxesCombined,
  Code2,
  Database,
  Boxes,
  Wrench,
} from "lucide-react";

import {
  FaPython,
  FaJava,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaReact,
  FaChartBar,
} from "react-icons/fa";

import {
  SiTensorflow,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiStreamlit,
  SiMysql,
  SiFirebase,
  SiOpencv,
} from "react-icons/si";

const skillGroups = [
  {
    title: "AI & Data Science",
    description:
      "Core knowledge areas used to analyze data, build predictive models, and develop intelligent solutions.",
    icon: BrainCircuit,
    skills: [
      { name: "Machine Learning", icon: BrainCircuit },
      { name: "Deep Learning", icon: Boxes },
      { name: "Data Analytics", icon: ChartNoAxesCombined },
      { name: "Data Visualization", icon: ChartNoAxesCombined },
      { name: "Data Preprocessing", icon: Database },
    ],
  },
  {
    title: "Programming Languages",
    description:
      "Languages used for data science, application development, scripting, databases, and web technologies.",
    icon: Code2,
    skills: [
      { name: "Python", icon: FaPython },
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: FaJs },
      { name: "SQL", icon: Database },
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: FaCss3Alt },
    ],
  },
  {
    title: "Frameworks & Libraries",
    description:
      "Libraries and frameworks used for data processing, machine learning, computer vision, and application deployment.",
    icon: Boxes,
    skills: [
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "Scikit-learn", icon: SiScikitlearn },
      { name: "Pandas", icon: SiPandas },
      { name: "NumPy", icon: SiNumpy },
      { name: "Streamlit", icon: SiStreamlit },
      { name: "OpenCV", icon: SiOpencv },
      { name: "React", icon: FaReact },
    ],
  },
  {
    title: "Tools & Platforms",
    description:
      "Tools and platforms used for analytics, databases, version control, deployment, and software development.",
    icon: Wrench,
    skills: [
      { name: "Power BI", icon: FaChartBar },
      { name: "Docker", icon: FaDocker },
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Firebase", icon: SiFirebase },
      { name: "MySQL", icon: SiMysql },
      { name: "VS Code", icon: Code2 },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#050816] px-6 py-24 sm:px-8 sm:py-28 lg:px-10 xl:px-12"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-44 top-24 h-[380px] w-[380px] rounded-full bg-cyan-500/[0.07] blur-[150px]" />

      <div className="pointer-events-none absolute -right-44 bottom-20 h-[420px] w-[420px] rounded-full bg-violet-600/[0.07] blur-[160px]" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative mx-auto w-full max-w-[1340px]">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Technical Expertise
          </p>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
            Technologies, tools, and technical areas I use to build complete
            data-driven, intelligent, and interactive applications.
          </p>
        </motion.div>

        {/* Skill groups */}
        <div className="mt-16 grid items-stretch gap-7 lg:grid-cols-2">
          {skillGroups.map((group, groupIndex) => {
            const GroupIcon = group.icon;

            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: groupIndex * 0.08,
                }}
                whileHover={{ y: -6 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl transition duration-500 hover:border-cyan-400/30 hover:shadow-[0_28px_80px_rgba(34,211,238,0.08)] sm:p-8"
              >
                {/* Card glow */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-cyan-400/0 blur-3xl transition duration-500 group-hover:bg-cyan-400/[0.08]" />

                {/* Group heading */}
                <div className="relative flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-400 transition duration-300 group-hover:border-cyan-400/40 group-hover:bg-cyan-400/[0.12]">
                    <GroupIcon size={27} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {group.title}
                    </h3>

                    <p className="mt-2 max-w-xl leading-7 text-slate-400">
                      {group.description}
                    </p>
                  </div>
                </div>

                {/* Skills */}
                <div className="relative mt-8 grid flex-1 gap-3 sm:grid-cols-2">
                  {group.skills.map((skill, skillIndex) => {
                    const SkillIcon = skill.icon;

                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.96 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: groupIndex * 0.04 + skillIndex * 0.035,
                        }}
                        whileHover={{
                          y: -4,
                          scale: 1.015,
                        }}
                        className="group/skill flex min-h-[74px] items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-4 transition duration-300 hover:border-cyan-400/30 hover:bg-cyan-400/[0.055]"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-400 transition duration-300 group-hover/skill:rotate-3 group-hover/skill:border-cyan-400/30 group-hover/skill:bg-cyan-400/[0.08]">
                          <SkillIcon size={22} />
                        </div>

                        <span className="font-medium text-slate-200">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom summary */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-10 grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.025] p-5 sm:grid-cols-3 sm:p-6"
        >
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-center">
            <p className="text-2xl font-black text-cyan-400">20+</p>
            <p className="mt-1 text-sm text-slate-400">
              Technical Skills
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-center">
            <p className="text-2xl font-black text-cyan-400">4</p>
            <p className="mt-1 text-sm text-slate-400">
              Skill Categories
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-center">
            <p className="text-2xl font-black text-cyan-400">7</p>
            <p className="mt-1 text-sm text-slate-400">
              Practical Projects
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}