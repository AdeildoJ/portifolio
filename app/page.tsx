import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SpecialtiesSection } from "@/components/sections/specialties-section";
import { TechSection } from "@/components/sections/tech-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { CertificatesSection } from "@/components/sections/certificates-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SpecialtiesSection />
      <TechSection />
      <ProjectsSection />
      <GallerySection />
      <CertificatesSection />
      <ProcessSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
