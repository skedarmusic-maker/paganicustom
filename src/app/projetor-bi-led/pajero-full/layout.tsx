import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projetor Bi-LED Pajero Full em Florianópolis | Retrofit Pagani Custom",
  description: "Solução definitiva para os faróis fracos da Mitsubishi Pajero Full. Instalação cirúrgica de projetores Bi-LED de alta performance com garantia de vedação.",
  alternates: {
    canonical: "https://paganicustomfloripa.com.br/projetor-bi-led/pajero-full/",
  },
  openGraph: {
    title: "Projetor Bi-LED Pajero Full em Florianópolis | Retrofit Pagani Custom",
    description: "Solução definitiva para os faróis fracos da Mitsubishi Pajero Full. Instalação cirúrgica de projetores Bi-LED de alta performance com garantia de vedação.",
    url: "https://paganicustomfloripa.com.br/projetor-bi-led/pajero-full/",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
