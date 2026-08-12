"use client";

import { FormEvent, useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (status !== "idle") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitting(true);
    setStatus("idle");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit the form.");
      }

      setStatus("success");
      setStatusMessage(
        data.message || "Thanks! We'll get back to you soon."
      );

      setFormData(initialFormData);
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus("error");
      setStatusMessage(
        error instanceof Error
          ? error.message
          : "Unable to submit the form. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#05070d] py-24 sm:py-28 lg:py-32"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[5%] top-[20%] h-[300px] w-[300px] rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="absolute bottom-[10%] right-[5%] h-[350px] w-[350px] rounded-full bg-purple-600/10 blur-[120px]" />

        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:60px_60px]" />
      </div>

      <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-xs font-medium text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            Let's build something great
          </div>

          <h2 className="text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            Have an Idea?
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              Let&apos;s Build It.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            Tell us about your project and let&apos;s turn your idea into a
            powerful digital product.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          {/* Left Information */}
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-xl sm:p-8 lg:p-10">
            <div>
              <p className="text-sm font-medium text-blue-400">
                CONTACT US
              </p>

              <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                Let&apos;s start a conversation.
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Have a project in mind, need technical consultation, or simply
                want to explore an idea? Drop us a message and our team will
                get back to you.
              </p>
            </div>

            {/* Contact Details */}
            <div className="mt-10 space-y-5">
              <ContactInfo
                icon={<Mail size={19} />}
                title="Email"
                value="singhrekha5704@gmail.com"
                href="mailto:singhrekha5704@gmail.com"
              />

              <ContactInfo
                icon={<Phone size={19} />}
                title="Phone"
                value="+91 8595361153"
                href="tel:+918595361153"
              />

              <ContactInfo
                icon={<MapPin size={19} />}
                title="Location"
                value="New Delhi, India"
              />
            </div>

            {/* Availability */}
            <div className="mt-10 rounded-2xl border border-emerald-400/10 bg-emerald-400/[0.04] p-5">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
                </span>

                <span className="text-sm font-medium text-emerald-300">
                  Currently accepting new projects
                </span>
              </div>

              <p className="mt-3 text-xs leading-6 text-slate-500">
                We usually respond within 1 business day.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-xl sm:p-8 lg:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name + Email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Name" required>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="input-field"
                  />
                </FormField>

                <FormField label="Email" required>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="input-field"
                  />
                </FormField>
              </div>

              {/* Phone + Company */}
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Phone">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="input-field"
                  />
                </FormField>

                <FormField label="Company">
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company"
                    className="input-field"
                  />
                </FormField>
              </div>

              {/* Service + Budget */}
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Service" required>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="input-field appearance-none"
                  >
                    <option value="">Select a service</option>
                    <option value="Web Development">
                      Web Development
                    </option>
                    <option value="Mobile App Development">
                      Mobile App Development
                    </option>
                    <option value="Custom Software Development">
                      Custom Software Development
                    </option>
                    <option value="AI & Machine Learning">
                      AI & Machine Learning
                    </option>
                    <option value="Cloud Solutions">
                      Cloud Solutions
                    </option>
                    <option value="Cybersecurity">
                      Cybersecurity
                    </option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="IT Consulting">IT Consulting</option>
                  </select>
                </FormField>

                <FormField label="Project Budget">
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="input-field appearance-none"
                  >
                    <option value="">Select budget</option>
                    <option value="Under ₹1 Lakh">
                      Under ₹1 Lakh
                    </option>
                    <option value="₹1 Lakh - ₹5 Lakh">
                      ₹1 Lakh - ₹5 Lakh
                    </option>
                    <option value="₹5 Lakh - ₹10 Lakh">
                      ₹5 Lakh - ₹10 Lakh
                    </option>
                    <option value="₹10 Lakh+">₹10 Lakh+</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </FormField>
              </div>

              {/* Message */}
              <FormField label="Project Details" required>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project, goals, timeline, and requirements..."
                  required
                  rows={6}
                  className="input-field resize-none"
                />
              </FormField>

              {/* Status */}
              {status !== "idle" && (
                <div
                  className={`flex items-start gap-3 rounded-2xl border p-4 ${
                    status === "success"
                      ? "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300"
                      : "border-red-400/20 bg-red-400/[0.06] text-red-300"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0"
                    />
                  ) : (
                    <AlertCircle
                      size={20}
                      className="mt-0.5 shrink-0"
                    />
                  )}

                  <p className="text-sm leading-6">
                    {statusMessage}
                  </p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-blue-600/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Send Project Inquiry"}

                {!submitting && (
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                )}
              </button>

              <p className="text-center text-xs leading-5 text-slate-600">
                By submitting this form, you agree to be contacted regarding
                your project inquiry.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -----------------------------
   Form Field Component
------------------------------ */

function FormField({
  label,
  required = false,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-300">
        {label}

        {required && (
          <span className="ml-1 text-blue-400">*</span>
        )}
      </label>

      {children}
    </div>
  );
}

/* -----------------------------
   Contact Info Component
------------------------------ */

function ContactInfo({
  icon,
  title,
  value,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/10 bg-blue-500/[0.08] text-blue-300">
        {icon}
      </div>

      <div>
        <p className="text-xs text-slate-500">{title}</p>
        <p className="mt-1 text-sm font-medium text-slate-200">
          {value}x
        </p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        className="block rounded-2xl p-2 transition hover:bg-white/[0.03]"
      >
        {content}
      </a>
    );
  }

  return <div className="rounded-2xl p-2">{content}</div>;
}