import type { Metadata } from "next";
import { ServicesContent } from "@/components/pages/services-content";

export const metadata: Metadata = {
  title: "Servicios de producción audiovisual y contenido | Ultimate Media Productions",
  description:
    "Servicios de UMP en Costa Rica: cine y series, comerciales y contenido para marcas, música para artistas, fotografía y branding, y cobertura de eventos con postproducción.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
