import type { Metadata } from "next";
import { PortfolioContent } from "@/components/pages/portfolio-content";
import { getPortfolioProjects } from "@/lib/convex-portfolio";

export const revalidate = 60;

export const metadata: Metadata = {
  title:
    "Portafolio | Producción, fotografía, marca y contenido - Ultimate Media Productions",
  description:
    "Series, cortometrajes, identidad visual y fotografía de producto de Ultimate Media Productions, producidos en Limón, Costa Rica.",
};

export default async function PortfolioPage() {
  const projects = await getPortfolioProjects();
  return <PortfolioContent projects={projects} />;
}
