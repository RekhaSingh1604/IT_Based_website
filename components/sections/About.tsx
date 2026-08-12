"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Layers3,
  Users,
  Zap,
} from "lucide-react";

const stats = [
  ["50+", "Projects Delivered"],
  ["30+", "Happy Clients"],
  ["5+", "Years Experience"],
  ["99%", "Client Satisfaction"],
];

export default function About() {
  return (
    <section
      id="about"
      className="section relative overflow-hidden"
    >
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              About Nexora
            </div>

            <h2 className="text-4xl font-bold tracking-[-0.035em] sm:text-5xl">
              Technology built around{" "}
              <span className="gradient-text">
                real business problems.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-slate-400">
              We are a multidisciplinary team of developers,
              designers, cloud specialists, strategists and
              technology experts focused on turning complex
              challenges into simple, scalable digital products.
            </p>

            <p className="mt-5 leading-7 text-slate-500">
              From first idea to production and beyond, we combine
              engineering excellence with thoughtful design to
              create technology that delivers measurable impact.
            </p>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
            >
              Discover our approach
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([number, label], index) => (
            <motion.div
              key={label}
              initial={{
                opacity: 0,
                y: 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.08,
              }}
              className="glass glass-hover rounded-2xl p-7"
            >
              <div className="text-4xl font-bold tracking-tight">
                {number}
              </div>

              <div className="mt-2 text-sm text-slate-500">
                {label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          <FeatureCard
            icon={<Users />}
            title="People First"
            text="Senior specialists who care deeply about the outcome."
          />

          <FeatureCard
            icon={<Layers3 />}
            title="End-to-End"
            text="Strategy, design, engineering and long-term support."
          />

          <FeatureCard
            icon={<Zap />}
            title="Built for Impact"
            text="Technology decisions aligned with business goals."
          />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="gradient-border glass relative overflow-hidden rounded-2xl p-7">
      <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
        {icon}
      </div>

      <h3 className="font-semibold">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {text}
      </p>
    </div>
  );
}