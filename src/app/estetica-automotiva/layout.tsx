import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Estética Automotiva & Lavação Detalhada em Florianópolis | Pagani Custom",
  description: "Lavagem detalhada, polimento técnico, vitrificação de pintura e higienização em Florianópolis. Produtos Jaça de alta performance e cuidado minucioso.",
  alternates: {
    canonical: "https://paganicustomfloripa.com.br/estetica-automotiva/",
  },
  openGraph: {
    title: "Estética Automotiva & Lavação Detalhada em Florianópolis | Pagani Custom",
    description: "Lavagem detalhada, polimento técnico, vitrificação de pintura e higienização em Florianópolis. Produtos Jaça de alta performance e cuidado minucioso.",
    url: "https://paganicustomfloripa.com.br/estetica-automotiva/",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
