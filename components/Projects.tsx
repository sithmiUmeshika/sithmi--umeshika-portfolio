"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Leaf,
  LockKeyhole,
  Sparkles,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

type ProjectStatus =
  | "Completed"
  | "Under Development"
  | "Ongoing Research";

type Project = {
  title: string;
  category: string;
  status: ProjectStatus;
  description: string;
  technologies: string[];
  image: string;
  github?: string;
  demo?: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    title: "AgriVision",
    category: "AI IoT and Smart Agriculture",
    status: "Under Development",
    image: "/projects/agrivision.png",
    featured: true,
    description:
      "An integrated AI and IoT decision support system for smart farming and agricultural market intelligence in Sri Lanka. The platform includes crop recommendations market price prediction real time farm monitoring and farmer support.",
    technologies: [
      "Artificial Intelligence",
      "Machine Learning",
      "IoT",
      "Firebase",
      "Mobile Application",
    ],
  },
  {
    title: "Customer Churn Prediction",
    category: "Machine Learning",
    status: "Completed",
    image: "/projects/customer-churn.png",
    description:
      "An end to end machine learning application that predicts whether a telecommunications customer is likely to leave. The system provides churn probability risk level and retention recommendations.",
    technologies: [
      "Python",
      "Pandas",
      "Scikit learn",
      "Streamlit",
      "Machine Learning",
    ],
    github:
      "https://github.com/sithmiUmeshika/customer-churn-prediction",
    demo: "https://sithmi-customer-churn.streamlit.app",
  },
  {
    title: "Credit Card Fraud Detection",
    category: "Machine Learning",
    status: "Completed",
    image: "/projects/credit-card-fraud.png",
    description:
      "A machine learning application that analyzes transaction data and predicts whether a credit card transaction is likely to be fraudulent.",
    technologies: [
      "Python",
      "Random Forest",
      "Scikit learn",
      "Streamlit",
      "Data Analysis",
    ],
  },
  {
    title: "Early Academic Risk Detection",
    category: "Deep Learning Research",
    status: "Ongoing Research",
    image: "/projects/academic-risk.png",
    description:
      "An explainable hybrid machine learning and deep learning framework for early academic risk detection and learning analytics in higher education.",
    technologies: [
      "Deep Learning",
      "Machine Learning",
      "Explainable AI",
      "Learning Analytics",
      "Python",
    ],
  },
  {
    title: "Smart Mart App",
    category: "Application Development",
    status: "Completed",
    image: "/projects/smart-mart.png",
    description:
      "A digital shopping application designed to support product browsing purchasing authentication and store related activities through a user friendly interface.",
    technologies: [
      "Application Development",
      "Firebase",
      "Database",
      "Authentication",
      "UI Design",
    ],
  },
  {
    title: "Medical Store Management System",
    category: "Software Development",
    status: "Completed",
    image: "/projects/medical-store.png",
    description:
      "A management system developed to support medicine inventory sales customer records stock monitoring and daily medical store operations.",
    technologies: [
      "Database",
      "Inventory Management",
      "CRUD Operations",
      "Software Development",
    ],
  },
  {
    title: "Docker Web Application",
    category: "DevOps and Web Development",
    status: "Completed",
    image: "/projects/docker-web-app.png",
    description:
      "A containerized web application developed to demonstrate Docker based packaging deployment and consistent execution across different environments.",
    technologies: [
      "Docker",
      "Web Development",
      "Containers",
      "Deployment",
    ],
  },
];

function getStatusStyle(status: ProjectStatus) {
  if (status === "Completed") {
    return {
      badge:
        "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
      dot: "bg-emerald-400",
    };
  }

  if (status === "Under Development") {
    return {
      badge: "border-amber-400/25 bg-amber-400/10 text-amber-300",
      dot: "bg-amber-400",
    };
  }

  return {
    badge: "border-violet-400/25 bg-violet-400/10 text-violet-300",
    dot: "bg-violet-400",
  };
}

function FeaturedProject({ project }: { project: Project }) {
  const technologies = project.technologies.slice(0, 5);

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75 }}
      className="group relative overflow-hidden rounded-[2.3rem] border border-cyan-400/20 bg-[#081321] shadow-[0_35px_100px_rgba(0,0,0,0.38)]"
    >
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative grid lg:grid-cols-[1.08fr_0.92fr]">
        <div className="relative min-h-[330px] overflow-hidden border-b border-white/10 bg-[#07101f] sm:min-h-[430px] lg:min-h-[540px] lg:border-b-0 lg:border-r">
          <Image
            src={project.image}
            alt={`${project.title} featured project cover`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover transition duration-700 group-hover:scale-[1.05]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/95 via-[#050816]/15 to-transparent" />

          <div className="absolute left-5 top-5 flex flex-wrap gap-3 sm:left-8 sm:top-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-[#07101f]/90 px-4 py-2 text-xs font-semibold text-amber-300 backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              {project.status}
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-[#07101f]/90 px-4 py-2 text-xs font-semibold text-cyan-300 backdrop-blur-xl">
              <Sparkles size={14} />
              Final Year Project
            </span>
          </div>

          <div className="absolute bottom-7 left-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/25 bg-[#07101f]/90 text-cyan-300 shadow-xl backdrop-blur-xl sm:bottom-9 sm:left-9">
            <Leaf size={28} />
          </div>
        </div>

        <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-12 xl:p-14">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-400 sm:text-sm">
            {project.category}
          </p>

          <h3 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl">
            {project.title}
          </h3>

          <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
            {project.description}
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Project Type
              </p>

              <p className="mt-2 font-semibold text-white">
                Final Year Project
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Current Status
              </p>

              <p className="mt-2 font-semibold text-amber-300">
                {project.status}
              </p>
            </div>
          </div>

          <div className="mt-7">
            <p className="text-sm font-semibold text-slate-300">
              Core Technologies
            </p>

            <div className="mt-3 flex flex-wrap gap-2.5">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-4 py-2 text-sm font-medium text-cyan-200"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-9 flex flex-wrap gap-3 border-t border-white/10 pt-7">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-5 py-3 text-sm font-semibold text-cyan-300 transition duration-300 hover:-translate-y-1 hover:bg-cyan-400 hover:text-slate-950"
              >
                <FaGithub size={18} />
                GitHub
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-5 py-3 text-sm font-semibold text-slate-600"
              >
                <LockKeyhole size={17} />
                Private Repository
              </button>
            )}

            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(34,211,238,0.25)]"
              >
                Live Demo
                <ArrowUpRight size={18} />
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex cursor-not-allowed items-center justify-center rounded-full border border-white/10 bg-white/[0.025] px-5 py-3 text-sm font-semibold text-slate-600"
              >
                Demo Coming Soon
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const statusStyle = getStatusStyle(project.status);
  const technologies = project.technologies.slice(0, 4);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.45 }}
      className="group flex h-full min-h-[590px] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1220] shadow-[0_25px_75px_rgba(0,0,0,0.3)] transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/30 hover:shadow-[0_30px_90px_rgba(34,211,238,0.1)]"
    >
      <div className="relative h-[270px] overflow-hidden border-b border-white/10 bg-[#07101f]">
        <Image
          src={project.image}
          alt={`${project.title} project cover`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/90 via-transparent to-transparent" />

        <div className="absolute left-5 top-5">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold backdrop-blur-xl ${statusStyle.badge}`}
          >
            <span className={`h-2 w-2 rounded-full ${statusStyle.dot}`} />
            {project.status}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
          {project.category}
        </p>

        <h3 className="mt-3 text-2xl font-bold leading-tight text-white transition duration-300 group-hover:text-cyan-100">
          {project.title}
        </h3>

        <p className="mt-4 line-clamp-4 leading-7 text-slate-400">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-cyan-400/20 bg-cyan-500/[0.05] px-3 py-1.5 text-xs font-medium text-cyan-100"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-3 border-t border-white/10 pt-6">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition duration-300 hover:-translate-y-1 hover:bg-cyan-400 hover:text-slate-950"
            >
              <FaGithub size={17} />
              GitHub
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-4 py-2.5 text-sm font-semibold text-slate-600"
            >
              <LockKeyhole size={16} />
              Private
            </button>
          )}

          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_14px_35px_rgba(34,211,238,0.22)]"
            >
              Live Demo
              <ArrowUpRight size={17} />
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center rounded-full border border-white/10 bg-white/[0.025] px-4 py-2.5 text-sm font-semibold text-slate-600"
            >
              Demo Coming Soon
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const featuredProject = projects.find((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#07101d] px-6 py-24 sm:px-8 sm:py-28 lg:px-10 xl:px-12"
    >
      <div className="pointer-events-none absolute -left-44 top-24 h-[420px] w-[420px] rounded-full bg-cyan-500/[0.07] blur-[150px]" />

      <div className="pointer-events-none absolute -right-44 bottom-20 h-[460px] w-[460px] rounded-full bg-violet-600/[0.07] blur-[160px]" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative mx-auto w-full max-w-[1340px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Selected Work
          </p>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Featured{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
            A selection of machine learning deep learning software mobile IoT
            and web development projects that demonstrate my practical
            technical experience.
          </p>
        </motion.div>

        {featuredProject && (
          <div className="mt-16">
            <FeaturedProject project={featuredProject} />
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-400">
              Additional Work
            </p>

            <h3 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              Other Projects
            </h3>
          </div>

          <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-right">
            Practical projects across machine learning deep learning
            application development database systems and DevOps.
          </p>
        </motion.div>

        <div className="mt-12 grid items-stretch gap-8 md:grid-cols-2 xl:grid-cols-3">
          {otherProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex justify-center"
        >
          <a
            href="https://github.com/sithmiUmeshika"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-7 py-3.5 font-semibold text-cyan-300 transition duration-300 hover:-translate-y-1 hover:bg-cyan-400 hover:text-slate-950"
          >
            <FaGithub size={19} />
            Explore My GitHub
            <ArrowUpRight
              size={18}
              className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}