"use client";

import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  BookOpenCheck,
  GraduationCap,
  Medal,
  Network,
} from "lucide-react";

type CertificationStatus = "Completed" | "Earned" | "In Progress";

type Certification = {
  title: string;
  issuer: string;
  year: string;
  status: CertificationStatus;
  description: string;
  icon: typeof Award;
};

const certifications: Certification[] = [
  {
    title: "IT Essentials",
    issuer: "Cisco Networking Academy",
    year: "Completed",
    status: "Completed",
    description:
      "Completed the Cisco Networking Academy IT Essentials course covering computer hardware, operating systems, troubleshooting, networking fundamentals, security, and technical support practices.",
    icon: Network,
  },
  {
    title: "IT Essentials Digital Badge",
    issuer: "Cisco Networking Academy",
    year: "Earned",
    status: "Earned",
    description:
      "Earned the Cisco IT Essentials digital badge by successfully completing the required learning activities and demonstrating foundational knowledge in computer hardware and IT support.",
    icon: BadgeCheck,
  },
  {
    title: "Diploma in Information Technology",
    issuer: "ESOFT Metro Campus",
    year: "Completed",
    status: "Completed",
    description:
      "Completed a Diploma in Information Technology covering essential computing concepts, software applications, programming fundamentals, databases, networking, and practical IT skills.",
    icon: GraduationCap,
  },
  {
    title: "Microsoft Fabric Learning",
    issuer: "Microsoft",
    year: "Current",
    status: "In Progress",
    description:
      "Currently developing practical knowledge in Microsoft Fabric, including data analytics, data integration, lakehouse concepts, reporting, and modern cloud-based data platforms.",
    icon: Medal,
  },
  {
    title: "Beginner-Level Online Courses",
    issuer: "Coursera",
    year: "Completed",
    status: "Completed",
    description:
      "Completed beginner-level Coursera courses to strengthen foundational knowledge in data science, programming, analytics, technology, and professional development.",
    icon: BookOpenCheck,
  },
];

function getStatusStyle(status: CertificationStatus) {
  if (status === "Completed") {
    return {
      badge:
        "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
      dot: "bg-emerald-400",
    };
  }

  if (status === "Earned") {
    return {
      badge: "border-cyan-400/25 bg-cyan-400/10 text-cyan-300",
      dot: "bg-cyan-400",
    };
  }

  return {
    badge: "border-amber-400/25 bg-amber-400/10 text-amber-300",
    dot: "bg-amber-400",
  };
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-[#050816] px-6 pb-40 pt-24 sm:px-8 sm:pb-48 sm:pt-28 lg:px-10 xl:px-12"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-44 top-20 h-[380px] w-[380px] rounded-full bg-cyan-500/[0.07] blur-[150px]" />

      <div className="pointer-events-none absolute -right-44 bottom-20 h-[430px] w-[430px] rounded-full bg-violet-600/[0.07] blur-[160px]" />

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
            Continuous Learning
          </p>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Certifications &{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Credentials
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
            Academic and professional learning experiences that support my
            development in information technology, networking, data science,
            analytics, and modern data platforms.
          </p>
        </motion.div>

        {/* Certification cards */}
        <div className="mt-16 grid items-stretch gap-7 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((certificate, index) => {
            const Icon = certificate.icon;
            const statusStyle = getStatusStyle(certificate.status);

            return (
              <motion.article
                key={certificate.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.07,
                }}
                whileHover={{ y: -8 }}
                className="group relative flex h-full min-h-[390px] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.25)] backdrop-blur-xl transition duration-500 hover:border-cyan-400/30 hover:shadow-[0_30px_85px_rgba(34,211,238,0.08)]"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-cyan-400/0 blur-3xl transition duration-500 group-hover:bg-cyan-400/[0.08]" />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-400 transition duration-300 group-hover:border-cyan-400/40 group-hover:bg-cyan-400/[0.12]">
                    <Icon size={27} />
                  </div>

                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${statusStyle.badge}`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${statusStyle.dot}`}
                    />
                    {certificate.status}
                  </span>
                </div>

                <div className="relative mt-7 flex flex-1 flex-col">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-400">
                    {certificate.issuer}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold leading-tight text-white">
                    {certificate.title}
                  </h3>

                  <p className="mt-3 text-sm font-medium text-slate-500">
                    {certificate.year}
                  </p>

                  <p className="mt-5 flex-1 leading-7 text-slate-400">
                    {certificate.description}
                  </p>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm font-medium text-slate-400">
                      <BadgeCheck size={16} className="text-cyan-400" />
                      Credential details available
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Continuous learning summary */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mx-auto mt-12 flex max-w-4xl flex-col items-center gap-5 rounded-[2rem] border border-violet-400/20 bg-violet-400/[0.06] p-7 text-center shadow-[0_24px_70px_rgba(0,0,0,0.2)] sm:flex-row sm:p-8 sm:text-left"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-400/25 bg-violet-400/10 text-violet-300">
            <Award size={27} />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Committed to continuous professional development
            </h3>

            <p className="mt-2 leading-7 text-slate-400">
              I continue to strengthen my technical knowledge through
              professional courses, practical projects, digital credentials,
              independent learning, and hands-on experience.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}