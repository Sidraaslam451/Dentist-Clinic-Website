import type { Metadata } from "next";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { SETTINGS_QUERY } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How this website handles the information you send through the appointment form.",
  alternates: { canonical: "/privacy" },
};

type Settings = {
  email?: string;
  phone?: string;
} | null;

export default async function PrivacyPage() {
  const settings = await client.fetch<Settings>(
    SETTINGS_QUERY,
    {},
    { next: { revalidate: 3600 } },
  );

  return (
    <main className="min-h-screen bg-paper text-fg">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/" className="text-accent">
          ← Back to home
        </Link>

        <h1 className="mt-6 text-4xl font-semibold">Privacy policy</h1>
        <p className="mt-2 text-sm text-muted">
          Last updated: 29 November 2026
        </p>

        <div className="mt-8 space-y-8 leading-relaxed text-muted">
          <section>
            <h2 className="text-xl font-semibold text-fg">What I collect</h2>
            <p className="mt-2">
              When you send an appointment request, I receive the details you
              type into the form: your name, phone or WhatsApp number, the
              treatment you are interested in, your preferred date and an
              optional message.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-fg">How it is used</h2>
            <p className="mt-2">
              Your details are used only to contact you about your appointment.
              They are sent to me by email. This website does not keep them in a
              database, and they are not sold or shared for marketing.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-fg">
              Services this website uses
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>An email service (Resend) delivers your request to me.</li>
              <li>
                A security check (Cloudflare Turnstile) on the form tells real
                visitors from automated bots. It may process technical
                information such as your IP address.
              </li>
              <li>
                A Google Maps map on the page loads from Google and is subject
                to Google&apos;s own privacy policy.
              </li>
              <li>
                Visitor statistics (Google Analytics) count visits, the pages
                people open and the kind of device used, so I can see how the
                website is working. This does not include the details you type
                into the appointment form.
              </li>
              <li>
                Your browser remembers your light or dark mode choice on your
                own device.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-fg">
              Calls and WhatsApp
            </h2>
            <p className="mt-2">
              If you contact me by phone or WhatsApp, those services handle your
              information under their own policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-fg">
              Please keep medical details out of the form
            </h2>
            <p className="mt-2">
              The form is only for booking. Please do not write detailed medical
              information in it. We can talk about your health in person.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-fg">Your choices</h2>
            <p className="mt-2">
              Your request stays in my email inbox. If you would like it
              deleted, or have any question about it, please contact me
              {settings?.email ? ` at ${settings.email}` : ""}
              {settings?.phone ? ` or on ${settings.phone}` : ""}.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-fg">Changes</h2>
            <p className="mt-2">
              If this website starts using other tools, this page will be
              updated.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
