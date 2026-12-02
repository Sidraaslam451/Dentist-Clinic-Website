import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextBlock } from "next-sanity";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import {
  GALLERY_QUERY,
  HOMEPAGE_QUERY,
  MAIN_DOCTOR_QUERY,
  SERVICES_QUERY,
  SETTINGS_QUERY,
  TEAM_QUERY,
} from "@/sanity/lib/queries";
import BookingForm from "@/app/components/BookingForm";
import MobileBar from "@/app/components/MobileBar";
import Reveal from "@/app/components/Reveal";
import type { Metadata } from "next";
import JsonLd from "@/app/components/JsonLd";
import { SITE_URL } from "@/app/lib/site";
import ThemeToggle from "@/app/components/ThemeToggle";
import ReviewsSection from "@/app/components/ReviewsSection";
import LatestPosts from "@/app/components/LatestPosts";

type SanityImage = { asset?: { _ref: string } };

type Settings = {
  practiceName?: string;
  address?: string;
  mapLink?: string;
  mapEmbedUrl?: string;
  timings?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  instagram?: string;
  showTeam?: boolean;
} | null;

type Service = {
  _id: string;
  title: string;
  slug: string;
  shortDescription?: string;
  image?: SanityImage;
};

type Doctor = {
  name: string;
  degrees?: string;
  pmdcNumber?: string;
  experienceNote?: string;
  bio?: PortableTextBlock[];
  photo?: SanityImage;
} | null;

type TeamMember = { _id: string; name: string; degrees?: string };

type GalleryItem = {
  _id: string;
  title: string;
  treatment?: string;
  beforeImage?: SanityImage;
  afterImage?: SanityImage;
};

type Step = { title: string; text: string };
type Faq = { question: string; answer: string };

type HomepageContent = {
  heroSubheading?: string;
  treatmentsIntro?: string;
  trustItems?: string[];
  steps?: { title?: string; text?: string }[];
  faqs?: { question?: string; answer?: string }[];
} | null;

const options = { next: { revalidate: 60 } };

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const DOCTOR_NAME = "Dr. Bilal Siddiqui";

// Ye purana matan hai. Jab tak dashboard (Homepage Text) khali ho, yahi dikhta hai.
const defaultHeroText =
  "Calm, careful dental care for families and teenagers in North Nazimabad, Karachi.";

const defaultTreatmentsIntro =
  "Straightforward dental care, explained clearly.";

const defaultTrustItems = [
  "BDS, RDS",
  "Checkups supported by digital X-ray",
  "No consultation fee for a complete checkup",
  "Care for families and teenagers",
];

const defaultSteps: Step[] = [
  {
    title: "Book a visit",
    text: "Send a request here, or call or WhatsApp. We will confirm a time that suits you.",
  },
  {
    title: "Checkup and X-ray",
    text: "A full checkup, with digital X-ray where it is needed.",
  },
  {
    title: "A clear plan",
    text: "I explain what I find and your options in plain language, and you decide.",
  },
];

const defaultFaqs: Faq[] = [
  {
    question: "Is there a fee for the first checkup?",
    answer: "There is no consultation fee for a complete dental checkup.",
  },
  {
    question: "Which treatments do you offer?",
    answer:
      "Complete dental checkups, scaling and polishing, teeth whitening, fillings and extractions. If you need something beyond this, I will tell you honestly and guide you to the right specialist.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "Please send a request or call before you come, so that we can keep a time ready for you.",
  },
];

export default async function Home() {
  const [settings, services, doctor, team, gallery, homepage] =
    await Promise.all([
      client.fetch<Settings>(SETTINGS_QUERY, {}, options),
      client.fetch<Service[]>(SERVICES_QUERY, {}, options),
      client.fetch<Doctor>(MAIN_DOCTOR_QUERY, {}, options),
      client.fetch<TeamMember[]>(TEAM_QUERY, {}, options),
      client.fetch<GalleryItem[]>(GALLERY_QUERY, {}, options),
      client.fetch<HomepageContent>(HOMEPAGE_QUERY, {}, options),
    ]);

  const name = doctor?.name ?? DOCTOR_NAME;
  const degrees = doctor?.degrees ?? "BDS, RDS";
  const whatsappNumber = settings?.whatsapp?.replace(/\D/g, "");
  const portrait = doctor?.photo?.asset
    ? urlFor(doctor.photo).width(900).height(1125).url()
    : null;

  // Dashboard ka matan, aur khali ho to purana matan
  const heroText = homepage?.heroSubheading?.trim() || defaultHeroText;
  const treatmentsIntro =
    homepage?.treatmentsIntro?.trim() || defaultTreatmentsIntro;

  const editableTrust = (homepage?.trustItems ?? []).filter(
    (item) => item && item.trim(),
  );
  const trustItems =
    editableTrust.length > 0 ? editableTrust : defaultTrustItems;

  const editableSteps = (homepage?.steps ?? []).filter((step): step is Step =>
    Boolean(step?.title && step?.text),
  );
  const steps = editableSteps.length > 0 ? editableSteps : defaultSteps;

  const editableFaqs = (homepage?.faqs ?? []).filter((faq): faq is Faq =>
    Boolean(faq?.question && faq?.answer),
  );
  const faqs = editableFaqs.length > 0 ? editableFaqs : defaultFaqs;

  return (
    <div className="min-h-screen bg-paper pb-20 text-fg md:pb-0">
      <JsonLd
        name={name}
        siteUrl={SITE_URL}
        practiceName={settings?.practiceName}
        address={settings?.address}
        whatsapp={settings?.whatsapp}
        mapLink={settings?.mapLink}
        instagram={settings?.instagram}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
          <a href="#top" className="text-lg font-semibold text-accent">
            {name}
          </a>
          <nav className="hidden gap-8 text-sm md:flex">
            <a href="#about">About</a>
            <a href="#treatments">Treatments</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href="#contact"
              className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Book appointment
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden bg-ink text-white">
        <div className="relative mx-auto flex min-h-[85vh] max-w-5xl items-end md:grid md:min-h-0 md:grid-cols-2 md:items-center md:gap-12">
          {/* Video: phone par poori screen, bade screen par vertical frame */}
          <div
            className="absolute inset-0 bg-cover bg-center md:static md:order-2 md:my-12 md:aspect-9/16 md:w-72 md:max-w-full md:justify-self-center md:overflow-hidden md:rounded-3xl"
            style={{ backgroundImage: "url(/hero/hero-poster.jpg)" }}
          >
            <video
              className="h-full w-full object-cover object-[50%_30%] motion-reduce:hidden"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/hero/hero-poster.jpg"
            >
              <source src="/hero/Home.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Phone par text padhne ke liye gehra parda */}
          <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/50 to-ink/20 md:hidden" />

          <div className="relative w-full px-6 pb-16 pt-32 md:py-24">
            <p className="hero-in text-sm uppercase tracking-widest text-white/80">
              Dentist · {degrees}
            </p>
            <h1
              className="hero-in mt-3 text-5xl font-semibold leading-tight md:text-6xl"
              style={{ animationDelay: "120ms" }}
            >
              {name}
            </h1>
            <p
              className="hero-in mt-5 max-w-xl text-lg text-white/90 md:text-xl"
              style={{ animationDelay: "240ms" }}
            >
              {heroText}
            </p>
            <div
              className="hero-in mt-8 flex flex-wrap gap-4"
              style={{ animationDelay: "360ms" }}
            >
              <a
                href="#contact"
                className="rounded-full bg-white px-7 py-4 font-semibold text-brand transition hover:opacity-90"
              >
                Book appointment
              </a>
              {settings?.phone && (
                <a
                  href={`tel:${settings.phone}`}
                  className="rounded-full border-2 border-white px-7 py-3.5 font-semibold transition hover:bg-white/10"
                >
                  Call now
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-line bg-brand-soft px-6 py-5">
        <ul className="mx-auto grid max-w-5xl gap-3 text-center text-sm font-medium text-fg sm:grid-cols-2 md:grid-cols-4">
          {trustItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
          <Reveal>
            {portrait && (
              <Image
                src={portrait}
                alt={name}
                width={900}
                height={1125}
                className="aspect-4/5 w-full rounded-2xl object-cover"
              />
            )}
          </Reveal>
          <Reveal delay={120}>
            <h2 className="text-3xl font-semibold md:text-4xl">Meet {name}</h2>
            <p className="mt-3 text-muted">
              {[
                degrees,
                doctor?.experienceNote ?? "1 year of clinical practice",
                doctor?.pmdcNumber && `PMDC ${doctor.pmdcNumber}`,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
            <div className="mt-5 space-y-3 text-lg leading-relaxed text-muted">
              {doctor?.bio ? (
                <PortableText value={doctor.bio} />
              ) : (
                <p>
                  I explain what I find, talk through your options in plain
                  language, and guide you to a specialist when a treatment is
                  beyond my current scope.
                </p>
              )}
            </div>
            {settings?.practiceName && (
              <p className="mt-5 text-sm text-muted">
                I currently practise at {settings.practiceName}.
              </p>
            )}
          </Reveal>
        </div>
      </section>

      {/* Treatments */}
      <section id="treatments" className="bg-surface px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-3xl font-semibold md:text-4xl">Treatments</h2>
            <p className="mt-3 max-w-xl text-lg text-muted">
              {treatmentsIntro}
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service._id} delay={index * 80}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-line bg-paper transition hover:-translate-y-1 hover:shadow-lg"
                >
                  {service.image?.asset && (
                    <div className="overflow-hidden">
                      <Image
                        src={urlFor(service.image).width(800).height(500).url()}
                        alt={service.title}
                        width={800}
                        height={500}
                        className="aspect-16/10 w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                    <p className="mt-2 text-muted">
                      {service.shortDescription}
                    </p>
                    <span className="mt-4 inline-block font-semibold text-accent">
                      Learn more →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* First visit */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Your first visit
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 100}>
                <div className="h-full rounded-2xl border border-line bg-surface p-7">
                  <span className="text-sm font-semibold text-accent">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Before / after */}
      {gallery.length > 0 && (
        <section id="gallery" className="bg-surface px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <h2 className="text-3xl font-semibold md:text-4xl">
                Before and after
              </h2>
              <p className="mt-3 text-sm text-muted">
                Shared with the patient&apos;s consent. Results vary from person
                to person.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {gallery.map((item) => (
                <Reveal key={item._id}>
                  <div className="grid grid-cols-2 gap-2">
                    {item.beforeImage?.asset && (
                      <figure>
                        <Image
                          src={urlFor(item.beforeImage)
                            .width(600)
                            .height(600)
                            .url()}
                          alt={`${item.title} before`}
                          width={600}
                          height={600}
                          className="aspect-square w-full rounded-xl object-cover"
                        />
                        <figcaption className="mt-1 text-center text-xs text-muted">
                          Before
                        </figcaption>
                      </figure>
                    )}
                    {item.afterImage?.asset && (
                      <figure>
                        <Image
                          src={urlFor(item.afterImage)
                            .width(600)
                            .height(600)
                            .url()}
                          alt={`${item.title} after`}
                          width={600}
                          height={600}
                          className="aspect-square w-full rounded-xl object-cover"
                        />
                        <figcaption className="mt-1 text-center text-xs text-muted">
                          After
                        </figcaption>
                      </figure>
                    )}
                  </div>
                  <p className="mt-3 text-center text-sm font-medium">
                    {item.treatment ?? item.title}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Clinic team */}
      {settings?.showTeam && team.length > 0 && (
        <section className="px-6 py-16">
          <Reveal className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-semibold">
              The team at {settings.practiceName ?? "the clinic"}
            </h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {team.map((member) => (
                <li
                  key={member._id}
                  className="rounded-full border border-line bg-surface px-5 py-2 text-sm"
                >
                  {member.name}
                  {member.degrees && (
                    <span className="text-muted"> · {member.degrees}</span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}

      <ReviewsSection />

      {/* FAQ */}
      <section className="bg-surface px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Common questions
            </h2>
          </Reveal>
          <div className="mt-8 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-xl border border-line bg-paper p-5"
              >
                <summary className="cursor-pointer font-semibold">
                  {faq.question}
                </summary>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <LatestPosts />
      {/* Contact */}
      <section id="contact" className="bg-ink px-6 py-20 text-white">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Book an appointment
            </h2>
            {settings?.practiceName && (
              <p className="mt-4 text-lg font-medium">
                {settings.practiceName}
              </p>
            )}
            <p className="mt-2 whitespace-pre-line leading-relaxed text-white/90">
              {settings?.address}
            </p>
            <p className="mt-4 whitespace-pre-line leading-relaxed text-white/90">
              {settings?.timings}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              {settings?.phone && (
                <a
                  href={`tel:${settings.phone}`}
                  className="rounded-full bg-white px-6 py-3 font-semibold text-brand"
                >
                  Call {settings.phone}
                </a>
              )}
              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  className="rounded-full border-2 border-white px-6 py-2.5 font-semibold"
                >
                  WhatsApp
                </a>
              )}
            </div>
            {settings?.mapEmbedUrl ? (
              <iframe
                src={settings.mapEmbedUrl}
                title="Clinic location on Google Maps"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="mt-8 h-64 w-full rounded-2xl border-0"
              />
            ) : (
              settings?.mapLink && (
                <a
                  href={settings.mapLink}
                  className="mt-8 inline-block underline"
                >
                  Open in Google Maps
                </a>
              )
            )}
          </div>
          <BookingForm treatments={services.map((service) => service.title)} />
        </div>
      </section>

      <footer className="px-6 py-8 text-center text-sm text-muted">
        <p>© {name}</p>
        <p className="mt-1">
          <Link href="/privacy" className="underline">
            Privacy policy
          </Link>
        </p>
        <p className="mt-1">
          <Link href="/blog" className="underline">
            Articles
          </Link>
        </p>
        {settings?.instagram && (
          <a href={settings.instagram} className="mt-1 inline-block underline">
            Instagram
          </a>
        )}
      </footer>

      <MobileBar phone={settings?.phone} whatsapp={settings?.whatsapp} />
    </div>
  );
}
