import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { Timeline } from "@/components/Timeline";
import { WorkSection } from "@/components/WorkSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { BlogsSection } from "@/components/BlogsSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background home-page-container">
      <Header />
      {/* Add padding-top to account for fixed header */}
      <main className="pt-28">
        <HeroSection />
        <Timeline />
        <WorkSection />
        <ProjectsSection />
        <BlogsSection />
      </main>
    </div>
  );
}
