import type { Metadata } from "next";
import { PROJECTS } from "@/lib/content";
import { notFound } from "next/navigation";
import ProjectDetailContent from "@/components/sections/ProjectDetailContent";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found — Ade Nugroho" };

  return {
    title: `${project.title} — Ade Nugroho`,
    description: project.summary,
    openGraph: {
      title: `${project.title} · Case Study — Ade Nugroho`,
      description: project.summary,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} · Case Study — Ade Nugroho`,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return notFound();
  }

  return <ProjectDetailContent project={project} />;
}
