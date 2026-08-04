"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050816] px-6 pb-28 pt-40 sm:px-8 sm:pb-32 sm:pt-48 lg:px-10 xl:px-12"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-44 top-24 h-[380px] w-[380px] rounded-full bg-cyan-500/[0.07] blur-[150px]" />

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
            Let&apos;s Connect
          </p>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Contact{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
            I am open to internships, collaborations, research opportunities,
            and projects related to data science, machine learning, analytics,
            and application development.
          </p>
        </motion.div>

        {/* Contact content */}
        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:p-8"
          >
            <h3 className="text-2xl font-bold text-white">
              Contact Information
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              Feel free to contact me regarding internships, collaborations,
              research projects, or professional opportunities.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="mailto:sithmiumeshika@gmail.com"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition duration-300 hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <Mail size={21} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="break-all font-medium text-slate-200">
                    sithmiumeshika@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <MapPin size={21} />
                </div>

                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="font-medium text-slate-200">Sri Lanka</p>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                Social Profiles
              </p>

              <div className="mt-4 flex gap-3">
                <a
                  href="https://github.com/sithmiUmeshika"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <FaGithub size={21} />
                </a>

                <a
                  href="https://www.linkedin.com/in/sithmi-umeshika-98973033a"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <FaLinkedinIn size={21} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="h-full rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:p-8"
          >
            <h3 className="text-2xl font-bold text-white">Send a Message</h3>

            <form
              action="https://formsubmit.co/sithmiumeshika@gmail.com"
              method="POST"
              className="mt-8 space-y-5"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact Message"
              />

              <input type="hidden" name="_captcha" value="false" />

              <input type="hidden" name="_template" value="table" />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-slate-300"
                  >
                    Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/50 focus:bg-cyan-400/[0.025]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-slate-300"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Your email"
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/50 focus:bg-cyan-400/[0.025]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Message subject"
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/50 focus:bg-cyan-400/[0.025]"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  placeholder="Write your message"
                  className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/50 focus:bg-cyan-400/[0.025]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(34,211,238,0.25)]"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>

            <p className="mt-5 text-sm leading-6 text-slate-500">
              The first submission may require email verification from
              FormSubmit.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}