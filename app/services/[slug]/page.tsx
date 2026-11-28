import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextBlock } from "next-sanity";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { SERVICE_QUERY, SERVICE_SLUGS_QUERY } from "@/sanity/lib/queries";

type Props = { params: Promise<{ slug: string }> };

type ServiceDetail = {
  title: string;
  shortDescription?: string;
  body?: PortableTextBlock[];
  image?: { asset?: { _ref: string } };
  videoUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
} | null;

const options = { next: { revalidate: 60 } };

export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: string }[]>(
    SERVICE_SLUGS_QUERY,
    {},
    options
  );
  return slugs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await client.fetch<ServiceDetail>(
    SERVICE_QUERY,
    { slug },
    options
  );
  if (!service) return {};
  return {
    title: service.seoTitle ?? service.title,
    description: service.seoDescription ?? service.shortDescription,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = await client.fetch<ServiceDetail>(
    SERVICE_QUERY,
    { slug },
    options
  );

  if (!service) notFound();

  return (
    <main className="min-h-screen bg-paper text-ink">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/#treatments" className="text-brand">
          ← All treatments
        </Link>

        <h1 className="mt-6 text-4xl font-semibold md:text-5xl">
          {service.title}
        </h1>

        {service.shortDescription && (
          <p className="mt-4 text-xl text-muted">{service.shortDescription}</p>
        )}

        {service.image && (
          <Image
            src={urlFor(service.image).width(1200).height(700).url()}
            alt={service.title}
            width={1200}
            height={700}
            className="mt-8 rounded-2xl"
          />
        )}

        {service.videoUrl && (
          <video
            src={service.videoUrl}
            controls
            playsInline
            preload="metadata"
            className="mt-8 w-full rounded-2xl"
          />
        )}

        {service.body && (
          <div className="mt-8 space-y-4 text-lg leading-relaxed text-muted">
            <PortableText value={service.body} />
          </div>
        )}

        <Link
          href="/#contact"
          className="mt-10 inline-block rounded-full bg-brand px-7 py-4 font-semibold text-white"
        >
          Book appointment
        </Link>
      </div>
    </main>
  );
}