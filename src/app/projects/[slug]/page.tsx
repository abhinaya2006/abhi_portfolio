import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudyTemplate } from "@/components/projects/ProjectCaseStudyTemplate";
import { getAllProjectSlugs, getProjectBySlug, projects } from "@/content/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found · Field Notebook",
    };
  }

  return {
    title: `${project.title} · Field Notebook`,
    description: project.subtitle,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = projects.filter((item) => item.slug !== project.slug);

  return <ProjectCaseStudyTemplate project={project} otherProjects={otherProjects} />;
}
