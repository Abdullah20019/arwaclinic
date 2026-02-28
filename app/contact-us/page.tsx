"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import AnimatedInView from "@/components/ui/AnimatedInView";
import { clinicInfo } from "@/lib/site-data";
import { useState } from "react";

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    problem: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello, I would like to book an appointment.%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Problem Details:* ${formData.problem}`;
    const whatsappUrl = `https://wa.me/923047666558?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <PageBanner
          title="Contact & Clinic Location"
          description="Book your visit quickly through call or WhatsApp, and find us easily through the integrated map."
        />

        <section className="py-16 sm:py-20">
          <div className="container-shell grid gap-7 lg:grid-cols-[0.95fr,1.05fr]">
            <AnimatedInView>
              <div className="rounded-3xl border border-clinic-silver/45 bg-white p-6 shadow-card sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clinic-blue">
                  Reach Out
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-clinic-ink sm:text-3xl">
                  Arwa Dental Surgery
                </h2>
                <p className="mt-4 text-sm leading-7 text-clinic-slate">
                  {clinicInfo.address}
                </p>
                <p className="mt-3 text-sm text-clinic-slate">{clinicInfo.hours}</p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={clinicInfo.phoneHref}
                    className="rounded-full bg-clinic-blue px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5"
                  >
                    Call {clinicInfo.phoneDisplay}
                  </a>
                  <a
                    href={clinicInfo.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-clinic-silver/70 bg-white px-5 py-2.5 text-sm font-semibold text-clinic-ocean transition hover:-translate-y-0.5"
                  >
                    WhatsApp Booking
                  </a>
                </div>
              </div>

              {/* Patient Appointment Form */}
              <div className="mt-6 rounded-3xl border border-clinic-silver/45 bg-white p-6 shadow-card sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clinic-blue">
                  Quick Appointment
                </p>
                <h3 className="mt-3 text-xl font-semibold text-clinic-ink">
                  Send Your Details
                </h3>
                <p className="mt-2 text-sm text-clinic-slate">
                  Fill in your information and we will contact you shortly via WhatsApp.
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-clinic-ink">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-clinic-silver/60 px-4 py-3 text-sm outline-none transition focus:border-clinic-blue focus:ring-2 focus:ring-clinic-blue/20"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-clinic-ink">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-clinic-silver/60 px-4 py-3 text-sm outline-none transition focus:border-clinic-blue focus:ring-2 focus:ring-clinic-blue/20"
                      placeholder="03XX XXXXXXX"
                    />
                  </div>

                  <div>
                    <label htmlFor="problem" className="block text-sm font-medium text-clinic-ink">
                      Problem Details
                    </label>
                    <textarea
                      id="problem"
                      required
                      rows={3}
                      value={formData.problem}
                      onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                      className="mt-1 w-full resize-none rounded-xl border border-clinic-silver/60 px-4 py-3 text-sm outline-none transition focus:border-clinic-blue focus:ring-2 focus:ring-clinic-blue/20"
                      placeholder="Describe your dental problem..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-green-500 px-5 py-3 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-green-600"
                  >
                    Send via WhatsApp
                  </button>
                </form>
              </div>
            </AnimatedInView>

            <AnimatedInView delay={0.08}>
              <div className="overflow-hidden rounded-3xl border border-clinic-silver/45 shadow-card">
                <iframe
                  src={clinicInfo.googleMapEmbedUrl}
                  title="Arwa Dental Surgery Location Map"
                  className="h-[420px] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </AnimatedInView>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
