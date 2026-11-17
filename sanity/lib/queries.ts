export const SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  clinicName, phone, whatsapp, address, timings
}`;

export const SERVICES_QUERY = `*[_type == "service"] | order(order asc){
  _id, title, "slug": slug.current, shortDescription
}`;

export const DOCTOR_QUERY = `*[_type == "doctor"][0]{
  name, degrees, pmdcNumber, experienceYears, bio, photo
}`;

export const REVIEWS_QUERY = `*[_type == "review" && featured == true][0...3]{
  _id, patientName, text, rating
}`;

export const SERVICE_SLUGS_QUERY = `*[_type == "service" && defined(slug.current)]{
  "slug": slug.current
}`;

export const SERVICE_QUERY = `*[_type == "service" && slug.current == $slug][0]{
  title, shortDescription, body, image, priceFrom, seoTitle, seoDescription
}`;