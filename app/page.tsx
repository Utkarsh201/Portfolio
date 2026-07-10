import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { WorkSection } from "@/components/WorkSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { BlogsSection } from "@/components/BlogsSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background home-page-container">
      <Header />
      {/* Add padding-top to account for fixed header */}
      <main className="pt-28">
        <HeroSection />
        <AboutSection />
        <WorkSection />
        <ProjectsSection />
        {/* <BlogsSection /> */}
        <ContactSection />
      </main>
    </div>
  );
}

