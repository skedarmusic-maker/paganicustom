'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function VMHeadlightsPage() {
  const whatsappNumber = "554832495596";
  const whatsappMsg = encodeURIComponent("Olá! Gostaria de agendar a instalação das lâmpadas de LED da VM Headlights no meu carro na Pagani Custom.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

  // Estado para controlar a aba de linha selecionada ('platinum', 'ultra', 'gold', 'quantum')
  const [activeTab, setActiveTab] = useState<'platinum' | 'ultra' | 'gold' | 'quantum'>('quantum');

  // Imagens das linhas oficiais VM Headlights
  const lineImages = {
    platinum: [
      "/images/LED PARCEIROS PAGINA/platinum/vm-platinum-caixa-specs.jpeg",
      "/images/LED PARCEIROS PAGINA/platinum/vm-platinum-frontal.jpeg",
      "/images/LED PARCEIROS PAGINA/platinum/vm-platinum-detalhe-specs.jpeg",
      "/images/LED PARCEIROS PAGINA/platinum/vm-platinum-embalagem.jpeg",
    ],
    ultra: [
      "/images/LED PARCEIROS PAGINA/ultra/WhatsApp Image 2026-08-03 at 10.38.14 (5).jpeg",
      "/images/LED PARCEIROS PAGINA/ultra/WhatsApp Image 2026-08-03 at 10.38.12.jpeg",
    ],
    gold: [
      "/images/LED PARCEIROS PAGINA/gold/WhatsApp Image 2026-08-03 at 10.38.13 (4).jpeg",
      "/images/LED PARCEIROS PAGINA/gold/WhatsApp Image 2026-08-03 at 10.38.12 (3).jpeg",
      "/images/LED PARCEIROS PAGINA/gold/WhatsApp Image 2026-08-03 at 10.38.14 (1).jpeg",
      "/images/LED PARCEIROS PAGINA/gold/WhatsApp Image 2026-08-03 at 10.38.14 (3).jpeg",
      "/images/LED PARCEIROS PAGINA/gold/WhatsApp Image 2026-08-03 at 10.38.15.jpeg",
    ],
    quantum: [
      "/images/LED PARCEIROS PAGINA/quantum/WhatsApp Image 2026-08-03 at 10.38.11 (2).jpeg",
      "/images/LED PARCEIROS PAGINA/quantum/WhatsApp Image 2026-08-03 at 10.38.13 (1).jpeg",
      "/images/LED PARCEIROS PAGINA/quantum/WhatsApp Image 2026-08-03 at 10.38.13 (2).jpeg",
    ],
  };

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const handleTabChange = (tab: 'platinum' | 'ultra' | 'gold' | 'quantum') => {
    setActiveTab(tab);
    setActiveImageIndex(0);
  };

  return (
    <article className="bg-[#030303] min-h-screen font-sans text-white/90 overflow-hidden">
      
      {/* 1. HERO SECTION COM VÍDEO E IDENTIDADE VISUAL VM HEADLIGHTS */}
      <section className="relative w-full flex flex-col justify-end pt-16 pb-16 md:pb-24 md:min-h-[90vh] px-4 sm:px-6 lg:px-12 border-b border-white/10">
        
        {/* Fundo Tipográfico Gigante */}
        <div className="absolute top-10 right-0 w-full overflow-hidden select-none pointer-events-none opacity-[0.03] z-0 flex justify-end">
          <div aria-hidden="true" className="text-[14vw] leading-none font-heading font-black whitespace-nowrap outline-text text-transparent text-right" style={{ WebkitTextStroke: '2px white' }}>
            VM HEADLIGHTS
          </div>
        </div>

        {/* Vídeo / Banner Lateral Esquerdo (Desktop) */}
        <div className="absolute top-24 left-0 w-[80vw] lg:w-[45vw] h-[72vh] z-10 hidden md:block">
          <div className="relative w-full h-full shadow-[0_0_80px_rgba(0,0,0,0.95)] overflow-hidden border-r border-b border-primary/20">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
            >
              <source src="/images/LED PARCEIROS PAGINA/vm-led-showcase.webm" type="video/webm" />
              <source src="/images/LED PARCEIROS PAGINA/vm-led-showcase.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#030303]"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent"></div>
          </div>
        </div>

        {/* Conteúdo Principal à Direita */}
        <div className="relative z-20 w-full flex justify-start md:justify-end">
          <div className="max-w-3xl text-left md:text-right">
            
            <div className="inline-flex items-center justify-start md:justify-end space-x-3 mb-6 w-full">
              <span className="h-[2px] w-12 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs sm:text-sm">
                Revendedor Exclusivo Oficial · Florianópolis
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-heading font-black text-white uppercase tracking-tighter leading-[0.95] mb-6">
              Pagani Custom Floripa <br/>
              <span className="text-primary">&amp; VM Headlights</span> <br/>
              <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>A Iluminação Automotiva</span> <br/>
              Elevada ao Extremo.
            </h1>

            {/* Vídeo para Dispositivos Móveis */}
            <div className="block md:hidden my-6 w-full aspect-video rounded-lg overflow-hidden border border-white/10 relative shadow-[0_0_30px_rgba(245,231,32,0.15)] bg-zinc-950">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="object-cover w-full h-full"
              >
                <source src="/images/LED PARCEIROS PAGINA/vm-led-showcase.webm" type="video/webm" />
                <source src="/images/LED PARCEIROS PAGINA/vm-led-showcase.mp4" type="video/mp4" />
              </video>
            </div>
            
            <p className="text-base sm:text-lg md:text-xl font-light leading-relaxed text-white/80 border-l-4 md:border-l-0 md:border-r-4 border-primary pl-4 md:pl-0 md:pr-6 md:ml-auto max-w-xl">
              A marca exclusiva dos profissionais. Instalação completa com <strong>Lúmens Reais Aferidos</strong>, <strong>Peça + Mão de Obra Inclusa em até 10x sem juros</strong> e <strong>2 Anos de Garantia Total</strong>. Venda e aplicação exclusivas em nossa loja física.
            </p>

            {/* Badges de Destaque no Hero */}
            <div className="mt-6 flex flex-wrap justify-start md:justify-end gap-3">
              <span className="bg-primary/10 border border-primary/30 text-primary px-4 py-2 rounded-full text-xs font-heading font-extrabold uppercase tracking-wider">
                💳 Em até 10x sem juros (Peça + Instalação)
              </span>
              <span className="bg-white/5 border border-white/10 text-white/90 px-4 py-2 rounded-full text-xs font-heading font-extrabold uppercase tracking-wider">
                🏢 Exclusivo na Loja Física
              </span>
              <span className="bg-white/5 border border-white/10 text-white/90 px-4 py-2 rounded-full text-xs font-heading font-extrabold uppercase tracking-wider">
                🛡️ 2 Anos de Garantia
              </span>
            </div>

            <div className="mt-8 flex justify-start md:justify-end">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center px-8 py-4 sm:px-10 sm:py-5 bg-primary text-black font-heading font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-white transition-all duration-300 transform -skew-x-12 shadow-[0_0_30px_rgba(245,231,32,0.3)]"
              >
                <span className="block skew-x-12">💬 Agende pelo WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 1: A EXCLUSIVIDADE & REGRA DE COMERCIALIZAÇÃO */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Texto de Exclusividade */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2">
                <span className="h-[1px] w-8 bg-primary"></span>
                <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Fornecimento Restrito e Protegido</span>
              </div>
              
              <h2 className="text-2xl sm:text-4xl font-heading font-black text-white uppercase tracking-tighter leading-tight">
                Você sabia que os melhores LEDs do mercado <br/>
                <span className="text-primary">não são encontrados em qualquer loja?</span>
              </h2>

              <p className="text-base sm:text-lg text-white/75 font-light leading-relaxed">
                A <strong>VM Headlights</strong> é reconhecida nacionalmente como a <em>&quot;Marca dos Profissionais&quot;</em>. Com uma política rigorosa de fornecimento exclusivo, a VM <strong>não comercializa seus produtos pela internet (como Mercado Livre ou Shopee)</strong>. A venda e a aplicação são realizadas <strong>exclusivamente em lojas parceiras credenciadas</strong>.
              </p>

              {/* Bloco de Lúmens Reais x Falsos da Internet */}
              <div className="bg-[#0c0c0c] border border-white/10 p-6 rounded-xl space-y-3">
                <div className="flex items-center space-x-3 text-primary font-heading font-extrabold text-sm uppercase tracking-wider">
                  <span>⚠️ MEDIÇÃO DE LÚMENS REAIS (SEM PROPAGANDA ENGANOSA)</span>
                </div>
                <p className="text-sm font-light text-white/80 leading-relaxed">
                  Existe uma grande quantidade de lâmpadas LED genéricas na internet anunciando 30.000 ou 50.000 lúmens sem nenhuma fiscalização. Na VM Headlights, cada lúmen informado é <strong>100% real, medido com precisão e entregue no asfalto</strong>.
                </p>
              </div>

              <div className="bg-[#080808] p-6 border-l-2 border-primary font-light text-white/85 rounded-r-lg">
                <p className="text-sm sm:text-base leading-relaxed">
                  A <strong>Pagani Custom Floripa</strong> tem o orgulho de ser o <strong>revendedor exclusivo e oficial da VM Headlights</strong> na nossa região. Todos os nossos projetos incluem <strong>a peça original + a mão de obra especializada em até 10x sem juros</strong> com <strong>garantia de fábrica de até 2 anos</strong> (1 ano na linha Platinum e 2 anos nas linhas Ultra, Gold e Quantum).
                </p>
              </div>
            </div>

            {/* Imagem de Destaque / Embalagem sem cortes */}
            <div className="lg:col-span-5">
              <div className="relative h-[380px] sm:h-[480px] w-full rounded-xl overflow-hidden border border-white/10 shadow-2xl group bg-zinc-950 flex items-center justify-center p-2">
                <Image 
                  src="/images/LED PARCEIROS PAGINA/WhatsApp Image 2026-08-03 at 10.38.14.jpeg"
                  alt="Kit de Lâmpadas VM Headlights na Pagani Custom Floripa"
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute bottom-6 left-6 right-6 z-10">
                  <span className="bg-primary text-black font-heading font-extrabold uppercase text-[10px] tracking-widest px-3 py-1 rounded inline-block mb-2">
                    🛡️ 2 Anos de Garantia Total
                  </span>
                  <p className="text-sm font-bold text-white uppercase tracking-wider">
                    Instalação na Loja Física em até 10x sem juros
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SEÇÃO 2: NOSSAS LINHAS, VALORES E CONDIÇÕES */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-[#050505] border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs block">
              Valores Transparentes · Peça + Mão de Obra Inclusa
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-black uppercase text-white tracking-tight">
              Linhas Oficiais &amp; <span className="text-primary">Condições de Pagamento</span>
            </h2>
            <p className="text-base sm:text-lg text-white/60 font-light">
              Instalação profissional executada em nossa oficina em Florianópolis. Todos os valores incluem o par de lâmpadas LED originais, instalação técnica por especialista, regulagem e <strong>Garantia Direta de Fábrica</strong>:
            </p>
          </div>

          {/* Seletores de Linha (Abas) */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <button
              onClick={() => handleTabChange('platinum')}
              className={`px-6 py-3 rounded-full font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 border ${
                activeTab === 'platinum' 
                  ? 'bg-gradient-to-r from-slate-200 to-zinc-400 text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.4)] scale-105' 
                  : 'bg-zinc-900/80 text-white/70 border-white/10 hover:border-slate-400'
              }`}
            >
              🛡️ Platinum Series (10.000 Lúmens · R$ 300 em 10x)
            </button>
            <button
              onClick={() => handleTabChange('ultra')}
              className={`px-6 py-3 rounded-full font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 border ${
                activeTab === 'ultra' 
                  ? 'bg-blue-500 text-white border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.5)] scale-105' 
                  : 'bg-zinc-900/80 text-white/70 border-white/10 hover:border-blue-500/50'
              }`}
            >
              💎 Ultra Series (13.000 Lúmens · R$ 500 em 10x)
            </button>
            <button
              onClick={() => handleTabChange('gold')}
              className={`px-6 py-3 rounded-full font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 border ${
                activeTab === 'gold' 
                  ? 'bg-amber-500 text-black border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.4)] scale-105' 
                  : 'bg-zinc-900/80 text-white/70 border-white/10 hover:border-amber-500/50'
              }`}
            >
              🏆 Gold Series (14.000 Lúmens · R$ 500 em 10x)
            </button>
            <button
              onClick={() => handleTabChange('quantum')}
              className={`px-6 py-3 rounded-full font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 border ${
                activeTab === 'quantum' 
                  ? 'bg-primary text-black border-primary shadow-[0_0_25px_rgba(245,231,32,0.6)] scale-105' 
                  : 'bg-zinc-900/80 text-white/70 border-white/10 hover:border-primary/50'
              }`}
            >
              ⚡ Quantum Series (20.000 Lúmens · A MAIS TOP · R$ 600 em 10x)
            </button>
          </div>

          {/* Conteúdo da Aba Ativa */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#080808] border border-white/10 p-6 sm:p-10 rounded-2xl shadow-2xl">
            
            {/* Visualizador de Galeria da Linha */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative h-[320px] sm:h-[420px] w-full rounded-xl overflow-hidden border border-white/10 bg-black">
                <Image 
                  src={lineImages[activeTab][activeImageIndex]}
                  alt={`Lâmpadas LED VM Headlights ${activeTab.toUpperCase()} Series`}
                  fill
                  className="object-contain p-2"
                />
              </div>

              {/* Minutias de Imagens da Linha */}
              <div className="flex gap-3 overflow-x-auto pb-2">
                {lineImages[activeTab].map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden border transition-all flex-shrink-0 ${
                      activeImageIndex === idx ? 'border-primary ring-2 ring-primary/40' : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image src={imgUrl} alt="Thumbnail VM" fill className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Informações Técnicas da Linha */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* PLATINUM */}
              {activeTab === 'platinum' && (
                <div className="space-y-6 animate-fade-in-up">
                  <div className="inline-flex items-center space-x-2">
                    <span className="px-3 py-1 bg-white/15 text-slate-200 font-heading font-extrabold text-xs uppercase tracking-widest border border-white/30 rounded">
                      🛡️ Platinum Series
                    </span>
                    <span className="text-zinc-400 font-bold text-xs uppercase">Linha de Entrada Oficial · Custo-Benefício</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-heading font-black text-white uppercase tracking-tight">
                    EVO Headlight Platinum: Iluminação de Verdade ao seu Alcance
                  </h3>
                  
                  <p className="text-white/70 font-light text-base leading-relaxed">
                    A linha <strong>Platinum Series (EVO Headlight by VM Headlights)</strong> foi concebida para quem deseja abandonar as lâmpadas amarelas halogêneas ou fugir de LEDs genéricos sem foco. Com <strong>10.000 Lúmens reais</strong>, chip <strong>CSP 3570 Duplo Alemão</strong> e base em cobre, ela garante iluminação potente, foco cirúrgico e durabilidade sem pesar no bolso.
                  </p>

                  {/* Bloco de Valor e Condição */}
                  <div className="bg-zinc-900/90 border border-white/20 p-5 rounded-xl space-y-1 shadow-[0_0_30px_rgba(255,255,255,0.08)]">
                    <span className="text-xs uppercase font-bold tracking-widest text-slate-300 block">Investimento Completo (Peça + Instalação)</span>
                    <div className="flex items-baseline space-x-3">
                      <span className="text-3xl sm:text-4xl font-heading font-black text-white">R$ 300</span>
                      <span className="text-primary font-bold text-sm">em até 10x sem juros de R$ 30,00</span>
                    </div>
                    <p className="text-xs text-white/60 pt-1">Incluso: Par de lâmpadas VM Platinum + Instalação técnica especializada + 1 Ano de Garantia de Fábrica.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="bg-black/60 p-4 border-l-2 border-slate-300 rounded-r">
                      <span className="text-xs uppercase font-bold text-slate-300 block mb-1">Tecnologia Alemã</span>
                      <p className="text-sm font-semibold text-white">Chip CSP 3570 Duplo (10.000 Lúmens)</p>
                    </div>
                    <div className="bg-black/60 p-4 border-l-2 border-slate-300 rounded-r">
                      <span className="text-xs uppercase font-bold text-slate-300 block mb-1">Dissipação Robusta</span>
                      <p className="text-sm font-semibold text-white">Alumínio de Aviação + Base em Cobre</p>
                    </div>
                    <div className="bg-black/60 p-4 border-l-2 border-slate-300 rounded-r">
                      <span className="text-xs uppercase font-bold text-slate-300 block mb-1">Compatibilidade Total</span>
                      <p className="text-sm font-semibold text-white">Canbus Integrado · Bivolt 9-36V</p>
                    </div>
                    <div className="bg-black/60 p-4 border-l-2 border-slate-300 rounded-r">
                      <span className="text-xs uppercase font-bold text-slate-300 block mb-1">Resistência Extrema</span>
                      <p className="text-sm font-semibold text-white">IP68 à Prova D&apos;Água · 50.000h Vida Útil</p>
                    </div>
                  </div>
                </div>
              )}

              {/* ULTRA */}
              {activeTab === 'ultra' && (
                <div className="space-y-6 animate-fade-in-up">
                  <div className="inline-flex items-center space-x-2">
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 font-heading font-extrabold text-xs uppercase tracking-widest border border-blue-500/30 rounded">
                      💎 Ultra Series
                    </span>
                    <span className="text-blue-300 font-bold text-xs uppercase">100% Plug &amp; Play Compacta</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-heading font-black text-white uppercase tracking-tight">
                    Tamanho Original: Encaixe Perfeito em 100% dos Veículos
                  </h3>
                  
                  <p className="text-white/70 font-light text-base leading-relaxed">
                    A grande vantagem da linha <strong>Ultra Series</strong> é o seu formato ultra compacto. Ela possui o exato tamanho da lâmpada halogênea original do veículo, cabendo no farol de 100% dos carros sem precisar adaptar tampas traseiras.
                  </p>

                  {/* Bloco de Valor e Condição */}
                  <div className="bg-blue-950/40 border border-blue-500/30 p-5 rounded-xl space-y-1">
                    <span className="text-xs uppercase font-bold tracking-widest text-blue-400 block">Investimento Completo (Peça + Instalação)</span>
                    <div className="flex items-baseline space-x-3">
                      <span className="text-3xl sm:text-4xl font-heading font-black text-white">R$ 500</span>
                      <span className="text-blue-300 font-bold text-sm">em até 10x sem juros de R$ 50,00</span>
                    </div>
                    <p className="text-xs text-white/60 pt-1">Incluso: Par de lâmpadas VM Ultra + Mão de obra técnica especializada + 2 Anos de Garantia.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="bg-black/60 p-4 border-l-2 border-blue-500 rounded-r">
                      <span className="text-xs uppercase font-bold text-blue-400 block mb-1">Performance Real</span>
                      <p className="text-sm font-semibold text-white">13.000 Lúmens Aferidos</p>
                    </div>
                    <div className="bg-black/60 p-4 border-l-2 border-blue-500 rounded-r">
                      <span className="text-xs uppercase font-bold text-blue-400 block mb-1">Diferencial Único</span>
                      <p className="text-sm font-semibold text-white">Tamanho idêntico à lâmpada original</p>
                    </div>
                  </div>
                </div>
              )}

              {/* GOLD */}
              {activeTab === 'gold' && (
                <div className="space-y-6 animate-fade-in-up">
                  <div className="inline-flex items-center space-x-2">
                    <span className="px-3 py-1 bg-amber-500/20 text-amber-400 font-heading font-extrabold text-xs uppercase tracking-widest border border-amber-500/30 rounded">
                      🏆 Gold Series
                    </span>
                    <span className="text-white/40 text-xs">Alta Eficiência e Foco Perfeito</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-heading font-black text-white uppercase tracking-tight">
                    Alta Eficiência e Foco Perfeito (14k Lúmens)
                  </h3>
                  
                  <p className="text-white/70 font-light text-base leading-relaxed">
                    A linha Gold entrega um foco extremamente nítido com corte perfeito na pista. Construída em Alumínio de Aviação com base em cobre para máxima durabilidade.
                  </p>

                  {/* Bloco de Valor e Condição */}
                  <div className="bg-amber-950/40 border border-amber-500/30 p-5 rounded-xl space-y-1">
                    <span className="text-xs uppercase font-bold tracking-widest text-amber-400 block">Investimento Completo (Peça + Instalação)</span>
                    <div className="flex items-baseline space-x-3">
                      <span className="text-3xl sm:text-4xl font-heading font-black text-white">R$ 500</span>
                      <span className="text-amber-300 font-bold text-sm">em até 10x sem juros de R$ 50,00</span>
                    </div>
                    <p className="text-xs text-white/60 pt-1">Incluso: Par de lâmpadas VM Gold + Mão de obra técnica especializada + 2 Anos de Garantia.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="bg-black/60 p-4 border-l-2 border-amber-500 rounded-r">
                      <span className="text-xs uppercase font-bold text-amber-400 block mb-1">Performance Real</span>
                      <p className="text-sm font-semibold text-white">14.000 Lúmens Aferidos</p>
                    </div>
                    <div className="bg-black/60 p-4 border-l-2 border-amber-500 rounded-r">
                      <span className="text-xs uppercase font-bold text-amber-400 block mb-1">Tecnologia</span>
                      <p className="text-sm font-semibold text-white">Chip LED CSP Alemão com Foco Perfeito</p>
                    </div>
                  </div>
                </div>
              )}

              {/* QUANTUM */}
              {activeTab === 'quantum' && (
                <div className="space-y-6 animate-fade-in-up">
                  <div className="inline-flex items-center space-x-2">
                    <span className="px-3 py-1 bg-primary/20 text-primary font-heading font-extrabold text-xs uppercase tracking-widest border border-primary/30 rounded">
                      ⚡ Quantum Series
                    </span>
                    <span className="text-primary font-bold text-xs uppercase">🏆 A MAIS TOP DO MERCADO (20k Lúmens)</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-heading font-black text-white uppercase tracking-tight">
                    Potência Extrema: A Linha Mais TOP do Mercado
                  </h3>
                  
                  <p className="text-white/70 font-light text-base leading-relaxed">
                    A <strong>Quantum Series</strong> é o topo de linha absoluto da iluminação automotiva. Com incríveis <strong>20.000 Lúmens reais</strong> e resfriamento por 2 tubos de cobre (Dual Pipe), ela entrega o máximo de potência que o seu veículo pode receber.
                  </p>

                  {/* Bloco de Valor e Condição */}
                  <div className="bg-yellow-950/50 border border-primary/40 p-5 rounded-xl space-y-1 shadow-[0_0_30px_rgba(245,231,32,0.15)]">
                    <span className="text-xs uppercase font-bold tracking-widest text-primary block">Investimento Completo (Peça + Instalação)</span>
                    <div className="flex items-baseline space-x-3">
                      <span className="text-3xl sm:text-4xl font-heading font-black text-white">R$ 600</span>
                      <span className="text-primary font-bold text-sm">em até 10x sem juros de R$ 60,00</span>
                    </div>
                    <p className="text-xs text-white/60 pt-1">Incluso: Par de lâmpadas VM Quantum + Mão de obra técnica especializada + 2 Anos de Garantia.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="bg-black/60 p-4 border-l-2 border-primary rounded-r">
                      <span className="text-xs uppercase font-bold text-primary block mb-1">Performance Suprema</span>
                      <p className="text-sm font-semibold text-white">20.000 Lúmens Reais (A Mais Forte!)</p>
                    </div>
                    <div className="bg-black/60 p-4 border-l-2 border-primary rounded-r">
                      <span className="text-xs uppercase font-bold text-primary block mb-1">Resfriamento Extremo</span>
                      <p className="text-sm font-semibold text-white">2 Tubos de Cobre + Alumínio de Aviação</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-4">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center px-8 py-4 bg-primary text-black font-heading font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-white transition-all shadow-[0_0_20px_rgba(245,231,32,0.3)]"
                >
                  <span>💬 Agende pelo WhatsApp a instalação da {activeTab.toUpperCase()}</span>
                </a>
              </div>

            </div>

          </div>

          {/* TABELA COMPARATIVA DE ESPECIFICAÇÕES E VALORES */}
          <div className="mt-16 overflow-x-auto">
            <table className="w-full text-left border-collapse bg-black border border-white/10 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-zinc-900 border-b border-white/10 text-white font-heading text-xs sm:text-sm uppercase tracking-wider">
                  <th className="p-4 sm:p-6">Linha VM Headlights</th>
                  <th className="p-4 sm:p-6 text-slate-200">🛡️ Platinum (Entrada)</th>
                  <th className="p-4 sm:p-6 text-blue-400">💎 Ultra Series</th>
                  <th className="p-4 sm:p-6 text-amber-400">🏆 Gold Series</th>
                  <th className="p-4 sm:p-6 text-primary">⚡ Quantum (A Mais TOP!)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm font-light text-white/80">
                <tr className="bg-white/5">
                  <td className="p-4 sm:p-6 font-bold text-white">Investimento (Peça + Instalação)</td>
                  <td className="p-4 sm:p-6 font-extrabold text-white text-base">R$ 300 em 10x s/ juros</td>
                  <td className="p-4 sm:p-6 font-bold text-blue-300">R$ 500 em 10x s/ juros</td>
                  <td className="p-4 sm:p-6 font-bold text-amber-300">R$ 500 em 10x s/ juros</td>
                  <td className="p-4 sm:p-6 font-black text-primary text-base">R$ 600 em 10x s/ juros</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-white">Fluxo Luminoso Real</td>
                  <td className="p-4 sm:p-6 font-semibold text-white">10.000 Lúmens Reais</td>
                  <td className="p-4 sm:p-6 font-semibold text-blue-300">13.000 Lúmens Aferidos</td>
                  <td className="p-4 sm:p-6">14.000 Lúmens Aferidos</td>
                  <td className="p-4 sm:p-6 font-bold text-primary">20.000 Lúmens (Máxima Potência)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-white">Tecnologia do Chip</td>
                  <td className="p-4 sm:p-6 text-white">CSP 3570 Duplo Alemão</td>
                  <td className="p-4 sm:p-6 text-blue-300">CSP Miniaturizado OEM</td>
                  <td className="p-4 sm:p-6 text-amber-300">CSP de Alta Intensidade</td>
                  <td className="p-4 sm:p-6 text-primary font-bold">Multi-Core CSP Turbo</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-white">Formato &amp; Encaixe</td>
                  <td className="p-4 sm:p-6 text-white">Design Compacto (68x32mm)</td>
                  <td className="p-4 sm:p-6 font-bold text-blue-300">Tamanho Original (100% Plug &amp; Play)</td>
                  <td className="p-4 sm:p-6">Tamanho Padrão com Cooler</td>
                  <td className="p-4 sm:p-6 font-bold text-primary">Alta Performance com Dual Pipe</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-white">Garantia de Fábrica</td>
                  <td className="p-4 sm:p-6 font-bold text-amber-400">1 Ano de Garantia</td>
                  <td className="p-4 sm:p-6 font-bold text-emerald-400">2 Anos de Garantia</td>
                  <td className="p-4 sm:p-6 font-bold text-emerald-400">2 Anos de Garantia</td>
                  <td className="p-4 sm:p-6 font-bold text-emerald-400">2 Anos de Garantia</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-white">Local de Venda &amp; Aplicação</td>
                  <td className="p-4 sm:p-6 text-white/80">Exclusivo na Loja Física</td>
                  <td className="p-4 sm:p-6 text-white/80">Exclusivo na Loja Física</td>
                  <td className="p-4 sm:p-6 text-white/80">Exclusivo na Loja Física</td>
                  <td className="p-4 sm:p-6 font-bold text-primary">Exclusivo na Loja Física</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* SEÇÃO 3: PROVA SOCIAL / POR QUE ESCOLHER A VM NA PAGANI? */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2">
                <span className="h-[1px] w-8 bg-primary"></span>
                <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Instalação Técnica de Precisão</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-heading font-black text-white uppercase tracking-tight">
                Por que escolher a VM Headlights <br/>
                <span className="text-primary">na Pagani Custom Floripa?</span>
              </h2>

              <p className="text-base sm:text-lg text-white/75 font-light leading-relaxed">
                Profissionais e diretores de todo o país atestam: a VM entrega qualidade, foco perfeito e eficiência que superam qualquer outra marca convencional. Nós, da <strong>Pagani Custom Floripa</strong>, aliamos essa tecnologia incomparável a uma instalação técnica de precisão em nossa oficina em Florianópolis.
              </p>

              <ul className="space-y-4 pt-2">
                <li className="flex items-start space-x-3">
                  <span className="text-primary font-bold text-lg">✓</span>
                  <span className="text-white/80 text-sm sm:text-base"><strong>Peça + Mão de Obra Inclusa</strong>: Instalação pronta sem surpresas ou cobranças extras.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-primary font-bold text-lg">✓</span>
                  <span className="text-white/80 text-sm sm:text-base"><strong>Facilidade no Cartão</strong>: Parcelamento em até 10x sem juros.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-primary font-bold text-lg">✓</span>
                  <span className="text-white/80 text-sm sm:text-base"><strong>2 Anos de Garantia Total</strong>: Cobertura completa de fábrica diretamente conosco.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-primary font-bold text-lg">✓</span>
                  <span className="text-white/80 text-sm sm:text-base"><strong>Instalação 100% Plug &amp; Play</strong>: Preserva a fiação original e a garantia do veículo.</span>
                </li>
              </ul>
            </div>

            {/* Galeria Grid com Imagens Soltas da Parceria */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative h-48 sm:h-64 rounded-xl overflow-hidden border border-white/10 group">
                <Image 
                  src="/images/LED PARCEIROS PAGINA/WhatsApp Image 2026-08-03 at 10.38.11.jpeg" 
                  alt="Instalação VM Headlights" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="relative h-48 sm:h-64 rounded-xl overflow-hidden border border-white/10 group">
                <Image 
                  src="/images/LED PARCEIROS PAGINA/WhatsApp Image 2026-08-03 at 10.38.12 (1).jpeg" 
                  alt="Lâmpadas LED VM" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="relative h-48 sm:h-64 rounded-xl overflow-hidden border border-white/10 group">
                <Image 
                  src="/images/LED PARCEIROS PAGINA/WhatsApp Image 2026-08-03 at 10.38.13 (3).jpeg" 
                  alt="Parceria Pagani e VM Headlights" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="relative h-48 sm:h-64 rounded-xl overflow-hidden border border-white/10 group bg-zinc-950">
                <Image 
                  src="/images/LED PARCEIROS PAGINA/platinum/vm-platinum-caixa-specs.jpeg" 
                  alt="Linha Platinum EVO Headlight by VM Headlights na Pagani Custom" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
                <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white uppercase bg-black/80 px-2 py-1 rounded border border-white/10">
                  🛡️ Platinum 10.000 Lúmens (R$ 300)
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* CALL TO ACTION PRINCIPAL */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-black via-[#080808] to-black border-t border-white/10 text-center flex flex-col items-center justify-center relative">
        
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-primary font-heading font-bold uppercase tracking-widest text-xs sm:text-sm">
            Exclusividade em Florianópolis · Venda e Instalação em Nossa Loja
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black uppercase text-white tracking-tight leading-none">
            Pronto para enxergar além? <br/>
            <span className="text-primary">Não se contente com o básico.</span> <br/>
            Exija a marca dos profissionais.
          </h2>
          
          <p className="text-lg sm:text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed pt-2">
            Fale conosco e agende o horário para instalar a sua linha da VM Headlights (Platinum, Ultra, Gold ou Quantum) na Pagani Custom Floripa.
          </p>

          <div className="pt-6">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center px-10 py-6 bg-primary text-black font-heading font-extrabold uppercase tracking-[0.15em] text-base sm:text-lg hover:bg-white transition-all duration-300 shadow-[0_0_40px_rgba(245,231,32,0.3)] hover:shadow-[0_0_60px_rgba(245,231,32,0.6)] transform hover:-translate-y-1"
            >
              <span>💬 Agende pelo WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Schema JSON-LD para SEO local e produtos */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "AutoRepair",
                "@id": "https://paganicustomfloripa.com.br/#localbusiness",
                "name": "Pagani Custom Floripa",
                "image": "https://paganicustomfloripa.com.br/images/logo.png",
                "telePhone": "+554832495596",
                "url": "https://paganicustomfloripa.com.br",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "R. Marcelino Cândido Machado, 79",
                  "addressLocality": "Florianópolis",
                  "addressRegion": "SC",
                  "postalCode": "88048-005",
                  "addressCountry": "BR"
                },
                "areaServed": {
                  "@type": "AdministrativeArea",
                  "name": "Florianópolis"
                }
              },
              {
                "@type": "Brand",
                "name": "VM Headlights",
                "description": "Marca de iluminação automotiva de elite fornecida exclusivamente a instaladores profissionais com 2 anos de garantia."
              },
              {
                "@type": "Service",
                "name": "Revenda Oficial e Instalação de Lâmpadas LED VM Headlights",
                "provider": {
                  "@type": "AutoRepair",
                  "name": "Pagani Custom Floripa"
                },
                "areaServed": "Florianópolis, SC",
                "description": "Revendedor oficial e exclusivo das linhas Platinum (R$ 300 - Entrada), Ultra (R$ 500), Gold (R$ 500) e Quantum (R$ 600 - A mais TOP) da VM Headlights em Florianópolis com até 2 Anos de Garantia e mão de obra inclusa."
              }
            ]
          })
        }}
      />
    </article>
  );
}
