"use client";

import { preencheMoldura } from "@/lib/imagem-real";
import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { AbrirEquipamento } from "@/components/AbrirEquipamento";
import { LeadCapture } from "@/components/LeadCapture";
import { useParams, useRouter } from "next/navigation";
import { CaixasTerminaisExtra } from "@/components/CaixasTerminaisExtra";
import { UtaFiltrosExtra } from "@/components/UtaFiltrosExtra";
import { BiboExtra } from "@/components/BiboExtra";
import { FluxoLaminarFlvExtra } from "@/components/FluxoLaminarFlvExtra";
import { FanFilterUnitExtra } from "@/components/FanFilterUnitExtra";
import { CabinePinturaExtra } from "@/components/CabinePinturaExtra";
import { CaixasFiltragemExtra } from "@/components/CaixasFiltragemExtra";

type Modelo = {
  codigo: string;
  slug?: string;
  nome: string;
  descricao: string;
  imagem?: string;
  caracteristicas: string[];
  aplicacoes: string[];
  beneficios: string[];
};

type Familia = {
  nome: string;
  slug: string;
  descricao: string;
  modelos: Modelo[];
  subtitulo?: string;
  destaques?: { titulo: string; texto: string }[];
  cta?: string;
};

const familias: Familia[] = [
  {
    nome: "Unidade de Tratamento de Ar (UTA)",
    slug: "uta",
    subtitulo: "Tratamento e distribuição do ar configurados para cada aplicação.",
    descricao:
      "As Unidades de Tratamento de Ar (UTAs) HD tratam e movimentam o ar em sistemas HVAC. Conforme o projeto, integram ventilação, filtragem em múltiplos estágios e condicionamento térmico, para atender aos requisitos de qualidade do ar, temperatura e operação de cada ambiente.\n\nA configuração é definida pela aplicação e pelas características da instalação: vazão de ar, estágios de filtragem, capacidade térmica, espaço disponível e integração com os demais equipamentos do sistema.",
    destaques: [
      {
        titulo: "Engenharia sob medida",
        texto:
          "Cada UTA HD é desenvolvida a partir dos requisitos do projeto. Dimensões, posição das conexões e acessos, seleção de filtros e serpentinas e materiais de construção são definidos para o espaço, o processo e a infraestrutura existente, sem adaptações em campo.",
      },
      {
        titulo: "Ventilação eletrônica com automação",
        texto:
          "Ventiladores eletrônicos de alta eficiência com controle automático de vazão, que mantêm o fluxo de ar estável mesmo com a saturação progressiva dos filtros. A operação pode ser feita por IHM local e, quando necessário, integrada ao sistema supervisório da planta.",
      },
    ],
    cta: "Precisa especificar uma UTA para sua aplicação? Fale com nossa engenharia.",
    modelos: [
      {
        codigo: "UTA-AG",
        slug: "agua-gelada",
        nome: "UTA Água Gelada",
        imagem: "/equipamentos/uta/uta-hd-real.webp",
        descricao:
          "Condicionamento por serpentina de água gelada, integrada à central de água gelada do sistema, com ventilação eletrônica e configuração sob medida.",
        caracteristicas: [
          "Serpentina de água gelada",
          "Ventilador eletrônico com automação",
          "Configuração sob medida",
        ],
        aplicacoes: ["Sistemas HVAC com central de água gelada"],
        beneficios: ["Vazão constante", "Integração com IHM e supervisório"],
      },
      {
        codigo: "UTA-DX",
        slug: "expansao-direta",
        nome: "UTA Expansão Direta",
        imagem: "/equipamentos/uta/uta-hd-real.webp",
        descricao:
          "Condicionamento por expansão direta de fluido refrigerante, compatível com o sistema de climatização previsto, com ventilação eletrônica e configuração sob medida.",
        caracteristicas: [
          "Serpentina de expansão direta",
          "Ventilador eletrônico com automação",
          "Configuração sob medida",
        ],
        aplicacoes: ["Sistemas HVAC com expansão direta"],
        beneficios: ["Vazão constante", "Integração com IHM e supervisório"],
      },
    ],
  },
  {
    nome: "Flanges de Sucção DAIKIN",
    slug: "fxsq",
    subtitulo:
      "Interface de sucção padronizada para equipamentos DAIKIN (FXSQ/FXMQ).",
    descricao:
      "Os flanges de sucção HD foram desenvolvidos para garantir integração precisa, vedação eficiente e confiabilidade operacional em sistemas de climatização, especialmente em equipamentos da linha DAIKIN.\n\nAplicados na interface de sucção, permitem a instalação de filtros e contribuem para distribuição uniforme do fluxo de ar, redução de vazamentos e melhor desempenho do conjunto.\n\nConforme apresentado em catálogo, cada modelo segue dimensões específicas já padronizadas para aplicação direta nas linhas FXSQ e FXMQ, evitando adaptações em campo e simplificando a manutenção.",
    modelos: [
      {
        codigo: "FXSQ",
        slug: "fxsq",
        nome: "Flange de Sucção · DAIKIN FXSQ",
        imagem: "/equipamentos/fxsq/fxsq.jpeg",
        descricao:
          "Flange de sucção compatível com a linha DAIKIN FXSQ, com dimensões padronizadas para instalação direta e interface preparada para filtragem.",
        caracteristicas: [
          "Estrutura metálica reforçada",
          "Acabamento industrial de alta durabilidade",
          "Geometria projetada para encaixe preciso",
          "Preparado para fixação segura e vedação eficiente",
        ],
        aplicacoes: [
          "Interface de sucção em equipamentos DAIKIN (linha FXSQ)",
          "Instalação de filtros compatíveis conforme padronização dimensional",
        ],
        beneficios: [
          "Distribuição uniforme do fluxo de ar",
          "Redução de vazamentos no sistema",
          "Melhor desempenho da filtragem",
          "Facilidade de manutenção e troca de filtro",
        ],
      },
      {
        codigo: "FXMQ",
        slug: "fxmq",
        nome: "Flange de Sucção · DAIKIN FXMQ",
        imagem: "/equipamentos/fxsq/fxmq.jpeg",
        descricao:
          "Flange de sucção compatível com a linha DAIKIN FXMQ, com dimensões padronizadas para instalação direta e rotina de manutenção facilitada.",
        caracteristicas: [
          "Estrutura metálica reforçada",
          "Acabamento industrial de alta durabilidade",
          "Geometria projetada para encaixe preciso",
          "Preparado para fixação segura e vedação eficiente",
        ],
        aplicacoes: [
          "Interface de sucção em equipamentos DAIKIN (linha FXMQ)",
          "Integração com sistemas de filtragem especiais (sob demanda)",
        ],
        beneficios: [
          "Instalação mais rápida e padronizada",
          "Menos vazamento de ar",
          "Manutenção simplificada",
          "Redução de retrabalho em obra",
        ],
      },
    ],
  },
  {
    nome: "Fluxo Laminar Unidirecional",
    slug: "fluxo-laminar",
    subtitulo:
      "Fluxo de ar vertical, uniforme e com filtragem absoluta para processos críticos.",
    descricao:
      "O Sistema de Fluxo Laminar HD foi desenvolvido para garantir ambientes com alto nível de controle de contaminação, proporcionando fluxo de ar unidirecional, uniforme e com filtragem absoluta, atendendo às exigências de processos críticos industriais e laboratoriais.\n\nO sistema opera através da insuflação de ar filtrado por filtros absolutos (HEPA/ULPA), criando um fluxo laminar vertical contínuo. O ar desce como uma “cortina” de proteção, reduzindo turbulência, evitando recirculação contaminada e mantendo padrão de limpeza estável na zona crítica.\n\nA construção prioriza estanqueidade e validação em campo: estrutura robusta (aço carbono ou inox), painéis com acabamento sanitário, plenum superior para distribuição homogênea, grelha difusora para uniformização do fluxo e preparo para filtros HEPA com vedação absoluta.\n\nO equipamento é indicado para indústria farmacêutica, laboratórios e áreas classificadas, manipulação de produtos sensíveis, linhas de envase e áreas de inspeção/montagem limpa. Projetado para performance real, com dimensionamento conforme aplicação e preparado para validação (DOP/Photometer).",
    modelos: [
      {
        codigo: "UFL",
        slug: "ufl",
        nome: "UFL · Fluxo Laminar Unidirecional",
        imagem: "/equipamentos/fluxo-laminar/ufl-hd-montado.webp",
        descricao:
          "Sistema de fluxo laminar vertical com filtragem absoluta (HEPA/ULPA) para controle de contaminação em áreas críticas, com performance uniforme e validável.",
        caracteristicas: [
          "Estrutura robusta em aço carbono ou inox",
          "Painéis com acabamento sanitário",
          "Plenum superior com distribuição homogênea de ar",
          "Grelha difusora para uniformização do fluxo",
          "Preparado para filtros HEPA com vedação absoluta",
        ],
        aplicacoes: [
          "Indústria farmacêutica",
          "Laboratórios e áreas classificadas",
          "Manipulação de produtos sensíveis",
          "Linhas de envase e processos críticos",
          "Áreas de inspeção e montagem limpa",
        ],
        beneficios: [
          "Fluxo de ar uniforme e unidirecional",
          "Redução significativa de contaminação cruzada",
          "Facilidade de validação em campo (DOP/Photometer)",
          "Estabilidade de processo e redução de rejeitos",
        ],
      },
    ],
  },
  {
    nome: "Caixas Terminais",
    slug: "caixas-terminais",
    descricao:
      "As Caixas Terminais HD são unidades de insuflação para distribuição final do ar em ambientes controlados. Fabricadas em chapa de aço galvanizado, podendo também ser produzidas em aço inox ou alumínio, recebem pintura epóxi quando em galvanizado, garantindo alta durabilidade e resistência à sanitização.\n\nOs equipamentos possuem pontos de tomada de pressão diferencial e acesso para leitura de concentração de aerossol, permitindo monitoramento da perda de carga e realização de testes de integridade dos filtros.\n\nPodem ser configuradas para filtros com vedação em borracha ou vedação em gel, garantindo elevada estanqueidade do sistema e compatibilidade com diferentes padrões de filtragem utilizados em salas limpas e ambientes críticos.",
    modelos: [
      {
        codigo: "CTSC",
        imagem: "/equipamentos/caixas-terminais/ctsc-hd-montada.webp",
        nome: "Caixa Terminal Entrada Superior Circular",
        descricao: "Entrada superior para conexão com dutos circulares.",
        caracteristicas: [
          "Construção em chapa de aço galvanizado ou inox",
          "Difusores adequados a salas limpas e ambientes críticos",
          "Preparada para filtros finais ou terminais",
        ],
        aplicacoes: [
          "Salas limpas e áreas de produção classificadas",
          "Ambientes com controle de temperatura e partículas",
        ],
        beneficios: [
          "Equilíbrio de vazão entre ambientes",
          "Facilidade de manutenção e acesso frontal",
        ],
      },
      {
        codigo: "CTLR",
        imagem: "/equipamentos/caixas-terminais/ctlr-hd-montada.webp",
        nome: "Caixa Terminal Entrada Lateral Retangular",
        descricao: "Entrada lateral com conexão para dutos retangulares.",
        caracteristicas: [
          "Seção de retorno incorporada",
          "Compatível com filtros de alta eficiência",
          "Conexões otimizadas para dutos flexíveis e rígidos",
        ],
        aplicacoes: ["Salas limpas com recirculação local", "Laboratórios"],
        beneficios: [
          "Melhor distribuição e homogeneidade de ar",
          "Redução de dutos aparentes na área limpa",
        ],
      },
      {
        codigo: "CTLC",
        imagem: "/equipamentos/caixas-terminais/ctlc-hd-montada.webp",
        nome: "Caixa Terminal Entrada Lateral Circular",
        descricao: "Entrada lateral para conexão com dutos circulares.",
        caracteristicas: [
          "Preparação para medição de pressão/vazão",
          "Possibilidade de damper motorizado",
          "Configurações customizadas por projeto",
        ],
        aplicacoes: [
          "Áreas com demanda variável de ar",
          "Ambientes com supervisão e automação predial",
        ],
        beneficios: [
          "Maior controle operacional",
          "Integração facilitada a sistemas de automação",
        ],
      },
    ],
  },
  {
    nome: "Fan Filter Unit",
    slug: "fan-filter-unit",
    subtitulo:
      "Unidades modulares de ventilação e filtragem absoluta para ambientes controlados.",
    descricao:
      "As Fan Filter Units HD integram ventilação e filtragem absoluta em um único equipamento, oferecendo controle preciso da insuflação de ar em ambientes que exigem elevado padrão de limpeza e estabilidade operacional.\n\nEquipadas com ventiladores eletrônicos de alta eficiência e filtros HEPA, garantem fluxo de ar estável e controle confiável da vazão, sendo amplamente utilizadas em salas limpas industriais, laboratórios e áreas críticas.\n\nAlém da função de ventilação e filtragem, a unidade pode atuar como caixa terminal de insuflação, permitindo instalação direta no forro técnico e distribuição final do ar no ambiente.\n\nO equipamento pode ser configurado com vedação de filtro em borracha ou vedação em gel, conforme os requisitos do sistema de filtragem, e também pode incorporar lâmpada de iluminação integrada, oferecendo solução compacta para ambientes controlados.",
    modelos: [
      {
        codigo: "UVF",
        imagem: "/equipamentos/fan-filter-unit/ffu-hd-montado.webp",
        nome: "UVF · Fan Filter Unit",
        descricao:
          "Unidade ventiladora com filtragem HEPA integrada para insuflação em ambientes controlados, podendo atuar como caixa terminal e opcionalmente incorporar iluminação.",
        caracteristicas: [
          "Suporte a filtros HEPA ou ULPA",
          "Ventiladores de alta eficiência energética",
          "Opções com controle eletrônico de velocidade",
        ],
        aplicacoes: ["Salas limpas modulares", "Retrofit de áreas classificadas"],
        beneficios: [
          "Flexibilidade de instalação",
          "Redução de obras civis em projetos de ampliação",
        ],
      },
    ],
  },
  {
    nome: "Caixas de Filtragem entre Dutos",
    slug: "caixas-filtragem",
    subtitulo:
      "Unidades de filtragem para integração em linhas de dutos de ventilação e climatização.",
    descricao:
      "As Caixas de Filtragem entre Dutos HD são projetadas para instalação direta em redes de dutos de ventilação e climatização, permitindo a aplicação de estágios intermediários de filtragem ao longo do sistema de tratamento de ar.\n\nEssas unidades contribuem para melhorar a qualidade do ar distribuído, proteger equipamentos e ampliar a vida útil dos filtros finais do sistema.\n\nOs equipamentos podem operar com diferentes classes de filtragem e são utilizados em sistemas HVAC industriais, comerciais e institucionais.",
    modelos: [
      {
        codigo: "CFD",
        slug: "cfd",
        nome: "CFD · Caixa de Filtragem para Duto",
        imagem: "/equipamentos/caixas-filtragem/entre-dutos-hd-montada.webp",
        descricao:
          "Unidade de filtragem instalada em linhas de dutos para aplicação de estágios intermediários de filtragem em sistemas HVAC.",
        caracteristicas: [],
        aplicacoes: [],
        beneficios: [],
      },
      {
        codigo: "CFV",
        slug: "cfv",
        nome: "CFV · Caixa de Filtragem Vertical",
        imagem: "/equipamentos/caixas-filtragem/cfv-hd-montada-2.webp",
        descricao:
          "Unidade de filtragem com acesso vertical projetada para facilitar manutenção e substituição de filtros.",
        caracteristicas: [],
        aplicacoes: [],
        beneficios: [],
      },
    ],
  },
  {
    nome: "Ventilação e Exaustão",
    slug: "ventilacao-exaustao",
    descricao:
      "A linha Ventilação e Exaustão HD integra ventilador e sistema de filtragem em um único equipamento compacto, eliminando a necessidade de componentes separados na rede de dutos. Projetados para aplicações industriais exigentes, esses equipamentos oferecem controle preciso de vazão, alta capacidade de filtragem e monitoramento do sistema através de pontos de medição de pressão diferencial. Essa configuração reduz perdas de carga no sistema, simplifica a instalação e aumenta a confiabilidade operacional.",
    modelos: [
      {
        codigo: "CFVE",
        imagem: "/equipamentos/ventilacao-exaustao/cfve-hd-montada-2.webp",
        nome: "Caixa de Filtragem com Ventilador (CFVE)",
        descricao:
          "Conjunto integrado de caixa de filtragem com ventilador para sistemas compactos.",
        caracteristicas: [
          "Ventilador acoplado ao conjunto filtrante",
          "Isolamento acústico opcional",
          "Manutenção simplificada pela lateral",
        ],
        aplicacoes: [
          "Exaustão de salas de apoio e utilidades",
          "Pequenos sistemas dedicados de ventilação",
        ],
        beneficios: [
          "Redução de espaço ocupado em casas de máquinas",
          "Instalação mais rápida em projetos de retrofit",
        ],
      },
    ],
  },
  {
    nome: "Ventilação e Exaustão Compacta",
    slug: "ventilacao-exaustao-compacta",
    subtitulo: "Renovação de ar e filtragem em soluções compactas e customizáveis.",
    descricao:
      "A linha Ventilação e Exaustão Compacta HD reúne caixas de ventilação e filtragem para sistemas de renovação e tratamento do ar, integrando ventilação e filtragem em um único equipamento de instalação direta na rede de dutos.\n\nOs equipamentos estão disponíveis em diferentes configurações e faixas de vazão, e podem ser adaptados a cada projeto: vazão, pressão disponível, sistema de filtragem, dimensões, conexões e espaço disponível para instalação.",
    destaques: [
      {
        titulo: "Diferentes vazões. Uma solução para o seu projeto.",
        texto:
          "Os equipamentos estão disponíveis em diferentes configurações e faixas de vazão. E, se a sua necessidade for diferente, a engenharia HD desenvolve a configuração adequada à sua instalação.",
      },
      {
        titulo: "Customização é o nosso diferencial",
        texto:
          "Vazão, pressão disponível, dimensões, posição das conexões, filtros, sentido do fluxo, acessos e componentes de ventilação e controle podem ser adaptados. Você não precisa limitar o projeto a uma caixa de dimensões fixas.",
      },
    ],
    cta: "Não encontrou a configuração do seu projeto? Envie a especificação, o desenho ou o orçamento que está avaliando.",
    modelos: [
      {
        codigo: "CVE1E",
        slug: "cve1e",
        imagem: "/equipamentos/ventilacao-exaustao-compacta/cve1e-hd-montada.webp",
        nome: "CVE1E · Caixa de Ventilação e Filtragem",
        descricao:
          "Caixa de ventilação e filtragem compacta para renovação de ar, disponível em diferentes vazões e customizável conforme o projeto.",
        caracteristicas: [
          "Ventilação e filtragem em um único equipamento",
          "Diferentes faixas de vazão",
          "Configuração sob medida",
        ],
        aplicacoes: ["Sistemas de renovação de ar", "Ambientes industriais e laboratórios"],
        beneficios: ["Instalação compacta", "Solução adaptada ao projeto"],
      },
    ],
  },
  {
    nome: "Bag In Bag Out",
    slug: "bibo",
    subtitulo:
      "Sistemas de troca segura de filtros para aplicações com contaminantes perigosos.",
    descricao:
      "Os sistemas Bag In Bag Out (BIBO) HD são desenvolvidos para permitir a substituição segura de filtros contaminados sem exposição do operador ou do ambiente ao material retido.\n\nEsses equipamentos são utilizados em aplicações que exigem alto nível de segurança operacional, como laboratórios, indústrias farmacêuticas, instalações nucleares e processos que envolvem contaminantes perigosos.\n\nA tecnologia de troca por bolsas seladas garante isolamento completo durante a manutenção, permitindo a substituição dos elementos filtrantes sem contato direto com os contaminantes.",
    modelos: [
      {
        codigo: "BIBO-C",
        slug: "bibo-c",
        nome: "BIBO-C · Bag In Bag Out – Caixa de Filtragem",
        imagem: "/equipamentos/bibo/bibo-c-hd-montado.webp",
        descricao:
          "Sistema de filtragem com troca segura de filtros contaminados através de bolsas seladas.",
        caracteristicas: [],
        aplicacoes: [],
        beneficios: [],
      },
      {
        codigo: "BIBO-V",
        slug: "bibo-v",
        nome: "BIBO-V · Bag In Bag Out – Caixa de Ventilação e Filtragem",
        imagem: "/equipamentos/bibo/bibo-v-hd-montado.webp",
        descricao:
          "Equipamento integrado com ventilação, filtragem e troca segura de filtros contaminados para ambientes críticos.",
        caracteristicas: [],
        aplicacoes: [],
        beneficios: [],
      },
    ],
  },
  {
    nome: "Cabine de Pintura",
    slug: "cabine-pintura",
    descricao:
      "A Cabine de Pintura HD é um sistema de exaustão e filtragem projetado para capturar partículas e vapores gerados em processos de pintura industrial. O equipamento utiliza múltiplos estágios de filtragem, combinando separação inercial, mantas de retenção e módulos de carvão ativado, garantindo retenção eficiente de partículas de tinta e compostos orgânicos voláteis. Essa configuração protege operadores, equipamentos e o meio ambiente, mantendo o ambiente de trabalho seguro e em conformidade com normas ambientais.",
    modelos: [
      {
        codigo: "PEM",
        imagem: "/equipamentos/cabine-pintura/pem-hd-montada.webp",
        nome: "Cabine de Pintura PEM",
        descricao:
          "Estrutura modular para pintura com controle de fluxo, exaustão e filtragem.",
        caracteristicas: [
          "Fluxo de ar dirigido sobre a área de pintura",
          "Filtragem para retenção de overspray",
          "Projeto ajustável a dimensões de peça e processo",
        ],
        aplicacoes: [
          "Indústria metalúrgica e automotiva",
          "Linhas de pintura de componentes industriais",
        ],
        beneficios: [
          "Melhor acabamento de pintura",
          "Ambiente de trabalho mais seguro",
        ],
      },
    ],
  },
];

export default function EquipamentosFamiliaPage() {
  const params = useParams<{ familia: string }>();
  const router = useRouter();

  const familia = useMemo(
    () => familias.find((f) => f.slug === params.familia),
    [params.familia],
  );

  if (!familia) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 text-slate-200">
        <p className="text-sm">Família não encontrada.</p>
        <button
          type="button"
          onClick={() => router.push("/equipamentos")}
          className="btn-primary px-6 py-2 text-xs"
        >
          Voltar para equipamentos
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 py-6 pt-24 sm:gap-8 sm:py-10 sm:pt-28">
        <header className="space-y-2 sm:space-y-3">
          {/* Breadcrumb: Equipamentos / Família */}
          <nav className="flex flex-wrap items-center gap-1 text-xs font-medium  text-slate-400">
            <button
              type="button"
              onClick={() => router.push("/equipamentos")}
              className="hover:text-cyan-200"
            >
              Equipamentos
            </button>
            <span>/</span>
            <span className="text-cyan-300">{familia.nome}</span>
          </nav>
          <h1 className="text-[2rem] font-semibold leading-tight tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
            {familia.nome}
          </h1>
          {familia.subtitulo && (
            <p className="max-w-3xl text-sm font-medium text-slate-200">
              {familia.subtitulo}
            </p>
          )}
          <div className="max-w-3xl space-y-2 text-sm text-slate-300 sm:space-y-3 sm:text-sm">
            {familia.descricao.split("\n\n").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {familia.slug === "fxsq" && (
            <a
              href="/manual/paineis-daikin"
              className="inline-flex items-center rounded-xl border border-cyan-500/50 bg-slate-900/60 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300 hover:text-cyan-100"
            >
              Manual de uso e descritivo técnico
            </a>
          )}
        </header>

        {familia.destaques && familia.destaques.length > 0 && (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {familia.destaques.map((d) => (
              <div
                key={d.titulo}
                className="space-y-2 rounded-3xl border border-cyan-500/30 bg-slate-950/80 p-5 sm:p-6"
              >
                <p className="text-xs font-semibold  text-cyan-300">
                  Diferencial HD
                </p>
                <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                  {d.titulo}
                </h2>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-sm">
                  {d.texto}
                </p>
              </div>
            ))}
          </section>
        )}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {familia.modelos.map((modelo) => {
            const imgSrc =
              modelo.imagem ??
              `/equipamentos/${familia.slug}/${modelo.codigo.toLowerCase()}-1.webp`;
            const modeloSlug = (modelo.slug ?? modelo.codigo).toLowerCase();

            return (
              <Link
                key={modelo.codigo}
                href={`/equipamentos/${familia.slug}/${modeloSlug}`}
                className="group block focus:outline-none"
              >
                <article className="flex h-full flex-col gap-3 card-elevated transition-transform group-hover:-translate-y-1 group-hover:border-cyan-400/80 sm:gap-4">
                  <div className="flex flex-1 flex-col gap-3">
                    {/* Imagem do modelo */}
                    <div className="relative flex h-52 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 to-slate-950 ring-1 ring-slate-700/80 sm:h-48 lg:h-56">
                      <Image
                        src={imgSrc}
                        alt={modelo.nome}
                        fill
                        sizes="(max-width: 768px) 100vw, 384px"
                        loading="lazy"
                        className={preencheMoldura(imgSrc) ? "object-cover" : "object-contain"}
                      />
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <p className="text-xs font-semibold  text-cyan-300">
                        Modelo {modelo.codigo}
                      </p>
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        {modelo.nome}
                      </h2>
                      <p className="text-sm leading-relaxed text-slate-200 sm:text-sm">
                        {modelo.descricao}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2">
                    <span className="inline-flex items-center rounded-xl border border-slate-600 bg-slate-900/80 px-4 py-1 text-xs font-semibold  text-slate-200 group-hover:border-cyan-400 group-hover:text-cyan-200">
                      Ver detalhes
                    </span>
                  </div>
                </article>
              </Link>
            );
          })}
        </section>

        {familia.slug === "caixas-terminais" && (
          <section className="rounded-2xl bg-white p-5 sm:p-8">
            <AbrirEquipamento />
          </section>
        )}
        {familia.slug === "caixas-terminais" && <CaixasTerminaisExtra />}
        {familia.slug === "uta" && <UtaFiltrosExtra />}
        {familia.slug === "bibo" && <BiboExtra />}
        {familia.slug === "fluxo-laminar" && <FluxoLaminarFlvExtra />}
        {familia.slug === "fan-filter-unit" && <FanFilterUnitExtra />}
        {familia.slug === "cabine-pintura" && <CabinePinturaExtra />}
        {familia.slug === "caixas-filtragem" && <CaixasFiltragemExtra />}

        {familia.cta && (
          <section className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-slate-800/80 bg-slate-950/90 p-5 text-sm text-slate-200 sm:flex-row sm:items-center sm:p-6">
            <p className="max-w-xl text-sm font-medium text-slate-100">
              {familia.cta}
            </p>
            <Link href="#orcamento" className="btn-primary px-6 py-2.5 text-sm">
              Falar com engenharia
            </Link>
          </section>
        )}
        <LeadCapture
          origem={`Família: ${familia.nome}`}
          titulo="Peça seu orçamento"
          subtitulo="Informe medida, vazão ou o problema que precisa resolver. A engenharia responde em até 1 dia útil."
          botao="Enviar pedido"
        />
      </div>
    </div>
  );
}

