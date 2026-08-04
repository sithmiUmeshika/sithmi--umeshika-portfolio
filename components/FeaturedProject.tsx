"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export type ProjectStatus =
  | "Completed"
  | "Under Development"
  | "Ongoing Research";

export interface ProjectType {
  title: string;
  category: string;
  status: ProjectStatus;
  description: string;
  technologies: string[];
  image: string;
  github?: string;
  demo?: string;
  featured?: boolean;
}

interface ProjectCardProps {
  project: ProjectType;
}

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

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  const statusStyle = getStatusStyle(project.status);
  const visibleTechnologies = project.technologies.slice(0, 4);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.45 }}
      className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] shadow-[0_24px_70px_rgba(0,0,0,0.28)] backdrop-blur-xl transition duration-500 hover:border-cyan-400/30 hover:shadow-[0_28px_85px_rgba(34,211,238,0.1)]"
    >
      <div className="relative h-64 overflow-hidden border-b border-white/10 bg-[#07101f]">
        <Image
          src={project.image}
          alt={`${project.title} project cover`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/90 via-transparent to-transparent" />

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

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
          {project.category}
        </p>

        <h3 className="mt-3 text-2xl font-bold leading-tight text-white">
          {project.title}
        </h3>

        <p className="mt-4 line-clamp-4 flex-1 leading-7 text-slate-400">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {visibleTechnologies.map((technology) => (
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
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-cyan-400/30 hover:text-cyan-300"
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
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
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