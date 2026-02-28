"use client";

import { motion } from "framer-motion";
import AnimatedInView from "@/components/ui/AnimatedInView";
import { clinicInfo } from "@/lib/site-data";

export default function AppointmentCTA() {
  return (
    <section id="appointment" className="py-16 sm:py-20">
      <div className="container-shell">
        <AnimatedInView>
          <div className="rounded-3xl border border-clinic-silver/45 bg-clinic-ink px-6 py-10 text-white shadow-card sm:px-10 sm:py-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-clinic-sky">
              Appointment
            </p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Ready To Book Your Dental Visit?
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
              Connect instantly by phone or WhatsApp for appointment booking,
              treatment guidance, and clinic directions.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                transition={{ type: "spring", stiffness: 340, damping: 18 }}
                href={clinicInfo.phoneHref}
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-clinic-ink sm:text-base"
              >
                Call {clinicInfo.phoneDisplay}
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                transition={{ type: "spring", stiffness: 340, damping: 18 }}
                href={clinicInfo.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm sm:text-base"
              >
                Book on WhatsApp
              </motion.a>
            </div>
          </div>
        </AnimatedInView>
      </div>
    </section>
  );
}
