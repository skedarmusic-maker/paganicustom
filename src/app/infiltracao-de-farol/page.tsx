import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Conserto de Infiltração e Água no Farol em Florianópolis | Vedação Original | Pagani Custom',
  description:
    'Farol embaçado ou entrando água em Florianópolis? A umidade oxida módulos de LED e mancha o cromo. Abertura técnica, limpeza interna e vedação definitiva com garantia. Mercedes, BMW, Dodge RAM, Audi e Land Rover.',
  keywords: [
    'conserto infiltracao farol florianopolis',
    'farol entrando agua florianopolis',
    'farol embacado o que fazer',
    'vedacao de farol automotivo',
    'farol infiltrado mercedes bmw',
    'conserto farol dodge ram infiltracao',
    'infiltracao lanterna range rover evoque velar',
  ],
  alternates: {
    canonical: 'https://paganicustomfloripa.com.br/infiltracao-de-farol/',
  },
  openGraph: {
    title: 'Conserto de Infiltração e Água no Farol em Florianópolis | Pagani Custom',
    description:
      'Remova umidade e água do farol antes que queime os módulos de LED. Abertura controlada, limpeza e vedação estanque com garantia na Grande Florianópolis.',
    url: 'https://paganicustomfloripa.com.br/infiltracao-de-farol/',
    siteName: 'Pagani Custom Floripa',
    images: [
      {
        url: 'https://paganicustomfloripa.com.br/images/infiltracao-farol/bmw-f30-infiltracao-antes-depois.jpg',
        width: 1200,
        height: 630,
        alt: 'Antes e depois de conserto de infiltração em farol BMW F30 na Pagani Custom Floripa',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function InfiltracaoDeFarolPage() {
  const whatsappNumber = '554832495596';
  const whatsappMsg = encodeURIComponent(
    'Olá! O farol/lanterna do meu carro está com infiltração ou embaçando por dentro. Gostaria de um orçamento para limpeza e vedação definitiva.'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

  const alertasTecnicos = [
    {
      codigo: '01',
      titulo: 'Queima de Módulos & Placas de LED',
      desc: 'A água escorre por gravidade para a parte inferior do farol, justamente onde ficam encaixados os módulos eletrônicos e reatores, causando curto e oxidação.',
    },
    {
      codigo: '02',
      titulo: 'Manchas Irreversíveis no Cromo',
      desc: 'Gotas evaporando e condensando dentro da cúpula corroem a metalização espelhada do projetor e deixam a lente fosca por dentro.',
    },
    {
      codigo: '03',
      titulo: 'Prejuízo de R$ 8.000 a R$ 25.000',
      desc: 'Esperar secar ao sol ou furar o farol piora a entrada de poeira e água. Agir rápido preserva o conjunto original e evita trocar o farol inteiro.',
    },
  ];

  const casosCronicos = [
    {
      marca: 'Mercedes-Benz (GLA, Classe A, Classe C)',
      problema: 'Entrada crônica de água pelo regulador de altura que escorre e queima os módulos inferiores.',
      solucao: 'Corrigimos o ponto exato de infiltração, fazemos a vedação definitiva e realizamos a troca dos módulos queimados quando necessário.',
    },
    {
      marca: 'Land Rover / Range Rover (Evoque, Sport, Velar)',
      problema: 'Infiltração recorrente pela cola original do farol da Evoque e entrada de água nas lanternas traseiras de Evoque, Sport e Velar.',
      solucao: 'Reabertura limpa, remoção da cola degradada, limpeza eletrônica das placas e nova selagem estanque contra chuvas intensas.',
    },
    {
      marca: 'BMW (Série 3 F30, X1, Série 1)',
      problema: 'Condensação pesada na parte inferior da lente que compromete módulos TMS e anéis Angel Eyes.',
      solucao: 'Descontaminação interna, secagem controlada em bancada, substituição de vedação e teste completo antes de voltar para o carro.',
    },
    {
      marca: 'Dodge RAM (1500 / 2500)',
      problema: 'Conjuntos óticos grandes que sofrem fadiga na selagem perimetral, acumulando gotículas após chuva ou lavação sob pressão.',
      solucao: 'Desmontagem estrutural da lente em bancada, polimento/higienização interna e selagem polimérica de alta resistência.',
    },
    {
      marca: 'Audi, VW & Outros Importados/Nacionais',
      problema: 'Trincas invisíveis na carcaça pós-encostão, tampas traseiras mal encaixadas ou cola ressecada pelo tempo.',
      solucao: 'Teste de estanqueidade para localizar microfissuras, solda plástica na carcaça ou troca da lente quando necessário.',
    },
  ];

  const passosServico = [
    {
      passo: '01',
      titulo: 'Teste de Estanqueidade',
      desc: 'Localizamos exatamente por onde a água ou vapor está entrando (cola da lente, regulador de altura, tampa traseira ou trinca na carcaça).',
    },
    {
      passo: '02',
      titulo: 'Abertura & Secagem Técnica',
      desc: 'Abrimos o farol em equipamento térmico calibrado, removendo toda umidade acumulada e resíduos minerais que mancham a lente.',
    },
    {
      passo: '03',
      titulo: 'Limpeza de Cromo & Módulos',
      desc: 'Higienizamos o interior e avaliamos o circuito dos módulos de LED/Xenon para evitar oxidação silenciosa após o fechamento.',
    },
    {
      passo: '04',
      titulo: 'Selagem OEM & Garantia',
      desc: 'Aplicamos novo selante termoplástico importado, refazemos a prova de vedação sob pressão e entregamos com garantia contra infiltração.',
    },
  ];

  const faqs = [
    {
      pergunta: 'É normal o farol ficar apenas um pouco embaçado ou precisa abrir logo?',
      resposta:
        'Uma neblina bem leve nas bordas em dias muito frios pode dissipar rápido quando o farol aquece, mas formação de gotas escorrendo pela lente ou acúmulo persistente após chuva e lavação indica falha na vedação. Quanto antes você trouxer, maior a chance de salvar o cromo e os módulos de LED.',
    },
    {
      pergunta: 'Posso furar o farol embaixo para a água escorrer ou usar secador de cabelo?',
      resposta:
        'Não faça isso. Furar a carcaça destrói a estanqueidade definitiva, permite entrada constante de poeira e umidade do asfalto e anula qualquer possibilidade de recuperação limpa. O secador apenas evapora a água para dentro dos chicotes sem fechar o ponto por onde ela entrou.',
    },
    {
      pergunta: 'Se o módulo de LED ou Xenon da minha Mercedes/BMW já apagou por causa da água, tem conserto?',
      resposta:
        'Sim. Além de eliminar o ponto crônico de entrada de água (como no regulador de altura da Mercedes), avaliamos o módulo afetado e fazemos a substituição ou reparo eletrônico para que o farol volte a funcionar sem falhas.',
    },
    {
      pergunta: 'Vocês atendem lanternas traseiras infiltradas também?',
      resposta:
        'Sim! Atendemos tanto faróis dianteiros quanto lanternas traseiras em LED com infiltração — um defeito muito comum em Range Rover Evoque, Sport e Velar, além de SUVs e sedãs importados.',
    },
    {
      pergunta: 'Qual é o prazo e a garantia do serviço?',
      resposta:
        'Em média executamos entre 1 a 2 dias úteis dependendo da complexidade e secagem dos componentes, com garantia completa de vedação e parcelamento em até 10x sem juros no cartão.',
    },
  ];

  return (
    <article className="bg-[#030303] min-h-screen font-sans text-white/90 overflow-hidden selection:bg-primary selection:text-black">
      {/* 1. HERO BRUTALISTA PREMIUM */}
      <section className="relative w-full flex flex-col justify-end pt-28 pb-16 md:pb-24 px-4 sm:px-6 lg:px-12 border-b border-white/10">
        <div className="absolute top-12 right-0 w-full overflow-hidden select-none pointer-events-none opacity-[0.03] z-0 flex justify-end">
          <div
            aria-hidden="true"
            className="text-[10vw] leading-none font-heading font-black whitespace-nowrap text-transparent text-right"
            style={{ WebkitTextStroke: '2px white' }}
          >
            VEDAÇÃO DE FAROL
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20">
          <div className="inline-flex items-center space-x-3 mb-6 bg-white/[0.04] border border-white/10 px-4 py-2 rounded-full">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></span>
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs">
              Urgência Ótica • Correção Definitiva de Vedação em Floripa
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white uppercase tracking-tight leading-[1.05] mb-6">
                Conserto de Infiltração <br />
                <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>
                  em Farol em Florianópolis:
                </span>{' '}
                <br />
                <span className="text-primary">Vedação Definitiva contra Água</span>
              </h1>

              <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-8 max-w-2xl">
                Seu farol embaçou ou acumulou água após chuvas fortes em Florianópolis ou lavação?{' '}
                <strong className="text-white font-semibold">Não espere secar sozinho.</strong> A umidade oxida placas
                de LED, queima módulos e mancha o cromo interno. Fazemos a abertura técnica, limpeza interna e vedação
                estanque com garantia.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                <div className="border-l-2 border-primary pl-3 py-1 bg-white/[0.02]">
                  <span className="block text-white font-bold text-sm uppercase">Garantia Estanque</span>
                  <span className="text-white/60 text-xs">Teste contra umidade</span>
                </div>
                <div className="border-l-2 border-primary pl-3 py-1 bg-white/[0.02]">
                  <span className="block text-white font-bold text-sm uppercase">Salva Módulos</span>
                  <span className="text-white/60 text-xs">Evita perda total do LED</span>
                </div>
                <div className="border-l-2 border-primary pl-3 py-1 bg-white/[0.02] col-span-2 sm:col-span-1">
                  <span className="block text-white font-bold text-sm uppercase">10x Sem Juros</span>
                  <span className="text-white/60 text-xs">No cartão de crédito</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center px-8 py-5 bg-primary text-black font-heading font-black uppercase tracking-wider text-base hover:bg-yellow-400 transition-all duration-300 shadow-[0_0_30px_rgba(245,231,32,0.25)]"
                >
                  <span>Salvar Meu Farol no WhatsApp</span>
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
                  href="#riscos-infiltracao"
                  className="inline-flex items-center justify-center px-6 py-5 border border-white/20 text-white/90 hover:text-white hover:border-white/50 font-heading font-bold uppercase tracking-wider text-sm transition-colors"
                >
                  Ver Casos Reais
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-lg overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] bg-zinc-950 aspect-[9/14] max-h-[600px] mx-auto">
                <video
                  src="/images/infiltracao-farol/mercedes-gla200-infiltracao.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute bottom-4 left-4 right-4 bg-black/85 backdrop-blur-md p-4 border border-white/15">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-primary text-xs font-bold uppercase tracking-wider block">
                        Caso Real de Bancada
                      </span>
                      <span className="text-white font-heading font-bold text-sm">
                        Correção de Infiltração • Mercedes GLA200
                      </span>
                    </div>
                    <span className="text-xs bg-primary/20 text-primary border border-primary/40 px-2.5 py-1 font-mono uppercase whitespace-nowrap">
                      100% Vedado
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POR QUE AGIR RÁPIDO */}
      <section id="riscos-infiltracao" className="py-20 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center space-x-2 mb-3">
              <span className="h-[2px] w-8 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">
                O Perigo Invisível da Umidade
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight leading-tight">
              Por que você não pode esperar <br />
              <span className="text-primary">a água secar sozinha?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {alertasTecnicos.map((item) => (
              <div
                key={item.codigo}
                className="bg-[#080808] border border-red-500/30 p-8 rounded-sm flex flex-col justify-between"
              >
                <div>
                  <span className="text-red-400 font-mono font-bold text-2xl block mb-4">{item.codigo}.</span>
                  <h3 className="text-xl font-heading font-bold text-white uppercase mb-3">{item.titulo}</h3>
                  <p className="text-white/70 text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 3. GALERIA REAL ANTES X DEPOIS */}
          <div className="mb-10">
            <h3 className="text-2xl md:text-3xl font-heading font-black text-white uppercase mb-8">
              Resultados Reais na Nossa Bancada <span className="text-primary">(Antes × Depois)</span>
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="bg-[#080808] border border-white/10 rounded-sm overflow-hidden group">
                <div className="relative h-96 w-full overflow-hidden">
                  <Image
                    src="/images/infiltracao-farol/bmw-f30-infiltracao-antes-depois.jpg"
                    alt="Farol BMW Série 3 F30 antes infiltrado com água e depois limpo e vedado na Pagani Custom"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 border-t border-white/10">
                  <span className="text-primary text-xs font-mono uppercase font-bold block mb-1">BMW Série 3 (F30)</span>
                  <p className="text-white/80 text-sm font-light">
                    Condensação pesada acumulada na lente removida por completo com limpeza interna e nova vedação.
                  </p>
                </div>
              </div>

              <div className="bg-[#080808] border border-white/10 rounded-sm overflow-hidden group">
                <div className="relative h-96 w-full overflow-hidden">
                  <Image
                    src="/images/infiltracao-farol/dodge-ram-infiltracao-antes-depois.jpg"
                    alt="Farol Dodge RAM antes com infiltração severa e depois restaurado na bancada da Pagani Custom Floripa"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 border-t border-white/10">
                  <span className="text-primary text-xs font-mono uppercase font-bold block mb-1">Dodge RAM</span>
                  <p className="text-white/80 text-sm font-light">
                    Farol de grande porte recuperado em bancada sem marcas de gotas e com selagem perimetral reforçada.
                  </p>
                </div>
              </div>

              <div className="bg-[#080808] border border-white/10 rounded-sm overflow-hidden flex flex-col">
                <div className="grid grid-rows-2 h-96 w-full">
                  <div className="relative w-full h-full border-b border-white/10">
                    <Image
                      src="/images/rest farol/audi-farol-infiltrado.jpeg"
                      alt="Farol Audi infiltrado com umidade antes do reparo"
                      fill
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-red-950/90 text-red-300 border border-red-500/40 px-2.5 py-1 text-[10px] font-bold uppercase">
                      Antes • Infiltrado
                    </span>
                  </div>
                  <div className="relative w-full h-full">
                    <Image
                      src="/images/rest farol/audi-farol-restaurado.jpeg"
                      alt="Farol Audi limpo e vedado após conserto de infiltração"
                      fill
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-primary/90 text-black px-2.5 py-1 text-[10px] font-bold uppercase">
                      Depois • Cristalino
                    </span>
                  </div>
                </div>
                <div className="p-6 border-t border-white/10">
                  <span className="text-primary text-xs font-mono uppercase font-bold block mb-1">Linha Audi</span>
                  <p className="text-white/80 text-sm font-light">
                    Remoção de água e marcas minerais com vedação térmica preservando os módulos originais.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEFEITOS CRÔNICOS POR MARCA */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-[#050505] border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center space-x-2 mb-3">
              <span className="h-[2px] w-8 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">
                Diagnóstico por Montadora
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight leading-tight">
              Infiltrações Crônicas que <br />
              <span className="text-primary">Resolvemos Toda Semana</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {casosCronicos.map((caso, idx) => (
              <div
                key={idx}
                className="bg-[#080808] border border-white/10 hover:border-primary/40 p-7 rounded-sm transition-colors"
              >
                <h3 className="text-xl font-heading font-bold text-primary uppercase mb-3">{caso.marca}</h3>
                <p className="text-white/80 text-sm mb-3 leading-relaxed">
                  <strong className="text-white">O problema:</strong> {caso.problema}
                </p>
                <p className="text-white/60 text-sm font-light leading-relaxed">
                  <strong className="text-white/90">Nossa solução:</strong> {caso.solucao}
                </p>
              </div>
            ))}

            <div className="bg-black border border-primary/30 p-7 rounded-sm flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-heading font-bold text-white uppercase mb-3">
                  Lente Trincada ou Carcaça Quebrada?
                </h3>
                <p className="text-white/70 text-sm font-light leading-relaxed mb-6">
                  Se a entrada de água foi causada por batida leve, pedra na rodovia ou ressecamento severo da lente,
                  também realizamos solda plástica estrutural e troca da lente de policarbonato.
                </p>
              </div>
              <Link
                href="/troca-de-lente-de-farol/"
                className="inline-flex items-center text-primary hover:text-white font-heading font-bold uppercase text-xs tracking-widest transition-colors"
              >
                Ver Serviço de Troca de Lente &amp; Carcaça →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {passosServico.map((p) => (
              <div key={p.passo} className="bg-black border border-white/10 p-6 rounded-sm">
                <span className="text-primary font-heading font-black text-3xl block mb-3">{p.passo}</span>
                <h3 className="text-base font-heading font-bold text-white uppercase mb-2">{p.titulo}</h3>
                <p className="text-white/60 text-sm font-light leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center space-x-2 mb-3">
              <span className="h-[2px] w-8 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Tire suas Dúvidas</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight">
              Perguntas Frequentes sobre <span className="text-primary">Infiltração</span>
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

      {/* 6. CTA FINAL */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-[#020202] text-center flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-4xl relative z-10">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs block mb-4">
            Atendimento Rápido na Grande Florianópolis
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-heading font-black uppercase text-white tracking-tight mb-6">
            Não Deixe a Água Queimar <span className="text-primary">o Seu Farol</span>
          </h2>
          <p className="text-lg md:text-xl text-white/70 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Envie uma foto do farol embaçado no nosso WhatsApp agora e receba uma avaliação rápida com garantia de
            vedação e parcelamento em até 10x sem juros.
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
                image:
                  'https://paganicustomfloripa.com.br/images/infiltracao-farol/bmw-f30-infiltracao-antes-depois.jpg',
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
                name: 'Conserto de Infiltração e Vedação de Farol',
                serviceType: 'Desmontagem, Limpeza Interna e Vedação Estanque de Faróis e Lanternas',
                provider: {
                  '@type': 'AutoRepair',
                  name: 'Pagani Custom Floripa',
                },
                areaServed: 'Florianópolis, São José, Palhoça e Região',
                description:
                  'Remoção de água e condensação em faróis e lanternas automotivas, limpeza interna, reparo/troca de módulos oxidados e vedação definitiva com garantia para Mercedes, BMW, Dodge RAM, Land Rover, Audi e VW.',
                offers: {
                  '@type': 'Offer',
                  priceCurrency: 'BRL',
                  price: 'Consulte',
                  availability: 'https://schema.org/InStock',
                  url: 'https://paganicustomfloripa.com.br/infiltracao-de-farol/',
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
