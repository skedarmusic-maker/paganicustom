import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Gravação de Chassi nos Vidros em Florianópolis (R$ 50) | Sistema Tekmark | Pagani Custom',
  description:
    'Precisa gravar o número do chassi nos vidros para vistoria ou após trocar o para-brisa? Gravação padrão de fábrica com Sistema Tekmark (Tektape) em Florianópolis por R$ 50 por vidro.',
  keywords: [
    'gravacao de chassi nos vidros florianopolis',
    'gravacao chassi vidro vistoria',
    'sistema tekmark florianopolis',
    'remarcacao chassi vidro para-brisa',
    'gravacao numero chassi vidro sao jose',
    'tektape gravacao vidro',
    'pagani custom gravacao chassi',
  ],
  alternates: {
    canonical: 'https://paganicustomfloripa.com.br/gravacao-de-chassi-nos-vidros/',
  },
  openGraph: {
    title: 'Gravação de Chassi nos Vidros em Florianópolis (R$ 50) | Sistema Tekmark | Pagani Custom',
    description:
      'Gravação química do chassi nos vidros no padrão original de fábrica com Sistema Tekmark e película Tektape. Aprovado em vistoria ECV/Detran.',
    url: 'https://paganicustomfloripa.com.br/gravacao-de-chassi-nos-vidros/',
    siteName: 'Pagani Custom Floripa',
    images: [
      {
        url: 'https://paganicustomfloripa.com.br/images/gravacao-chassi/gravacao-chassi-ferrari-tekmark.jpg',
        width: 1200,
        height: 630,
        alt: 'Gravação de chassi no vidro de uma Ferrari com Sistema Tekmark na Pagani Custom Floripa',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function GravacaoChassiVidrosPage() {
  const whatsappNumber = '554832495596';
  const whatsappMsg = encodeURIComponent(
    'Olá! Preciso fazer a gravação do número do chassi nos vidros (Sistema Tekmark - R$ 50 por vidro) e gostaria de agendar horário na Pagani Custom Floripa.'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

  const situacoesIndicadas = [
    {
      codigo: '01',
      titulo: 'Troca de Para-brisa ou Vidro Quebrado',
      desc: 'Quando o vidro original trinca ou é substituído, a peça nova vem lisa. A gravação do VIS devolve a identificação exigida por lei.',
    },
    {
      codigo: '02',
      titulo: 'Transferência & Vistoria ECV / Detran',
      desc: 'Vidro sem numeração ou com marcação ilegível gera reprovação imediata na vistoria de transferência, compra/venda ou licenciamento.',
    },
    {
      codigo: '03',
      titulo: 'Exigência de Seguradora & Antifurto',
      desc: 'A identificação química em todos os vidros dificulta clonagem e desmanche, atendendo critérios de inspeção de seguradoras.',
    },
    {
      codigo: '04',
      titulo: 'Nacionais, Importados e Superesportivos',
      desc: 'Processo limpo e sem vibração mecânica, seguro para vidros temperados, laminados, blindados e de veículos premium.',
    },
  ];

  const passosServico = [
    {
      passo: '01',
      titulo: 'Conferência Documental do Chassi',
      desc: 'Validamos os caracteres alfanuméricos diretamente no CRLV ou documento oficial do veículo para evitar qualquer erro de digitação.',
    },
    {
      passo: '02',
      titulo: 'Emissão da Película Tektape OEM',
      desc: 'Geramos a matriz original Tekmark (Tektape) na fonte, altura e espaçamento exatos exigidos pelas montadoras e vistorias.',
    },
    {
      passo: '03',
      titulo: 'Aplicação Química Controlada',
      desc: 'Aplicamos o composto de gravação sobre a máscara Tektape sem uso de micro-retífica ou impacto mecânico no vidro.',
    },
    {
      passo: '04',
      titulo: 'Limpeza & Liberação Imediata',
      desc: 'Removemos a película, higienizamos o vidro e você sai com a marcação definitiva pronta para rodar ou apresentar na vistoria.',
    },
  ];

  const faqs = [
    {
      pergunta: 'A gravação do número do chassi nos vidros é obrigatória na vistoria?',
      resposta:
        'Sim. Conforme resolução do Contran, todo veículo fabricado a partir de 1998 deve possuir os últimos 8 caracteres do chassi (VIS) gravados no para-brisa, vidro traseiro e vidros laterais essenciais. Se você trocou algum vidro ou comprou o carro sem a marcação legível, a gravação é exigida para aprovar na vistoria ECV/Detran.',
    },
    {
      pergunta: 'Qual a diferença do Sistema Tekmark (Tektape) para a gravação artesanal?',
      resposta:
        'Na gravação artesanal com ponta diamantada ou caneta vibratória, as letras ficam tremidas, desproporcionais e há risco de microfissura no vidro. Já o Sistema Tekmark utiliza película matriz Tektape combinada com reação química superficial controlada, reproduzindo exatamente a fonte e a nitidez de fábrica.',
    },
    {
      pergunta: 'Qual é o valor e quanto tempo leva para gravar?',
      resposta:
        'O valor é transparente: R$ 50 por vidro gravado (para-brisa, portas dianteiras, portas traseiras, quebra-vento ou vigia traseiro). O atendimento é rápido mediante agendamento via WhatsApp na nossa oficina na Costeira do Pirajubaé.',
    },
    {
      pergunta: 'O processo danifica o vidro ou estraga o insulfilm?',
      resposta:
        'Não. A reação química do sistema Tekmark age apenas na face externa do vidro em profundidade microscópica, sem gerar tensão térmica nem trincas, preservando totalmente películas internas (insulfilm) ou sensores de para-brisa.',
    },
    {
      pergunta: 'Quais documentos preciso levar no dia?',
      resposta:
        'Basta comparecer com o veículo e o documento oficial (CRLV físico ou digital) onde conste o número completo do chassi (VIN) para conferência técnica antes da emissão da fita Tektape.',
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
            TEKMARK CHASSI
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20">
          <div className="inline-flex items-center space-x-3 mb-6 bg-white/[0.04] border border-white/10 px-4 py-2 rounded-full">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></span>
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs">
              Sistema Tekmark • Padrão Original de Fábrica
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white uppercase tracking-tight leading-[1.05] mb-6">
                Gravação de Chassi <br />
                <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>
                  nos Vidros em Florianópolis:
                </span>{' '}
                <br />
                <span className="text-primary">Padrão de Fábrica</span>
              </h1>

              <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-8 max-w-2xl">
                Trocou o para-brisa ou vidro lateral, ou precisa regularizar o veículo para{' '}
                <strong className="text-white font-semibold">vistoria de transferência e seguro</strong>? Realizamos a
                gravação química definitiva com <strong className="text-white font-semibold">Sistema Tekmark e película Tektape</strong>,
                idêntica à saída de montadora.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                <div className="border-l-2 border-primary pl-3 py-1 bg-white/[0.02]">
                  <span className="block text-white font-bold text-sm uppercase">R$ 50 por Vidro</span>
                  <span className="text-white/60 text-xs">Preço fixo transparente</span>
                </div>
                <div className="border-l-2 border-primary pl-3 py-1 bg-white/[0.02]">
                  <span className="block text-white font-bold text-sm uppercase">Sistema Tekmark</span>
                  <span className="text-white/60 text-xs">Película Tektape OEM</span>
                </div>
                <div className="border-l-2 border-primary pl-3 py-1 bg-white/[0.02] col-span-2 sm:col-span-1">
                  <span className="block text-white font-bold text-sm uppercase">Aprovado Vistoria</span>
                  <span className="text-white/60 text-xs">Padrão ECV / Detran</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center px-8 py-5 bg-primary text-black font-heading font-black uppercase tracking-wider text-base hover:bg-yellow-400 transition-all duration-300 shadow-[0_0_30px_rgba(245,231,32,0.25)]"
                >
                  <span>Agendar Gravação (R$ 50/vidro)</span>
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
                  href="#como-funciona"
                  className="inline-flex items-center justify-center px-6 py-5 border border-white/20 text-white/90 hover:text-white hover:border-white/50 font-heading font-bold uppercase tracking-wider text-sm transition-colors"
                >
                  Ver Como Funciona
                </Link>
              </div>

              <p className="mt-4 text-xs text-white/50">
                Atendimento com hora marcada na Costeira do Pirajubaé (acesso fácil pela Via Expressa Sul / SC-405 para Ilha, São José, Palhoça e Biguaçu).
              </p>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-lg overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] group">
                <Image
                  src="/images/gravacao-chassi/gravacao-chassi-ferrari-tekmark.jpg"
                  alt="Gravação do número do chassi no vidro de uma Ferrari utilizando fita Tektape do Sistema Tekmark na Pagani Custom Floripa"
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
                        Prova Real de Precisão
                      </span>
                      <span className="text-white font-heading font-bold text-sm">
                        Gravação em Vidro de Ferrari • Sistema Tekmark
                      </span>
                    </div>
                    <span className="text-xs bg-primary/20 text-primary border border-primary/40 px-2.5 py-1 font-mono uppercase whitespace-nowrap">
                      R$ 50 / vidro
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUANDO É INDICADA / OBRIGATÓRIA */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center space-x-2 mb-3">
              <span className="h-[2px] w-8 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">
                Regularização &amp; Segurança Veicular
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight leading-tight">
              Quando você precisa gravar <br />
              <span className="text-primary">o chassi no vidro?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {situacoesIndicadas.map((item) => (
              <div
                key={item.codigo}
                className="bg-[#080808] border border-white/10 hover:border-primary/40 p-6 rounded-sm transition-colors"
              >
                <span className="text-primary font-mono font-bold text-2xl block mb-4">{item.codigo}.</span>
                <h3 className="text-lg font-heading font-bold text-white uppercase mb-3">{item.titulo}</h3>
                <p className="text-white/70 text-sm font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COMPARATIVO: TEKMARK VS GRAVAÇÃO CASEIRA */}
      <section id="como-funciona" className="py-20 px-4 sm:px-6 lg:px-12 bg-[#050505] border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center space-x-2 mb-3">
              <span className="h-[2px] w-8 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">
                Qualidade de Montadora
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight leading-tight">
              Por que usamos o <span className="text-primary">Sistema Tekmark (Tektape)?</span>
            </h2>
            <p className="text-white/70 text-base md:text-lg mt-4 font-light leading-relaxed">
              Quem já precisou gravar o vidro sabe que existem dois mundos: marcações tremidas feitas à mão e a
              gravação química com matriz digital. Até em superesportivos como a Ferrari da foto acima, o padrão precisa
              ser impecável.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-12">
            <div className="bg-[#080808] border border-red-500/30 p-6 md:p-8 rounded-sm flex flex-col justify-between">
              <div>
                <div className="inline-block bg-red-950/80 text-red-400 border border-red-500/40 text-xs font-bold uppercase px-3 py-1 mb-4">
                  ❌ Gravação Artesanal / Ponta Diamantada
                </div>
                <h3 className="text-2xl font-heading font-bold text-white uppercase mb-3">
                  Risco Estético e de Vistoria
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Feita com caneta vibratória ou micro-retífica manual, deixa os caracteres tortos, com falhas de
                  alinhamento e risco de lascar a borda do vidro.
                </p>
              </div>
              <ul className="space-y-2 text-xs text-white/60 border-t border-white/10 pt-4">
                <li>• Letras irregulares que destoam dos outros vidros do carro</li>
                <li>• Pode gerar exigência adicional em vistoria rigorosa</li>
                <li>• Muitas oficinas cobram R$ 120 a R$ 180 por um único vidro</li>
              </ul>
            </div>

            <div className="bg-[#080808] border border-primary/50 p-6 md:p-8 rounded-sm shadow-[0_0_30px_rgba(245,231,32,0.08)] flex flex-col justify-between">
              <div>
                <div className="inline-block bg-primary/20 text-primary border border-primary/40 text-xs font-bold uppercase px-3 py-1 mb-4">
                  ✅ Sistema Tekmark na Pagani Custom
                </div>
                <h3 className="text-2xl font-heading font-bold text-white uppercase mb-3">
                  Matriz Tektape &amp; Preço Justo
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Impressão térmica da película Tektape com gravação química controlada. O resultado tem fonte idêntica à
                  original de fábrica e leitura imediata na vistoria.
                </p>
              </div>
              <ul className="space-y-2 text-xs text-primary/90 border-t border-white/10 pt-4 font-medium">
                <li>✓ R$ 50 por vidro (valor transparente, sem surpresas)</li>
                <li>✓ Fonte, alinhamento e espaçamento padrão original</li>
                <li>✓ Zero atrito mecânico — não trinca o vidro e não afeta o insulfilm</li>
              </ul>
            </div>
          </div>

          {/* 4 PASSOS + BLOCO LOGÍSTICO E PREÇO */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {passosServico.map((p) => (
              <div key={p.passo} className="bg-black border border-white/10 p-6 rounded-sm">
                <span className="text-primary font-heading font-black text-3xl block mb-3">{p.passo}</span>
                <h3 className="text-base font-heading font-bold text-white uppercase mb-2">{p.titulo}</h3>
                <p className="text-white/60 text-sm font-light leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-8 bg-gradient-to-r from-white/[0.03] via-white/[0.06] to-white/[0.03] border border-white/10 rounded-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-center md:text-left">
              <div>
                <span className="text-white/50 text-xs font-mono uppercase block mb-1">Valor Único por Vidro</span>
                <span className="text-3xl font-heading font-black text-primary">R$ 50,00</span>
                <p className="text-white/60 text-xs mt-1">Para-brisa, portas, quebra-vento ou vigia traseiro.</p>
              </div>
              <div className="border-y md:border-y-0 md:border-x border-white/10 py-4 md:py-0 md:px-6">
                <span className="text-white/50 text-xs font-mono uppercase block mb-1">Localização em Floripa</span>
                <span className="text-lg font-heading font-bold text-white block">Costeira do Pirajubaé</span>
                <p className="text-white/60 text-xs mt-1">
                  R. Marcelino Cândido Machado, 79 — a poucos minutos da Via Expressa Sul e SC-405.
                </p>
              </div>
              <div className="flex justify-center md:justify-end">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-4 bg-primary text-black font-heading font-black uppercase tracking-wider text-xs hover:bg-white transition-colors"
                >
                  Reservar Horário Agora
                </a>
              </div>
            </div>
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
              Perguntas sobre <span className="text-primary">Gravação de Chassi</span>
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
            Aprovado em Vistoria • Sistema Tekmark
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-heading font-black uppercase text-white tracking-tight mb-6">
            Grave o Chassi nos Vidros com <span className="text-primary">Padrão de Fábrica</span>
          </h2>
          <p className="text-lg md:text-xl text-white/70 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Evite dor de cabeça na vistoria ECV ou Detran. Agende pelo WhatsApp por R$ 50 por vidro na Pagani Custom
            Floripa.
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
                image: 'https://paganicustomfloripa.com.br/images/gravacao-chassi/gravacao-chassi-ferrari-tekmark.jpg',
                telephone: '+554832495596',
                url: 'https://paganicustomfloripa.com.br/',
                priceRange: '$',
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
                name: 'Gravação de Chassi nos Vidros (Sistema Tekmark)',
                serviceType: 'Gravação Química de Número do Chassi em Vidros Automotivos',
                provider: {
                  '@type': 'AutoRepair',
                  name: 'Pagani Custom Floripa',
                },
                areaServed: 'Grande Florianópolis',
                description:
                  'Gravação do número do chassi nos vidros automotivos no padrão original de fábrica utilizando Sistema Tekmark e película Tektape, indicada para pós-troca de para-brisa e aprovação em vistoria.',
                offers: {
                  '@type': 'Offer',
                  priceCurrency: 'BRL',
                  price: '50.00',
                  availability: 'https://schema.org/InStock',
                  url: 'https://paganicustomfloripa.com.br/gravacao-de-chassi-nos-vidros/',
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
