"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { sendGAEvent } from "@next/third-parties/google";

type Status = "idle" | "sending" | "success" | "error";

declare global {
  interface Window {
    turnstile?: {
      render: (
        element: HTMLElement,
        options: {
          sitekey: string;
          theme?: "auto" | "light" | "dark";
          callback: (token: string) => void;
          "expired-callback": () => void;
          "error-callback": () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export default function BookingForm({ treatments }: { treatments: string[] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [token, setToken] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  function renderWidget() {
    if (!siteKey || !widgetRef.current || !window.turnstile || widgetId.current) {
      return;
    }
    widgetId.current = window.turnstile.render(widgetRef.current, {
      sitekey: siteKey,
      theme: "auto",
      callback: (value) => setToken(value),
      "expired-callback": () => setToken(""),
      "error-callback": () => setToken(""),
    });
  }

  useEffect(() => {
    return () => {
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
      }
      widgetId.current = null;
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    const data = {
      ...Object.fromEntries(new FormData(form)),
      turnstileToken: token,
    };

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      sendGAEvent("event", "generate_lead", { form: "booking" });
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      // Token sirf ek bar chalta hai, is liye har koshish ke baad naya lena hota hai
      setToken("");
      if (window.turnstile && widgetId.current) {
        window.turnstile.reset(widgetId.current);
      }
    }
  }

  const inputClass =
    "h-12 w-full rounded-lg border border-muted/50 bg-surface px-3 text-base text-fg";

  const needsCheck = Boolean(siteKey) && !token;

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-2xl bg-surface p-6 text-fg md:p-8"
    >
      {siteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={renderWidget}
        />
      )}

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

      {/* Cloudflare Turnstile ka widget */}
      <div ref={widgetRef} className="min-h-16.25" />

      <button
        type="submit"
        disabled={status === "sending" || needsCheck}
        className="h-12 rounded-full bg-brand font-semibold text-white disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Request appointment"}
      </button>

      <p aria-live="polite" className="text-sm">
        {status === "success" &&
          "Thank you! We have received your request and will contact you soon."}
        {status === "error" &&
          "Something went wrong. Please try again, or call or WhatsApp us instead."}
      </p>
    </form>
  );
}