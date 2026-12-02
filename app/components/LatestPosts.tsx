import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { LATEST_POSTS_QUERY } from "@/sanity/lib/queries";
import Reveal from "@/app/components/Reveal";

type Post = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  mainImage?: { asset?: { _ref: string } };
};

export default async function LatestPosts() {
  const posts = await client.fetch<Post[]>(
    LATEST_POSTS_QUERY,
    {},
    { next: { revalidate: 60 } }
  );

  if (posts.length === 0) return null;

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold md:text-4xl">
              Latest articles
            </h2>
            <Link href="/blog" className="font-semibold text-accent">
              All articles →
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post._id} delay={index * 80}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block h-full overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-1 hover:shadow-lg"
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
                  <h3 className="text-lg font-semibold">{post.title}</h3>
                  {post.excerpt && (
                    <p className="mt-2 text-muted">{post.excerpt}</p>
                  )}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}