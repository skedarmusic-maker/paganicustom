import type { Metadata } from 'next';
import Contact from "@/components/blocks/Contact";

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://paganicustomfloripa.com.br/contato/',
  },
  title: "Contato | Pagani Custom Floripa",
  description: "Entre em contato conosco e agende seu serviço de customização automotiva.",
};

export default function ContatoPage() {
  return (
    <>
      <Contact />
    </>
  );
}
