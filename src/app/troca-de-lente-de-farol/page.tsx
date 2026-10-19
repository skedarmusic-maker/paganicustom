import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://paganicustomfloripa.com.br/troca-de-lente-de-farol/',
  },
  title: 'Troca de Lente de Farol & Conserto Estrutural em Florianópolis | Pagani Custom',
  description: 'Recupere seu farol sem gastar milhares de reais na concessionária. Troca de lentes de policarbonato com proteção UV, solda de carcaça, recuperação de suportes quebrados e vedação térmica contra infiltração em Florianópolis, São José e Palhoça.',
  keywords: [
    'troca de lente de farol florianopolis',
    'conserto de farol perto de mim',
    'recuperacao de farol florianopolis',
    'conserto de farol de carro',
    'troca de lente farol',
    'reparo de farol automotivo',
    'solda de carcaca de farol',
    'infiltracao de farol florianopolis'
  ]
};

export default function TrocaDeLenteFarolPage() {
  const whatsappUrl = "https://wa.me/554832495596?text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20Troca%20de%20Lente%20/%20Conserto%20de%20Farol%20na%20Pagani%20Custom.";

  return (
    <article className="bg-[#030303] min-h-screen font-sans text-white/90 overflow-hidden">
      
      {/* HERO SECTION DE CONVERSÃO DIRETA */}
      <section className="relative w-full flex flex-col justify-end pt-24 pb-16 md:pb-28 md:min-h-[85vh] px-4 sm:px-6 lg:px-12 border-b border-white/10">
        
        {/* Fundo Tipográfico Gigante */}
        <div className="absolute top-10 right-0 w-full overflow-hidden select-none pointer-events-none opacity-[0.02] z-0 flex justify-end">
          <div aria-hidden="true" className="text-[11vw] leading-none font-heading font-black whitespace-nowrap outline-text text-transparent text-right" style={{ WebkitTextStroke: '2px white' }}>
            TROCA DE LENTE DE FAROL
          </div>
        </div>

        {/* Imagem de Destaque Lateral (Desktop) */}
        <div className="absolute top-24 left-0 w-[80vw] lg:w-[46vw] h-[70vh] z-10 hidden md:block">
          <div className="relative w-full h-full shadow-[0_0_80px_rgba(0,0,0,0.95)] overflow-hidden border-r border-b border-primary/30 bg-zinc-950 group">
            <Image 
              src="/images/rest farol/audi-farol-restaurado.jpeg"
              alt="Farol Audi restaurado com lente nova em policarbonato na Pagani Custom Floripa"
              fill
              priority
              className="object-cover object-center group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#030303]/30 to-[#030303]"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 z-20 flex items-center space-x-2 bg-black/85 backdrop-blur-md px-4 py-2.5 rounded-lg border border-primary/40 shadow-xl">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></span>
              <span className="text-[11px] font-heading font-bold text-white uppercase tracking-widest">
                Lente Nova OEM &amp; Vedação Estanque de Fábrica
              </span>
            </div>
          </div>
        </div>

        {/* Conteúdo Principal à Direita */}
        <div className="relative z-20 w-full flex justify-start md:justify-end">
          <div className="max-w-3xl text-left md:text-right">
            
            <div className="inline-flex items-center justify-start md:justify-end space-x-3 mb-6 w-full">
              <span className="h-[2px] w-12 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs">
                Laboratório Especializado em Faróis Automotivos
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.3rem] font-heading font-black text-white uppercase tracking-tighter leading-[0.95] mb-6">
              Troca de Lente &amp; <br/>
              Conserto Estrutural <br/>
              <span className="text-primary">de Farol em Florianópolis</span>
            </h1>

            {/* Imagem de Destaque para Mobile */}
            <div className="block md:hidden my-6 w-full aspect-[16/10] rounded-lg overflow-hidden border border-white/10 relative shadow-[0_0_30px_rgba(245,231,32,0.15)] bg-zinc-950">
              <Image 
                src="/images/rest farol/audi-farol-restaurado.jpeg"
                alt="Farol Audi restaurado com lente nova na Pagani Custom"
                fill
                className="object-cover object-center"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-black/85 backdrop-blur-sm px-3 py-1.5 rounded border border-white/10 flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                  Lente Nova Instalada &bull; Padrão Original
                </span>
              </div>
            </div>
            
            <p className="text-base sm:text-lg md:text-xl font-light leading-relaxed text-white/80 border-l-4 md:border-l-0 md:border-r-4 border-primary pl-4 md:pl-0 md:pr-6 md:ml-auto max-w-xl">
              Seu farol trincou, infiltrou água ou quebrou os suportes? <strong>Não compre um farol novo na concessionária por milhares de reais</strong>. Substituímos a lente de policarbonato por uma nova de padrão original e recuperamos a carcaça com garantia total de estanqueidade.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 justify-start md:justify-end">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center px-8 py-4 sm:px-10 sm:py-5 bg-primary text-black font-heading font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-white transition-all duration-300 transform -skew-x-12 shadow-[0_0_30px_rgba(245,231,32,0.25)]"
              >
                <span className="block skew-x-12">💬 Solicitar Orçamento no WhatsApp</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* SEÇÃO 1: POR QUE NÃO COMPRAR UM FAROL NOVO? (DORES & ECONOMIA) */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-zinc-950 border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs block">
              Economia Real e Qualidade de Fábrica
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black uppercase text-white tracking-tight">
              Por que trocar a lente em vez de <span className="text-primary">comprar outro farol?</span>
            </h2>
            <p className="text-base text-white/60 font-light leading-relaxed">
              Em veículos premium e nacionais modernos (BMW, Audi, VW, Honda, Jeep e Toyota), um farol novo original custa de <strong>R$ 4.000 a mais de R$ 15.000</strong> na concessionária. A troca técnica de lentes resolve o problema de forma definitiva com economia de até 70%.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-[#080808] border border-white/10 p-6 rounded-xl space-y-3 hover:border-primary transition-all">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-heading font-black text-xl">
                01
              </div>
              <h3 className="text-lg font-heading font-bold text-white uppercase">Lente 100% Nova com Proteção UV</h3>
              <p className="text-xs text-white/60 font-light leading-relaxed">
                Quando a lente está craquelada por dentro ou trincada, polimentos superficiais não resolvem. Instalamos uma lente nova de policarbonato virgem com verniz anti-UV de alta durabilidade.
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-xl space-y-3 hover:border-primary transition-all">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-heading font-black text-xl">
                02
              </div>
              <h3 className="text-lg font-heading font-bold text-white uppercase">Reconstrução de Garras e Suportes</h3>
              <p className="text-xs text-white/60 font-light leading-relaxed">
                Em pequenas colisões ou buracos, as travas de fixação do farol se quebram. Fazemos solda plástica estrutural reforçada para seu farol ficar 100% alinhado no para-choque.
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-xl space-y-3 hover:border-primary transition-all">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-heading font-black text-xl">
                03
              </div>
              <h3 className="text-lg font-heading font-bold text-white uppercase">Vedação Térmica sem Embaçamento</h3>
              <p className="text-xs text-white/60 font-light leading-relaxed">
                Farol com gotículas de água ou umidade queima lâmpadas e módulos de LED. Desmontamos, desumidificamos a peça e fechamos com cola de poliuretano térmico alemão de padrão OEM.
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-xl space-y-3 hover:border-primary transition-all">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-heading font-black text-xl">
                04
              </div>
              <h3 className="text-lg font-heading font-bold text-white uppercase">Mantenha a Peça Original do Carro</h3>
              <p className="text-xs text-white/60 font-light leading-relaxed">
                Faróis paralelos de marcas genéricas desalinham, amarelam em 6 meses e perdem o foco da lâmpada. Recuperar seu bloco original mantém a originalidade e o valor de revenda do seu veículo.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* SEÇÃO 2: SERVIÇOS ESTRUTURAIS EXECUTADOS */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2">
              <span className="h-[1px] w-8 bg-primary"></span>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Precisão em Laboratório</span>
            </div>
            
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-black text-white uppercase tracking-tighter leading-tight">
              Serviços Especializados <br className="hidden sm:inline" />
              <span className="text-primary">em Conserto &amp; Recuperação de Faróis</span>
            </h2>

            <p className="text-base text-white/75 font-light leading-relaxed">
              Na <strong>Pagani Custom Floripa</strong>, temos bancadas técnicas, prensas térmicas e maquinários dedicados exclusivamente à desmontagem e montagem de conjuntos óticos:
            </p>

            <ul className="space-y-4 text-sm text-white/80 font-light">
              <li className="flex items-start">
                <span className="text-primary font-bold mr-3 mt-1">✓</span>
                <div>
                  <strong className="text-white">Troca de Lente em Policarbonato:</strong> Remoção limpa da lente danificada sem quebrar a calha da carcaça e instalação de lente nova cristalina com acabamento impecável.
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary font-bold mr-3 mt-1">✓</span>
                <div>
                  <strong className="text-white">Eliminação Definitiva de Infiltração:</strong> Teste de estanqueidade para localizar microfissuras na carcaça plástica, limpeza química interna do cromado e selamento térmico definitivo.
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary font-bold mr-3 mt-1">✓</span>
                <div>
                  <strong className="text-white">Solda Plástica e Reconstrução de Suportes:</strong> Reparo de abas de fixação quebradas com solda plástica estrutural e reforço mecânico para alinhamento perfeito na lataria.
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary font-bold mr-3 mt-1">✓</span>
                <div>
                  <strong className="text-white">Conserto de Mecanismos de Regulagem:</strong> Recuperação de engrenagens e parafusos de foco manual ou elétrico que travam com o tempo.
                </div>
              </li>
            </ul>

            <div className="pt-4">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-black font-heading font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-white transition-all shadow-[0_0_20px_rgba(245,231,32,0.3)]"
              >
                <span>💬 Enviar Foto do seu Farol no WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            
            {/* Card 1: Comparativo VW (Lente Nova x Amarelada) */}
            <div className="relative h-64 sm:h-72 rounded-xl overflow-hidden border border-white/10 bg-zinc-950 shadow-2xl group">
              <Image 
                src="/images/rest farol/vw-antes-depois-horizontal.jpeg"
                alt="Antes e Depois: Troca de lente amarelada por nova em policarbonato na Pagani Custom"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 pointer-events-none"></div>
              
              {/* Badges superiores Antes e Depois */}
              <div className="absolute top-3 left-3 z-10">
                <span className="text-[10px] font-black uppercase tracking-wider bg-red-600/90 text-white px-2.5 py-1 rounded shadow-md border border-red-500/30">
                  Antes: Lente Opaca
                </span>
              </div>
              <div className="absolute top-3 right-3 z-10">
                <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-600/90 text-white px-2.5 py-1 rounded shadow-md border border-emerald-500/30">
                  Depois: Lente Nova
                </span>
              </div>

              {/* Legenda inferior */}
              <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between bg-black/85 backdrop-blur-md px-3 py-2 rounded-lg border border-white/10">
                <span className="text-xs font-bold text-white uppercase tracking-wide">
                  Substituição de Lente em Policarbonato Virgem
                </span>
                <span className="text-[10px] text-primary font-bold tracking-widest uppercase hidden sm:inline">
                  VW Passat
                </span>
              </div>
            </div>

            {/* Card 2: Comparativo Audi (Infiltração d'Água x Farol Estanque) */}
            <div className="relative h-64 sm:h-72 rounded-xl overflow-hidden border border-white/10 bg-zinc-950 shadow-2xl group">
              <Image 
                src="/images/rest farol/audi-antes-depois-horizontal.jpeg"
                alt="Antes e Depois: Eliminação de infiltração de água e condensação interna em farol Audi"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 pointer-events-none"></div>
              
              {/* Badges superiores Antes e Depois */}
              <div className="absolute top-3 left-3 z-10">
                <span className="text-[10px] font-black uppercase tracking-wider bg-red-600/90 text-white px-2.5 py-1 rounded shadow-md border border-red-500/30">
                  Antes: Infiltração d&apos;Água
                </span>
              </div>
              <div className="absolute top-3 right-3 z-10">
                <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-600/90 text-white px-2.5 py-1 rounded shadow-md border border-emerald-500/30">
                  Depois: Vedação OEM Estanque
                </span>
              </div>

              {/* Legenda inferior */}
              <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between bg-black/85 backdrop-blur-md px-3 py-2 rounded-lg border border-white/10">
                <span className="text-xs font-bold text-white uppercase tracking-wide">
                  Desumidificação &amp; Selamento Térmico Alemão
                </span>
                <span className="text-[10px] text-primary font-bold tracking-widest uppercase hidden sm:inline">
                  Audi A3 / Q3
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SEÇÃO 3: PASSO A PASSO DO PROCESSO EM NOSSA OFICINA */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-[#050505] border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs block">
              Processo Cirúrgico e Seguro
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-black uppercase text-white tracking-tight">
              Como é Feito o <span className="text-primary">Conserto do Farol?</span>
            </h2>
            <p className="text-base text-white/60 font-light">
              Método técnico padronizado que garante acabamento idêntico ao de fábrica:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            <div className="bg-[#090909] border border-white/10 p-6 rounded-xl space-y-4 hover:border-primary transition-all">
              <span className="text-3xl font-heading font-black text-primary block">01.</span>
              <h3 className="text-lg font-heading font-bold text-white uppercase">Inspeção &amp; Desmontagem</h3>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                Remoção técnica do farol do veículo sem danificar para-choques ou travas. Teste elétrico e mapeamento de fissuras ou suportes quebrados.
              </p>
            </div>

            <div className="bg-[#090909] border border-white/10 p-6 rounded-xl space-y-4 hover:border-primary transition-all">
              <span className="text-3xl font-heading font-black text-primary block">02.</span>
              <h3 className="text-lg font-heading font-bold text-white uppercase">Abertura Térmica</h3>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                Aquecimento gradual em estufa térmica controlada para amolecer a cola original sem deformar o policarbonato nem a carcaça de polipropileno.
              </p>
            </div>

            <div className="bg-[#090909] border border-white/10 p-6 rounded-xl space-y-4 hover:border-primary transition-all">
              <span className="text-3xl font-heading font-black text-primary block">03.</span>
              <h3 className="text-lg font-heading font-bold text-white uppercase">Instalação &amp; Solda</h3>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                Instalação da nova lente de policarbonato virgem, limpeza minuciosa de resíduos internos e solda plástica de reforço nos suportes.
              </p>
            </div>

            <div className="bg-[#090909] border border-white/10 p-6 rounded-xl space-y-4 hover:border-primary transition-all">
              <span className="text-3xl font-heading font-black text-primary block">04.</span>
              <h3 className="text-lg font-heading font-bold text-white uppercase">Vedação &amp; Teste</h3>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                Aplicação de cordão contínuo de cola de poliuretano/butílica alemã, prensagem térmica e teste de estanqueidade contra umidade antes da entrega.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* SEÇÃO 4: TABELA COMPARATIVA DE VANTAGENS */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-black border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs block">
              Comparativo de Custos &amp; Benefícios
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-black uppercase text-white tracking-tight">
              Troca de Lente vs <span className="text-primary">Outras Opções</span>
            </h2>
            <p className="text-base text-white/60 font-light">
              Entenda por que a troca de lente na Pagani Custom é o melhor custo-benefício do mercado:
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse bg-zinc-950 border border-white/10 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-zinc-900 border-b border-white/10 text-white font-heading text-xs sm:text-sm uppercase tracking-wider">
                  <th className="p-4 sm:p-6">Fator Comparado</th>
                  <th className="p-4 sm:p-6 text-primary">Troca de Lente (Pagani Custom)</th>
                  <th className="p-4 sm:p-6 text-red-400">Farol Novo na Concessionária</th>
                  <th className="p-4 sm:p-6 text-yellow-500">Farol Paralelo Genérico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm font-light text-white/80">
                <tr className="bg-white/5">
                  <td className="p-4 sm:p-6 font-bold text-white">Investimento</td>
                  <td className="p-4 sm:p-6 font-bold text-primary text-base">Até 70% mais econômico</td>
                  <td className="p-4 sm:p-6 text-red-400">Altíssimo (R$ 4.000 a R$ 15.000+)</td>
                  <td className="p-4 sm:p-6 text-yellow-500">Médio / Desperdício</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-white">Originalidade do Bloco</td>
                  <td className="p-4 sm:p-6 font-bold text-primary">100% Mantida (Carcaça OEM)</td>
                  <td className="p-4 sm:p-6">Peça Original Nova</td>
                  <td className="p-4 sm:p-6 text-red-400">Paralela (Perde valor de revenda)</td>
                </tr>
                <tr className="bg-white/5">
                  <td className="p-4 sm:p-6 font-bold text-white">Durabilidade da Lente</td>
                  <td className="p-4 sm:p-6 font-bold text-primary">Anos (Policarbonato com verniz UV)</td>
                  <td className="p-4 sm:p-6">Anos</td>
                  <td className="p-4 sm:p-6 text-red-400">Amarela em 6 a 12 meses</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-white">Foco e Linha de Corte</td>
                  <td className="p-4 sm:p-6 font-bold text-primary">Perfeito (Mantém o foco original)</td>
                  <td className="p-4 sm:p-6">Perfeito</td>
                  <td className="p-4 sm:p-6 text-red-400">Desalinhado / Luz dispersa</td>
                </tr>
                <tr className="bg-white/5">
                  <td className="p-4 sm:p-6 font-bold text-white">Garantia de Vedação</td>
                  <td className="p-4 sm:p-6 font-bold text-primary">Garantia Total contra Umidade</td>
                  <td className="p-4 sm:p-6">Garantia de balcão</td>
                  <td className="p-4 sm:p-6 text-red-400">Comum infiltrar na 1ª chuva</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* SEÇÃO 5: LOCALIZAÇÃO & LOGÍSTICA REAL (DIRETRIZ ANTI-FLUFF) */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-zinc-950 border-b border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs block">
              Fácil Acesso na Grande Florianópolis
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-white uppercase tracking-tight">
              Onde Fica Nossa Oficina &amp; <br/>
              <span className="text-primary">Como Funciona o Atendimento</span>
            </h2>
            <p className="text-base text-white/75 font-light leading-relaxed">
              A <strong>Pagani Custom</strong> está situada na <strong>Rua Marcelino Cândido Machado, 79 (Costeira do Pirajubaé)</strong> em Florianópolis, logo na saída do Túnel Antonieta de Barros sentido Sul da Ilha.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-white/80 font-light">
              <div className="bg-[#080808] border border-white/10 p-4 rounded-lg">
                <strong className="text-white block mb-1">🚗 Vindo de São José ou Palhoça:</strong>
                Acesso direto pela Via Expressa (BR-282), Ponte Pedro Ivo e Túnel (cerca de 15 a 20 minutos).
              </div>
              <div className="bg-[#080808] border border-white/10 p-4 rounded-lg">
                <strong className="text-white block mb-1">⏱️ Comodidade &amp; Agilidade:</strong>
                Você pode deixar o carro pela manhã e retirar pronto no final do dia com regulagem testada.
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#080808] border border-white/10 p-6 rounded-2xl space-y-4">
            <h3 className="text-lg font-heading font-bold text-white uppercase tracking-wide">
              Agende sua Avaliação no WhatsApp
            </h3>
            <p className="text-xs text-white/60 font-light leading-relaxed">
              Mande uma foto do seu farol (lente danificada, suporte quebrado ou umidade) e nossa equipe passará o diagnóstico técnico e orçamento prévio na hora.
            </p>
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center py-4 bg-primary text-black font-heading font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-white transition-all shadow-[0_0_25px_rgba(245,231,32,0.3)]"
            >
              <span>💬 Enviar Foto do Farol no WhatsApp</span>
            </a>
          </div>

        </div>
      </section>

      {/* SEÇÃO 6: PERGUNTAS FREQUENTES (FAQ) GEO & SEARCH CONSOLE */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-[#050505] border-b border-white/5">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <h2 className="text-2xl sm:text-4xl font-heading font-black text-white uppercase tracking-tight text-center">
            Dúvidas sobre Troca de Lentes &amp; Conserto de Faróis
          </h2>

          <div className="space-y-6">
            <div className="bg-[#080808] border border-white/10 p-6 rounded-lg space-y-2">
              <h3 className="text-lg font-heading font-bold text-white uppercase">Qual a diferença entre polimento/restauração e a troca de lente?</h3>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                O polimento técnico com vapor de polímero restaura a transparência da superfície externa amarelada pelo sol. No entanto, quando o farol apresenta <strong>trincas, quebras ou microfissuras internas (craquelado por dentro)</strong>, o polimento não resolve. Nesses casos, a <strong>troca de lente</strong> é a única solução definitiva que deixa o farol como novo.
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-lg space-y-2">
              <h3 className="text-lg font-heading font-bold text-white uppercase">O farol corre risco de embaçar ou infiltrar água após a troca da lente?</h3>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                Zero risco. Na Pagani Custom Floripa, utilizamos selantes importados de poliuretano e cola butílica de especificação alemã idêntica à usada na linha de montagem das montadoras, com prensagem em temperatura controlada. Damos <strong>garantia total de vedação contra infiltração e umidade</strong>.
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-lg space-y-2">
              <h3 className="text-lg font-heading font-bold text-white uppercase">Vocês recuperam suportes e garras de fixação quebrados?</h3>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                Sim. Realizamos solda plástica estrutural reforçada com telas metálicas internas em suportes e abas de fixação rompidos, garantindo que o farol fique perfeitamente fixo e alinhado com o capô, para-lama e para-choque.
              </p>
            </div>

            <div className="bg-[#080808] border border-white/10 p-6 rounded-lg space-y-2">
              <h3 className="text-lg font-heading font-bold text-white uppercase">Quanto tempo dura o serviço e como funciona o agendamento?</h3>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                O serviço de troca de lente e conserto estrutural é realizado mediante agendamento prévio. Na maioria dos casos, o veículo pode ser entregue pela manhã e liberado no final da tarde do mesmo dia, com testes de foco e vedação concluídos.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* CALL TO ACTION FINAL */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-black via-[#080808] to-black border-t border-white/10 text-center flex flex-col items-center justify-center relative">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-primary font-heading font-bold uppercase tracking-widest text-xs sm:text-sm">
            Recuperação Profissional de Faróis em Florianópolis
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black uppercase text-white tracking-tight leading-none">
            Não gaste com farol novo. <br/>
            <span className="text-primary">Recupere o seu na Pagani Custom.</span>
          </h2>
          
          <p className="text-lg sm:text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed pt-2">
            Mande uma foto do seu farol no WhatsApp agora mesmo para receber uma avaliação técnica imediata e economizar até 70% em relação à concessionária.
          </p>

          <div className="pt-6">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center px-10 py-6 bg-primary text-black font-heading font-extrabold uppercase tracking-[0.15em] text-base sm:text-lg hover:bg-white transition-all duration-300 shadow-[0_0_40px_rgba(245,231,32,0.3)] hover:shadow-[0_0_60px_rgba(245,231,32,0.6)] transform hover:-translate-y-1"
            >
              <span>💬 SOLICITAR ORÇAMENTO NO WHATSAPP</span>
            </a>
          </div>
        </div>
      </section>

      {/* Schema JSON-LD para SEO local e serviços de conserto e troca de lente */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "AutoRepair",
                "@id": "https://paganicustomfloripa.com.br/#trocadelentelocalbusiness",
                "name": "Pagani Custom Floripa - Troca de Lentes & Conserto de Faróis",
                "image": "https://paganicustomfloripa.com.br/images/logo.png",
                "telePhone": "+554832495596",
                "url": "https://paganicustomfloripa.com.br/troca-de-lente-de-farol/",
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
                "name": "Troca de Lente de Farol e Conserto Estrutural em Florianópolis",
                "provider": {
                  "@type": "AutoRepair",
                  "name": "Pagani Custom Floripa"
                },
                "areaServed": "Grande Florianópolis, SC",
                "description": "Substituição de lentes trincadas e craqueladas por novas em policarbonato, solda plástica de suportes quebrados e vedação térmica contra infiltração de faróis automotivos."
              },
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "Qual a diferença entre polimento e troca de lente de farol?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "O polimento recupera o amarelamento superficial externo. Quando o farol possui trincas ou microfissuras internas (craquelado por dentro), a troca por uma lente nova de policarbonato é a única solução definitiva."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "O farol corre risco de embaçar após a troca da lente?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Não. Na Pagani Custom Floripa utilizamos selantes e cola de poliuretano de padrão original alemão, garantindo estanqueidade total com garantia contra qualquer umidade."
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
