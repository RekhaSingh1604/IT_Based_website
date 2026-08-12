const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, users, challenges and goals.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We define the architecture, roadmap, milestones and success metrics.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "We create intuitive experiences that balance beauty and usability.",
  },
  {
    number: "04",
    title: "Develop",
    description:
      "Our engineers turn the strategy into production-ready technology.",
  },
  {
    number: "05",
    title: "Launch & Support",
    description:
      "We launch, monitor, optimise and continue improving your product.",
  },
];

export default function Process() {
  return (
    <section className="section bg-white/[0.012]">
      <div className="container">
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            How we work
          </div>

          <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
            From idea to{" "}
            <span className="gradient-text">
              impact.
            </span>
          </h2>
        </div>

        <div className="relative mt-16 grid gap-4 lg:grid-cols-5">
          <div className="absolute left-[10%] right-[10%] top-[27px] hidden h-px bg-gradient-to-r from-blue-500/0 via-blue-500/40 to-purple-500/0 lg:block" />

          {steps.map((step) => (
            <div
              key={step.number}
              className="relative text-center"
            >
              <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-blue-400/20 bg-[#080b13] text-sm font-bold text-blue-300 shadow-[0_0_35px_rgba(79,140,255,.1)]">
                {step.number}
              </div>

              <h3 className="mt-7 font-semibold">
                {step.title}
              </h3>

              <p className="mx-auto mt-3 max-w-[220px] text-sm leading-6 text-slate-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}