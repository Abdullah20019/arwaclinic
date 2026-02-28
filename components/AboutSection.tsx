import Image from "next/image";
import AnimatedInView from "@/components/ui/AnimatedInView";
import SectionHeading from "@/components/ui/SectionHeading";
import { clinicInfo } from "@/lib/site-data";

const highlights = [
  "Patient-focused consultations and clear treatment planning",
  "Modern diagnostics with digital x-ray support",
  "Comfort-driven care in a clean, welcoming clinic",
  "Wide treatment range from preventive to aesthetic dentistry",
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-clinic-gradient py-16 sm:py-20">
      <div className="container-shell grid items-center gap-8 lg:grid-cols-2">
        <AnimatedInView>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Professional Dental Care Built On Trust"
            description="We combine modern techniques, attentive communication, and reliable follow-up so you can make informed treatment decisions with confidence."
          />
          <ul className="mt-6 space-y-3">
            {highlights.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-clinic-silver/45 bg-white/90 px-4 py-3 text-sm text-clinic-slate shadow-card"
              >
                {item}
              </li>
            ))}
          </ul>
        </AnimatedInView>

        <AnimatedInView delay={0.1}>
          <div className="rounded-3xl border border-clinic-silver/45 bg-white p-4 shadow-card">
            <Image
              src="https://images.pexels.com/photos/287237/pexels-photo-287237.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Modern dental chair and equipment at Arwa Dental Surgery"
              width={900}
              height={700}
              className="h-auto w-full rounded-2xl object-cover"
              priority={false}
            />
            <div className="mt-4 rounded-2xl bg-clinic-sky/45 p-4">
              <h3 className="text-base font-semibold text-clinic-ink">
                Visit Arwa Dental Surgery
              </h3>
              <p className="mt-2 text-sm leading-6 text-clinic-slate">
                {clinicInfo.address}
              </p>
            </div>
          </div>
        </AnimatedInView>
      </div>
    </section>
  );
}
