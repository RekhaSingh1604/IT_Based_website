import {
  Clock3,
  MessageCircle,
  Rocket,
  Scale,
  Shield,
  Sparkles,
} from "lucide-react";

const advantages = [
  {
    icon: Sparkles,
    title: "Experienced Team",
    description:
      "Specialists who bring deep engineering and product expertise.",
  },
  {
    icon: Rocket,
    title: "Cutting-Edge Technology",
    description:
      "Modern tools and architectures chosen for your specific goals.",
  },
  {
    icon: Scale,
    title: "Scalable Solutions",
    description:
      "Systems designed to evolve as your users and business grow.",
  },
  {
    icon: Shield,
    title: "Secure Development",
    description:
      "Security embedded throughout the product lifecycle.",
  },
  {
    icon: MessageCircle,
    title: "Transparent Communication",
    description:
      "Clear updates, shared visibility and no unnecessary surprises.",
  },
  {
    icon: Clock3,
    title: "On-Time Delivery",
    description:
      "Structured execution with realistic milestones and accountability.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="solutions"
      className="section relative overflow-hidden"
    >
      <div className="container">
        <div className="grid gap-14 lg:grid-cols-[.65fr_1.35fr]">
          <div>
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Why us
            </div>

            <h2 className="text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
              Built differently.
              <br />
              <span className="text-slate-500">
                Built to deliver.
              </span>
            </h2>

            <p className="mt-6 leading-7 text-slate-500">
              We don't just ship features. We create technology
              foundations that continue delivering value long
              after launch.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="glass glass-hover rounded-2xl p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-blue-300">
                    <Icon size={19} />
                  </div>

                  <h3 className="mt-5 font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}