import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Conserto de DRL Amarelado Audi em Florianópolis | Q3, A3, A4 e A5 | Pagani Custom',
  description: 'O DRL do seu Audi amarelou ou queimou? Especialistas no conserto e troca do acrílico interno do DRL de Audi Q3, A3, A4, A5 e Q5 em Florianópolis. Seu farol novo de novo sem pagar concessionária. 10x sem juros.',
  keywords: [
    'conserto drl amarelado audi',
    'drl amarelado audi q3 florianopolis',
    'drl audi a3 amarelado',
    'troca acrilico drl audi',
    'farol audi q3 amarelado',
    'reparo drl audi a4',
    'conserto farol audi florianopolis',
    'drl audi queimado sao jose',
    'pagani custom floripa drl audi'
  ],
  alternates: {
    canonical: 'https://paganicustomfloripa.com.br/conserto-drl-amarelado/audi/',
  },
  openGraph: {
    title: 'Conserto de DRL Amarelado Audi em Florianópolis | Pagani Custom Floripa',
    description: 'Elimine o DRL amarelo do seu Audi Q3, A3, A4 ou A5. Troca técnica do acrílico interno com acabamento original e garantia de vedação.',
    url: 'https://paganicustomfloripa.com.br/conserto-drl-amarelado/audi',
    siteName: 'Pagani Custom Floripa',
    images: [
      {
        url: 'https://paganicustomfloripa.com.br/images/drl-audi/audi-a3-drl-branco-oficina.jpg',
        width: 1200,
        height: 630,
        alt: 'Audi com DRL restaurado na Pagani Custom Floripa',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function AudiDRLAmareladoPage() {
  const whatsappNumber = "554832495596";
  const whatsappMsg = encodeURIComponent("Olá! Meu Audi está com o DRL amarelado/queimado e gostaria de um orçamento para a troca do acrílico interno.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

  const modelosAudi = [
    {
      nome: "Audi Q3",
      geracao: "2013 a 2024 (Todas as versões)",
      descricao: "Maior incidência de queima do guia superior e inferior. A troca do acrílico interno devolve o corte de luz branco e uniforme de fábrica.",
      imagem: "/images/drl-audi/audi-q3-drl-restaurado-branco.jpg",
      destaque: "Mais procurado"
    },
    {
      nome: "Audi A3 / S3 / RS3",
      geracao: "Sedan e Sportback (Geração 8V e 8Y)",
      descricao: "A guia em 'L' ou contorno do projetor sofre aquecimento contínuo. Substituição cirúrgica preservando os chicotes e módulos originais.",
      imagem: "/images/drl-audi/audi-a3-drl-branco-oficina.jpg",
      destaque: "Original de volta"
    },
    {
      nome: "Audi A4 / S4 / Avant",
      geracao: "B8.5 e B9 (Xenon e Full LED)",
      descricao: "Recuperação do feixe luminoso contínuo. Eliminamos totalmente o aspecto fosco, opaco e amarelado sem acusar erro no painel.",
      imagem: "/images/drl-audi/audi-farol-estrutura-interna.jpg",
      destaque: "Zero erros no painel"
    },
    {
      nome: "Audi A5 / S5 / Sportback",
      geracao: "Coupé e Sportback",
      descricao: "O DRL do A5 possui desenho marcante. Restauramos a pureza luminosa branca 6000K sem precisar comprar farol novo na concessionária.",
      imagem: "/images/drl-audi/audi-farois-bancada-troca-acrilico.jpg",
      destaque: "Economia de até 85%"
    },
    {
      nome: "Audi Q5 / SQ5",
      geracao: "Linha SUV Premium",
      descricao: "Vedação de padrão industrial com teste de estanqueidade pressurizado. Proteção total contra infiltração e condensação interna.",
      imagem: "/images/drl-audi/audi-farol-bancada-comparativo.jpg",
      destaque: "Garantia de vedação"
    },
    {
      nome: "Audi A6 / A7 / TT",
      geracao: "Projetos Especiais & RS",
      descricao: "Atendemos toda a linha esportiva e executiva da Audi em Florianópolis, com bancada equipada e peças específicas para cada ótica.",
      imagem: "/images/drl-audi/audi-a7-pagani-custom-evento.jpg",
      destaque: "Oficina especializada"
    }
  ];

  const passosServico = [
    {
      passo: "01",
      titulo: "Diagnóstico Ótico & Teste Térmico",
      desc: "Avaliamos o estado do LED emissor e o nível de carbonização da guia interna de acrílico para confirmar a necessidade de substituição."
    },
    {
      passo: "02",
      titulo: "Desmontagem Controlada em Bancada",
      desc: "Abertura técnica em ambiente climatizado com equipamento térmico calibrado para não deformar a carcaça de policarbonato original."
    },
    {
      passo: "03",
      titulo: "Troca do Acrílico Interno (Guia de Luz)",
      desc: "Removemos a haste queimada e instalamos o novo acrílico cristalino de alta transparência com foco milimétrico no emissor de luz."
    },
    {
      passo: "04",
      titulo: "Limpeza Interna & Polímero de Vedação",
      desc: "Higienização interna da lente, teste elétrico completo e selagem com polímero importado à prova de chuva, sol e umidade litorânea."
    }
  ];

  const faqs = [
    {
      pergunta: "Por que o DRL do meu Audi ficou amarelo ou começou a falhar?",
      resposta: "Esse é um defeito crônico muito comum na linha Audi (especialmente Q3 e A3). O emissor de LED interno trabalha em alta temperatura. Com os anos de uso, esse calor excessivo queima e derrete a ponta do guia de luz de acrílico acoplado a ele. Quando o acrílico queima, a luz emitida perde a transparência e passa a ser amarelada, escura ou fraca."
    },
    {
      pergunta: "Preciso comprar um farol novo na concessionária?",
      resposta: "Definitivamente NÃO! Na concessionária, a Audi não vende a peça interna separada e exige a troca do farol completo, custando entre R$ 12.000 e R$ 25.000 por unidade. Na Pagani Custom Floripa, realizamos a substituição cirúrgica apenas do acrílico interno danificado, mantendo todo o seu farol original e economizando até 85% do valor."
    },
    {
      pergunta: "O serviço corre o risco de embaçar ou entrar água depois?",
      resposta: "Não. Utilizamos maquinário térmico de desmontagem limpa e vedação com selante polimérico de especificação automotiva original. O farol passa por teste rigoroso de estanqueidade antes de ser reinstalado no veículo, com garantia total contra infiltração."
    },
    {
      pergunta: "Acusa algum erro no painel ou altera a originalidade?",
      resposta: "Não acusa nenhum código de erro no painel. O circuito elétrico e a voltagem original são rigorosamente respeitados; o que é trocado é o elemento condutor de luz (acrílico), devolvendo a estética e a luminosidade 100% de fábrica."
    },
    {
      pergunta: "Quais são as condições de pagamento e prazo de entrega?",
      resposta: "Parcelamos o serviço em até 10x sem juros no cartão de crédito. O tempo médio de execução é de 1 dia útil, mediante agendamento prévio em nossa oficina em Florianópolis."
    }
  ];

  return (
    <article className="bg-[#030303] min-h-screen font-sans text-white/90 overflow-hidden selection:bg-primary selection:text-black">
      
      {/* 1. HERO BRUTALISTA PREMIUM */}
      <section className="relative w-full flex flex-col justify-end pt-28 pb-16 md:pb-24 px-4 sm:px-6 lg:px-12 border-b border-white/10">
        
        {/* Fundo Tipográfico Gigante */}
        <div className="absolute top-12 right-0 w-full overflow-hidden select-none pointer-events-none opacity-[0.03] z-0 flex justify-end">
          <div 
            aria-hidden="true" 
            className="text-[11vw] leading-none font-heading font-black whitespace-nowrap text-transparent text-right"
            style={{ WebkitTextStroke: '2px white' }}
          >
            AUDI DRL RETROFIT
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20">
          
          {/* Badge Superior */}
          <div className="inline-flex items-center space-x-3 mb-6 bg-white/[0.04] border border-white/10 px-4 py-2 rounded-full">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></span>
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs">
              Defeito Crônico Resolvido • Especialista Audi em Floripa
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Texto Principal & H1 Otimizado para SEO */}
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white uppercase tracking-tight leading-[1.05] mb-6">
                Conserto de DRL Amarelado <br />
                <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>Audi em Florianópolis:</span> <br />
                <span className="text-primary">Q3, A3, A4 e A5</span>
              </h1>

              <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-8 max-w-2xl">
                O DRL do seu Audi ficou amarelo ou começou a queimar? Nós realizamos a <strong className="text-white font-semibold">troca técnica do acrílico interno</strong>, restaurando a luz branca original de fábrica com garantia de vedação e sem precisar gastar uma fortuna em farol novo na concessionária.
              </p>

              {/* Destaques Comerciais do Flyer Oficial */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                <div className="border-l-2 border-primary pl-3 py-1 bg-white/[0.02]">
                  <span className="block text-white font-bold text-sm uppercase">10x Sem Juros</span>
                  <span className="text-white/60 text-xs">No cartão de crédito</span>
                </div>
                <div className="border-l-2 border-primary pl-3 py-1 bg-white/[0.02]">
                  <span className="block text-white font-bold text-sm uppercase">Originalidade</span>
                  <span className="text-white/60 text-xs">Branco 6000K genuíno</span>
                </div>
                <div className="border-l-2 border-primary pl-3 py-1 bg-white/[0.02] col-span-2 sm:col-span-1">
                  <span className="block text-white font-bold text-sm uppercase">Garantia Total</span>
                  <span className="text-white/60 text-xs">Vedação contra umidade</span>
                </div>
              </div>

              {/* CTA Hero */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center px-8 py-5 bg-primary text-black font-heading font-black uppercase tracking-wider text-base hover:bg-yellow-400 transition-all duration-300 shadow-[0_0_30px_rgba(245,231,32,0.25)]"
                >
                  <span>Solicitar Orçamento no WhatsApp</span>
                  <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </a>
                
                <Link
                  href="#comparativo"
                  className="inline-flex items-center justify-center px-6 py-5 border border-white/20 text-white/90 hover:text-white hover:border-white/50 font-heading font-bold uppercase tracking-wider text-sm transition-colors"
                >
                  Entenda o Defeito Crônico
                </Link>
              </div>

              <p className="mt-4 text-xs text-white/50">
                Atendimento rápido na Grande Florianópolis: São José, Palhoça, Biguaçu e Ilha.
              </p>
            </div>

            {/* Imagem Hero Destaque: Audi A3 com DRL Branco na Oficina */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-lg overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] group">
                <Image 
                  src="/images/drl-audi/audi-a3-drl-branco-oficina.jpg"
                  alt="Audi A3 com DRL consertado e feixe branco na oficina Pagani Custom Floripa"
                  width={900}
                  height={1200}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                
                {/* Selo no Rodapé da Imagem */}
                <div className="absolute bottom-4 left-4 right-4 bg-black/85 backdrop-blur-md p-4 border border-white/15">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-primary text-xs font-bold uppercase tracking-wider block">Resultado Real Pagani Custom</span>
                      <span className="text-white font-heading font-bold text-sm">Audi A3 • DRL Branco Restaurado</span>
                    </div>
                    <span className="text-xs bg-primary/20 text-primary border border-primary/40 px-2.5 py-1 font-mono uppercase">
                      100% Original
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. SEÇÃO DIAGNÓSTICO: O QUE É O DEFEITO CRÔNICO DO AUDI? */}
      <section id="comparativo" className="py-20 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center space-x-2 mb-3">
              <span className="h-[2px] w-8 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Causa Raiz & Engenharia</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight leading-tight">
              Por que todos os Audi <br />
              <span className="text-primary">acabam amarelendo o DRL?</span>
            </h2>
            <p className="text-white/70 text-base md:text-lg mt-4 font-light leading-relaxed">
              O farol do Audi utiliza LEDs potentes para gerar a assinatura luminosa diurna. O emissor de LED fica colado na ponta de uma guia de acrílico cristalino. Com as altas temperaturas do trânsito e o calor emitido pelo próprio LED, o acrílico sofre fadiga térmica e <strong className="text-white">carboniza na ponta</strong>.
            </p>
          </div>

          {/* Comparativo Visual: Antes x Depois */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-12">
            
            {/* Card Defeito (Antes) */}
            <div className="bg-[#080808] border border-red-500/30 p-6 md:p-8 relative rounded-sm flex flex-col justify-between">
              <div>
                <div className="inline-block bg-red-950/80 text-red-400 border border-red-500/40 text-xs font-bold uppercase px-3 py-1 mb-4">
                  ❌ Problema Crônico (Antes)
                </div>
                <h3 className="text-2xl font-heading font-bold text-white uppercase mb-3">
                  Acrílico Interno Queimado
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  A queima da ponta do acrílico bloqueia a transmissão de luz branca. O feixe luminoso se transforma em um tom amarelo fosco e opaco, dando a impressão de carro antigo e desvalorizado.
                </p>
                <div className="relative h-64 w-full rounded overflow-hidden border border-white/10 mb-4">
                  <Image 
                    src="/images/drl-audi/audi-drl-amarelado-defeito-cronico.jpg"
                    alt="Audi com DRL amarelado defeito crônico"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <ul className="space-y-2 text-xs text-white/60 border-t border-white/10 pt-4">
                <li>• Desvaloriza o veículo na hora da revenda</li>
                <li>• Não passa em vistorias rigorosas</li>
                <li>• Emissor de LED pode superaquecer a placa se não tratado</li>
              </ul>
            </div>

            {/* Card Solução Pagani Custom (Depois) */}
            <div className="bg-[#080808] border border-primary/50 p-6 md:p-8 relative rounded-sm shadow-[0_0_30px_rgba(245,231,32,0.08)] flex flex-col justify-between">
              <div>
                <div className="inline-block bg-primary/20 text-primary border border-primary/40 text-xs font-bold uppercase px-3 py-1 mb-4">
                  ✅ Solução Pagani Custom (Depois)
                </div>
                <h3 className="text-2xl font-heading font-bold text-white uppercase mb-3">
                  Novo Acrílico Cristalino Original
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Abrimos o farol em laboratório, removemos a guia carbonizada e instalamos uma nova peça de acrílico puro com máxima refração óptica. A luz volta a ser branca, uniforme e brilhante.
                </p>
                <div className="relative h-64 w-full rounded overflow-hidden border border-white/10 mb-4">
                  <Image 
                    src="/images/drl-audi/audi-q3-drl-restaurado-branco.jpg"
                    alt="Audi Q3 com DRL restaurado branco cristalino"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <ul className="space-y-2 text-xs text-primary/90 border-t border-white/10 pt-4 font-medium">
                <li>✓ Devolve 100% da originalidade de fábrica</li>
                <li>✓ Economia de mais de 80% frente ao farol novo</li>
                <li>✓ Garantia estrutural completa contra infiltração</li>
              </ul>
            </div>

          </div>

          {/* Banner Comparativo Financeiro */}
          <div className="p-8 bg-gradient-to-r from-white/[0.03] via-white/[0.06] to-white/[0.03] border border-white/10 rounded-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-center md:text-left">
              <div>
                <span className="text-white/50 text-xs font-mono uppercase block mb-1">Concessionária Audi</span>
                <span className="text-2xl font-bold text-red-400 line-through">R$ 15.000 a R$ 25.000</span>
                <p className="text-white/50 text-xs mt-1">Exigem trocar o farol completo novo + espera de semanas.</p>
              </div>
              <div className="border-y md:border-y-0 md:border-x border-white/10 py-4 md:py-0 md:px-6">
                <span className="text-primary text-xs font-mono uppercase block mb-1 font-bold">Na Pagani Custom Floripa</span>
                <span className="text-2xl lg:text-3xl font-heading font-black text-white">Substituição Cirúrgica</span>
                <p className="text-primary text-xs mt-1 font-semibold">Economia brutal + Parcelamento em até 10x sem juros</p>
              </div>
              <div className="text-center md:text-right">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-4 bg-primary text-black font-heading font-bold uppercase text-sm hover:bg-yellow-400 transition-colors"
                >
                  Consultar Valor para Meu Audi
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. FLYER OFICIAL & PROVA TÉCNICA */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-[#050505] border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Flyer Oficial da Pagani Custom Floripa */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative max-w-sm rounded overflow-hidden border border-white/20 shadow-[0_0_40px_rgba(245,231,32,0.15)] group">
                <Image 
                  src="/images/drl-audi/drl-audi-flyer-oficial.jpg"
                  alt="Flyer Oficial do Serviço de Manutenção de DRL Pagani Custom Floripa - Parcelamos em até 10x sem juros"
                  width={600}
                  height={1067}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Descrição do Método de Trabalho */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2">
                <span className="h-[2px] w-8 bg-primary"></span>
                <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Padrão de Fábrica Preservado</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight leading-tight">
                Seu Farol. Como Novo. <br />
                <span className="text-primary">De Novo.</span>
              </h2>

              <p className="text-white/80 font-light text-base md:text-lg leading-relaxed">
                A <strong>Pagani Custom Floripa</strong> possui ferramental térmico dedicado exclusivamente para o desmonte de conjuntos óticos alemães. Não utilizamos sopradores térmicos convencionais ou fornos descalibrados que ressecam o plástico.
              </p>

              {/* Grid dos 4 Passos do Procedimento */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {passosServico.map((item) => (
                  <div key={item.passo} className="bg-white/[0.02] border border-white/10 p-5 hover:border-primary/50 transition-colors">
                    <span className="text-primary font-mono font-bold text-xs uppercase tracking-wider block mb-1">
                      ETAPA {item.passo}
                    </span>
                    <h3 className="text-white font-bold text-sm uppercase mb-2">
                      {item.titulo}
                    </h3>
                    <p className="text-white/60 text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Selos de Benefício do Flyer */}
              <div className="pt-4 flex flex-wrap gap-4 text-xs font-bold uppercase tracking-wider text-white">
                <div className="inline-flex items-center bg-white/[0.04] px-4 py-2 border border-white/10">
                  <span className="text-primary mr-2">💎</span> Valoriza o Veículo
                </div>
                <div className="inline-flex items-center bg-white/[0.04] px-4 py-2 border border-white/10">
                  <span className="text-primary mr-2">🛡️</span> Trás a Originalidade de Volta
                </div>
                <div className="inline-flex items-center bg-white/[0.04] px-4 py-2 border border-white/10">
                  <span className="text-primary mr-2">💳</span> Até 10x Sem Juros
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 4. MODELOS AUDI ATENDIDOS */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs block mb-3">
              Linha Completa Audi
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight">
              Modelos Audi com Defeito de DRL <br />
              <span className="text-primary">Que Recuperamos em Florianópolis</span>
            </h2>
            <p className="text-white/60 text-sm md:text-base mt-4 font-light">
              Temos estoque permanente de guias óticas e peças internas para os principais modelos da marca.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modelosAudi.map((carro) => (
              <div 
                key={carro.nome} 
                className="bg-[#070707] border border-white/10 hover:border-primary/60 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-black/60">
                    <Image 
                      src={carro.imagem}
                      alt={`Farol Audi ${carro.nome} conserto de DRL amarelado`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm border border-primary/50 text-primary text-[10px] font-bold uppercase px-2.5 py-1">
                      {carro.destaque}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-heading font-bold text-white uppercase">
                      {carro.nome}
                    </h3>
                    <span className="text-primary text-xs font-mono uppercase block mb-3">
                      {carro.geracao}
                    </span>
                    <p className="text-white/70 text-xs leading-relaxed font-light">
                      {carro.descricao}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-white/5 mt-4">
                  <a 
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Olá! Quero um orçamento para o conserto de DRL do meu ${carro.nome}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-primary hover:text-white transition-colors"
                  >
                    Agendar Avaliação do {carro.nome} →
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. GALERIA DE OFICINA & PROVAS DE BANCADA */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-[#060606] border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs block mb-3">
                Transparência e Mão de Obra
              </span>
              <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight">
                Fotos Reais da Bancada <br />
                <span className="text-primary">Pagani Custom Floripa</span>
              </h2>
            </div>
            <p className="text-white/60 text-xs md:text-sm max-w-md font-light mt-4 md:mt-0">
              Imagens diretas de nossa oficina em Florianópolis durante procedimentos de substituição de guias de luz e restauração de conjuntos óticos Audi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="relative h-72 rounded overflow-hidden border border-white/10 group">
              <Image 
                src="/images/drl-audi/audi-farois-bancada-troca-acrilico.jpg"
                alt="Faróis de Audi alinhados na bancada da oficina Pagani Custom"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-white text-xs font-bold uppercase">Faróis em Processo de Abertura</span>
              </div>
            </div>

            <div className="relative h-72 rounded overflow-hidden border border-white/10 group">
              <Image 
                src="/images/drl-audi/audi-farol-bancada-comparativo.jpg"
                alt="Comparativo de farol com condensação e após restauração na Pagani Custom"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-white text-xs font-bold uppercase">Eliminação de Infiltração</span>
              </div>
            </div>

            <div className="relative h-72 rounded overflow-hidden border border-white/10 group">
              <Image 
                src="/images/drl-audi/audi-farol-estrutura-interna.jpg"
                alt="Estrutura interna do farol Audi aberto na bancada"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-white text-xs font-bold uppercase">Encaixes Originais Mantidos</span>
              </div>
            </div>

            <div className="relative h-72 rounded overflow-hidden border border-white/10 group">
              <Image 
                src="/images/drl-audi/audi-a7-pagani-custom-evento.jpg"
                alt="Audi A7 no stand oficial da Pagani Custom Floripa"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-white text-xs font-bold uppercase">Presença em Eventos Automotivos</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 6. FAQ TÉCNICO & COMERCIAL */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs block mb-3">
              Tire Suas Dúvidas
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-tight">
              Perguntas Frequentes sobre o <br />
              <span className="text-primary">DRL do Audi</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white/[0.02] border border-white/10 p-6 rounded-sm">
                <h3 className="text-lg font-heading font-bold text-white uppercase mb-3 flex items-start">
                  <span className="text-primary mr-3 font-mono">0{index + 1}.</span>
                  {faq.pergunta}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed pl-7 font-light">
                  {faq.resposta}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. CTA FINAL BRUTALISTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-[#020202] text-center flex flex-col items-center justify-center relative overflow-hidden">
        
        {/* Glow de Fundo */}
        <div className="absolute w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-4xl relative z-10">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs block mb-4">
            Atendimento Rápido • Garantia Total
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-heading font-black uppercase text-white tracking-tight mb-6">
            Recupere o DRL do seu Audi com <br />
            <span className="text-primary">Quem Entende do Assunto</span>
          </h2>
          
          <p className="text-lg md:text-xl text-white/70 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Não rode com o farol amarelado desvalorizando seu carro. Agende sua avaliação na Pagani Custom Floripa e parcele em até 10x sem juros.
          </p>

          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center px-10 py-6 bg-primary text-black font-heading font-black uppercase tracking-wider text-lg hover:bg-yellow-400 transition-all duration-300 shadow-[0_0_40px_rgba(245,231,32,0.3)]"
          >
            <span>💬 Chamar no WhatsApp: (48) 3249-5596</span>
            <svg className="w-6 h-6 ml-3 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </a>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-white/50 uppercase tracking-widest font-mono">
            <span>📍 Florianópolis - SC</span>
            <span>⏱️ Atendimento com Hora Marcada</span>
            <span>💳 10x Sem Juros no Cartão</span>
          </div>
        </div>
      </section>

      {/* Schema JSON-LD para SEO Local, Serviço e FAQ */}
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
                "image": "https://paganicustomfloripa.com.br/images/drl-audi/audi-a3-drl-branco-oficina.jpg",
                "telephone": "+554832495596",
                "url": "https://paganicustomfloripa.com.br",
                "priceRange": "$$",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "R. Marcelino Cândido Machado, 79",
                  "addressLocality": "Florianópolis",
                  "addressRegion": "SC",
                  "postalCode": "88048-005",
                  "addressCountry": "BR"
                },
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": -27.5954,
                  "longitude": -48.5480
                },
                "openingHoursSpecification": {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday"
                  ],
                  "opens": "08:30",
                  "closes": "18:00"
                },
                "areaServed": [
                  { "@type": "City", "name": "Florianópolis" },
                  { "@type": "City", "name": "São José" },
                  { "@type": "City", "name": "Palhoça" },
                  { "@type": "City", "name": "Biguaçu" }
                ]
              },
              {
                "@type": "Service",
                "name": "Conserto de DRL Amarelado Audi",
                "serviceType": "Manutenção e Troca de Acrílico Interno de DRL",
                "provider": {
                  "@type": "AutoRepair",
                  "name": "Pagani Custom Floripa"
                },
                "areaServed": "Florianópolis, São José, Palhoça e Região",
                "description": "Serviço especializado na troca do acrílico interno e recuperação do DRL amarelado de veículos Audi (Q3, A3, A4, A5, Q5), restabelecendo a cor branca original de fábrica com garantia de estanqueidade e parcelamento em até 10x sem juros.",
                "offers": {
                  "@type": "Offer",
                  "priceCurrency": "BRL",
                  "price": "Consulte",
                  "availability": "https://schema.org/InStock",
                  "url": "https://paganicustomfloripa.com.br/conserto-drl-amarelado/audi"
                }
              },
              {
                "@type": "FAQPage",
                "mainEntity": faqs.map(faq => ({
                  "@type": "Question",
                  "name": faq.pergunta,
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faq.resposta
                  }
                }))
              }
            ]
          })
        }}
      />
    </article>
  );
}
