import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfólio de Customização Automotiva & Faróis | Pagani Custom Floripa",
  description: "Conheça nossos projetos reais de customização de faróis, retrofit de projetores Bi-LED, restauração e estética automotiva em Florianópolis.",
  alternates: {
    canonical: "https://paganicustomfloripa.com.br/portfolio/",
  },
  openGraph: {
    title: "Portfólio de Customização Automotiva & Faróis | Pagani Custom Floripa",
    description: "Conheça nossos projetos reais de customização de faróis, retrofit de projetores Bi-LED, restauração e estética automotiva em Florianópolis.",
    url: "https://paganicustomfloripa.com.br/portfolio/",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
