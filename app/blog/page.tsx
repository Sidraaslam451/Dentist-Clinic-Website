import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { POSTS_QUERY } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Dental health articles by Dr. Bilal Siddiqui, written in plain language.",
  alternates: { canonical: "/blog" },
};

type Post = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  mainImage?: { asset?: { _ref: string } };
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

export default async function BlogPage() {
  const posts = await client.fetch<Post[]>(
    POSTS_QUERY,
    {},
    { next: { revalidate: 60 } }
  );

  return (
    <main className="min-h-screen bg-paper text-fg">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <Link href="/" className="text-accent">
          ← Back to home
        </Link>

        <h1 className="mt-6 text-4xl font-semibold md:text-5xl">Articles</h1>
        <p className="mt-3 max-w-xl text-lg text-muted">
          Dental health, explained in plain language.
        </p>

        {posts.length === 0 ? (
          <p className="mt-12 text-muted">
            No articles yet. Please check back soon.
          </p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post._id}
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-1 hover:shadow-lg"
              >
                {post.mainImage?.asset && (
                  <Image
                    src={urlFor(post.mainImage).width(800).height(500).url()}
                    alt={post.title}
                    width={800}
                    height={500}
                    className="aspect-16/10 w-full object-cover"
                  />
                )}
                <div className="p-6">
                  {post.publishedAt && (
                    <p className="text-sm text-muted">
                      {formatDate(post.publishedAt)}
                    </p>
                  )}
                  <h2 className="mt-1 text-xl font-semibold">{post.title}</h2>
                  {post.excerpt && (
                    <p className="mt-2 text-muted">{post.excerpt}</p>
                  )}
                  <span className="mt-4 inline-block font-semibold text-accent">
                    Read article →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}