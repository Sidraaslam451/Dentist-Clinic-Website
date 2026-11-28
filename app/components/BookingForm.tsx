"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export default function BookingForm({ treatments }: { treatments: string[] }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch("/api/booking", {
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

  const inputClass =
    "h-12 w-full rounded-lg border border-muted/50 bg-surface px-3 text-base text-fg";

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-2xl bg-surface p-6 text-fg md:p-8"
    >
      <h3 className="text-2xl font-semibold">Request an appointment</h3>

      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Full name
        <input name="name" type="text" required minLength={2} className={inputClass} />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Phone / WhatsApp
        <input name="phone" type="tel" required className={inputClass} />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Treatment
        <select name="treatment" className={inputClass} defaultValue="">
          <option value="">Not sure / checkup</option>
          {treatments.map((title) => (
            <option key={title} value={title}>
              {title}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Preferred date
        <input name="date" type="date" className={inputClass} />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Message (optional)
        <textarea
          name="message"
          rows={3}
          maxLength={500}
          className="w-full rounded-lg border border-muted/50 bg-surface p-3 text-base text-fg"
        />
      </label>

      {/* Honeypot: insaan ko nazar nahi aata */}
      <input
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px]"
      />

      <button
        type="submit"
        disabled={status === "sending"}
        className="h-12 rounded-full bg-brand font-semibold text-white disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Request appointment"}
      </button>

      <p aria-live="polite" className="text-sm">
        {status === "success" &&
          "Thank you! We have received your request and will contact you soon."}
        {status === "error" &&
          "Something went wrong. Please call or WhatsApp us instead."}
      </p>
    </form>
  );
}