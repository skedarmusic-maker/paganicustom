import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lâmpadas LED VM Headlights em Florianópolis | Pagani Custom Floripa",
  description: "Linha oficial de lâmpadas LED automotivas VM Headlights em Florianópolis. Modelos Gold, Platinum e Ultra com foco perfeito e alta durabilidade.",
  alternates: {
    canonical: "https://paganicustomfloripa.com.br/vm-headlights/",
  },
  openGraph: {
    title: "Lâmpadas LED VM Headlights em Florianópolis | Pagani Custom Floripa",
    description: "Linha oficial de lâmpadas LED automotivas VM Headlights em Florianópolis. Modelos Gold, Platinum e Ultra com foco perfeito e alta durabilidade.",
    url: "https://paganicustomfloripa.com.br/vm-headlights/",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
