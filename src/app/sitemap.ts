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
    "/customizacao-automotiva",
    "/iluminacao-automotiva",
    "/restauracao-de-farol",
    "/troca-de-lente-de-farol",
    "/protecao-de-farol",
    "/mascara-negra",
    "/instalacao-de-drl",
    "/angel-eyes",
    "/conserto-drl-amarelado",
    "/conserto-drl-amarelado/audi",
    "/projetor-biled",
    "/projetor-bi-led/pajero-full",
    "/projetor-bi-led/palhoca",
    "/gravacao-de-chassi-nos-vidros",
    "/infiltracao-de-farol",
    "/projetor-bi-led/outlander",
    "/vm-headlights",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}/`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
