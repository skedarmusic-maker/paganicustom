import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://paganicustomfloripa.com.br/servicos/',
  },
  title: 'Serviços & Especialidades | Pagani Custom Floripa',
  description: 'Conheça nosso catálogo completo de customização, iluminação e estética automotiva em Florianópolis. Bi-LED, Troca de Lentes, Vitrificação, Polimento, Higienização, Máscara Negra e DRL.',
};

export default function ServicosPage() {
  const specializedServices = [
    {
      title: "Troca de Lente & Conserto de Farol",
      desc: "Substituição de lentes trincadas e craqueladas por novas em policarbonato, solda plástica de carcaça e vedação contra infiltração.",
      link: "/troca-de-lente-de-farol/",
      image: "/images/rest farol/restauracao de farol2.jpeg"
    },
    {
      title: "Estética Automotiva & Lavação",
      desc: "Limpeza premium detalhada (R$ 200), Polimento comercial, Higienização com Ozônio e Vitrificação de pintura VX45.",
      link: "/estetica-automotiva/",
      image: "/images/Lavagem/res/WhatsApp Image 2026-08-22 at 17.48.03.jpeg"
    },
    {
      title: "Lâmpadas LED VM Headlights",
      desc: "Revenda exclusiva oficial em Florianópolis. Linhas Platinum (Entrada R$ 300), Ultra (Plug & Play), Gold e Quantum com lúmens reais e até 2 anos de garantia.",
      link: "/vm-headlights/",
      image: "/images/LED PARCEIROS PAGINA/WhatsApp Image 2026-08-03 at 10.38.14.jpeg"
    },
    {
      title: "Proteção de Farol",
      desc: "Aplicação de película PPF premium para proteção absoluta contra impactos de pedras, riscos e amarelecimento precoce.",
      link: "/protecao-de-farol/",
      image: "/images/rest farol/restauracao de farol2.jpeg"
    },
    {
      title: "Restauração de Faróis",
      desc: "Devolução da transparência original do policarbonato com vapor de polímero e proteção UV de longa duração.",
      link: "/restauracao-de-farol/",
      image: "/images/rest farol/restauracao de farol.jpeg"
    },
    {
      title: "Máscara Negra",
      desc: "Pintura interna das molduras do farol (Black Piano ou Fosco) para um visual agressivo e esportivo.",
      link: "/mascara-negra/",
      image: "/images/mascaranegra/mascaranegra.jpeg"
    },
    {
      title: "Instalação de DRL",
      desc: "Luz de rodagem diurna em LED com seta sequencial/Dual Color. Mais segurança diurna e estética Premium.",
      link: "/instalacao-de-drl/",
      image: "/images/drl.jpeg"
    },
    {
      title: "Angel Eyes (Halo)",
      desc: "Anéis luminosos de LED Crystal/RGB inspirados nas montadoras alemãs para uma assinatura luminosa exclusiva.",
      link: "/angel-eyes/",
      image: "/images/angels.jpg"
    },
    {
      title: "Gravação de Chassi nos Vidros (Tekmark)",
      desc: "Gravação química padrão de fábrica (R$ 50 por vidro) com película Tektape. Ideal pós-troca de para-brisa e aprovação em vistoria.",
      link: "/gravacao-de-chassi-nos-vidros/",
      image: "/images/gravacao-chassi/gravacao-chassi-ferrari-tekmark.jpg"
    },
    {
      title: "Conserto de Infiltração em Farol",
      desc: "Abertura técnica, limpeza interna e vedação definitiva contra água e umidade para salvar módulos de LED e o cromo original.",
      link: "/infiltracao-de-farol/",
      image: "/images/infiltracao-farol/bmw-f30-infiltracao-antes-depois.jpg"
    },
    {
      title: "Projetor Bi-LED Mitsubishi Outlander",
      desc: "Solução definitiva para o projetor original queimado da Outlander. Linha de corte cirúrgica, alcance noturno real e vedação OEM.",
      link: "/projetor-bi-led/outlander/",
      image: "/images/outlander-biled/outlander-v6-frente-oficina.jpg"
    },
    {
      title: "Conserto de DRL Amarelado",
      desc: "Recuperação especializada do DRL de Audi, VW, BMW e outros. Substituição de chips de LED e condutor acrílico.",
      link: "/conserto-drl-amarelado/",
      image: "/images/drl.jpeg"
    }
  ];

  return (
    <article className="bg-[#020202] min-h-screen font-sans text-white/80 overflow-hidden pt-24 pb-32 relative">
      <div className="absolute top-0 right-0 w-full h-1/2 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER DO CATÁLOGO */}
        <div className="mb-16 text-center lg:text-left">
          <div className="inline-flex items-center space-x-3 mb-6 justify-center lg:justify-start w-full">
            <span className="w-8 h-[2px] bg-primary"></span>
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs">Catálogo de Alta Performance</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-black text-white uppercase tracking-tighter leading-tight mb-6">
            Nossas <span className="text-transparent" style={{ WebkitTextStroke: '2px #f5e720' }}>Especialidades</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-light max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Selecione a área do seu projeto. Muito além do básico, cada serviço é executado com precisão cirúrgica para transformar a estética e a funcionalidade do seu veículo.
          </p>
        </div>

        {/* CARRO CHEFE: BI-LED (Destaque Principal) */}
        <div className="mb-12 group relative bg-black border border-primary/20 hover:border-primary transition-all duration-700 overflow-hidden flex flex-col lg:flex-row shadow-[0_0_50px_rgba(245,231,32,0.05)] hover:shadow-[0_0_80px_rgba(245,231,32,0.15)]">
          <div className="lg:w-3/5 relative min-h-[400px] overflow-hidden">
             <Image 
               src="/images/biled/projetorbiled.jpeg" 
               alt="Projetores Bi-LED Pagani Custom" 
               fill 
               className="object-cover object-center grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" 
             />
             <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black via-black/80 lg:via-transparent to-transparent z-10"></div>
          </div>
          
          <div className="lg:w-2/5 px-6 py-10 sm:p-10 lg:p-14 flex flex-col justify-center relative z-20 bg-black lg:bg-transparent lg:absolute right-0 top-0 h-full lg:w-1/2">
             <h4 className="text-sm font-bold text-primary tracking-[0.2em] uppercase mb-4">Projeto Signature</h4>
             <h2 className="text-4xl md:text-5xl font-heading font-black text-white mb-6 uppercase tracking-tight group-hover:text-primary transition-colors">
               Projetores Bi-LED
             </h2>
             <p className="text-lg text-white/80 font-light leading-relaxed mb-8 border-l border-white/20 pl-6 py-2">
              Líder em iluminação frontal e personalização ótica premium em Florianópolis. Cada projeto que entra em nosso galpão recebe tratamento individualizado com foco em vedação, alinhamento e estética superior.
            </p>
             <Link href="/projetor-biled/" className="inline-flex max-w-max items-center justify-center font-heading font-bold text-sm tracking-widest uppercase text-black bg-primary px-10 py-5 hover:bg-white transition-all duration-300 transform group-hover:-translate-y-1">
               Ver Especialidade Completa
             </Link>
          </div>
        </div>

        {/* GRID DOS DEMAIS SERVIÇOS (Full-bleed editorial cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {specializedServices.map((service, index) => (
            <Link 
              key={index} 
              href={service.link}
              className="group relative overflow-hidden flex flex-col min-h-[420px] border border-white/10 hover:border-primary/50 transition-all duration-500"
            >
              {/* Full-bleed image */}
              <div className="absolute inset-0">
                {service.image ? (
                  <Image 
                    src={service.image} 
                    alt={service.title} 
                    fill 
                    className="object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
                  />
                ) : (
                  <div className="w-full h-full bg-[#0A0A0A]" />
                )}
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/10 z-10" />

              {/* Yellow scan line on hover */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-primary shadow-[0_0_10px_#f5e720] -translate-y-full group-hover:translate-y-[100%] transition-transform duration-[1200ms] ease-in-out z-20" />

              {/* Text content */}
              <div className="relative z-20 mt-auto p-8">
                <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wide mb-3 transition-colors group-hover:text-primary">
                  {service.title}
                </h3>
                <p className="text-white/70 font-sans text-sm leading-relaxed mb-6 max-w-sm">
                  {service.desc}
                </p>
                <div className="flex items-center text-xs font-heading font-bold uppercase tracking-widest text-primary">
                  Saiba Mais
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* FOOTER CALL TO ACTION */}
        <div className="mt-20 border border-white/5 bg-black p-12 text-center relative overflow-hidden group">
          <div className="absolute top-0 right-1/2 translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          <h2 className="text-2xl font-heading font-bold text-white uppercase tracking-widest mb-4">Transforme seu Veículo</h2>
          <p className="text-white/80 font-light max-w-2xl mx-auto">
            Referência em iluminação premium, retrofit ótico e estética automotiva em Florianópolis. Seu projeto executado com precisão e materiais de elite.
          </p>
          <div className="mt-8">
            <Link href="/contato/" className="inline-block text-primary hover:text-white uppercase tracking-widest text-sm font-bold border-b border-primary/30 pb-1 transition-colors font-heading">
              Solicitar Orçamento Agora
            </Link>
          </div>
        </div>

      </div>
    </article>
  );
}
