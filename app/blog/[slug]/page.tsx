import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "next-sanity";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { POST_QUERY, POST_SLUGS_QUERY } from "@/sanity/lib/queries";
import { SITE_URL } from "@/app/lib/site";

type Props = { params: Promise<{ slug: string }> };

type PostDetail = {
  title: string;
  excerpt?: string;
  body?: PortableTextBlock[];
  publishedAt?: string;
  _updatedAt?: string;
  mainImage?: { asset?: { _ref: string } };
  seoTitle?: string;
  seoDescription?: string;
} | null;

const options = { next: { revalidate: 60 } };

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="mt-8 text-2xl font-semibold text-fg">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-6 text-xl font-semibold text-fg">{children}</h3>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc space-y-2 pl-6">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal space-y-2 pl-6">{children}</ol>
    ),
  },
};

function formatDate(value?: string) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Karachi",
  });
}

export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: string }[]>(
    POST_SLUGS_QUERY,
    {},
    options
  );
  return slugs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await client.fetch<PostDetail>(POST_QUERY, { slug }, options);
  if (!post) return {};

  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await client.fetch<PostDetail>(POST_QUERY, { slug }, options);

  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt,
    author: { "@type": "Person", name: "Dr. Bilal Siddiqui" },
    mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
    image: post.mainImage?.asset
      ? urlFor(post.mainImage).width(1200).height(630).url()
      : undefined,
  };

  return (
    <main className="min-h-screen bg-paper text-fg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <article className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/blog" className="text-accent">
          ← All articles
        </Link>

        <h1 className="mt-6 text-4xl font-semibold md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-3 text-sm text-muted">
          By Dr. Bilal Siddiqui
          {post.publishedAt && ` · ${formatDate(post.publishedAt)}`}
        </p>

        {post.mainImage?.asset && (
          <Image
            src={urlFor(post.mainImage).width(1200).height(700).url()}
            alt={post.title}
            width={1200}
            height={700}
            className="mt-8 rounded-2xl"
          />
        )}

        {post.body && (
          <div className="mt-8 space-y-4 text-lg leading-relaxed text-muted">
            <PortableText value={post.body} components={components} />
          </div>
        )}

        <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
          This article is general information, not a substitute for a dental
          checkup. For advice about your own teeth, please book an appointment.
        </p>

        <Link
          href="/#contact"
          className="mt-6 inline-block rounded-full bg-brand px-7 py-4 font-semibold text-white"
        >
          Book appointment
        </Link>
      </article>
    </main>
  );
}