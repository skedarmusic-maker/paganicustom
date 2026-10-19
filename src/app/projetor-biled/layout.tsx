import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Instalação de Projetor Bi-LED em Florianópolis | Retrofit | Pagani Custom",
  description: "Upgrade definitivo de iluminação automotiva com projetores Bi-LED de alta intensidade. Foco cirúrgico, corte de luz nítido e máxima segurança noturna.",
  alternates: {
    canonical: "https://paganicustomfloripa.com.br/projetor-biled/",
  },
  openGraph: {
    title: "Instalação de Projetor Bi-LED em Florianópolis | Retrofit | Pagani Custom",
    description: "Upgrade definitivo de iluminação automotiva com projetores Bi-LED de alta intensidade. Foco cirúrgico, corte de luz nítido e máxima segurança noturna.",
    url: "https://paganicustomfloripa.com.br/projetor-biled/",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
