"use client";

import { FormEvent, useState } from "react";
import { businessUnits } from "@/lib/data/units";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm({ defaultUnit = "" }: { defaultUnit?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-sm border border-gold/30 bg-paper-soft p-8 text-center"
      >
        <p className="font-display text-xl text-charcoal">Message sent</p>
        <p className="mt-2 text-sm text-mist">
          Thank you for reaching out. Our team will respond within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-charcoal">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="mt-2 w-full rounded-sm border border-ink/15 bg-paper px-4 py-3 text-sm text-charcoal outline-none focus:border-gold focus:ring-1 focus:ring-gold"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-charcoal">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-2 w-full rounded-sm border border-ink/15 bg-paper px-4 py-3 text-sm text-charcoal outline-none focus:border-gold focus:ring-1 focus:ring-gold"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="text-sm font-medium text-charcoal">
            Company / organization
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className="mt-2 w-full rounded-sm border border-ink/15 bg-paper px-4 py-3 text-sm text-charcoal outline-none focus:border-gold focus:ring-1 focus:ring-gold"
          />
        </div>
        <div>
          <label htmlFor="unit" className="text-sm font-medium text-charcoal">
            Which unit is this about?
          </label>
          <select
            id="unit"
            name="unit"
            className="mt-2 w-full rounded-sm border border-ink/15 bg-paper px-4 py-3 text-sm text-charcoal outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            defaultValue={defaultUnit}
          >
            <option value="">General inquiry</option>
            {businessUnits.map((unit) => (
              <option key={unit.slug} value={unit.name}>
                {unit.name}
              </option>
            ))}
            <option value="Partnership / Investment">Partnership / Investment</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-charcoal">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-2 w-full rounded-sm border border-ink/15 bg-paper px-4 py-3 text-sm text-charcoal outline-none focus:border-gold focus:ring-1 focus:ring-gold"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          Something went wrong sending your message. Please try again, or reach us directly by
          phone or WhatsApp.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center rounded-sm bg-ink px-7 py-3 text-sm font-medium text-paper transition-colors hover:bg-charcoal disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
