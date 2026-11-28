type Props = {
  name: string;
  siteUrl: string;
  practiceName?: string;
  address?: string;
  whatsapp?: string;
  mapLink?: string;
  instagram?: string;
};

export default function JsonLd({
  name,
  siteUrl,
  practiceName,
  address,
  whatsapp,
  mapLink,
  instagram,
}: Props) {
  const digits = whatsapp?.replace(/\D/g, "");
  const telephone = digits ? `+${digits}` : undefined;

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle: "Dentist",
    url: siteUrl,
    telephone,
    sameAs: instagram ? [instagram] : undefined,
    worksFor: practiceName
      ? {
          "@type": "Dentist",
          name: practiceName,
          telephone,
          hasMap: mapLink,
          address: {
            "@type": "PostalAddress",
            streetAddress: address?.replace(/\s*\n\s*/g, ", "),
            addressLocality: "Karachi",
            addressCountry: "PK",
          },
        }
      : undefined,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}