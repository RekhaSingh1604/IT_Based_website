const companies = [
  "VERTEX",
  "NOVA",
  "QUANTUM",
  "ORBIT",
  "AXIOM",
  "LUMEN",
];

export default function TrustedBy() {
  return (
    <section className="border-y border-white/[0.06] bg-white/[0.015] py-8">
      <div className="container">
        <p className="mb-7 text-center text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-600">
          Trusted by ambitious teams
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 md:justify-between">
          {companies.map((company) => (
            <div
              key={company}
              className="text-lg font-bold tracking-[0.18em] text-slate-600 transition hover:text-slate-300"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}