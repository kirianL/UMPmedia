import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioDetailContent } from "@/components/pages/portfolio-detail-content";
import {
  getPortfolioProject,
  getPortfolioProjects,
} from "@/lib/convex-portfolio";

export const revalidate = 60;
export const dynamicParams = true;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getPortfolioProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPortfolioProject(slug);
  if (!project) return {};

  const rawDescription = (project.excerpt || project.lead || project.subtitle)
    .replace(/\s+/g, " ")
    .trim();
  // Trim at the last space before the 160 char limit so no word is cut.
  const description =
    rawDescription.length <= 160
      ? rawDescription
      : (() => {
          const cut = rawDescription.slice(0, 160);
          const lastSpace = cut.lastIndexOf(" ");
          return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim();
        })();

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://ultimatemediaproductions.com";
  const hasImage = Boolean(project.coverImage);
  const imageUrl = project.coverImage.startsWith("http")
    ? project.coverImage
    : `${siteUrl}${project.coverImage.startsWith("/") ? "" : "/"}${project.coverImage}`;

  const projectUrl = `${siteUrl}/portfolio/${project.slug}`;
  const title = `${project.title} | Ultimate Media Productions`;
  const images = hasImage ? [{ url: imageUrl, alt: project.title }] : undefined;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: projectUrl,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: projectUrl,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      ...(images ? { images } : {}),
    },
  };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([
    getPortfolioProject(slug),
    getPortfolioProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const nextProject =
    currentIndex >= 0
      ? projects[(currentIndex + 1) % projects.length]
      : projects[0] || null;
  const next =
    nextProject && nextProject.slug !== project.slug ? nextProject : null;

  return <PortfolioDetailContent project={project} nextProject={next} />;
}
