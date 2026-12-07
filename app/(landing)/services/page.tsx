import type { Metadata } from "next";
import { ServicesContent } from "@/components/pages/services-content";

export const metadata: Metadata = {
  title: "Servicios de producción audiovisual | Ultimate Media Productions",
  description:
    "Productora audiovisual en Costa Rica: comerciales, contenido mensual para marcas, cobertura de eventos en vivo, drone 4K, postproducción, diseño gráfico y manejo de redes.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
