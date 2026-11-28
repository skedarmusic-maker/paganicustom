import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Projetor Bi-LED Mitsubishi Outlander em Florianópolis | Farol Fraco Resolvido | Pagani Custom',
  description:
    'Farol da Mitsubishi Outlander fraco à noite mesmo com lâmpada nova? O projetor original queima o cromo interno. Retrofit cirúrgico com Projetor Bi-LED em Florianópolis, linha de corte perfeita e até 10x sem juros.',
  keywords: [
    'projetor bi-led outlander florianopolis',
    'farol fraco mitsubishi outlander',
    'troca projetor farol outlander',
    'retrofit farol outlander v6',
    'melhorar farol outlander',
    'projetor biled mitsubishi florianopolis',
    'pagani custom outlander',
  ],
  alternates: {
    canonical: 'https://paganicustomfloripa.com.br/projetor-bi-led/outlander/',
  },
  openGraph: {
    title: 'Projetor Bi-LED Mitsubishi Outlander em Florianópolis | Pagani Custom',
    description:
      'Fim do farol cego na Mitsubishi Outlander (2.0, V6 e HPE-S). Troca técnica pelo Projetor Bi-LED com linha de corte nítida e garantia de vedação.',
    url: 'https://paganicustomfloripa.com.br/projetor-bi-led/outlander/',
    siteName: 'Pagani Custom Floripa',
    images: [
      {
        url: 'https://paganicustomfloripa.com.br/images/outlander-biled/outlander-v6-frente-oficina.jpg',
        width: 1200,
        height: 630,
        alt: 'Mitsubishi Outlander V6 com Projetor Bi-LED instalado na Pagani Custom Floripa',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function OutlanderBiLedPage() {
  const whatsappNumber = '554832495596';
  const whatsappMsg = encodeURIComponent(
    'Olá! Tenho uma Mitsubishi Outlander com farol fraco e gostaria de um orçamento para instalar o Projetor Bi-LED na Pagani Custom Floripa.'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

  const provasReais = [
    {
      src: '/images/outlander-biled/outlander-corte-luz-parede.jpg',
      titulo: 'Linha de Corte Cirúrgica',
      desc: 'Projeção alinhada na parede da nossa oficina: concentração máxima no asfalto sem ofuscar quem vem no sentido contrário.',
    },
    {
      src: '/images/outlander-biled/outlander-teste-noturno-rua-1.jpg',
      titulo: 'Teste Noturno na Porta da Oficina',
      desc: 'Feixe branco intenso iluminando toda a extensão da via com profundidade real na altura do motorista.',
    },
    {
      src: '/images/outlander-biled/outlander-teste-noturno-rua-2.jpg',
      titulo: 'Alcance Amplo na Pista',
      desc: 'Visibilidade lateral e frontal superior, devolvendo segurança para rodar à noite em rodovias como BR-101, SC-401 e SC-405.',
    },
    {
      src: '/images/outlander-biled/outlander-teste-noturno-foco-baixo.jpg',
      titulo: 'Recorte Limpo no Farol Baixo',
      desc: 'Distribuição uniforme sem buracos negros no foco, muito acima do projetor original fatigado ou de lâmpadas comuns.',
    },
  ];

  const passosServico = [
    {
      passo: '01',
      titulo: 'Abertura Térmica Limpa',
      desc: 'Desmontamos o farol original da Outlander em bancada climatizada, preservando a lente e os frisos cromados sem marcas.',
    },
    {
      passo: '02',
      titulo: 'Remoção do Projetor Queimado',
      desc: 'Retiramos o bloco projetor original cujo cromo interno descascou ou carbonizou pelo calor excessivo do uso contínuo.',
    },
    {
      passo: '03',
      titulo: 'Retrofit Bi-LED Alinhado',
      desc: 'Instalamos o novo Projetor Bi-LED de alta potência com suporte dedicado e regulagem precisa no gabarito da oficina.',
    },
    {
      passo: '04',
      titulo: 'Selagem OEM & Teste de Vedação',
      desc: 'Fechamos com polímero importado de especificação automotiva, mantendo 100% da originalidade externa e garantia contra infiltração.',
    },
  ];

  const faqs = [
    {
      pergunta: 'Por que o farol da Mitsubishi Outlander fica fraco mesmo trocando a lâmpada?',
      resposta:
        'A Outlander utiliza projetor com cúpula refletora interna espelhada. Com o calor das lâmpadas originais ao longo dos anos, esse revestimento cromado queima e fica opaco/preto. Sem superfície refletora íntegra, mesmo instalando lâmpadas Xenon novas ou Super LED caro, a luz não consegue sair do farol.',
    },
    {
      pergunta: 'O Projetor Bi-LED atende todas as versões da Outlander (2.0, V6 e HPE-S)?',
      resposta:
        'Sim. Avaliamos a geração específica do farol da sua Outlander (como o modelo V6 mostrado nas fotos reais desta página) e aplicamos o conjunto Bi-LED compatível, atuando no farol baixo e reforçando o alto.',
    },
    {
      pergunta: 'O visual externo do farol muda ou acusa erro no painel?',
      resposta:
        'Não. Por fora o farol continua com estética 100% original de fábrica. Na parte elétrica, fazemos a integração correta para não acusar erro de lâmpada queimada no computador de bordo.',
    },
    {
      pergunta: 'O corte de luz passa em vistoria e evita multas?',
      resposta:
        'Sim! Diferente de colocar lâmpada de LED em parábola aberta (que espalha luz e cega outros motoristas), o Projetor Bi-LED cria um degrau de corte nítido e colimado abaixo da linha dos olhos de quem vem no sentido contrário.',
    },
    {
      pergunta: 'Qual o prazo e forma de pagamento na Pagani Custom Floripa?',
      resposta:
        'O serviço é executado com hora marcada na nossa oficina na Costeira do Pirajubaé em média de 1 dia útil, com garantia total de vedação e parcelamento em até 10x sem juros no cartão.',
    },
  ];

  return (
    <article className="bg-[#030303] min-h-screen font-sans text-white/90 overflow-hidden selection:bg-primary selection:text-black">
      {/* 1. HERO BRUTALISTA PREMIUM */}
      <section className="relative w-full flex flex-col justify-end pt-28 pb-16 md:pb-24 px-4 sm:px-6 lg:px-12 border-b border-white/10">
        <div className="absolute top-12 right-0 w-full overflow-hidden select-none pointer-events-none opacity-[0.03] z-0 flex justify-end">
          <div
            aria-hidden="true"
            className="text-[11vw] leading-none font-heading font-black whitespace-nowrap text-transparent text-right"
            style={{ WebkitTextStroke: '2px white' }}
          >
            OUTLANDER BI-LED
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20">
          <div className="inline-flex items-center space-x-3 mb-6 bg-white/[0.04] border border-white/10 px-4 py-2 rounded-full">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></span>
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs">
              Defeito Crônico Mitsubishi Resolvido • Retrofit Bi-LED em Floripa
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white uppercase tracking-tight leading-[1.05] mb-6">
                Projetor Bi-LED para <br />
                <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>
                  Mitsubishi Outlander
                </span>{' '}
                <br />
                <span className="text-primary">em Florianópolis: Fim do Farol Fraco</span>
              </h1>

              <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-8 max-w-2xl">
                Sua <strong className="text-white font-semibold">Mitsubishi Outlander</strong> está com o farol fraco à
                noite mesmo após trocar as lâmpadas? O projetor original queima o espelhamento interno e impede a luz de
                sair. Substituímos o bloco pelo <strong className="text-white font-semibold">Projetor Bi-LED</strong>{' '}
                preservando 100% da originalidade do veículo.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                <div className="border-l-2 border-primary pl-3 py-1 bg-white/[0.02]">
                  <span className="block text-white font-bold text-sm uppercase">Até 4x Mais Luz</span>
                  <span className="text-white/60 text-xs">Linha de corte nítida</span>
                </div>
                <div className="border-l-2 border-primary pl-3 py-1 bg-white/[0.02]">
                  <span className="block text-white font-bold text-sm uppercase">100% Original</span>
                  <span className="text-white/60 text-xs">Sem erros no painel</span>
                </div>
                <div className="border-l-2 border-primary pl-3 py-1 bg-white/[0.02] col-span-2 sm:col-span-1">
                  <span className="block text-white font-bold text-sm uppercase">10x Sem Juros</span>
                  <span className="text-white/60 text-xs">Garantia de vedação</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center px-8 py-5 bg-primary text-black font-heading font-black uppercase tracking-wider text-base hover:bg-yellow-400 transition-all duration-300 shadow-[0_0_30px_rgba(245,231,32,0.25)]"
                >
                  <span>Orçamento Bi-LED Outlander</span>
                  <svg
                    className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </a>

                <Link
                  href="#teste-noturno"
                  className="inline-flex items-center justify-center px-6 py-5 border border-white/20 text-white/90 hover:text-white hover:border-white/50 font-heading font-bold uppercase tracking-wider text-sm transition-colors"
                >
                  Ver Fotos do Teste Noturno
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-lg overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] group">
                <Image
                  src="/images/outlander-biled/outlander-v6-frente-oficina.jpg"
                  alt="Mitsubishi Outlander V6 com retrofit de Projetor Bi-LED finalizado na oficina Pagani Custom Floripa"
                  width={900}
                  height={1200}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 bg-black/85 backdrop-blur-md p-4 border border-white/15">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-primary text-xs font-bold uppercase tracking-wider block">
                        Projeto Real Pagani Custom
                      </span>
                      <span className="text-white font-heading font-bold text-sm">
                        Mitsubishi Outlander V6 • Bi-LED Instalado
                      </span>
                    </div>
                    <span className="text-xs bg-primary/20 text-primary border border-primary/40 px-2.5 py-1 font-mono uppercase whitespace-nowrap">
                      100% Original
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DIAGNÓSTICO TÉCNICO */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2">
              <span className="h-[2px] w-8 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">
                Causa Raiz na Linha Mitsubishi
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight leading-tight">
              Por que trocar a lâmpada <br />
              <span className="text-primary">não resolve na Outlander?</span>
            </h2>
            <p className="text-white/75 text-base md:text-lg font-light leading-relaxed">
              Assim como na Pajero Full, o projetor original da Outlander sofre desgaste térmico severo na cúpula
              interna. O revestimento espelhado que reflete a luz para a lente descasca e carboniza.
            </p>
            <div className="bg-[#080808] border-l-2 border-primary p-6 text-sm text-white/80 font-light">
              Sem espelhamento íntegro, você pode colocar Xenon novo ou a lâmpada de LED mais cara do mercado e o farol
              continuará sem alcance no asfalto — porque a luz morre presa dentro da própria carcaça.
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#080808] border border-white/10 p-8 rounded-sm">
            <h3 className="text-xl font-heading font-bold text-white uppercase mb-6">
              Sintomas comuns que chegam à oficina:
            </h3>
            <ul className="space-y-5">
              <li className="flex items-start border-b border-white/10 pb-4">
                <span className="text-primary font-mono font-bold text-lg mr-4">01.</span>
                <div>
                  <h4 className="text-white font-bold uppercase text-sm">Farol baixo praticamente apagado na pista</h4>
                  <p className="text-white/60 text-xs mt-1">
                    Na chuva ou em trechos sem iluminação pública, o motorista depende do farol de neblina para enxergar.
                  </p>
                </div>
              </li>
              <li className="flex items-start border-b border-white/10 pb-4">
                <span className="text-primary font-mono font-bold text-lg mr-4">02.</span>
                <div>
                  <h4 className="text-white font-bold uppercase text-sm">Troca frustrada de lâmpadas D4S / Halógenas</h4>
                  <p className="text-white/60 text-xs mt-1">
                    Gasto repetido em auto peças sem melhora real no foco nem na largura do feixe luminoso.
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary font-mono font-bold text-lg mr-4">03.</span>
                <div>
                  <h4 className="text-white font-bold uppercase text-sm">Farol novo na concessionária inviável</h4>
                  <p className="text-white/60 text-xs mt-1">
                    O retrofit cirúrgico troca apenas o projetor interno defeituoso por tecnologia Bi-LED atualizada.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. PROVAS REAIS: TESTE DE CORTE E RUA */}
      <section id="teste-noturno" className="py-20 px-4 sm:px-6 lg:px-12 bg-[#050505] border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center space-x-2 mb-3">
              <span className="h-[2px] w-8 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">
                Antes de Entregar, Testamos na Rua
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight leading-tight">
              Resultado Real na <span className="text-primary">Outlander V6</span>
            </h2>
            <p className="text-white/70 text-base md:text-lg mt-4 font-light leading-relaxed">
              Fotos reais sem edição feitas após a finalização do retrofit Bi-LED em uma Mitsubishi Outlander aqui na
              Pagani Custom Floripa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {provasReais.map((foto, index) => (
              <div key={index} className="bg-[#080808] border border-white/10 rounded-sm overflow-hidden group">
                <div className="relative h-80 sm:h-96 w-full overflow-hidden">
                  <Image
                    src={foto.src}
                    alt={`${foto.titulo} - Mitsubishi Outlander Bi-LED Pagani Custom`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 border-t border-white/10">
                  <h3 className="text-lg font-heading font-bold text-primary uppercase mb-2">{foto.titulo}</h3>
                  <p className="text-white/75 text-sm font-light leading-relaxed">{foto.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 4 PASSOS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {passosServico.map((p) => (
              <div key={p.passo} className="bg-black border border-white/10 p-6 rounded-sm">
                <span className="text-primary font-heading font-black text-3xl block mb-3">{p.passo}</span>
                <h3 className="text-base font-heading font-bold text-white uppercase mb-2">{p.titulo}</h3>
                <p className="text-white/60 text-sm font-light leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* CROSS-LINKS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/projetor-bi-led/pajero-full/"
              className="bg-black border border-white/10 hover:border-primary/50 p-6 rounded-sm transition-colors group"
            >
              <span className="text-primary text-xs font-bold uppercase tracking-wider block mb-1">
                Linha Mitsubishi
              </span>
              <h3 className="text-lg font-heading font-bold text-white uppercase group-hover:text-primary transition-colors">
                Também tem Pajero Full com farol fraco? Ver página dedicada →
              </h3>
            </Link>

            <Link
              href="/projetor-biled/"
              className="bg-black border border-white/10 hover:border-primary/50 p-6 rounded-sm transition-colors group"
            >
              <span className="text-primary text-xs font-bold uppercase tracking-wider block mb-1">
                Tecnologia Bi-LED
              </span>
              <h3 className="text-lg font-heading font-bold text-white uppercase group-hover:text-primary transition-colors">
                Conheça detalhes técnicos do Retrofit com Projetor Bi-LED →
              </h3>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center space-x-2 mb-3">
              <span className="h-[2px] w-8 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Dúvidas Frequentes</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight">
              Perguntas sobre <span className="text-primary">Bi-LED na Outlander</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white/[0.02] border border-white/10 p-6 rounded-sm">
                <h3 className="text-lg font-heading font-bold text-white uppercase mb-3 flex items-start">
                  <span className="text-primary mr-3 font-mono">0{index + 1}.</span>
                  {faq.pergunta}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed pl-7 font-light">{faq.resposta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA FINAL */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-[#020202] text-center flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-4xl relative z-10">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs block mb-4">
            Segurança Noturna • Garantia de Vedação
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-heading font-black uppercase text-white tracking-tight mb-6">
            Iluminação de Verdade para a sua <span className="text-primary">Outlander</span>
          </h2>
          <p className="text-lg md:text-xl text-white/70 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Agende a instalação do Projetor Bi-LED na Pagani Custom Floripa e parcele em até 10x sem juros.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center px-10 py-6 bg-primary text-black font-heading font-black uppercase tracking-wider text-lg hover:bg-yellow-400 transition-all duration-300 shadow-[0_0_40px_rgba(245,231,32,0.3)]"
          >
            <span>💬 Chamar no WhatsApp: (48) 3249-5596</span>
            <svg
              className="w-6 h-6 ml-3 transform group-hover:translate-x-2 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </a>
        </div>
      </section>

      {/* Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'AutoRepair',
                '@id': 'https://paganicustomfloripa.com.br/#localbusiness',
                name: 'Pagani Custom Floripa',
                image: 'https://paganicustomfloripa.com.br/images/outlander-biled/outlander-v6-frente-oficina.jpg',
                telephone: '+554832495596',
                url: 'https://paganicustomfloripa.com.br/',
                priceRange: '$$',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: 'R. Marcelino Cândido Machado, 79',
                  addressLocality: 'Florianópolis',
                  addressRegion: 'SC',
                  postalCode: '88048-005',
                  addressCountry: 'BR',
                },
                areaServed: [
                  { '@type': 'City', name: 'Florianópolis' },
                  { '@type': 'City', name: 'São José' },
                  { '@type': 'City', name: 'Palhoça' },
                  { '@type': 'City', name: 'Biguaçu' },
                ],
              },
              {
                '@type': 'Service',
                name: 'Instalação de Projetor Bi-LED Mitsubishi Outlander',
                serviceType: 'Retrofit Ótico de Farol Automotivo',
                provider: {
                  '@type': 'AutoRepair',
                  name: 'Pagani Custom Floripa',
                },
                areaServed: 'Florianópolis, São José, Palhoça e Região',
                description:
                  'Substituição do projetor original queimado da Mitsubishi Outlander por Projetor Bi-LED de alta intensidade com linha de corte perfeita e garantia contra infiltração.',
                offers: {
                  '@type': 'Offer',
                  priceCurrency: 'BRL',
                  price: 'Consulte',
                  availability: 'https://schema.org/InStock',
                  url: 'https://paganicustomfloripa.com.br/projetor-bi-led/outlander/',
                },
              },
              {
                '@type': 'FAQPage',
                mainEntity: faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.pergunta,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.resposta,
                  },
                })),
              },
            ],
          }),
        }}
      />
    </article>
  );
}
