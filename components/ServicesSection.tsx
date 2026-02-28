"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import AnimatedInView from "@/components/ui/AnimatedInView";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/lib/site-data";

type ServicesSectionProps = {
  preview?: boolean;
};

export default function ServicesSection({ preview = false }: ServicesSectionProps) {
  const data = preview ? services.slice(0, 4) : services;

  return (
    <section id="services" className="py-16 sm:py-20">
      <div className="container-shell">
        <AnimatedInView>
          <SectionHeading
            eyebrow="Our Services"
            title={
              preview
                ? "Comprehensive Dental Care"
                : "Complete Service Catalogue"
            }
            description={
              preview
                ? "Explore some of our most requested treatments. For complete pricing and all options, visit the full services page."
                : "Detailed pricing and treatment overview for all available procedures at Arwa Dental Surgery."
            }
            centered
          />
        </AnimatedInView>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {data.map((service, index) => (
            <AnimatedInView key={service.id} delay={(index % 4) * 0.07}>
              <motion.article
                whileHover={{ y: -7, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="group h-full overflow-hidden rounded-3xl border border-clinic-silver/45 bg-white shadow-card"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-clinic-ink/50 via-clinic-ink/0 to-transparent" />
                </div>

                <div className="p-5">
                  <span className="inline-flex rounded-full bg-clinic-sky px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-clinic-ocean">
                    {service.category}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-clinic-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-clinic-blue">
                    {service.pricePkr}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-clinic-slate">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            </AnimatedInView>
          ))}
        </div>

        {preview ? (
          <AnimatedInView className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex rounded-full bg-clinic-blue px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-clinic-ocean"
            >
              View All Services
            </Link>
          </AnimatedInView>
        ) : null}
      </div>
    </section>
  );
}
