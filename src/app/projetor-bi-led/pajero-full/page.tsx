'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function PajeroFullUpgradePage() {
  const whatsappNumber = "554832495596";
  const whatsappMsg = encodeURIComponent("Tenho uma Pajero Full com farol fraco. Quero um orçamento para instalar o Projetor Bi-LED!");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

  return (
    <article className="bg-[#030303] min-h-screen font-sans text-white/90 overflow-hidden">
      
      {/* 1. HERO BRUTALISTA PREMIUM */}
      <section className="relative w-full flex flex-col justify-end pt-12 pb-16 md:pb-24 md:min-h-[85vh] px-4 sm:px-6 lg:px-12 border-b border-white/10">
        
        {/* Fundo Tipográfico Gigante */}
        <div className="absolute top-10 right-0 w-full overflow-hidden select-none pointer-events-none opacity-[0.03] z-0 flex justify-end">
          <div aria-hidden="true" className="text-[12vw] leading-none font-heading font-black whitespace-nowrap outline-text text-transparent text-right" style={{ WebkitTextStroke: '2px white' }}>
            PAJERO FULL
          </div>
        </div>

        {/* Vídeo de Fundo/Lateral (Pajero) */}
        <div className="absolute top-24 left-0 w-[80vw] lg:w-[45vw] h-[70vh] z-10 hidden md:block">
          <div className="relative w-full h-full shadow-[0_0_80px_rgba(0,0,0,0.95)] overflow-hidden border-r border-b border-primary/20">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
            >
              <source src="/images/pagina pegero/pajero-hero.webm" type="video/webm" />
              <source src="/images/pagina pegero/pajero-hero.mp4" type="video/mp4" />
              Seu navegador não suporta vídeos.
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#030303]"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent"></div>
          </div>
        </div>

        {/* Conteúdo à Direita */}
        <div className="relative z-20 w-full flex justify-start md:justify-end">
          <div className="max-w-3xl text-left md:text-right">
            <div className="inline-flex items-center justify-end space-x-3 mb-6 w-full">
              <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs">Defeito Crônico Resolvido</span>
              <span className="h-[2px] w-16 bg-primary"></span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] font-heading font-black text-white uppercase tracking-tighter leading-[0.9] mb-6">
              Farol Fraco na <br className="hidden lg:block"/>
              <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>Pajero Full?</span> <br/>
              <span className="text-primary">Descubra a Única Solução</span> <br className="hidden lg:block"/>
              Real de Alta Performance.
            </h1>

            {/* Bloco de Vídeo para Mobile */}
            <div className="block md:hidden my-8 w-full aspect-video rounded-lg overflow-hidden border border-white/10 relative shadow-[0_0_30px_rgba(245,231,32,0.1)] bg-zinc-950">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="object-cover w-full h-full"
              >
                <source src="/images/pagina pegero/pajero-hero.webm" type="video/webm" />
                <source src="/images/pagina pegero/pajero-hero.mp4" type="video/mp4" />
              </video>
            </div>
            
            <p className="text-lg md:text-xl font-light leading-relaxed text-white/80 border-l-4 md:border-l-0 md:border-r-4 border-primary pl-6 md:pl-0 md:pr-6 md:ml-auto max-w-xl">
              Se você é dono de uma Mitsubishi Pajero Full, sabe o quanto esse SUV é robusto. Porém, há um problemão crônico na iluminação original: com o tempo, o farol vai ficando cego. Mesmo que você coloque lâmpadas super potentes, o asfalto continua escuro. Isso acontece porque o refletor interno do projetor original derrete e queima, impedindo a luz de sair.
            </p>

            <div className="mt-10 flex justify-start md:justify-end">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center px-10 py-5 bg-primary text-black font-heading font-bold uppercase tracking-widest text-sm hover:bg-white transition-all duration-300 transform -skew-x-12"
              >
                <span className="block skew-x-12">💬 Falar com Especialista no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. O PROBLEMA DETALHADO */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Causa da Falha */}
          <div className="lg:col-span-6 space-y-8">
            <div className="inline-flex items-center space-x-2">
              <span className="h-[1px] w-8 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Por que a lâmpada não resolve?</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-heading font-black text-white uppercase tracking-tighter">
              O Projetor Interno <br/>
              <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>da Pajero Full Queima</span> <br/>
              e Perde o Cromado.
            </h2>

            <p className="text-lg text-white/70 font-light leading-relaxed">
              O projetor original da Pajero Full possui uma cúpula interna com revestimento espelhado (cromo). A lâmpada de Xenon original (ou halogênea) trabalha sob temperaturas elevadas. Com os anos de uso, esse cromo interno começa a descascar e queimar, criando uma mancha preta e opaca.
            </p>

            <div className="bg-[#050505] p-6 border-l-2 border-primary font-light text-white/80">
              <p>
                Como não há mais superfície espelhada para refletir a luz, qualquer lâmpada nova que você instale (mesmo de marcas premium ou Super LED) será inútil. A luz morre dentro do próprio farol.
              </p>
            </div>
          </div>

          {/* Comparativo Visual / Alerta */}
          <div className="lg:col-span-6">
            <div className="bg-[#080808] border border-white/10 p-8 md:p-12 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-primary/20 group-hover:border-primary transition-colors duration-500"></div>
              
              <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wide mb-8">
                Sintomas clássicos na Pajero Full:
              </h3>

              <ul className="space-y-6">
                <li className="flex items-start pb-6 border-b border-white/5">
                  <span className="text-primary font-heading font-bold text-xl mr-4">01.</span>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-wider">Perda de foco total</h4>
                    <p className="text-white/60 text-sm mt-1">A luz emitida fica espalhada, sem a linha de corte nítida no asfalto.</p>
                  </div>
                </li>
                <li className="flex items-start pb-6 border-b border-white/5">
                  <span className="text-primary font-heading font-bold text-xl mr-4">02.</span>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-wider">Luz fraca mesmo com Xenon novo</h4>
                    <p className="text-white/60 text-sm mt-1">Você gasta trocando as lâmpadas D1S/D2S e o rendimento continua péssimo.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-primary font-heading font-bold text-xl mr-4">03.</span>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-wider">Perigo em viagens noturnas</h4>
                    <p className="text-white/60 text-sm mt-1">Ausência de alcance na iluminação da pista, trazendo insegurança em rodovias escuras.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* 3. A SOLUÇÃO: RETROFIT COM PROJETOR BI-LED */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="relative h-[400px] lg:h-[550px] w-full bg-zinc-900 border border-white/10 overflow-hidden">
              <Image 
                src="/images/biled/projetorbiled.jpeg"
                alt="Processo de retrofit e instalação do Projetor Bi-LED na Pajero Full"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 bg-black/80 px-4 py-2 border-l-2 border-primary backdrop-blur-sm">
                <p className="text-xs uppercase tracking-widest font-heading font-bold text-white">Retrofit Ótico de Precisão · Pagani Custom</p>
              </div>
            </div>

            {/* Texto da Solução */}
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2">
                <span className="h-[1px] w-8 bg-primary"></span>
                <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Substituição Completa do Bloco</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tighter leading-none">
                Como a Pagani Custom <br/>
                <span className="text-primary">resolve o problema</span> <br/>
                do seu farol definitivamente
              </h2>

              <p className="text-lg text-white/80 font-light leading-relaxed">
                Na concessionária, a única alternativa dada é comprar um par de faróis novos, o que custa milhares de reais. Na <strong>Pagani Custom</strong>, nós realizamos a cirurgia interna do conjunto ótico:
              </p>

              <div className="space-y-4 text-white/70 font-light">
                <p>
                  1. **Abertura Técnica Controlada**: O farol é aberto em ambiente climatizado com maquinário térmico que preserva a integridade física da lente e da carcaça original.
                </p>
                <p>
                  2. **Substituição do Projetor**: Removemos o projetor antigo com o cromado deteriorado e instalamos o novo **Projetor Bi-LED de alta performance**, adaptando-o no encaixe de fábrica sem descaracterizar a estética interna.
                </p>
                <p>
                  3. **Vedação com Polímero Original**: Fechamos o farol utilizando selante importado de poliuretano térmico, garantindo estanqueidade total contra chuva, poeira e maresia.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="bg-black/50 p-6 border-l border-white/10 hover:border-primary transition-colors">
                  <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-2">Potência 4x Maior</h4>
                  <p className="text-white/60 text-sm leading-relaxed">A tecnologia Bi-LED projeta uma luz densa, uniforme e focada exatamente onde você precisa.</p>
                </div>
                <div className="bg-black/50 p-6 border-l border-white/10 hover:border-primary transition-colors">
                  <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-2">Sem Infiltrações</h4>
                  <p className="text-white/60 text-sm leading-relaxed">Oferecemos garantia completa de vedação contra umidade ou embaçamento.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. FOOTER / CTA PRINCIPAL */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-black border-t border-white/10 text-center flex flex-col items-center justify-center relative">
        
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-black uppercase text-white tracking-tight mb-6 max-w-5xl">
          Devolva a Segurança ao seu SUV com <span className="text-primary">Projetor Bi-LED</span>
        </h2>
        
        <p className="text-xl text-white/60 font-light max-w-2xl mb-12 leading-relaxed">
          Atendemos clientes de toda a Grande Florianópolis especializados no retrofit de Pajero Full. Agende o seu serviço e recupere o prazer de dirigir à noite.
        </p>

        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center justify-center px-12 py-6 bg-transparent overflow-hidden border-2 border-primary text-primary hover:text-black transition-colors duration-500 font-heading font-bold uppercase tracking-[0.2em] text-lg shadow-[0_0_30px_rgba(245,231,32,0.15)] hover:shadow-[0_0_50px_rgba(245,231,32,0.4)]"
        >
          <span className="absolute inset-0 w-full h-full -translate-x-full bg-primary group-hover:translate-x-0 transition-transform duration-500 ease-in-out z-0"></span>
          <span className="relative z-10 flex items-center">
            💬 Agendar Conserto de Farol da Pajero
            <svg className="w-5 h-5 ml-3 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </span>
        </a>
      </section>

      {/* Schema JSON-LD para SEO local e FAQs */}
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
                "@type": "Service",
                "name": "Troca de Projetor e Instalação de Bi-LED Pajero Full",
                "provider": {
                  "@type": "AutoRepair",
                  "name": "Pagani Custom Floripa"
                },
                "areaServed": "Florianópolis, SC",
                "description": "Conserto definitivo de farol fraco da Mitsubishi Pajero Full com troca do projetor interno original queimado por projetor Bi-LED de alta performance."
              },
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "Por que o farol da Pajero Full continua fraco mesmo trocando a lâmpada?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "O farol da Pajero Full fica fraco porque o refletor cromado interno do projetor original queima e perde o brilho ao longo dos anos. Como o cromo descasca, a luz emitida pela lâmpada não é projetada para o asfalto, inutilizando a troca de lâmpadas."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Qual é a solução para o projetor queimado da Pajero Full?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "A solução definitiva consiste em abrir o farol em laboratório especializado, remover o projetor queimado e instalar um novo Projetor Bi-LED de alta performance no local original, mantendo toda a estética e regulagens elétricas do carro."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Corro risco de ter infiltrações após a abertura dos faróis?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Não. Na Pagani Custom Floripa, realizamos a vedação dos faróis com polímero elástico importado de padrão original, oferecendo garantia completa contra qualquer infiltração ou embaçamento por umidade."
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
