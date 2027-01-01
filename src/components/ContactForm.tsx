"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/site";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialService ? [initialService] : []
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[24px] border border-gold/40 bg-obsidian p-8 text-center md:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-6 text-2xl font-medium tracking-[-0.02em] text-ivory md:text-3xl">
          Inquiry Received
        </h2>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-[1.75] text-silver">
          Thank you, {name}. Your brief has been prepared inside this frontend
          demo. Connect this form to your preferred email API, CRM, or WhatsApp
          webhook to receive live submissions.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setCompany("");
            setMessage("");
            setSelectedServices([]);
          }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-[10.5px] font-medium tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-[24px] border border-[rgba(198,163,106,0.20)] bg-obsidian p-7 md:p-10"
    >
      {/* Service Selector */}
      <div>
        <label className="block text-[10.5px] font-medium tracking-[0.24em] text-gold uppercase">
          Services of Interest
        </label>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {SERVICES.map((service) => {
            const active = selectedServices.includes(service.title);
            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => toggleService(service.title)}
                className={`rounded-full border px-4 py-2 text-[11px] transition-all duration-200 ${
                  active
                    ? "border-gold bg-gold/15 text-gold-light"
                    : "border-white/12 bg-void/50 text-silver hover:border-white/30 hover:text-ivory"
                }`}
              >
                {service.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contact Inputs */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="block text-[10.5px] font-medium tracking-[0.22em] text-silver uppercase"
          >
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-2.5 w-full rounded-xl border border-white/12 bg-void/70 px-4 py-3.5 text-sm text-ivory placeholder:text-ash transition-colors focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-[10.5px] font-medium tracking-[0.22em] text-silver uppercase"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-2.5 w-full rounded-xl border border-white/12 bg-void/70 px-4 py-3.5 text-sm text-ivory placeholder:text-ash transition-colors focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="company"
          className="block text-[10.5px] font-medium tracking-[0.22em] text-silver uppercase"
        >
          Company / Brand
        </label>
        <input
          id="company"
          name="company"
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Business or organization name"
          className="mt-2.5 w-full rounded-xl border border-white/12 bg-void/70 px-4 py-3.5 text-sm text-ivory placeholder:text-ash transition-colors focus:border-gold focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-[10.5px] font-medium tracking-[0.22em] text-silver uppercase"
        >
          Project Vision &amp; Goals *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about what you're building, your timeline, and how we can help..."
          className="mt-2.5 w-full resize-none rounded-xl border border-white/12 bg-void/70 px-4 py-3.5 text-sm leading-[1.65] text-ivory placeholder:text-ash transition-colors focus:border-gold focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold px-7 py-4 text-[11px] font-semibold tracking-[0.22em] text-void uppercase transition-all duration-300 hover:bg-gold-light hover:shadow-[0_0_28px_rgba(198,163,106,0.3)] sm:w-auto"
      >
        <span>Start Your Project</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </form>
  );
}
