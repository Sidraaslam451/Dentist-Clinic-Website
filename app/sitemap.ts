import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { SERVICE_SITEMAP_QUERY } from "@/sanity/lib/queries";
import { SITE_URL } from "@/app/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const services = await client.fetch<{ slug: string; _updatedAt: string }[]>(
    SERVICE_SITEMAP_QUERY,
    {},
    { next: { revalidate: 3600 } }
  );

  return [
    { url: SITE_URL, lastModified: new Date() },
    ...services.map((service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified: new Date(service._updatedAt),
    })),
  ];
}