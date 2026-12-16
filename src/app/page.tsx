import { AboutSection } from "@/components/home/AboutSection";
import { BeyondTechSection } from "@/components/home/BeyondTechSection";
import { ContactSection } from "@/components/home/ContactSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { FeaturedResearchSection } from "@/components/home/FeaturedResearchSection";
import { HeroDeskSection } from "@/components/home/HeroDeskSection";
import { LabSection } from "@/components/home/LabSection";
import { MorrowPreviewSection } from "@/components/home/MorrowPreviewSection";
import { SelectedWorkSection } from "@/components/home/SelectedWorkSection";
import { beyondTechStories, experienceTimeline, technologyMap } from "@/content/experience";
import { labExperiments } from "@/content/lab";
import {
  getFeaturedResearchProjects,
  getInDevelopmentProject,
  getSelectedWorkProjects,
} from "@/content/projects";

export default function HomePage() {
  const [featuredProject, ...additionalResearch] = getFeaturedResearchProjects();
  const selectedProjects = getSelectedWorkProjects();
  const morrowProject = getInDevelopmentProject();

  return (
    <>
      <HeroDeskSection />
      <FeaturedResearchSection project={featuredProject} additionalResearch={additionalResearch} />
      <SelectedWorkSection projects={selectedProjects} />
      <MorrowPreviewSection project={morrowProject} />
      <ExperienceSection items={experienceTimeline} />
      <LabSection experiments={labExperiments} />
      <AboutSection techGroups={technologyMap} />
      <BeyondTechSection stories={beyondTechStories} />
      <ContactSection />
    </>
  );
}
