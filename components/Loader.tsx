"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.45,
            },
          }}
          className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-[#03050d]"
        >
          <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-500/15 blur-[120px]" />

          <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-violet-600/15 blur-[130px]" />

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="relative flex flex-col items-center"
          >
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-32 w-32 rounded-full border border-cyan-400/20 border-t-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.15)]"
            />

            <div className="flex h-32 w-32 items-center justify-center rounded-full border border-white/10 bg-white/[0.035] backdrop-blur-xl">
              <motion.span
                initial={{
                  opacity: 0,
                  scale: 0.7,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  delay: 0.2,
                  duration: 0.5,
                }}
                className="text-4xl font-black text-white"
              >
                S
                <span className="text-cyan-400">.</span>
              </motion.span>
            </div>

            <motion.p
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.4,
                duration: 0.5,
              }}
              className="mt-8 text-sm font-semibold uppercase tracking-[0.35em] text-slate-300"
            >
              Sithmi Umeshika
            </motion.p>

            <motion.div
              initial={{
                scaleX: 0,
              }}
              animate={{
                scaleX: 1,
              }}
              transition={{
                delay: 0.45,
                duration: 1.05,
                ease: "easeInOut",
              }}
              className="mt-5 h-1 w-44 origin-left rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_16px_rgba(34,211,238,0.7)]"
            />

            <p className="mt-3 text-xs uppercase tracking-[0.22em] text-slate-600">
              Loading Portfolio
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}