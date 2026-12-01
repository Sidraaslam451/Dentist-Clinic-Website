export const SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  practiceName, address, mapLink, mapEmbedUrl, timings,
  phone, whatsapp, email, instagram, showTeam
}`;

export const SERVICES_QUERY = `*[_type == "service"] | order(order asc){
  _id, title, "slug": slug.current, shortDescription, image
}`;

export const MAIN_DOCTOR_QUERY = `*[_type == "doctor" && isMain == true][0]{
  name, degrees, pmdcNumber, experienceNote, bio, photo
}`;

export const TEAM_QUERY = `*[_type == "doctor" && isMain != true] | order(name asc){
  _id, name, degrees
}`;

export const GALLERY_QUERY = `*[_type == "galleryItem" && consent == true]
  | order(_createdAt desc)[0...6]{
  _id, title, beforeImage, afterImage, "treatment": treatment->title
}`;

export const SERVICE_SLUGS_QUERY = `*[_type == "service" && defined(slug.current)]{
  "slug": slug.current
}`;

export const SERVICE_QUERY = `*[_type == "service" && slug.current == $slug][0]{
  title, shortDescription, body, image, "videoUrl": video.asset->url,
  seoTitle, seoDescription
}`;
export const SERVICE_SITEMAP_QUERY = `*[_type == "service" && defined(slug.current)]{
  "slug": slug.current, _updatedAt
}`;
export const HOMEPAGE_QUERY = `*[_type == "homepage"][0]{
  heroSubheading,
  treatmentsIntro,
  trustItems,
  steps[]{title, text},
  faqs[]{question, answer}
}`;