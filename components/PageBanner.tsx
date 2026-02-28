"use client";

import { motion } from "framer-motion";

type PageBannerProps = {
  title: string;
  description: string;
};

export default function PageBanner({ title, description }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-clinic-silver/30 bg-clinic-gradient">
      <div className="pointer-events-none absolute -left-16 top-8 h-52 w-52 rounded-full bg-clinic-blue/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-52 w-52 rounded-full bg-clinic-silver/40 blur-3xl" />
      <div className="container-shell relative py-14 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clinic-blue">
            Arwa Dental Surgery
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-clinic-ink sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-sm leading-7 text-clinic-slate sm:text-base">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
