"use client";

import { preencheMoldura } from "@/lib/imagem-real";
import Image from "next/image";
import { motion } from "framer-motion";

type Modelo = {
  codigo: string;
  nome: string;
  descricao: string;
  caracteristicas: string[];
  aplicacoes: string[];
  beneficios: string[];
};

type Familia = {
  nome: string;
  slug: string;
  descricao: string;
  modelos: Modelo[];
};

const familias: Familia[] = [
  {
    nome: "Unidade de Tratamento de Ar (UTA)",
    slug: "uta",
    descricao:
      "As UTAs HD integram ventilação, filtragem em múltiplos estágios e condicionamento térmico por água gelada ou expansão direta. Desenvolvidas sob medida para cada projeto, com ventiladores eletrônicos com automação e controle por IHM e supervisório.",
    modelos: [
      {
        codigo: "UTA-AG",
        nome: "UTA Água Gelada",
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
        nome: "UTA Expansão Direta",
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
    descricao:
      "Componentes de interface de sucção para equipamentos DAIKIN (FXSQ/FXMQ), com encaixe padronizado, vedação eficiente e integração direta com filtragem, reduzindo retrabalho em campo.",
    modelos: [
      {
        codigo: "FXSQ",
        nome: "Flange de Sucção · DAIKIN FXSQ",
        descricao:
          "Interface de sucção com dimensões padronizadas para instalação direta em equipamentos DAIKIN FXSQ.",
        caracteristicas: [
          "Estrutura metálica reforçada",
          "Acabamento industrial de alta durabilidade",
          "Geometria projetada para encaixe preciso",
          "Preparado para fixação segura e vedação eficiente",
        ],
        aplicacoes: [
          "Interface de sucção em equipamentos DAIKIN (linha FXSQ)",
          "Instalação de filtros com padronização dimensional",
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
        nome: "Flange de Sucção · DAIKIN FXMQ",
        descricao:
          "Interface de sucção com dimensões padronizadas para aplicação direta em equipamentos DAIKIN FXMQ.",
        caracteristicas: [
          "Estrutura metálica reforçada",
          "Acabamento industrial de alta durabilidade",
          "Geometria projetada para encaixe preciso",
          "Preparado para fixação segura e vedação eficiente",
        ],
        aplicacoes: [
          "Interface de sucção em equipamentos DAIKIN (linha FXMQ)",
          "Instalação de filtros com padronização dimensional",
        ],
        beneficios: [
          "Instalação mais rápida",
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
    descricao:
      "Sistema de fluxo de ar unidirecional com filtragem absoluta (HEPA/ULPA) para controle de contaminação em processos críticos, com performance estável e validável.",
    modelos: [
      {
        codigo: "UFL",
        nome: "UFL · Fluxo Laminar Unidirecional",
        descricao:
          "Insuflação vertical de ar filtrado (HEPA/ULPA) formando fluxo laminar uniforme para proteção do processo, do operador e do produto.",
        caracteristicas: [
          "Estrutura robusta em aço carbono ou inox",
          "Plenum superior com distribuição homogênea de ar",
          "Grelha difusora para uniformização do fluxo",
          "Preparado para filtros HEPA com vedação absoluta",
          "Acabamento sanitário e foco em estanqueidade",
        ],
        aplicacoes: [
          "Indústria farmacêutica e áreas classificadas",
          "Laboratórios e manipulação de produtos sensíveis",
          "Linhas de envase e processos críticos",
          "Áreas de inspeção e montagem limpa",
        ],
        beneficios: [
          "Fluxo uniforme e unidirecional",
          "Redução de turbulência e recirculação contaminada",
          "Facilidade de validação em campo (DOP/Photometer)",
          "Redução de contaminação cruzada e rejeitos",
        ],
      },
    ],
  },
  {
    nome: "Caixas Terminais",
    slug: "caixas-terminais",
    descricao:
      "As Caixas Terminais HD realizam a distribuição e filtragem final do ar em ambientes controlados. Instaladas no forro, garantem difusão uniforme do ar tratado diretamente na área crítica. Possuem tomadas de pressão diferencial e pontos para leitura de concentração de aerossol, permitindo monitoramento do desempenho dos filtros e testes de integridade do sistema.",
    modelos: [
      {
        codigo: "CTSC",
        nome: "Caixa Terminal Simples de Insuflação",
        descricao:
          "Caixa terminal para insuflação com controle preciso de vazão e baixa perda de carga.",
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
        nome: "Caixa Terminal com Recirculação",
        descricao:
          "Caixa terminal com seções de insuflação e recirculação integradas.",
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
        nome: "Caixa Terminal com Controle Local",
        descricao:
          "Caixa terminal com recursos adicionais de controle e instrumentação.",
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
    descricao:
      "A Fan Filter Unit (FFU) HD integra ventilação e filtragem absoluta em uma única unidade modular. Equipada com ventiladores eletrônicos e filtros HEPA de alta eficiência, mantém fluxo de ar estável em salas limpas e ambientes críticos. É uma solução compacta e confiável para controle independente de vazão e classificação ambiental.",
    modelos: [
      {
        codigo: "UVF",
        nome: "Unidade de Ventilação Filtrante",
        descricao:
          "Fan Filter Unit compacta, para montagem em forros modulares ou estruturas metálicas.",
        caracteristicas: [
          "Suporte a filtros HEPA ou ULPA",
          "Ventiladores de alta eficiência energética",
          "Opções com controle eletrônico de velocidade",
        ],
        aplicacoes: [
          "Salas limpas modulares",
          "Retrofit de áreas classificadas",
        ],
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
    descricao:
      "As Caixas de Filtragem entre Dutos HD são projetadas para instalação direta em redes de dutos de ventilação e climatização, permitindo a aplicação de estágios intermediários de filtragem ao longo do sistema de tratamento de ar.",
    modelos: [
      {
        codigo: "CFD",
        nome: "CFD · Caixa de Filtragem para Duto",
        descricao:
          "Unidade de filtragem instalada em linhas de dutos para aplicação de estágios intermediários de filtragem em sistemas HVAC.",
        caracteristicas: [],
        aplicacoes: [],
        beneficios: [],
      },
      {
        codigo: "CFV",
        nome: "CFV · Caixa de Filtragem Vertical",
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
      "A linha Ventilação e Exaustão HD integra ventilador e filtragem em um único equipamento compacto, simplificando a instalação no sistema de dutos. Projetados para aplicações industriais exigentes, oferecem controle confiável de vazão e alta eficiência na movimentação e tratamento do ar.",
    modelos: [
      {
        codigo: "CFVE",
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
    descricao:
      "Caixas de ventilação e filtragem compactas para renovação de ar, disponíveis em diferentes faixas de vazão. Customização é o nosso diferencial: cada equipamento é adaptado à vazão, à filtragem e ao espaço do seu projeto.",
    modelos: [
      {
        codigo: "CVE1E",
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
    descricao:
      "Os sistemas Bag In Bag Out (BIBO) HD são desenvolvidos para permitir a substituição segura de filtros contaminados sem exposição do operador ou do ambiente ao material retido.",
    modelos: [
      {
        codigo: "BIBO-C",
        nome: "BIBO-C · Bag In Bag Out – Caixa de Filtragem",
        descricao:
          "Sistema de filtragem com troca segura de filtros contaminados através de bolsas seladas.",
        caracteristicas: [],
        aplicacoes: [],
        beneficios: [],
      },
      {
        codigo: "BIBO-V",
        nome: "BIBO-V · Bag In Bag Out – Caixa de Ventilação e Filtragem",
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
      "A Cabine de Pintura HD é projetada para captação e filtragem de partículas geradas em processos de pintura industrial. O sistema utiliza múltiplos estágios de filtragem para reter overspray de tinta e proteger operadores, equipamentos e o ambiente.",
    modelos: [
      {
        codigo: "PEM",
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
  {
    nome: "Caixa Gaveta porta-filtro (CFG)",
    slug: "caixa-gaveta",
    descricao:
      "Caixa porta-filtro para duto circular ou retangular, com troca do filtro pela lateral (gaveta). Filtros G4, M5 ou HEPA H14, em aço galvanizado, pintado ou inox, sob medida.",
    modelos: [
      { codigo: "CFG-C", nome: "CFG colarinho circular", descricao: "", caracteristicas: [], aplicacoes: [], beneficios: [] },
      { codigo: "CFG-R", nome: "CFG colarinho retangular", descricao: "", caracteristicas: [], aplicacoes: [], beneficios: [] },
    ],
  },
  {
    nome: "Bancada de Fluxo Laminar Vertical HD — FLV 4P",
    slug: "flv-4p",
    descricao:
      "Área de trabalho ISO Classe 5 para manipulação estéril, cultura de células, preparo de meios, PCR e montagem de precisão.",
    modelos: [
      { codigo: "FLV 4P", nome: "Bancada de Fluxo Laminar Vertical HD — FLV 4P", descricao: "", caracteristicas: [], aplicacoes: [], beneficios: [] },
    ],
  },
];

const familiaImagens: Record<string, string> = {
  uta: "/equipamentos/uta/familia.webp",
  "ventilacao-exaustao-compacta": "/equipamentos/ventilacao-exaustao-compacta/familia.webp",
  fxsq: "/equipamentos/fxsq/fxsq.jpeg",
  "fluxo-laminar": "/equipamentos/fluxo%20laminar/fluxo%20laminar.jpeg",
  "caixas-terminais": "/equipamentos/caixas-terminais/ctsc-hd-montada.webp",
  "fan-filter-unit": "/equipamentos/fan-filter-unit/ffu-hd-montado.webp",
  "caixas-filtragem": "/equipamentos/caixas-filtragem/entre-dutos-hd-aberta.webp",
  "ventilacao-exaustao": "/equipamentos/ventilacao-exaustao/familia.webp",
  bibo: "/equipamentos/bibo/familia.webp",
  "cabine-pintura": "/equipamentos/cabine-pintura/familia.webp",
  "caixa-gaveta": "/equipamentos/caixa-gaveta/cfg-hd-aberta.webp",
  "flv-4p": "/equipamentos/flv-4p/flv-4p-hd-real.webp",
};

export function EquipamentosPageClient() {
  return (
    <div className="h-screen overflow-x-hidden overflow-y-auto">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 py-6 pt-20 sm:gap-10 sm:py-10 sm:pt-24">
        <header className="space-y-2 sm:space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300/80">
            Portfólio HVAC
          </p>
          <h1 className="text-[1.15rem] font-semibold leading-tight tracking-tight text-slate-50 sm:text-xl md:text-2xl lg:text-3xl">
            Equipamentos para ambientes críticos
          </h1>
          <p className="max-w-2xl text-sm text-slate-400">
            Selecione uma das famílias abaixo para visualizar os modelos
            técnicos em uma página dedicada.
          </p>
          <div className="pt-1">
            <a
              href="/contato"
              className="btn-primary inline-flex min-h-[44px] px-6 py-2.5 text-sm"
            >
              Solicitar orçamento técnico
            </a>
          </div>
          <div className="mt-6 space-y-2">
            <p className="max-w-2xl text-xs text-slate-400">
              Quer entender melhor sobre HVAC, filtração e salas limpas? Acesse
              nosso conteúdo técnico.
            </p>
            <a
              href="/blog"
              className="inline-flex min-h-[40px] items-center rounded-full border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-[12px] font-semibold text-slate-100 transition hover:border-cyan-400/70 hover:text-cyan-200"
            >
              Ver artigos técnicos
            </a>
          </div>
        </header>

        {/* Botões das famílias de equipamentos */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {familias.map((familia) => {
            const imgSrc = familiaImagens[familia.slug];

            return (
              <motion.a
                key={familia.slug}
                href={`/equipamentos/${familia.slug}`}
                className="group flex min-h-[120px] flex-col overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950/70 px-4 py-4 text-left transition-all active:border-cyan-400/60 active:bg-slate-900/80 sm:rounded-2xl sm:px-5 sm:py-5 sm:min-h-0 sm:hover:border-cyan-400/60 sm:hover:bg-slate-900/80"
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                {/* Imagem da família em destaque no topo */}
                <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl bg-slate-900/80 ring-1 ring-slate-700/70 sm:h-52 md:h-56 lg:h-60">
                  {imgSrc ? (
                    <Image
                      src={imgSrc}
                      alt={familia.nome}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      loading="lazy"
                      className={preencheMoldura(imgSrc) ? "object-cover" : "object-contain p-4 sm:p-6"}
                    />
                  ) : (
                    <span className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                      {familia.nome}
                    </span>
                  )}
                </div>

                {/* Texto da família abaixo da imagem */}
                <div className="mt-4 flex-1 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300/80">
                    Família HD
                  </p>
                  <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                    {familia.nome}
                  </h2>
                  <p className="text-xs leading-relaxed text-slate-400">
                    {familia.descricao}
                  </p>
                </div>

                {/* Rodapé com link e contador */}
                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-300">
                  <span className="font-medium text-cyan-300">
                    Ver modelos da família
                  </span>
                  <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    {familia.modelos.length} modelos
                  </span>
                </div>
              </motion.a>
            );
          })}
        </section>

        <footer className="mt-4 text-xs text-slate-500">
          Para detalhes dimensionais, curvas de desempenho e especificações
          completas, entre em contato com a equipe de engenharia da HD Industrial.
        </footer>
      </div>
    </div>
  );
}

