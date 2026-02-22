import HeroSection from "@/components/HeroSection";
import ManSection from "@/components/sections/ManSection";
import CompetenciesSection from "@/components/competencies/CompetenciesSection";
import ProektySection from "@/components/sections/ProektySection";
import HowIWorkSection from "@/components/sections/HowIWorkSection";
import PaketySection from "@/components/sections/PaketySection";
import ClientsSection from "@/components/sections/ClientsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import { testimonialsUA } from "@/content/testimonials.ua";
import ContactsSection from "@/components/sections/ContactsSection";

export default function Home() {
  return (
    <main
      className="overflow-x-hidden"
      style={{ width: "100%", minWidth: "100%" }}
    >
      <section
        className="overflow-hidden"
        style={{
          width: "100vw",
          minWidth: "100vw",
          height: "100vh",
          minHeight: "100vh",
        }}
      >
        <HeroSection />
      </section>
      <ManSection />
      <CompetenciesSection />
      <ClientsSection />
      <ProektySection />
      <HowIWorkSection />
      <PaketySection />
      <TestimonialsSection
        title={testimonialsUA.title}
        description={testimonialsUA.description}
        testimonials={testimonialsUA.testimonials}
      />
      <ContactsSection />
    </main>
  );
}
