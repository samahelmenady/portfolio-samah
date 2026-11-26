import { FloatingNav } from "@/components/ui/floating-navbar";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { WorksSection } from "@/components/sections/works-section";
import { ProcessSection } from "@/components/sections/process-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ExperienceEducationSection } from "@/components/sections/experience-education-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { FooterSection } from "@/components/sections/footer-section";
import { CurtainRevealLayout } from "@/components/curtain-reveal-layout";
import { KineticMarquee } from "@/components/ui/kinetic-marquee";

export default function Home() {
  const navItems = [
    { name: "About", link: "#about" },
    { name: "Projects", link: "#work" },
    { name: "Workflow", link: "#process" },
    { name: "Skills", link: "#skills" },
    { name: "Experience", link: "#experience" },
    { name: "Certifications", link: "#certifications" },
  ];

  return (
    <>
      <FloatingNav navItems={navItems} />

      <CurtainRevealLayout footer={<FooterSection />}>
        <HeroSection />

        <div className="relative -my-8 md:-my-12 z-0">
          <KineticMarquee
            text="GENERATIVE AI ENGINEER — LLMS — RAG — MULTI-AGENT SYSTEMS — MULTIMODAL AI — "
            baseVelocity={0.45}
            skewFactor={0.6}
          />
        </div>

        <AboutSection />

        <WorksSection />

        <div className="relative -my-8 md:-my-12 z-0">
          <KineticMarquee
            text="END-TO-END AI SYSTEMS — FASTAPI — VERTEX AI — DOCKER — CLOUD RUN — "
            baseVelocity={-0.4}
            skewFactor={0.5}
          />
        </div>

        <ProcessSection />

        <SkillsSection />

        <ExperienceEducationSection />

        <CertificationsSection />
      </CurtainRevealLayout>
    </>
  );
}
