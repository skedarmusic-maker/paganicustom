import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://paganicustomfloripa.com.br/projetor-bi-led/palhoca/',
  },
  title: 'Projetor Bi-LED & Retrofit de Faróis em Palhoça SC | Pagani Custom',
  description: 'Especialista em iluminação automotiva e retrofit de faróis para motoristas de Palhoça, Pedra Branca e Pagani. Projetor Bi-LED, Lâmpadas LED VM e Conserto de DRL com atendimento rápido em Florianópolis.',
  keywords: [
    'projetor bi led palhoca',
    'retrofit de farol palhoca',
    'iluminacao automotiva pedra branca',
    'conserto drl palhoca',
    'lampadas led vm headlights palhoca',
    'mascara negra palhoca'
  ]
};

export default function ProjetorBiLedPalhocaPage() {
  const whatsappUrl = "https://wa.me/554832495596?text=Ol%C3%A1!%20Moro%20em%20Palho%C3%A7a%20e%20gostaria%20de%20um%20or%C3%A7amento%20para%20Retrofit%20/  %20Projetor%20Bi-LED.";

  return (
    <article className="bg-[#030303] min-h-screen font-sans text-white/90 overflow-hidden">
      
      {/* HERO SECTION COM VÍDEO REAL E CONVERSÃO DIRETA */}
      <section className="relative w-full flex flex-col justify-end pt-24 pb-16 md:pb-28 md:min-h-[88vh] px-4 sm:px-6 lg:px-12 border-b border-white/10">
        
        {/* Fundo Tipográfico Gigante */}
        <div className="absolute top-10 right-0 w-full overflow-hidden select-none pointer-events-none opacity-[0.02] z-0 flex justify-end">
          <div aria-hidden="true" className="text-[12vw] leading-none font-heading font-black whitespace-nowrap outline-text text-transparent text-right" style={{ WebkitTextStroke: '2px white' }}>
            PROJETOR BI-LED PALHOÇA
          </div>
        </div>

        {/* Banner Lateral Esquerdo (Desktop) */}
        <div className="absolute top-28 left-0 w-[80vw] lg:w-[45vw] h-[68vh] z-10 hidden md:block">
          <div className="relative w-full h-full shadow-[0_0_80px_rgba(0,0,0,0.95)] overflow-hidden border-r border-b border-primary/20">
            <video 
              src="/images/biled/snapinsta-1786467115915.mp4" 
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#030303]"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent"></div>
          </div>
        </div>

        {/* Conteúdo Principal de SEO à Direita */}
        <div className="relative z-20 w-full flex justify-start md:justify-end">
          <div className="max-w-3xl text-left md:text-right">
            
            <div className="inline-flex items-center justify-start md:justify-end space-x-3 mb-6 w-full">
              <span className="h-[2px] w-12 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs">
                Atendimento Especializado para Palhoça &amp; Região
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-heading font-black text-white uppercase tracking-tighter leading-[0.95] mb-6">
              Projetor Bi-LED &amp; <br/>
              Retrofit de Faróis <br/>
              <span className="text-primary">em Palhoça (SC)</span>
            </h1>

            {/* Imagem de Destaque para Mobile */}
            <div className="block md:hidden my-6 w-full aspect-video rounded-lg overflow-hidden border border-white/10 relative shadow-[0_0_30px_rgba(245,231,32,0.1)]">
              <video 
                src="/images/biled/snapinsta-1786467115915.mp4" 
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover" 
              />
            </div>
            
            <p className="text-base sm:text-lg md:text-xl font-light leading-relaxed text-white/80 border-l-4 md:border-l-0 md:border-r-4 border-primary pl-4 md:pl-0 md:pr-6 md:ml-auto max-w-xl">
              Solução definitiva de iluminação automotiva para motoristas de <strong>Palhoça, Pedra Branca e Bairro Pagani</strong>. Elimine o farol fraco, recupere o alcance noturno e viaje com segurança total pela BR-101 e Via Expressa.
            </p>

            <div className="mt-8 flex justify-start md:justify-end">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center px-8 py-4 sm:px-10 sm:py-5 bg-primary text-black font-heading font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-white transition-all duration-300 transform -skew-x-12 shadow-[0_0_30px_rgba(245,231,32,0.25)]"
              >
                <span className="block skew-x-12">💬 Agendar Avaliação no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO LOGÍSTICA & PROXIMIDADE REAL */}
      <section className="py-16 px-4 sm:px-6 lg:px-12 bg-zinc-950 border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-[#080808] border border-white/10 p-6 rounded-xl space-y-3 hover:border-primary/50 transition-all">
            <div className="flex items-center space-x-3 text-primary">
              <span className="text-2xl">🚗</span>
              <h3 className="font-heading font-bold uppercase text-white text-base">Apenas 15 Minutos de Palhoça</h3>
            </div>
            <p className="text-xs text-white/70 font-light leading-relaxed">
              Localização estratégica logo após o Túnel Antonieta de Barros (Costeira do Pirajubaé). Acesso direto e rápido via BR-282 (Via Expressa) e Ponte Pedro Ivo Campos.
            </p>
          </div>

          <div className="bg-[#080808] border border-white/10 p-6 rounded-xl space-y-3 hover:border-primary/50 transition-all">
            <div className="flex items-center space-x-3 text-primary">
              <span className="text-2xl">📅</span>
              <h3 className="font-heading font-bold uppercase text-white text-base">Hora Marcada &amp; Agilidade</h3>
            </div>
            <p className="text-xs text-white/70 font-light leading-relaxed">
              Agendamento individualizado para clientes de Palhoça. Deixe o veículo pela manhã em nosso galpão e retire pronto no final da tarde com teste de regulagem ótica.
            </p>
          </div>

          <div className="bg-[#080808] border border-white/10 p-6 rounded-xl space-y-3 hover:border-primary/50 transition-all">
            <div className="flex items-center space-x-3 text-primary">
              <span className="text-2xl">🛡️</span>
              <h3 className="font-heading font-bold uppercase text-white text-base">Estrutura &amp; Segurança</h3>
            </div>
            <p className="text-xs text-white/70 font-light leading-relaxed">
              Galpão próprio com estacionamento coberto e monitorado. Garantia contratual de 2 anos nas lâmpadas VM Headlights e garantia total de vedação contra umidade.
            </p>
          </div>

        </div>
      </section>

      {/* SEÇÃO 1: PEDRA BRANCA & PALHOÇA - FOCO EM BI-LED E RETROFIT */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Texto Comercial Focado na Dor do Cliente */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2">
              <span className="h-[1px] w-8 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Upgrade de Iluminação Automotiva</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-white uppercase tracking-tighter leading-tight">
              Instalação de Projetor Bi-LED <br/>
              <span className="text-primary">para Motoristas da Pedra Branca</span>
            </h2>

            <p className="text-base text-white/75 font-light leading-relaxed">
              Mora ou trabalha na <strong>Pedra Branca em Palhoça</strong> e sofre com o farol original amarelado, fraco ou sem alcance noturno? Em rodovias como a BR-101 e trechos sem iluminação adequada, dirigir no escuro ou sob chuva intensa com lâmpadas halógenas comuns é um risco real para você e sua família.
            </p>

            <p className="text-sm sm:text-base text-white/60 font-light leading-relaxed">
              Na <strong>Pagani Custom</strong>, substituímos o sistema refletor antigo por blocos autônomos de <strong>Projetores Bi-LED de Alta Performance</strong>. Essa tecnologia projeta um feixe de luz ultra denso e colimado, entregando até 4x mais iluminação no asfalto com linha de corte cirúrgica que não ofusca quem vem no sentido contrário.
            </p>

            <div className="bg-[#080808] p-5 border-l-2 border-primary rounded-r text-xs sm:text-sm text-white/80 leading-relaxed font-light">
              <p>
                <strong>Por que o Projetor Bi-LED é superior a lâmpadas comuns?</strong> Diferente de lâmpadas de LED universais adaptadas em faróis de parábola simples (que espalham luz sem foco e podem provocar multas), o Projetor Bi-LED possui sua própria lente ótica interna que direciona 100% da iluminação no chão com controle exato de foco.
              </p>
            </div>
          </div>

          {/* Imagem de Destaque do Serviço */}
          <div className="lg:col-span-5">
            <div className="relative h-[380px] sm:h-[480px] w-full rounded-xl overflow-hidden border border-white/10 shadow-2xl group bg-zinc-950">
              <Image 
                src="/images/biled/WhatsApp Image 2026-03-24 at 15.22.37 (1).jpeg"
                alt="Retrofit de faróis com projetor Bi-LED para motoristas de Palhoça"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="bg-primary text-black font-heading font-extrabold uppercase text-[9px] tracking-widest px-3 py-1 rounded inline-block mb-2">
                  Retrofit Profissional
                </span>
                <p className="text-sm font-bold text-white uppercase tracking-wider">
                  Linha de Corte Perfeita &amp; Foco Linear
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SEÇÃO 2: BAIRRO PAGANI & CENTRO DE PALHOÇA - FOCO EM CONSERTO DE DRL E LÂMPADAS LED */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-[#050505] border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Imagem do Serviço */}
          <div className="lg:col-span-5 order-last lg:order-first">
            <div className="relative h-[380px] sm:h-[480px] w-full rounded-xl overflow-hidden border border-white/10 shadow-2xl group bg-zinc-950">
              <Image 
                src="/images/port2/WhatsApp Image 2026-03-25 at 15.17.03 (2).jpeg"
                alt="Conserto de DRL e instalação de LED para motoristas do Bairro Pagani em Palhoça"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="bg-primary text-black font-heading font-extrabold uppercase text-[9px] tracking-widest px-3 py-1 rounded inline-block mb-2">
                  Especialista em DRL
                </span>
                <p className="text-sm font-bold text-white uppercase tracking-wider">
                  Recuperação de DRL Amarelado &amp; Troca de Leds
                </p>
              </div>
            </div>
          </div>

          {/* Conteúdo Focado em Soluções Comerciais e Preço Transparente */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2">
              <span className="h-[1px] w-8 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Atendimento para o Bairro Pagani &amp; Centro</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-white uppercase tracking-tighter leading-tight">
              Conserto de DRL Amarelado &amp; <br/>
              <span className="text-primary">Lâmpadas LED VM Headlights em Palhoça</span>
            </h2>

            <p className="text-base text-white/75 font-light leading-relaxed">
              Proprietários de veículos no **Bairro Pagani e Centro de Palhoça** que possuem SUVs como Audi, VW Tiguan/Jetta, BMW ou Jeep Commander frequentemente sofrem com o **amarelamento do DRL (Daytime Running Light)**. Na concessionária, a única resposta dada é a substituição do farol completo por valores abusivos.
            </p>

            <p className="text-sm sm:text-base text-white/60 font-light leading-relaxed">
              Em nosso laboratório técnico, realizamos a substituição cirúrgica dos módulos acrílicos condutores de luz e dos chips de LED queimados por componentes de alta durabilidade. Seu farol volta a acender com o tom branco super límpido de fábrica, sem necessidade de comprar um farol novo.
            </p>

            {/* BOX DE PREÇOS E VM HEADLIGHTS */}
            <div className="bg-[#090909] border border-white/10 p-6 rounded-xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h4 className="text-sm font-bold text-primary uppercase tracking-wider">Revendedor Oficial VM Headlights em SC</h4>
                <span className="text-[10px] bg-primary/20 text-primary border border-primary/30 px-2 py-0.5 rounded font-bold uppercase">2 Anos de Garantia</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-white/80 font-light">
                <li className="flex justify-between items-center">
                  <span>• <strong>Linhas Ultra (Plug &amp; Play) e Gold</strong>:</span>
                  <span className="text-primary font-bold">R$ 500 o par (Até 10x sem juros)</span>
                </li>
                <li className="flex justify-between items-center">
                  <span>• <strong>Linha Quantum (20.000 Lúmens Reais)</strong>:</span>
                  <span className="text-primary font-bold">R$ 600 o par (Até 10x sem juros)</span>
                </li>
              </ul>
              <p className="text-[11px] text-white/50 italic border-t border-white/5 pt-2">
                * Venda e instalação presencial exclusiva na oficina. Não vendemos lâmpadas sem instalação técnica regulada.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* TABELA COMPARATIVA DE SOLUÇÕES DE ILUMINAÇÃO */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs block">
              Comparativo Técnico de Iluminação
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-black uppercase text-white tracking-tight">
              Escolha a Melhor Solução para o <span className="text-primary">Seu Carro em Palhoça</span>
            </h2>
            <p className="text-base text-white/60 font-light">
              Compare as tecnologias disponíveis e entenda o ganho de visibilidade e segurança:
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse bg-zinc-950 border border-white/10 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-zinc-900 border-b border-white/10 text-white font-heading text-xs sm:text-sm uppercase tracking-wider">
                  <th className="p-4 sm:p-6">Tecnologia</th>
                  <th className="p-4 sm:p-6 text-yellow-500">Lâmpada Halógena (Original)</th>
                  <th className="p-4 sm:p-6 text-blue-400">Lâmpadas LED (VM Headlights)</th>
                  <th className="p-4 sm:p-6 text-primary">Projetor Bi-LED (Retrofit)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm font-light text-white/80">
                <tr className="bg-white/5">
                  <td className="p-4 sm:p-6 font-bold text-white">Intensidade / Alcance</td>
                  <td className="p-4 sm:p-6 text-yellow-500">Fraca / Curto</td>
                  <td className="p-4 sm:p-6 text-blue-300">Forte / Médio</td>
                  <td className="p-4 sm:p-6 font-bold text-primary">Extrema / Longo Alcance</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-white">Foco / Linha de Corte</td>
                  <td className="p-4 sm:p-6">Difuso</td>
                  <td className="p-4 sm:p-6">Depende do farol original</td>
                  <td className="p-4 sm:p-6 font-bold text-primary">Corte linear nítido e perfeito</td>
                </tr>
                <tr className="bg-white/5">
                  <td className="p-4 sm:p-6 font-bold text-white">Facilidade de Instalação</td>
                  <td className="p-4 sm:p-6">Plug &amp; Play</td>
                  <td className="p-4 sm:p-6 font-bold text-blue-300">100% Plug &amp; Play (Ultra Series)</td>
                  <td className="p-4 sm:p-6 text-primary">Retrofit com abertura do farol</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-white">Garantia de Fábrica</td>
                  <td className="p-4 sm:p-6">Sem garantia de vida útil</td>
                  <td className="p-4 sm:p-6 text-blue-300 font-bold">2 Anos de Garantia VM</td>
                  <td className="p-4 sm:p-6 text-primary font-bold">Garantia Total de Vedação</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* DÚVIDAS FREQUENTES (FAQ) PARA GEOGRAPHIC ENGINE OPTIMIZATION (GEO) */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-[#050505] border-b border-white/5">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <h2 className="text-2xl sm:text-4xl font-heading font-black text-white uppercase tracking-tight text-center">
            Dúvidas Frequentes sobre Retrofit de Faróis em Palhoça
          </h2>

          <div className="space-y-6">
            <div className="bg-[#080808] border border-white/10 p-6 rounded-lg space-y-2">
              <h3 className="text-lg font-heading font-bold text-white uppercase">A instalação de Projetor Bi-LED altera a fiação original do carro?</h3>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                Não. A instalação do projetor Bi-LED é realizada mantendo a fiação interna e as conexões de soquete originais do carro, utilizando canceladores e relés específicos para evitar códigos de erro no painel (canceller).
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-lg space-y-2">
              <h3 className="text-lg font-heading font-bold text-white uppercase">Moro em Palhoça. Qual a distância e tempo até a oficina?</h3>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                Nossa oficina está localizada na Rua Marcelino Cândido Machado, 79 (Costeira do Pirajubaé em Florianópolis), logo após a saída do Túnel Antonieta de Barros. Vindo de Palhoça (Pedra Branca, Pagani ou Centro) pela BR-282 (Via Expressa) e Ponte Pedro Ivo, o tempo de deslocamento é de apenas 15 a 20 minutos.
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-lg space-y-2">
              <h3 className="text-lg font-heading font-bold text-white uppercase">Quanto custa colocar lâmpadas de LED na Pagani Custom?</h3>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                As lâmpadas LED premium oficiais da VM Headlights (linhas Ultra e Gold) custam R$ 500 o par já com a instalação inclusa. A linha Quantum de potência extrema (20.000 Lúmens) custa R$ 600 o par, também com instalação e garantia de 2 anos de fábrica.
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-lg space-y-2">
              <h3 className="text-lg font-heading font-bold text-white uppercase">O farol corre risco de embaçar após a abertura para retrofit ou máscara negra?</h3>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                Nenhum risco. Na Pagani Custom Floripa, reabrimos e fechamos os faróis utilizando prensa térmica e polímero de poliuretano térmico importado, o que garante 100% de estanqueidade e vedação idêntica ao farol novo de fábrica.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* CALL TO ACTION PRINCIPAL DE CONVERSÃO */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-black via-[#080808] to-black border-t border-white/10 text-center flex flex-col items-center justify-center relative">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-primary font-heading font-bold uppercase tracking-widest text-xs sm:text-sm">
            Atendimento Especializado com Hora Marcada
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black uppercase text-white tracking-tight leading-none">
            Melhore a iluminação do seu <br/>
            <span className="text-primary">veículo em Palhoça agora.</span>
          </h2>
          
          <p className="text-lg sm:text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed pt-2">
            Atenção exclusiva e profissionais qualificados em retrofit óptico. Fale com nossos especialistas no WhatsApp, agende sua avaliação gratuita e dirija com segurança noturna.
          </p>

          <div className="pt-6">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center px-10 py-6 bg-primary text-black font-heading font-extrabold uppercase tracking-[0.15em] text-base sm:text-lg hover:bg-white transition-all duration-300 shadow-[0_0_40px_rgba(245,231,32,0.3)] hover:shadow-[0_0_60px_rgba(245,231,32,0.6)] transform hover:-translate-y-1"
            >
              <span>💬 SOLICITAR ORÇAMENTO DE RETROFIT VIA WHATSAPP</span>
            </a>
          </div>
        </div>
      </section>

      {/* Schema JSON-LD para SEO local e serviços em Palhoça */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "AutoRepair",
                "@id": "https://paganicustomfloripa.com.br/#palhocalocalbusiness",
                "name": "Pagani Custom Floripa - Atendimento Palhoça",
                "image": "https://paganicustomfloripa.com.br/images/logo.png",
                "telePhone": "+554832495596",
                "url": "https://paganicustomfloripa.com.br/projetor-bi-led/palhoca/",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "R. Marcelino Cândido Machado, 79",
                  "addressLocality": "Florianópolis",
                  "addressRegion": "SC",
                  "postalCode": "88048-005",
                  "addressCountry": "BR"
                },
                "areaServed": [
                  {
                    "@type": "AdministrativeArea",
                    "name": "Palhoça"
                  },
                  {
                    "@type": "AdministrativeArea",
                    "name": "Pedra Branca"
                  },
                  {
                    "@type": "AdministrativeArea",
                    "name": "Bairro Pagani"
                  },
                  {
                    "@type": "AdministrativeArea",
                    "name": "Centro de Palhoça"
                  },
                  {
                    "@type": "AdministrativeArea",
                    "name": "Ponte do Imaruim"
                  },
                  {
                    "@type": "AdministrativeArea",
                    "name": "Aririú"
                  }
                ]
              },
              {
                "@type": "Service",
                "name": "Instalação de Projetor Bi-LED e Estética Óptica para Palhoça",
                "provider": {
                  "@type": "AutoRepair",
                  "name": "Pagani Custom Floripa"
                },
                "areaServed": "Palhoça, SC",
                "description": "Retrofit de faróis de alta performance com projetores Bi-LED, conserto de DRL amarelado de Audi/VW e lâmpadas LED VM Headlights para motoristas de Palhoça (SC), Pedra Branca, Pagani e Centro."
              }
            ]
          })
        }}
      />
    </article>
  );
}
