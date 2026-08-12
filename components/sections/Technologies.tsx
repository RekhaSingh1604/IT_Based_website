const technologies = [
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Java",
  ".NET",
  "Flutter",
  "React Native",
  "AWS",
  "Azure",
  "Docker",
  "Kubernetes",
  "PostgreSQL",
  "MongoDB",
  "OpenAI",
  "TensorFlow",
];

export default function Technologies() {
  return (
    <section
      id="technologies"
      className="section overflow-hidden border-y border-white/[0.05] bg-white/[0.015]"
    >
      <div className="container">
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            Our stack
          </div>

          <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
            Technology without{" "}
            <span className="gradient-text">
              compromise.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-500">
            We select technologies based on what solves the
            problem best—not what's simply trending.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
          {technologies.map((technology) => (
            <div
              key={technology}
              className="glass glass-hover flex min-h-[95px] items-center justify-center rounded-2xl px-4 text-center text-sm font-medium text-slate-400"
            >
              {technology}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}