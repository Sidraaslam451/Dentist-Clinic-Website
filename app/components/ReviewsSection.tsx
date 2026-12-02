import { client } from "@/sanity/lib/client";
import { REVIEWS_QUERY } from "@/sanity/lib/queries";
import Reveal from "@/app/components/Reveal";

type Review = {
  _id: string;
  patientName: string;
  text: string;
  treatment?: string;
};

export default async function ReviewsSection() {
  const reviews = await client.fetch<Review[]>(
    REVIEWS_QUERY,
    {},
    { next: { revalidate: 60 } }
  );

  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="text-3xl font-semibold md:text-4xl">
            What patients say
          </h2>
          <p className="mt-3 text-sm text-muted">
            Shared with each patient&apos;s written permission.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={review._id} delay={index * 80}>
              <figure className="h-full rounded-2xl border border-line bg-surface p-7">
                <blockquote className="leading-relaxed">
                  {review.text}
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted">
                  {review.patientName}
                  {review.treatment && ` · ${review.treatment}`}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}