'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function EsteticaAutomotivaPage() {
  const whatsappNumber = "554832495596";
  const [activeTab, setActiveTab] = useState<'limpeza' | 'polimento' | 'higienizacao' | 'vitrificacao-zero' | 'vitrificacao-usado' | 'farol-vapor'>('limpeza');

  const getWhatsAppUrl = (servico: string) => {
    const msg = encodeURIComponent(`Olá! Gostaria de agendar o serviço de ${servico} na Pagani Custom Floripa.`);
    return `https://wa.me/${whatsappNumber}?text=${msg}`;
  };

  // Produtos e Maquinários REAIS de Estética Automotiva (Correspondência 100% Exata das Fotos)
  const equipmentPhotos = [
    { 
      src: "/images/Lavagem/res/WhatsApp Image 2026-08-22 at 17.48.03 (1).jpeg", 
      title: "Hidro Fast (Marca Jaça)", 
      desc: "Selante de brilho profundo e hidrorrepelência imediata" 
    },
    { 
      src: "/images/Lavagem/res/WhatsApp Image 2026-08-22 at 17.48.03.jpeg", 
      title: "Aspirador Profissional IPC (2 Motores)", 
      desc: "Sucção de alta potência para remoção de sujeira profunda" 
    },
    { 
      src: "/images/Lavagem/res/WhatsApp Image 2026-08-22 at 17.48.04 (1).jpeg", 
      title: "Vitrificador Nanocerâmico VX45", 
      desc: "Blindagem de verniz com proteção cerâmica de até 3 anos" 
    },
    { 
      src: "/images/Lavagem/res/WhatsApp Image 2026-08-22 at 17.48.04 (6).jpeg", 
      title: "Inner Pro (Marca Jaça)", 
      desc: "Condicionador com filtro UV para couros, plásticos e borrachas" 
    },
    { 
      src: "/images/Lavagem/res/WhatsApp Image 2026-08-22 at 17.48.04 (2).jpeg", 
      title: "Caneca Polimerizadora", 
      desc: "Aplicação térmica de vapor para restauração de lentes" 
    },
    { 
      src: "/images/Lavagem/WhatsApp Image 2026-08-21 at 22.05.08 (1).jpeg", 
      title: "Pré-Lavação Snow Foam", 
      desc: "Espumação técnica de pH neutro que solta a sujeira sem atrito" 
    },
    { 
      src: "/images/Lavagem/WhatsApp Image 2026-08-21 at 22.05.09 (2).jpeg", 
      title: "Detalhamento Interno & Couro", 
      desc: "Higienização profunda da cabine e revitalização de plásticos" 
    },
    { 
      src: "/images/Lavagem/WhatsApp Image 2026-08-21 at 22.05.11.jpeg", 
      title: "Acabamento & Proteção de Pintura", 
      desc: "Resultado final de brilho espelhado e toque aveludado" 
    }
  ];

  const services = [
    {
      id: 'limpeza',
      name: 'Limpeza Premium Detalhada',
      pricePix: 'R$ 200',
      priceCard: 'R$ 200 à vista',
      duration: '4 horas de execução',
      badge: 'Lavação de Elite',
      timeOptions: '08:30 às 12:30 ou 13:30 às 17:30',
      highlight: 'Aspirador IPC 2 motores + Selante Jaça Hidro Fast',
      shortDesc: 'Lavação técnica minuciosa com proteção de pintura e hidrorrepelência imediata.',
      steps: [
        'Pré-lavação com snow foam para desprender a sujeira sem atrito',
        'Limpeza técnica detalhada em cantos, emblemas e frisos',
        'Aplicação de selante Hidro Fast (marca Jaça) para proteção e brilho da pintura',
        'Acabamento com pretinho convencional e revitalizador de caixa de roda',
        'Aspiração profunda do interior com aspirador profissional IPC de 2 motores',
        'Proteção UV nos plásticos, couro e borrachas internas com Inner Pro (Jaça)',
        'Limpeza técnica de vidros internos e externos sem marcas',
        'Aplicação de desodorizador e perfume automotivo borrifado'
      ]
    },
    {
      id: 'polimento',
      name: 'Polimento Comercial (1 Etapa)',
      pricePix: 'R$ 400 no Pix',
      priceCard: 'R$ 440 em até 10x s/ juros',
      duration: '8 horas (Dia Inteiro: 08:00 às 18:00)',
      badge: 'Brilho & Correção',
      highlight: 'Boina híbrida + Composto 3 em 1 de corte e refino',
      shortDesc: 'Eliminação de micro-riscos superficiais e recuperação do brilho profundo do verniz.',
      steps: [
        'Pré-lavação e descontaminação química de pintura',
        'Limpeza detalhada de superfície e secagem técnica',
        'Polimento técnico de 1 etapa com boina híbrida e composto polidor 3x1',
        'Limpeza pós-polimento para remoção completa de resíduos',
        'Secagem final e inspeção de brilho sob luz técnica',
        'Acabamento premium de pneus e revitalização de caixa de roda'
      ]
    },
    {
      id: 'higienizacao',
      name: 'Higienização Interna Profunda',
      pricePix: 'R$ 400 no Pix',
      priceCard: 'R$ 440 em até 10x s/ juros',
      duration: '8 horas (Dia Inteiro: 08:00 às 18:00)',
      badge: 'Saúde & Conforto',
      highlight: 'Flotador APC + Extratora + Oxi-Sanitização a Ozônio',
      shortDesc: 'Higienização completa de bancos, teto e carpetes com eliminação de bactérias por Ozônio.',
      steps: [
        'Aspiração profunda de alta sucção com aspirador IPC de 2 motores',
        'Limpeza detalhada e segura do forro de teto',
        'Higienização de bancos e carpetes com Flotador APC profissional',
        'Extração profunda de sujidades e ácaros com máquina extratora',
        'Limpeza e hidratação de painel, portas e acabamentos plásticos/couro',
        'Oxi-sanitização final com gerador de Ozônio para eliminar odores, fungos e bactérias'
      ]
    },
    {
      id: 'vitrificacao-zero',
      name: 'Vitrificação de Carro Zero KM',
      pricePix: 'R$ 500 à vista',
      priceCard: 'R$ 550 em até 10x s/ juros',
      duration: '8 horas (Dia Inteiro: 08:00 às 18:00)',
      badge: 'Proteção até 3 Anos',
      highlight: 'Vitrificador VX45 + Blindagem Química do Verniz',
      shortDesc: 'Blindagem nanocerâmica para manter o brilho e a pintura de fábrica protegida por anos.',
      steps: [
        'Pré-lavação técnica para veículos recém-saídos da concessionária',
        'Banho químico descontaminante para remoção de resíduos de transporte',
        'Secagem técnica com soprador e microfibras especiais',
        'Aplicação do vitrificador VX45 de alta dureza (proteção de até 3 anos com manutenções semestrais)',
        'Resistência a raios UV, fezes de aves e seiva de árvores',
        'Acabamento de pneus (pretinho) e proteção de caixas de roda'
      ]
    },
    {
      id: 'vitrificacao-usado',
      name: 'Vitrificação de Carro Usado',
      pricePix: 'R$ 1.500 à vista',
      priceCard: 'R$ 1.650 em até 10x s/ juros',
      duration: '1 a 2 dias de serviço especializado',
      badge: 'Transformação Total',
      highlight: 'Correção de Verniz + Vitrificador VX45 + Aspiração & Vidros',
      shortDesc: 'Restauração completa do verniz seguida de vitrificação cerâmica de altíssima durabilidade.',
      steps: [
        'Pré-lavação detalhada e banho químico descontaminante',
        'Limpeza química e descontaminação física da pintura',
        'Secagem técnica minuciosa',
        'Polimento comercial/técnico para correção de micro-riscos e hologramas',
        'Limpeza química (IPA) para desengraxe total da superfície',
        'Secagem e aplicação técnica do vitrificador VX45',
        'Aspiração interna detalhada e limpeza profunda dos vidros',
        'Acabamento premium de pneus e caixa de roda'
      ]
    },
    {
      id: 'farol-vapor',
      name: 'Restauração de Faróis com Vapor de Polímero',
      pricePix: 'R$ 300 à vista (o par)',
      priceCard: 'R$ 330 em até 10x s/ juros',
      duration: 'Atendimento com hora marcada',
      badge: 'Transparência de Fábrica',
      highlight: 'Remoção do farol + Lixamento técnico + Caneca de Vapor',
      shortDesc: 'Recuperação definitiva da lente externa amarelada ou craquelada com polímero importado.',
      steps: [
        'Remoção técnica do conjunto de faróis do veículo',
        'Lixamento progressivo em etapas para remoção de verniz queimado e riscos',
        'Desengraxe e preparação química da lente de policarbonato',
        'Aplicação térmica do vapor de polímero com caneca polimerizadora',
        'Remontagem precisa do farol no veículo com teste de alinhamento'
      ]
    }
  ];

  const currentService = services.find(s => s.id === activeTab) || services[0];
  return (
    <article className="bg-[#030303] min-h-screen font-sans text-white/90 overflow-hidden">
      
      {/* HERO SECTION COM VÍDEO REAL */}
      <section className="relative w-full flex flex-col justify-end pt-24 pb-16 md:pb-28 md:min-h-[88vh] px-4 sm:px-6 lg:px-12 border-b border-white/10">
        
        {/* Fundo Tipográfico Gigante */}
        <div className="absolute top-10 right-0 w-full overflow-hidden select-none pointer-events-none opacity-[0.02] z-0 flex justify-end">
          <div aria-hidden="true" className="text-[11vw] leading-none font-heading font-black whitespace-nowrap outline-text text-transparent text-right" style={{ WebkitTextStroke: '2px white' }}>
            ESTÉTICA AUTOMOTIVA
          </div>
        </div>

        {/* Vídeo Lateral Esquerdo (Desktop) */}
        <div className="absolute top-28 left-0 w-[80vw] lg:w-[46vw] h-[72vh] z-10 hidden md:block">
          <div className="relative w-full h-full shadow-[0_0_80px_rgba(0,0,0,0.95)] overflow-hidden border-r border-b border-primary/20 bg-zinc-950">
            <video 
              src="/images/Lavagem/WhatsApp Video 2026-08-21 at 22.05.08.mp4" 
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#030303]"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent"></div>
          </div>
        </div>

        {/* Conteúdo Principal à Direita */}
        <div className="relative z-20 w-full flex justify-start md:justify-end">
          <div className="max-w-3xl text-left md:text-right">
            
            <div className="inline-flex items-center justify-start md:justify-end space-x-3 mb-6 w-full">
              <span className="h-[2px] w-12 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs">
                Estética Automotiva de Alto Padrão · Florianópolis
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.4rem] font-heading font-black text-white uppercase tracking-tighter leading-[0.95] mb-6">
              Estética Automotiva &amp; <br/>
              Lavação Premium <br/>
              <span className="text-primary">em Florianópolis</span>
            </h1>

            {/* Vídeo de Destaque para Mobile */}
            <div className="block md:hidden my-6 w-full aspect-video rounded-lg overflow-hidden border border-white/10 relative shadow-[0_0_30px_rgba(245,231,32,0.1)] bg-zinc-950">
              <video 
                src="/images/Lavagem/WhatsApp Video 2026-08-21 at 22.05.08.mp4" 
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover" 
              />
            </div>
            
            <p className="text-base sm:text-lg md:text-xl font-light leading-relaxed text-white/80 border-l-4 md:border-l-0 md:border-r-4 border-primary pl-4 md:pl-0 md:pr-6 md:ml-auto max-w-xl">
              Esqueça lavações simples de posto. Na <strong>Pagani Custom Floripa</strong>, seu veículo recebe cuidado técnico com <strong>aspiradores IPC de 2 motores, lavadora Kärcher de alta pressão, selantes Jaça e vitrificador VX45</strong>.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 justify-start md:justify-end">
              <a 
                href={getWhatsAppUrl("Lavação Premium Detalhada")}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center px-8 py-4 sm:px-10 sm:py-5 bg-primary text-black font-heading font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-white transition-all duration-300 transform -skew-x-12 shadow-[0_0_30px_rgba(245,231,32,0.25)]"
              >
                <span className="block skew-x-12">💬 Agendar Horário no WhatsApp</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* DIFERENCIAIS TÉCNICOS & PRODUTOS PROFISSIONAIS */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs block">
              Equipamentos e Produtos de Elite
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black uppercase text-white tracking-tight">
              Por que a nossa estética é <span className="text-primary">diferente?</span>
            </h2>
            <p className="text-base text-white/60 font-light leading-relaxed">
              Trabalhamos exclusivamente com marcas consagradas e maquinário de alta potência para garantir acabamento cirúrgico e proteção real da pintura.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            
            <div className="bg-[#080808] border border-white/10 p-6 rounded-xl space-y-3 hover:border-primary transition-all">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-heading font-black text-xl">
                01
              </div>
              <h3 className="text-lg font-heading font-bold text-white uppercase">Aspirador IPC 2 Motores</h3>
              <p className="text-xs text-white/60 font-light leading-relaxed">
                Poder massivo de sucção para extrair impurezas profundas de carpetes, estofados e frestas inacessíveis.
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-xl space-y-3 hover:border-primary transition-all">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-heading font-black text-xl">
                02
              </div>
              <h3 className="text-lg font-heading font-bold text-white uppercase">Linha Jaça (Hidro Fast &amp; Inner Pro)</h3>
              <p className="text-xs text-white/60 font-light leading-relaxed">
                Selante de hidrorrepelência imediata na pintura e proteção com filtro solar nos plásticos e couros internos.
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-xl space-y-3 hover:border-primary transition-all">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-heading font-black text-xl">
                03
              </div>
              <h3 className="text-lg font-heading font-bold text-white uppercase">Oxi-Sanitização a Ozônio</h3>
              <p className="text-xs text-white/60 font-light leading-relaxed">
                Aplicação de gerador de Ozônio na higienização interna para eliminar fungos, bactérias, ácaros e maus odores.
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-xl space-y-3 hover:border-primary transition-all">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-heading font-black text-xl">
                04
              </div>
              <h3 className="text-lg font-heading font-bold text-white uppercase">Vitrificação VX45 (Até 3 Anos)</h3>
              <p className="text-xs text-white/60 font-light leading-relaxed">
                Camada vítrea cerâmica que sela o verniz contra raios UV, fezes de aves e sujeiras, durando até 10 anos com lavagem neutra.
              </p>
            </div>

          </div>

          {/* GALERIA DOS EQUIPAMENTOS E PRODUTOS REAIS DA OFICINA */}
          <div className="bg-[#060606] border border-white/10 rounded-2xl p-6 sm:p-10">
            <div className="mb-8 text-center md:text-left">
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs block mb-1">Estrutura Real em Nossa Oficina</span>
              <h3 className="text-2xl sm:text-3xl font-heading font-black text-white uppercase tracking-tight">
                Nosso Arsenal de Produtos &amp; Maquinário
              </h3>
              <p className="text-sm text-white/60 font-light mt-1">
                Conheça de perto os insumos de detalhamento e os equipamentos profissionais utilizados no cuidado do seu veículo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {equipmentPhotos.map((eq, idx) => (
                <div key={idx} className="group relative h-64 rounded-xl overflow-hidden border border-white/10 bg-zinc-950 hover:border-primary/60 transition-all duration-500 shadow-lg">
                  <Image 
                    src={eq.src} 
                    alt={eq.title} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 space-y-1">
                    <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider group-hover:text-primary transition-colors">
                      {eq.title}
                    </h4>
                    <p className="text-xs text-white/70 font-light leading-snug">
                      {eq.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CATÁLOGO INTERATIVO DE SERVIÇOS & PACOTES */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-[#050505] border-b border-white/5 relative" id="pacotes">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs block">
              Tabela Oficial de Serviços
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-black uppercase text-white tracking-tight">
              Selecione o <span className="text-primary">Pacote de Estética</span>
            </h2>
            <p className="text-base text-white/60 font-light">
              Transparência total nos processos, tempos de execução e valores:
            </p>
          </div>

          {/* Abas de Navegação */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
            {services.map((svc) => (
              <button
                key={svc.id}
                onClick={() => setActiveTab(svc.id as any)}
                className={`px-4 sm:px-6 py-3 rounded-lg font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 border ${
                  activeTab === svc.id
                    ? 'bg-primary text-black border-primary shadow-[0_0_20px_rgba(245,231,32,0.3)]'
                    : 'bg-zinc-950 text-white/70 border-white/10 hover:border-primary/50 hover:text-white'
                }`}
              >
                {svc.name}
              </button>
            ))}
          </div>

          {/* Card Detalhado do Serviço Ativo */}
          <div className="bg-black border border-white/10 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 blur-3xl rounded-full pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              {/* Informações Principais */}
              <div className="lg:col-span-7 space-y-6">
                
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 bg-primary/20 text-primary font-heading font-extrabold text-xs uppercase tracking-widest border border-primary/30 rounded">
                    {currentService.badge}
                  </span>
                  <span className="text-xs text-white/50 uppercase tracking-wider flex items-center">
                    ⏱️ {currentService.duration}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-heading font-black text-white uppercase tracking-tight">
                  {currentService.name}
                </h3>

                <p className="text-base text-white/75 font-light leading-relaxed">
                  {currentService.shortDesc}
                </p>

                {/* Box de Preços e Condições */}
                <div className="bg-[#0a0a0a] border border-white/10 p-5 rounded-xl space-y-2">
                  <span className="text-xs uppercase font-bold tracking-widest text-primary block">
                    Investimento &amp; Condições
                  </span>
                  <div className="flex flex-wrap items-baseline gap-4">
                    <span className="text-3xl sm:text-4xl font-heading font-black text-white">
                      {currentService.pricePix}
                    </span>
                    {currentService.priceCard && (
                      <span className="text-sm font-semibold text-white/70">
                        ou {currentService.priceCard}
                      </span>
                    )}
                  </div>
                  {currentService.timeOptions && (
                    <p className="text-xs text-white/50 pt-1">
                      Horários disponíveis: <strong>{currentService.timeOptions}</strong>
                    </p>
                  )}
                  {currentService.highlight && (
                    <p className="text-xs text-primary/90 font-medium">
                      ✦ Destaque: {currentService.highlight}
                    </p>
                  )}
                </div>

                {/* Etapas Inclusas */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs uppercase tracking-widest font-heading font-bold text-white/70">
                    O que está incluso no processo:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentService.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start text-xs sm:text-sm text-white/80">
                        <span className="text-primary font-bold mr-2 mt-0.5">✓</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <a 
                    href={getWhatsAppUrl(currentService.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-4 bg-primary text-black font-heading font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-white transition-all shadow-[0_0_20px_rgba(245,231,32,0.3)]"
                  >
                    <span>💬 Agendar {currentService.name} no WhatsApp</span>
                  </a>
                </div>

              </div>

              {/* Galeria / Imagem do Serviço */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                <div className="relative h-44 sm:h-56 rounded-xl overflow-hidden border border-white/10 bg-zinc-950 group">
                  <Image 
                    src="/images/Lavagem/res/WhatsApp Image 2026-08-22 at 17.48.03 (1).jpeg" 
                    alt="Produtos Jaça e Linha de Estética Pagani Custom" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <span className="absolute bottom-2 left-2 text-[10px] uppercase font-bold text-white/80 bg-black/60 px-2 py-1 rounded">
                    Hidro Fast Jaça
                  </span>
                </div>

                <div className="relative h-44 sm:h-56 rounded-xl overflow-hidden border border-white/10 bg-zinc-950 group">
                  <Image 
                    src="/images/Lavagem/WhatsApp Image 2026-08-21 at 22.05.08 (1).jpeg" 
                    alt="Processo de Lavação e Espumação Snow Foam" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <span className="absolute bottom-2 left-2 text-[10px] uppercase font-bold text-white/80 bg-black/60 px-2 py-1 rounded">
                    Snow Foam Técnica
                  </span>
                </div>

                <div className="relative h-44 sm:h-56 rounded-xl overflow-hidden border border-white/10 bg-zinc-950 group">
                  <Image 
                    src="/images/Lavagem/res/WhatsApp Image 2026-08-22 at 17.48.03.jpeg" 
                    alt="Higienização e Cuidados com Couro e Plásticos" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <span className="absolute bottom-2 left-2 text-[10px] uppercase font-bold text-white/80 bg-black/60 px-2 py-1 rounded">
                    Aspirador IPC 2 Motores
                  </span>
                </div>

                <div className="relative h-44 sm:h-56 rounded-xl overflow-hidden border border-white/10 bg-zinc-950 group">
                  <Image 
                    src="/images/Lavagem/res/WhatsApp Image 2026-08-22 at 17.48.04 (1).jpeg" 
                    alt="Vitrificação de Pintura VX45 e Polimento" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <span className="absolute bottom-2 left-2 text-[10px] uppercase font-bold text-white/80 bg-black/60 px-2 py-1 rounded">
                    Vitrificação VX45
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* TABELA GERAL COMPARATIVA DE PREÇOS */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          
          <h2 className="text-2xl sm:text-4xl font-heading font-black text-white uppercase tracking-tight text-center mb-12">
            Tabela Resumida de Estética Automotiva
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse bg-zinc-950 border border-white/10 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-zinc-900 border-b border-white/10 text-white font-heading text-xs sm:text-sm uppercase tracking-wider">
                  <th className="p-4 sm:p-6">Serviço / Pacote</th>
                  <th className="p-4 sm:p-6 text-primary">Valor no Pix / À Vista</th>
                  <th className="p-4 sm:p-6 text-white/80">Parcelamento Cartão</th>
                  <th className="p-4 sm:p-6 text-white/80">Tempo de Oficina</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm font-light text-white/80">
                <tr className="bg-white/5">
                  <td className="p-4 sm:p-6 font-bold text-white">Limpeza Premium Detalhada</td>
                  <td className="p-4 sm:p-6 font-black text-primary text-base">R$ 200</td>
                  <td className="p-4 sm:p-6">R$ 200 à vista</td>
                  <td className="p-4 sm:p-6">4 Horas (Manhã ou Tarde)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-white">Polimento Comercial (1 Etapa)</td>
                  <td className="p-4 sm:p-6 font-black text-primary text-base">R$ 400 no Pix</td>
                  <td className="p-4 sm:p-6">R$ 440 em até 10x s/ juros</td>
                  <td className="p-4 sm:p-6">8 Horas (Dia Todo)</td>
                </tr>
                <tr className="bg-white/5">
                  <td className="p-4 sm:p-6 font-bold text-white">Higienização Interna com Ozônio</td>
                  <td className="p-4 sm:p-6 font-black text-primary text-base">R$ 400 no Pix</td>
                  <td className="p-4 sm:p-6">R$ 440 em até 10x s/ juros</td>
                  <td className="p-4 sm:p-6">8 Horas (Dia Todo)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-white">Vitrificação de Carro Zero KM (VX45)</td>
                  <td className="p-4 sm:p-6 font-black text-primary text-base">R$ 500 à vista</td>
                  <td className="p-4 sm:p-6">R$ 550 em até 10x s/ juros</td>
                  <td className="p-4 sm:p-6">8 Horas (Dia Todo)</td>
                </tr>
                <tr className="bg-white/5">
                  <td className="p-4 sm:p-6 font-bold text-white">Vitrificação de Carro Usado (Com Polimento)</td>
                  <td className="p-4 sm:p-6 font-black text-primary text-base">R$ 1.500 à vista</td>
                  <td className="p-4 sm:p-6">R$ 1.650 em até 10x s/ juros</td>
                  <td className="p-4 sm:p-6">1 a 2 Dias de Serviço</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-white">Restauração de Lentes com Vapor de Polímero</td>
                  <td className="p-4 sm:p-6 font-black text-primary text-base">R$ 300 à vista (par)</td>
                  <td className="p-4 sm:p-6">R$ 330 em até 10x s/ juros</td>
                  <td className="p-4 sm:p-6">Com hora marcada</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* DÚVIDAS FREQUENTES (FAQ) GEO & SEO */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-[#050505] border-b border-white/5">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <h2 className="text-2xl sm:text-4xl font-heading font-black text-white uppercase tracking-tight text-center">
            Dúvidas sobre Estética Automotiva &amp; Lavação na Pagani Custom
          </h2>

          <div className="space-y-6">
            <div className="bg-[#080808] border border-white/10 p-6 rounded-lg space-y-2">
              <h3 className="text-lg font-heading font-bold text-white uppercase">Qual a diferença da Limpeza Premium para uma lavação comum de posto?</h3>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                A limpeza premium é um processo técnico de 4 horas que previne micro-riscos na pintura. Utilizamos pré-lavação snow foam com shampoo neutro, selante Jaça Hidro Fast com proteção hidrorrepelente, aspiração profunda de 2 motores IPC e protetor solar nos plásticos internos (Inner Pro Jaça).
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-lg space-y-2">
              <h3 className="text-lg font-heading font-bold text-white uppercase">Quanto tempo dura a vitrificação de pintura VX45?</h3>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                A vitrificação VX45 oferece proteção de até 3 anos realizando manutenções a cada 6 meses (com a aplicação do selante Hidro Fast). Se o veículo for lavado exclusivamente com produtos de pH neutro e mantido corretamente, a proteção e o brilho do verniz podem durar até 10 anos.
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-lg space-y-2">
              <h3 className="text-lg font-heading font-bold text-white uppercase">Como funciona a aplicação de Ozônio na higienização interna?</h3>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                A oxi-sanitização com gerador de Ozônio é o método mais avançado para esterilizar o interior do carro e os dutos de ar-condicionado. O gás Ozônio penetra em todos os tecidos, eliminando vírus, bactérias, fungos e odores desagradáveis sem o uso de produtos químicos agressivos.
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-lg space-y-2">
              <h3 className="text-lg font-heading font-bold text-white uppercase">Como agendar os serviços de estética automotiva?</h3>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                Os atendimentos são realizados com hora marcada na nossa oficina em Florianópolis (Costeira do Pirajubaé). Basta clicar nos botões de WhatsApp para falar diretamente conosco e escolher o melhor dia e horário para o seu veículo.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* CALL TO ACTION FINAL */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-black via-[#080808] to-black border-t border-white/10 text-center flex flex-col items-center justify-center relative">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-primary font-heading font-bold uppercase tracking-widest text-xs sm:text-sm">
            Atendimento com Hora Marcada em Florianópolis
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black uppercase text-white tracking-tight leading-none">
            Eleve o brilho e a proteção <br/>
            <span className="text-primary">do seu veículo hoje mesmo.</span>
          </h2>
          
          <p className="text-lg sm:text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed pt-2">
            Cuide do seu carro com quem domina técnicas avançadas e utiliza os melhores produtos do mundo. Agende sua limpeza premium, polimento ou vitrificação.
          </p>

          <div className="pt-6">
            <a 
              href={getWhatsAppUrl("Estética Automotiva")}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center px-10 py-6 bg-primary text-black font-heading font-extrabold uppercase tracking-[0.15em] text-base sm:text-lg hover:bg-white transition-all duration-300 shadow-[0_0_40px_rgba(245,231,32,0.3)] hover:shadow-[0_0_60px_rgba(245,231,32,0.6)] transform hover:-translate-y-1"
            >
              <span>💬 AGENDAR SERVIÇO DE ESTÉTICA NO WHATSAPP</span>
            </a>
          </div>
        </div>
      </section>

      {/* Schema JSON-LD para SEO local e serviços de estética automotiva */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "AutoRepair",
                "@id": "https://paganicustomfloripa.com.br/#localbusiness",
                "name": "Pagani Custom Floripa - Estética Automotiva & Lavação",
                "image": "https://paganicustomfloripa.com.br/images/logo.png",
                "telePhone": "+554832495596",
                "url": "https://paganicustomfloripa.com.br/estetica-automotiva/",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "R. Marcelino Cândido Machado, 79",
                  "addressLocality": "Florianópolis",
                  "addressRegion": "SC",
                  "postalCode": "88048-005",
                  "addressCountry": "BR"
                },
                "areaServed": [
                  { "@type": "AdministrativeArea", "name": "Florianópolis" },
                  { "@type": "AdministrativeArea", "name": "São José" },
                  { "@type": "AdministrativeArea", "name": "Palhoça" },
                  { "@type": "AdministrativeArea", "name": "Biguaçu" }
                ]
              },
              {
                "@type": "Service",
                "name": "Estética Automotiva & Lavação Premium em Florianópolis",
                "provider": {
                  "@type": "AutoRepair",
                  "name": "Pagani Custom Floripa"
                },
                "areaServed": "Florianópolis, SC",
                "description": "Serviços profissionais de estética automotiva e lavação premium em Florianópolis: Limpeza detalhada com selante Hidro Fast Jaça, Polimento comercial 1 etapa, Higienização profunda com Ozônio e Vitrificação de pintura VX45 para carros zero e usados."
              },
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "Quanto custa a limpeza premium detalhada na Pagani Custom Floripa?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "A Limpeza Premium custa R$ 200 e tem duração de 4 horas, incluindo pré-lavação snow foam, aplicação do selante Jaça Hidro Fast na pintura, aspiração com aspirador IPC de 2 motores e protetor solar nos plásticos internos (Inner Pro)."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Quanto custa o polimento e a vitrificação de pintura?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "O Polimento Comercial de 1 etapa custa R$ 400 no Pix ou R$ 440 em até 10x sem juros. A Vitrificação de Carro Zero KM com vitrificador VX45 custa R$ 500 à vista ou R$ 550 em até 10x. Para carros usados (incluindo polimento e correção), custa R$ 1.500 à vista ou R$ 1.650 em até 10x."
                    }
                  }
                ]
              }
            ]
          })
        }}
      />
    </article>
  );
}
