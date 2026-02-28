"use client";

import { motion } from "framer-motion";
import { clinicInfo } from "@/lib/site-data";

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/6192973-hd_1920_1080_30fps_2.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-clinic-ink/80 via-clinic-ink/60 to-clinic-blue/45" />

      <div className="container-shell relative z-10 py-20 sm:py-28 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-clinic-sky">
            Trusted Dental Care
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Your Smile, Our Passion
          </h1>
          <p className="mt-5 text-base leading-7 text-blue-50 sm:text-lg">
            Arwa Dental Surgery delivers modern, comfortable, and personalized
            treatments for every smile. Visit our Islamabad clinic for reliable
            dental care with confidence.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              transition={{ type: "spring", stiffness: 340, damping: 18 }}
              href="/contact-us"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-clinic-ocean shadow-card sm:text-base"
            >
              Book Appointment
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              transition={{ type: "spring", stiffness: 340, damping: 18 }}
              href={clinicInfo.phoneHref}
              className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm sm:text-base"
            >
              Call Now
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
