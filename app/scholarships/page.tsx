import Image from "next/image";
import Link from "next/link";

const scholarshipImages = [
  "/images/scholarships/scholarship1.jpg",
  "/images/scholarships/scholarship2.jpg",
];

export const metadata = { title: "Scholarships & Financial Aid | Imam Institute", description: "Learn about scholarship and financial aid opportunities at Imam Institute." };

export default function ScholarshipsPage() {
  return (
    <section className="bg-off-white">
      <div className="mx-auto max-w-5xl px-6 py-24 md:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-crimson">Support for students</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.03em] text-navy text-display">Scholarships & Financial Aid</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-ink-muted">We believe financial circumstances should not prevent a motivated student from pursuing a career in healthcare.</p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {scholarshipImages.map((src, index) => (
            <div key={src} className="overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-border">
              <div className="relative aspect-[4/3]">
                <Image
                  src={src}
                  alt={`Imam Institute scholarship image ${index + 1}`}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="rounded-[1.75rem] bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-navy">Merit opportunities</h2>
            <p className="mt-4 text-sm leading-7 text-ink-muted">High-performing students may be considered for merit-based support. Details and eligibility are shared through the admissions office.</p>
          </article>
          <article className="rounded-[1.75rem] bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-navy">Need-based support</h2>
            <p className="mt-4 text-sm leading-7 text-ink-muted">Students who need financial assistance can discuss available options with our team during the admissions process.</p>
          </article>
        </div>

        <Link href="/contact" className="mt-8 inline-flex rounded-sm bg-crimson px-6 py-3 text-sm font-semibold text-white transition hover:bg-crimson-dark">Contact admissions</Link>
      </div>
    </section>
  );
}
