import Link from "next/link";
// import {
//   ArrowUpRight,
//   Github,
//   Linkedin,
//   Twitter,
// } from "lucide-react";
import { FaGithub, FaTwitter, FaLinkedinIn } from "react-icons/fa";
const services = [
  "Web Development",
  "Mobile Development",
  "AI & Machine Learning",
  "Cloud Solutions",
  "Cybersecurity",
];

const company = [
  "About",
  "Careers",
  "Portfolio",
  "Contact",
];

const resources = [
  "Blog",
  "Case Studies",
  "FAQs",
  "Privacy Policy",
  "Terms & Conditions",
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07]">
      <div className="container py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="#home"
              className="flex items-center gap-3"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 font-black">
                N
              </div>

              <span className="font-bold">
                NEXORA
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
              Building intelligent digital products,
              scalable software and technology solutions
              that move ambitious businesses forward.
            </p>

            <div className="mt-6 flex gap-2">
              <SocialIcon icon={<FaLinkedinIn size={16} />} />
              <SocialIcon icon={<FaTwitter size={16} />} />
              <SocialIcon icon={<FaGithub  size={16} />} />
            </div>
          </div>

          <FooterColumn
            title="Services"
            items={services}
          />

          <FooterColumn
            title="Company"
            items={company}
          />

          <FooterColumn
            title="Resources"
            items={resources}
          />
        </div>

        <div className="mt-16 grid gap-4 border-t border-white/[0.07] pt-7 md:grid-cols-2">
          <div>
            <p className="text-xs text-slate-600">
              © 2026 Nexora Technologies. All rights reserved.
            </p>
          </div>

          <div className="md:text-right">
            <p className="text-xs text-slate-600">
              Built for the future.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold">
        {title}
      </h3>

      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <Link
            key={item}
            href="#"
            className="block text-sm text-slate-500 transition hover:text-white"
          >
            {item}
          </Link>
        ))}
      </div>
    </div>
  );
}

function SocialIcon({
  icon,
}: {
  icon: React.ReactNode;
}) {
  return (
    <a
      href="#"
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-500 transition hover:border-white/20 hover:bg-white/5 hover:text-white"
    >
      {icon}
    </a>
  );
}