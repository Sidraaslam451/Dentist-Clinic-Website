import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextBlock } from "next-sanity";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import {
  DOCTOR_QUERY,
  REVIEWS_QUERY,
  SERVICES_QUERY,
  SETTINGS_QUERY,
} from "@/sanity/lib/queries";
import BookingForm from "@/app/components/BookingForm";

type Settings = {
  clinicName?: string;
  phone?: string;
  whatsapp?: string;
  address?: string;
  timings?: string;
} | null;

type Service = {
  _id: string;
  title: string;
  slug: string;
  shortDescription?: string;
};

type Doctor = {
  name: string;
  degrees?: string;
  pmdcNumber?: string;
  experienceYears?: number;
  bio?: PortableTextBlock[];
  photo?: { asset?: { _ref: string } };
} | null;

type Review = {
  _id: string;
  patientName: string;
  text: string;
  rating?: number;
};

const options = { next: { revalidate: 60 } };

export default async function Home() {
  const [settings, services, doctor, reviews] = await Promise.all([
    client.fetch<Settings>(SETTINGS_QUERY, {}, options),
    client.fetch<Service[]>(SERVICES_QUERY, {}, options),
    client.fetch<Doctor>(DOCTOR_QUERY, {}, options),
    client.fetch<Review[]>(REVIEWS_QUERY, {}, options),
  ]);

  const clinicName = settings?.clinicName ?? "Clinic name";
  const whatsappNumber = settings?.whatsapp?.replace(/\D/g, "");

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-white px-6 py-4 md:px-10">
        <span className="text-2xl font-semibold text-brand">{clinicName}</span>
        <nav className="flex flex-wrap gap-6 text-base">
          <a href="#services">Services</a>
          <a href="#doctor">Our doctor</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          href="#contact"
          className="rounded-full bg-brand px-6 py-3 font-semibold text-white"
        >
          Book appointment
        </a>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
          Gentle dental care for the whole family
        </h1>
        <p className="mt-6 max-w-2xl text-xl text-muted">
          Modern treatments, honest advice and a calm clinic.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#contact"
            className="rounded-full bg-brand px-7 py-4 font-semibold text-white"
          >
            Book appointment
          </a>
          {settings?.phone && (
            <a
              href={`tel:${settings.phone}`}
              className="rounded-full border-2 border-brand px-7 py-3.5 font-semibold text-brand"
            >
              Call now
            </a>
          )}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-3xl font-semibold md:text-4xl">Our treatments</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service._id}
              href={`/services/${service.slug}`}
              className="rounded-2xl border border-line bg-white p-7"
            >
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-2 text-muted">{service.shortDescription}</p>
              <span className="mt-4 inline-block font-semibold text-brand">
                Learn more
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Doctor */}
      {doctor && (
        <section id="doctor" className="bg-white px-6 py-16">
          <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
            {doctor.photo && (
              <Image
                src={urlFor(doctor.photo).width(800).height(800).url()}
                alt={doctor.name}
                width={800}
                height={800}
                className="rounded-2xl"
              />
            )}
            <div>
              <h2 className="text-3xl font-semibold md:text-4xl">
                Meet {doctor.name}
              </h2>
              <p className="mt-2 text-muted">
                {[doctor.degrees, doctor.pmdcNumber && `PMDC ${doctor.pmdcNumber}`]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              {doctor.bio && (
                <div className="mt-4 space-y-3 text-lg leading-relaxed text-muted">
                  <PortableText value={doctor.bio} />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {reviews.length > 0 && (
        <section id="reviews" className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-3xl font-semibold md:text-4xl">
            What patients say
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {reviews.map((review) => (
              <figure
                key={review._id}
                className="rounded-2xl border border-line bg-white p-7"
              >
                <blockquote className="leading-relaxed">{review.text}</blockquote>
                <figcaption className="mt-4 text-sm text-muted">
                  {review.patientName}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Contact */}
      <section id="contact" className="bg-brand px-6 py-16 text-white">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-semibold md:text-4xl">Visit us</h2>
          <p className="mt-4 whitespace-pre-line leading-relaxed">
            {settings?.address}
          </p>
          <p className="mt-4 whitespace-pre-line leading-relaxed">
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

          <div className="mt-10 max-w-xl">
            <BookingForm treatments={services.map((service) => service.title)} />
          </div>
        </div>
      </section>

      <footer className="px-6 py-6 text-center text-sm text-muted">
        © {clinicName}
      </footer>
    </div>
  );
}