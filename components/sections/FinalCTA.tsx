import { ArrowUpRight, Sparkles } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="section">
      <div className="container">
        <div className="relative overflow-hidden rounded-[32px] border border-blue-400/15 bg-gradient-to-br from-blue-500/[0.13] via-purple-500/[0.08] to-cyan-400/[0.08] px-6 py-20 text-center sm:px-12">
          <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[100px]" />

          <div className="relative">
            <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-blue-300">
              <Sparkles size={14} />
              Let's build something remarkable
            </div>

            <h2 className="mx-auto mt-7 max-w-4xl text-4xl font-bold tracking-[-0.045em] sm:text-5xl lg:text-7xl">
              Have an Idea?
              <br />
              <span className="gradient-text">
                Let's Build It.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400">
              Tell us about your project and let's turn your idea
              into a powerful digital product.
            </p>

            <a
              href="#contact"
              className="primary-button mt-9"
            >
              Let's Talk
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}