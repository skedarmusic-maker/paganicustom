import { MetadataRoute } from "next";

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://paganicustomfloripa.com.br";

  const routes = [
    "",
    "/sobre",
    "/servicos",
    "/estetica-automotiva",
    "/portfolio",
    "/contato",
    "/angel-eyes",
    "/instalacao-de-drl",
    "/mascara-negra",
    "/restauracao-de-farol",
    "/troca-de-lente-de-farol",
    "/conserto-drl-amarelado",
    "/conserto-drl-amarelado/audi",
    "/projetor-biled",
    "/projetor-bi-led",
    "/projetor-bi-led/pajero-full",
    "/vm-headlights",
    "/projetor-bi-led/palhoca",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}/`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
