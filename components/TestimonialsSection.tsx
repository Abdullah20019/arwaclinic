import AnimatedInView from "@/components/ui/AnimatedInView";
import SectionHeading from "@/components/ui/SectionHeading";
import { reviews, clinicInfo } from "@/lib/site-data";

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      className={`h-4 w-4 ${filled ? "text-yellow-400" : "text-gray-300"}`}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon key={star} filled={star <= count} />
      ))}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-clinic-gradient py-16 sm:py-20">
      <div className="container-shell">
        <AnimatedInView>
          <SectionHeading
            eyebrow="Testimonials"
            title="What Patients Say"
            description="Real reviews from our valued patients on Google. Experience the quality care that makes Arwa Dental Surgery a trusted choice in Islamabad."
            centered
          />
        </AnimatedInView>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <AnimatedInView key={review.author} delay={(index % 3) * 0.08}>
              <article className="h-full rounded-2xl border border-clinic-silver/45 bg-white p-5 shadow-card transition hover:shadow-lg">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-sm font-semibold text-clinic-ink">
                    {review.author}
                  </h3>
                  <span className="flex items-center gap-1 rounded-full bg-clinic-sky px-3 py-1 text-xs font-semibold text-clinic-ocean">
                    <GoogleIcon />
                    {review.source}
                  </span>
                </div>
                <div className="mt-3">
                  <Stars count={review.rating} />
                </div>
                <p className="mt-3 text-sm leading-7 text-clinic-slate">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="mt-4 text-xs uppercase tracking-[0.12em] text-clinic-slate">
                  {review.dateLabel}
                </p>
              </article>
            </AnimatedInView>
          ))}
        </div>

        <AnimatedInView delay={0.3}>
          <div className="mt-10 flex justify-center">
            <a
              href={clinicInfo.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-clinic-ocean shadow-card transition hover:-translate-y-0.5 hover:shadow-lg border border-clinic-silver/45"
            >
              <GoogleIcon />
              Check more reviews on Google
            </a>
          </div>
        </AnimatedInView>
      </div>
    </section>
  );
}
