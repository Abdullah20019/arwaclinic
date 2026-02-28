import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import ServicesSection from "@/components/ServicesSection";

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <PageBanner
          title="Dental Services & Pricing"
          description="Explore complete treatment options offered at Arwa Dental Surgery. Prices listed are standard estimates and may vary based on clinical evaluation."
        />
        <ServicesSection />
      </main>
      <Footer />
    </div>
  );
}
