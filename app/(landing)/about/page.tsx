import type { Metadata } from "next";
import { AboutContent } from "@/components/pages/about-content";

export const metadata: Metadata = {
  title: "Nosotros | Ultimate Media Productions - Desde Limón para el Mundo",
  description:
    "Ultimate Media Productions: estudio de producción audiovisual en Limón, Costa Rica. Comerciales, series, eventos y contenido para marcas.",
};

export default function AboutPage() {
  return <AboutContent />;
}
