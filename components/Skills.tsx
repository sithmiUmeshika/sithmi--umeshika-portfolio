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
      "Core areas I use to analyze data, build intelligent models, and create predictive solutions.",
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
      "Languages I use for data science, application development, scripting, and databases.",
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
      "Libraries and frameworks I use for model development, data processing, and deployment.",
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
      "Platforms and tools I use for analytics, databases, version control, deployment, and development.",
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
            Technical expertise
          </p>

          <h2 className="text-4xl font-black text-white sm:text-5xl">
            My <span className="gradient-text">Skills</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
            A collection of technologies, tools, and technical areas I use to
            build complete data-driven and intelligent applications.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-7 lg:grid-cols-2">
          {skillGroups.map((group, groupIndex) => {
            const GroupIcon = group.icon;

            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: groupIndex * 0.1,
                }}
                className="glass group rounded-3xl p-6 transition duration-300 hover:border-cyan-400/30 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                    <GroupIcon size={27} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {group.title}
                    </h3>

                    <p className="mt-2 leading-7 text-slate-400">
                      {group.description}
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {group.skills.map((skill, skillIndex) => {
                    const SkillIcon = skill.icon;

                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: groupIndex * 0.05 + skillIndex * 0.04,
                        }}
                        whileHover={{
                          y: -4,
                          scale: 1.02,
                        }}
                        className="group/skill flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition duration-300 hover:border-cyan-400/30 hover:bg-cyan-400/[0.06]"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-cyan-400 transition duration-300 group-hover/skill:rotate-6 group-hover/skill:border-cyan-400/30">
                          <SkillIcon size={21} />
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
      </div>
    </section>
  );
}