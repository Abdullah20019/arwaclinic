import AboutSection from "@/components/AboutSection";
import AppointmentCTA from "@/components/AppointmentCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import TestimonialsSection from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection preview />
        <AboutSection />
        <TeamSection />
        <TestimonialsSection />
        <AppointmentCTA />
      </main>
      <Footer />
    </div>
  );
}
