import type { Metadata } from "next";
import { ServicesContent } from "@/components/pages/services-content";

export const metadata: Metadata = {
  title: "Servicios de producción audiovisual | Ultimate Media Productions",
  description:
    "Productora audiovisual integral en Costa Rica: comerciales, contenido recurrente para marcas, cobertura de eventos en vivo, tomas aéreas con drone, postproducción y fotografía comercial.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
