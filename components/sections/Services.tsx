"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Palette,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Web Development",
    description:
      "High-performance websites and web applications engineered for scale, speed and conversion.",
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Beautiful native and cross-platform mobile experiences for iOS and Android.",
  },
  {
    number: "03",
    icon: Terminal,
    title: "Custom Software",
    description:
      "Purpose-built software platforms designed around your unique workflows and business needs.",
  },
  {
    number: "04",
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    description:
      "Intelligent products, automation and AI-powered experiences that create competitive advantage.",
  },
  {
    number: "05",
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Cloud architecture, migration and infrastructure built for reliability and growth.",
  },
  {
    number: "06",
    icon: ShieldCheck,
    title: "Cybersecurity",
    description:
      "Security-first engineering that protects your systems, data and customers.",
  },
  {
    number: "07",
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Human-centered interfaces that make complex products simple and delightful.",
  },
  {
    number: "08",
    icon: Database,
    title: "IT Consulting",
    description:
      "Technology strategy and engineering guidance that turns ideas into actionable roadmaps.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="section relative overflow-hidden bg-white/[0.012]"
    >
      <div className="container">
        <div className="max-w-3xl">
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            What we do
          </div>

          <h2 className="text-4xl font-bold tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            Everything you need to{" "}
            <span className="gradient-text">
              build what's next.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-slate-500">
            From strategy to production, our multidisciplinary
            teams turn ambitious ideas into digital products
            people love to use.
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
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
                  margin: "-80px",
                }}
                transition={{
                  delay: index * 0.05,
                }}
                className="group glass glass-hover relative overflow-hidden rounded-3xl p-7 lg:p-9"
              >
                <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-blue-500/5 blur-3xl transition duration-500 group-hover:bg-blue-500/15" />

                <div className="relative flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/15 to-purple-500/10 text-blue-300">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <span className="text-xs text-slate-700">
                    {service.number}
                  </span>
                </div>

                <h3 className="relative mt-8 text-xl font-semibold">
                  {service.title}
                </h3>

                <p className="relative mt-3 max-w-lg text-sm leading-7 text-slate-500">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="relative mt-7 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition group-hover:text-blue-300"
                >
                  Learn More
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}