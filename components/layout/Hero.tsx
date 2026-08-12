"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Globe2,
  Sparkles,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="noise relative min-h-screen overflow-hidden pt-24"
    >
      {/* Background */}

      <div className="absolute inset-0 grid-background opacity-50" />

      <div className="glow-orb orb-blue left-[5%] top-[20%] h-[320px] w-[320px]" />

      <div className="glow-orb orb-purple right-[5%] top-[25%] h-[400px] w-[400px]" />

      <div className="container relative z-10">
        <div className="grid min-h-[calc(100vh-96px)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr]">
          {/* Content */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-xs font-medium text-blue-300">
              <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Engineering the future of digital
            </div>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[76px]">
              Building Digital Solutions That{" "}
              <span className="gradient-text">
                Move Businesses Forward
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              We design and develop intelligent digital experiences,
              powerful software, and scalable technology solutions
              that help businesses grow.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="primary-button"
              >
                Start a Project
                <ArrowRight size={17} />
              </a>

              <a
                href="#services"
                className="secondary-button"
              >
                Explore Our Services
              </a>
            </div>

            {/* Mini stats */}

            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/[0.08] pt-7">
              <div>
                <div className="text-2xl font-bold">
                  50+
                </div>

                <div className="mt-1 text-xs text-slate-500">
                  Projects Delivered
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold">
                  30+
                </div>

                <div className="mt-1 text-xs text-slate-500">
                  Global Clients
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold">
                  99%
                </div>

                <div className="mt-1 text-xs text-slate-500">
                  Client Satisfaction
                </div>
              </div>
            </div>
          </motion.div>

          {/* Technology Visual */}

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1,
              delay: 0.2,
            }}
            className="relative mx-auto w-full max-w-[600px]"
          >
            <div className="relative aspect-square">
              {/* Outer rings */}

              <div className="absolute inset-[7%] rounded-full border border-blue-400/10" />

              <div className="absolute inset-[17%] rounded-full border border-purple-400/10" />

              <div className="absolute inset-[27%] rounded-full border border-cyan-400/10" />

              {/* Glow */}

              <div className="absolute left-1/2 top-1/2 h-[45%] w-[45%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-[90px]" />

              {/* Core */}

              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-[42px] border border-blue-400/30 bg-gradient-to-br from-blue-500/15 via-purple-500/10 to-cyan-400/10 p-[1px] shadow-[0_0_100px_rgba(79,140,255,.18)]"
              >
                <div className="flex h-full w-full items-center justify-center rounded-[41px] bg-[#070a12]">
                  <Cpu
                    size={76}
                    strokeWidth={1}
                    className="text-blue-300"
                  />
                </div>
              </motion.div>

              {/* Floating cards */}

              <FloatingCard
                icon={<Code2 size={18} />}
                title="Clean Code"
                text="Scalable architecture"
                className="left-[2%] top-[23%]"
              />

              <FloatingCard
                icon={<Globe2 size={18} />}
                title="Cloud Native"
                text="Built to scale"
                className="right-[1%] top-[35%]"
              />

              <FloatingCard
                icon={<Database size={18} />}
                title="Data Layer"
                text="Secure & reliable"
                className="bottom-[20%] left-[7%]"
              />

              <FloatingCard
                icon={<Sparkles size={18} />}
                title="AI Powered"
                text="Intelligent systems"
                className="bottom-[10%] right-[5%]"
              />

              {/* Nodes */}

              <div className="absolute left-[18%] top-[10%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_20px_#4f8cff]" />

              <div className="absolute right-[20%] top-[16%] h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_20px_#8b5cf6]" />

              <div className="absolute bottom-[14%] left-[30%] h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FloatingCard({
  icon,
  title,
  text,
  className,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  className: string;
}) {
  return (
    <motion.div
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`absolute ${className} glass z-20 hidden w-[165px] rounded-2xl p-3.5 shadow-2xl sm:block`}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
          {icon}
        </div>

        <div>
          <div className="text-xs font-semibold text-white">
            {title}
          </div>

          <div className="mt-0.5 text-[10px] text-slate-500">
            {text}
          </div>
        </div>
      </div>
    </motion.div>
  );
}