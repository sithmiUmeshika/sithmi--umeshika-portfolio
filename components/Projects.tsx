"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Box,
  Database,
  Leaf,
  LockKeyhole,
  ShieldCheck,
  ShoppingCart,
  Stethoscope,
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
  icon: React.ElementType;
};

const projects: Project[] = [
  {
    title: "Customer Churn Prediction",
    category: "Machine Learning",
    status: "Completed",
    icon: BrainCircuit,
    image: "/projects/customer-churn.png",
    description:
      "An end-to-end machine learning application that predicts whether a telecommunications customer is likely to leave. The system provides churn probability, customer risk level, and retention recommendations.",
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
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
    icon: ShieldCheck,
    image: "/projects/credit-card-fraud.png",
    description:
      "A machine learning application that analyzes transaction data and predicts whether a credit card transaction is likely to be fraudulent.",
    technologies: [
      "Python",
      "Random Forest",
      "Scikit-learn",
      "Streamlit",
      "Data Analysis",
    ],
  },
  {
    title: "AgriVision",
    category: "AI, IoT and Smart Agriculture",
    status: "Under Development",
    icon: Leaf,
    image: "/projects/agrivision.png",
    featured: true,
    description:
      "An integrated AI and IoT decision support system for smart farming and agricultural market intelligence in Sri Lanka. It includes crop recommendations, market price prediction, farm monitoring, and farmer support.",
    technologies: [
      "Artificial Intelligence",
      "Machine Learning",
      "IoT",
      "Firebase",
      "Mobile Application",
    ],
  },
  {
    title: "Early Academic Risk Detection",
    category: "Deep Learning Research",
    status: "Ongoing Research",
    icon: Database,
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
    icon: ShoppingCart,
    image: "/projects/smart-mart.png",
    description:
      "A digital shopping application designed to support product browsing, purchasing, authentication, and store-related activities through a user-friendly interface.",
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
    icon: Stethoscope,
    image: "/projects/medical-store.png",
    description:
      "A management system developed to support medicine inventory, sales, customer records, stock monitoring, and daily medical store operations.",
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
    icon: Box,
    image: "/projects/docker-web-app.png",
    description:
      "A containerized web application developed to demonstrate Docker-based packaging, deployment, and consistent execution across different environments.",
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
        "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
      dot: "bg-emerald-400",
    };
  }

  if (status === "Under Development") {
    return {
      badge:
        "border-amber-400/20 bg-amber-400/10 text-amber-300",
      dot: "bg-amber-400",
    };
  }

  return {
    badge:
      "border-violet-400/20 bg-violet-400/10 text-violet-300",
    dot: "bg-violet-400",
  };
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#050816] px-5 py-24 sm:px-8 sm:py-28"
    >
      <div className="pointer-events-none absolute -left-44 top-24 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="pointer-events-none absolute -right-44 bottom-20 h-[460px] w-[460px] rounded-full bg-violet-600/10 blur-[160px]" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.014)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.014)_1px,transparent_1px)] bg-[size:54px_54px]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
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
            A selection of machine learning, deep learning, software, mobile,
            IoT, and web development projects that demonstrate my practical
            technical experience.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const statusStyle = getStatusStyle(project.status);

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.06,
                }}
                whileHover={{ y: -10 }}
                className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] shadow-[0_24px_70px_rgba(0,0,0,0.28)] backdrop-blur-xl transition duration-500 hover:border-cyan-400/30 hover:shadow-[0_28px_90px_rgba(34,211,238,0.1)] ${
                  project.featured
                    ? "md:col-span-2 xl:col-span-1"
                    : ""
                }`}
              >
                <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-cyan-400/0 blur-3xl transition duration-500 group-hover:bg-cyan-400/10" />

                <div className="relative h-60 overflow-hidden border-b border-white/10 bg-[#07101f]">
                  <Image
                    src={project.image}
                    alt={`${project.title} project cover`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/90 via-[#050816]/10 to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-[#07101f]/80 text-cyan-300 backdrop-blur-xl">
                      <Icon size={24} />
                    </div>

                    {project.featured && (
                      <div className="rounded-full border border-cyan-400/20 bg-[#07101f]/80 px-3.5 py-2 text-xs font-semibold text-cyan-300 backdrop-blur-xl">
                        Featured
                      </div>
                    )}
                  </div>

                  <div className="absolute left-5 top-5">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold backdrop-blur-xl ${statusStyle.badge}`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${statusStyle.dot}`}
                      />
                      {project.status}
                    </span>
                  </div>
                </div>

                <div className="relative flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold leading-tight text-white transition group-hover:text-cyan-100">
                    {project.title}
                  </h3>

                  <p className="mt-4 flex-1 leading-7 text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-300 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/30 hover:text-cyan-300"
                      >
                        <FaGithub size={17} />
                        Source Code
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
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(34,211,238,0.22)]"
                      >
                        Live Demo
                        <ArrowUpRight size={17} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-4 py-2.5 text-sm font-semibold text-slate-600"
                      >
                        Demo Coming Soon
                      </button>
                    )}
                  </div>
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
          className="mt-14 flex justify-center"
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
              className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}