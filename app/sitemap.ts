import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import {
  POST_SITEMAP_QUERY,
  SERVICE_SITEMAP_QUERY,
} from "@/sanity/lib/queries";
import { SITE_URL } from "@/app/lib/site";

type Entry = { slug: string; _updatedAt: string };

const options = { next: { revalidate: 3600 } };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, posts] = await Promise.all([
    client.fetch<Entry[]>(SERVICE_SITEMAP_QUERY, {}, options),
    client.fetch<Entry[]>(POST_SITEMAP_QUERY, {}, options),
  ]);

  return [
    { url: SITE_URL, lastModified: new Date() },
    { url: `${SITE_URL}/blog`, lastModified: new Date() },
    { url: `${SITE_URL}/privacy`, lastModified: new Date() },
    ...services.map((service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified: new Date(service._updatedAt),
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post._updatedAt),
    })),
  ];
}