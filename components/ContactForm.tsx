"use client";

import { useState } from "react";

const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

type ContactFormState = {
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  subject: string;
  message: string;
};

const initialState: ContactFormState = {
  fullName: "",
  emailAddress: "",
  phoneNumber: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [formState, setFormState] = useState<ContactFormState>(initialState);

  function handleChange(field: keyof ContactFormState, value: string) {
    setFormState((currentState) => ({
      ...currentState,
      [field]: value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const lines = [
      "Hello Cric Store, I need help with:",
      "",
      `Full Name: ${formState.fullName}`,
      `Email Address: ${formState.emailAddress}`,
      `Phone Number: ${formState.phoneNumber || "Not provided"}`,
      `Subject: ${formState.subject}`,
      "",
      formState.message,
    ];

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl border border-ink/10 bg-white p-6 shadow-premium sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Full Name
          <input
            value={formState.fullName}
            onChange={(event) => handleChange("fullName", event.target.value)}
            required
            autoComplete="name"
            className="h-12 rounded-2xl border border-ink/10 bg-court px-4 text-base text-ink outline-none transition placeholder:text-graphite/50 focus:border-ink focus:ring-4 focus:ring-ink/10"
            placeholder="Your full name"
            type="text"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Email Address
          <input
            value={formState.emailAddress}
            onChange={(event) => handleChange("emailAddress", event.target.value)}
            required
            autoComplete="email"
            className="h-12 rounded-2xl border border-ink/10 bg-court px-4 text-base text-ink outline-none transition placeholder:text-graphite/50 focus:border-ink focus:ring-4 focus:ring-ink/10"
            placeholder="you@example.com"
            type="email"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Phone Number <span className="text-graphite/60">Optional</span>
          <input
            value={formState.phoneNumber}
            onChange={(event) => handleChange("phoneNumber", event.target.value)}
            autoComplete="tel"
            className="h-12 rounded-2xl border border-ink/10 bg-court px-4 text-base text-ink outline-none transition placeholder:text-graphite/50 focus:border-ink focus:ring-4 focus:ring-ink/10"
            placeholder="+91..."
            type="tel"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Subject
          <input
            value={formState.subject}
            onChange={(event) => handleChange("subject", event.target.value)}
            required
            className="h-12 rounded-2xl border border-ink/10 bg-court px-4 text-base text-ink outline-none transition placeholder:text-graphite/50 focus:border-ink focus:ring-4 focus:ring-ink/10"
            placeholder="Sizing, products, or bulk orders"
            type="text"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-semibold text-ink">
        Message
        <textarea
          value={formState.message}
          onChange={(event) => handleChange("message", event.target.value)}
          required
          rows={6}
          className="rounded-2xl border border-ink/10 bg-court px-4 py-3 text-base text-ink outline-none transition placeholder:text-graphite/50 focus:border-ink focus:ring-4 focus:ring-ink/10"
          placeholder="Write your message here..."
        />
      </label>

      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-sm font-black text-white shadow-premium transition hover:-translate-y-0.5 hover:bg-graphite"
      >
        Continue on WhatsApp
      </button>
    </form>
  );
}
