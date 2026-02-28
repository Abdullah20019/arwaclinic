import Image from "next/image";
import AnimatedInView from "@/components/ui/AnimatedInView";
import SectionHeading from "@/components/ui/SectionHeading";
import { teamMembers } from "@/lib/site-data";

export default function TeamSection() {
  return (
    <section id="team" className="py-16 sm:py-20">
      <div className="container-shell">
        <AnimatedInView>
          <SectionHeading
            eyebrow="Our Team"
            title="Meet Your Dental Care Lead"
            description="Experienced dental professional dedicated to providing exceptional care with modern techniques and a patient-first approach."
            centered
          />
        </AnimatedInView>

        <div className="mx-auto mt-10 max-w-3xl">
          {teamMembers.map((member) => (
            <AnimatedInView key={member.name}>
              <article className="grid overflow-hidden rounded-3xl border border-clinic-silver/45 bg-white shadow-card sm:grid-cols-[280px,1fr]">
                <div className="relative h-64 sm:h-full">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 280px"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <p className="text-sm font-semibold uppercase tracking-[0.15em] text-clinic-blue">
                    {member.role}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-clinic-ink">
                    {member.name}
                  </h3>
                  
                  {member.qualifications && member.qualifications.length > 0 && (
                    <div className="mt-4 space-y-3">
                      {member.qualifications.map((qual, idx) => (
                        <div key={idx} className="rounded-xl bg-clinic-sky/50 p-3">
                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-clinic-blue px-2 py-0.5 text-xs font-bold text-white">
                              {qual.abbreviation}
                            </span>
                            <span className="text-sm font-semibold text-clinic-ink">
                              {qual.title}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-5 text-clinic-slate">
                            {qual.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <p className="mt-4 text-sm leading-7 text-clinic-slate">
                    {member.bio}
                  </p>
                  {member.socials?.length ? (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {member.socials.map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full border border-clinic-silver/60 px-4 py-2 text-sm font-medium text-clinic-ocean transition hover:border-clinic-blue hover:text-clinic-blue"
                        >
                          {social.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            </AnimatedInView>
          ))}
        </div>
      </div>
    </section>
  );
}
