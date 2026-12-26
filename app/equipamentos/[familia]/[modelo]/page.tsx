"use client";

import { preencheMoldura } from "@/lib/imagem-real";
import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { GIROS_PRONTOS } from "@/lib/giros";
import { AmpliarImagem } from "@/components/AmpliarImagem";
import { Giro360 } from "@/components/Giro360";
import { whatsappLink } from "@/lib/site";
import { LeadCapture } from "@/components/LeadCapture";
import { useParams, useRouter } from "next/navigation";
import { CaixasTerminaisExtra } from "@/components/CaixasTerminaisExtra";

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
};

const familias: Familia[] = [
  {
    nome: "Unidade de Tratamento de Ar (UTA)",
    slug: "uta",
    descricao: "Tratamento e distribuição do ar configurados para cada aplicação.",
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
    descricao:
      "Interface de sucção para equipamentos DAIKIN (FXSQ/FXMQ), com dimensões padronizadas, vedação eficiente e integração direta com filtragem.",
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
          "Flange de sucção compatível com a linha DAIKIN FXMQ, com dimensões padronizadas para instalação direta e manutenção facilitada.",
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
    descricao:
      "Sistema de fluxo de ar unidirecional com filtragem absoluta (HEPA/ULPA) para controle de contaminação em processos críticos, com performance estável e validável.",
    modelos: [
      {
        codigo: "UFL",
        slug: "ufl",
        nome: "UFL · Fluxo Laminar Unidirecional",
        imagem: "/equipamentos/fluxo-laminar/ufl-hd-montado.webp",
        descricao:
          "Fluxo laminar vertical contínuo com insuflação de ar filtrado (HEPA/ULPA) para proteção do processo, do operador e do produto.",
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
          "Fluxo uniforme e unidirecional",
          "Redução de turbulência e recirculação contaminada",
          "Facilidade de validação (DOP/Photometer)",
          "Redução de contaminação cruzada",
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
    descricao:
      "A Fan Filter Unit (FFU) HD integra ventilação e filtragem absoluta em uma única unidade modular, permitindo controle independente de vazão e classificação ambiental. Equipada com ventiladores eletrônicos de alta eficiência e filtros HEPA de alto desempenho, a unidade mantém fluxo de ar constante e estável, mesmo com a saturação progressiva dos filtros. O equipamento também pode ser configurado com pontos de monitoramento de pressão e acesso para testes de concentração de aerossol, facilitando processos de qualificação e validação de salas limpas.",
    modelos: [
      {
        codigo: "UVF",
        imagem: "/equipamentos/fan-filter-unit/ffu-hd-montado.webp",
        nome: "Unidade de Ventilação Filtrante",
        descricao:
          "Fan Filter Unit compacta, para montagem em forros modulares ou estruturas metálicas.",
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
    descricao:
      "As Caixas de Filtragem entre Dutos HD são projetadas para instalação direta em redes de dutos de ventilação e climatização, permitindo a aplicação de estágios intermediários de filtragem ao longo do sistema de tratamento de ar.",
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
    descricao: "Renovação de ar e filtragem em soluções compactas e customizáveis.",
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
    descricao:
      "Os sistemas Bag In Bag Out (BIBO) HD são desenvolvidos para permitir a substituição segura de filtros contaminados sem exposição do operador ou do ambiente ao material retido.",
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

const conteudoModelosCaixasTerminais = {
  CTSC: {
    titulo: "CTSC · Caixa Terminal Entrada Superior Circular",
    subtitulo:
      "Unidade de insuflação com conexão superior para duto circular, projetada para distribuição final do ar filtrado em ambientes controlados.",
    resumo: [
      "A CTSC é a caixa terminal HEPA com entrada superior para duto circular: o duto (rígido ou flexível) desce do entreforro direto sobre a caixa. É a configuração mais compacta em planta e a mais usada em salas limpas de farmácias de manipulação, hospitais e laboratórios, quando há altura disponível acima do forro.",
      "Projetada para uso em salas limpas, laboratórios, hospitais e ambientes industriais críticos, a CTSC combina construção robusta, facilidade de instalação e recursos que favorecem monitoramento, validação e manutenção do sistema de filtragem.",
    ],
    highlights: [
      { label: "Conexão", value: "superior circular" },
      { label: "Vedação", value: "gel ou borracha" },
      { label: "Monitoramento", value: "pressão diferencial" },
      { label: "Teste", value: "leitura de aerossol" },
      { label: "Difusão", value: "4 vias" },
      { label: "Construção", value: "galvanizado, inox ou alumínio" },
    ],
  },
  CTLR: {
    titulo: "CTLR · Caixa Terminal Entrada Lateral Retangular",
    subtitulo:
      "Unidade de insuflação com conexão lateral para duto retangular, projetada para distribuição final do ar filtrado em ambientes controlados.",
    resumo: [
      "A CTLR é a caixa terminal HEPA com entrada lateral para duto retangular. Como o ar entra pelo lado, a altura total do conjunto fica menor — é a escolha para entreforros baixos e para redes de dutos retangulares que correm paralelas ao forro, comuns em indústrias farmacêuticas e áreas de produção.",
      "Projetada para uso em salas limpas, laboratórios, hospitais e ambientes industriais críticos, a CTLR combina construção robusta, facilidade de instalação e recursos que favorecem monitoramento, validação e manutenção do sistema de filtragem.",
    ],
    highlights: [
      { label: "Conexão", value: "lateral retangular" },
      { label: "Vedação", value: "gel ou borracha" },
      { label: "Monitoramento", value: "pressão diferencial" },
      { label: "Teste", value: "leitura de aerossol" },
      { label: "Difusão", value: "4 vias" },
      { label: "Construção", value: "galvanizado, inox ou alumínio" },
    ],
  },
  CTLC: {
    titulo: "CTLC · Caixa Terminal Entrada Lateral Circular",
    subtitulo:
      "Unidade de insuflação com conexão lateral para duto circular, projetada para distribuição final do ar filtrado em ambientes controlados.",
    resumo: [
      "A CTLC é a caixa terminal HEPA com entrada lateral para duto circular. Une a altura reduzida da entrada lateral com a praticidade do duto redondo ou flexível — ideal em reformas e retrofits de salas limpas, onde o entreforro é baixo e a rede chega em dutos circulares.",
      "Projetada para uso em salas limpas, laboratórios, hospitais e ambientes industriais críticos, a CTLC combina construção robusta, facilidade de instalação e recursos que favorecem monitoramento, validação e manutenção do sistema de filtragem.",
    ],
    highlights: [
      { label: "Conexão", value: "lateral circular" },
      { label: "Vedação", value: "gel ou borracha" },
      { label: "Monitoramento", value: "pressão diferencial" },
      { label: "Teste", value: "leitura de aerossol" },
      { label: "Difusão", value: "4 vias" },
      { label: "Construção", value: "galvanizado, inox ou alumínio" },
    ],
  },
} as const;

const conteudoModelosVentilacaoCompacta = {
  CVE1E: {
    "titulo": "CVE1E · Caixa de Ventilação e Filtragem",
    "subtitulo": "Renovação de ar e filtragem em uma solução compacta e customizável.",
    "resumo": [
      "A CVE1E da HD Industrial é uma caixa de ventilação e filtragem desenvolvida para sistemas de renovação e tratamento do ar, integrando ventilação e filtragem em um único equipamento.",
      "Projetada para atender diferentes aplicações em HVAC, a CVE1E pode ser configurada conforme as necessidades de cada projeto, considerando vazão, pressão disponível, sistema de filtragem, dimensões, conexões e espaço disponível para instalação."
    ],
    "highlights": [
      {
        "label": "Vazão",
        "value": "diferentes faixas, sob projeto"
      },
      {
        "label": "Ventilação",
        "value": "ventilador com controle de velocidade"
      },
      {
        "label": "Filtragem",
        "value": "estágios configuráveis"
      },
      {
        "label": "Acústica",
        "value": "revestimento acústico interno"
      },
      {
        "label": "Monitoramento",
        "value": "tomadas de pressão diferencial"
      },
      {
        "label": "Configuração",
        "value": "sob medida"
      }
    ],
    "secoesLivres": [
      {
        "titulo": "Diferentes vazões. Uma solução desenvolvida para o seu projeto.",
        "paragrafos": [
          "A CVE1E está disponível em diferentes configurações e faixas de vazão, permitindo adequar o equipamento às características de cada sistema.",
          "Nosso diferencial está na possibilidade de customização do equipamento, permitindo desenvolver a solução de acordo com a necessidade da instalação, em vez de limitar o projeto a uma configuração padronizada.",
          "Podemos adaptar:"
        ],
        "itens": [
          "Vazão de ar",
          "Pressão disponível",
          "Dimensões do equipamento",
          "Posição e configuração das conexões",
          "Configuração dos filtros",
          "Sentido do fluxo de ar",
          "Acessos para inspeção e manutenção",
          "Componentes de ventilação e controle",
          "Configurações específicas conforme a aplicação"
        ]
      },
      {
        "titulo": "Engenharia aplicada à ventilação e filtragem",
        "paragrafos": [
          "Cada instalação possui suas próprias limitações e necessidades. Por isso, a HD Industrial não trabalha apenas com uma caixa de dimensões fixas.",
          "A CVE1E é desenvolvida considerando as características reais do sistema, buscando uma solução adequada ao espaço disponível, à vazão necessária, à perda de carga dos filtros e às condições de operação."
        ]
      },
      {
        "titulo": "Construção",
        "paragrafos": [
          "Gabinete em chapa de aço galvanizado com tampa superior removível, que dá acesso ao interior para inspeção e manutenção.",
          "Conexões circulares para duto na entrada e na saída, revestimento acústico interno, tomadas de pressão diferencial e caixa de comando com ajuste de velocidade do ventilador."
        ]
      },
      {
        "titulo": "Aplicações",
        "paragrafos": [
          "A CVE1E pode ser utilizada em:"
        ],
        "itens": [
          "Sistemas de renovação de ar",
          "Ambientes industriais",
          "Laboratórios",
          "Áreas técnicas",
          "Ambientes condicionados",
          "Sistemas HVAC",
          "Processos que necessitam de renovação de ar com filtragem",
          "Aplicações especiais desenvolvidas conforme projeto"
        ]
      }
    ],
    "caracteristicas": [
      "Ventilação e filtragem em um único equipamento",
      "Diferentes faixas de vazão",
      "Ventilador com controle de velocidade",
      "Filtragem configurável conforme a aplicação",
      "Revestimento acústico interno",
      "Tomadas de pressão diferencial",
      "Tampa superior removível para manutenção",
      "Conexões circulares para duto",
      "Configuração sob medida"
    ],
    "destaqueCustomizacao": {
      "kicker": "Customização é o nosso diferencial",
      "titulo": "Não encontrou uma configuração que atende ao seu projeto?",
      "paragrafos": [
        "Envie a especificação, desenho ou orçamento da solução que você está avaliando.",
        "A engenharia da HD Industrial analisa a aplicação e desenvolve uma configuração adequada à sua necessidade."
      ],
      "selo": "Cobrimos qualquer orçamento",
      "fecho": "Não é apenas comparar uma caixa com outra. É comparar a solução para o seu projeto."
    }
  },
} as const;

const conteudoModelosUta = {
  "UTA-AG": {
    titulo: "UTA Água Gelada · Unidade de Tratamento de Ar",
    subtitulo:
      "Tratamento de ar com condicionamento por água gelada, configurado sob projeto.",
    resumo: [
      "A UTA Água Gelada HD integra ventilação, filtragem e condicionamento térmico por serpentina de água gelada em um único equipamento, interligado à central de água gelada e aos demais componentes do sistema HVAC.",
      "Equipada com ventiladores eletrônicos com automação, mantém vazão constante ao longo da vida útil dos filtros, com operação por IHM e integração ao sistema supervisório quando necessário.",
      "Cada unidade é desenvolvida sob medida: dimensões, posição das conexões e acessos, estágios de filtragem e materiais são definidos conforme o projeto e o espaço de instalação.",
    ],
    highlights: [
      { label: "Condicionamento", value: "serpentina de água gelada" },
      { label: "Ventilação", value: "ventilador eletrônico com automação" },
      { label: "Controle", value: "IHM e supervisório opcional" },
      { label: "Filtragem", value: "múltiplos estágios, conforme projeto" },
      { label: "Monitoramento", value: "pressão diferencial nos filtros" },
      { label: "Configuração", value: "sob medida" },
    ],
    secoesLivres: [
      {
        titulo: "Construção",
        paragrafos: [
          "Gabinete em painéis com estrutura em perfis e portas de inspeção para manutenção.",
          "Dimensões, materiais e posição das conexões são definidos conforme o projeto e o espaço de instalação.",
        ],
      },
      {
        titulo: "Condicionamento Térmico",
        paragrafos: ["Serpentina de água gelada dimensionada para a capacidade térmica e as condições de operação da aplicação, interligada à central de água gelada do sistema."],
      },
      {
        titulo: "Ventilação e Automação",
        paragrafos: [
          "Ventiladores eletrônicos de alta eficiência com controle automático de vazão, que mantêm o fluxo de ar estável mesmo com a saturação progressiva dos filtros.",
          "Operação por IHM local e, quando necessário, integração ao sistema supervisório da planta.",
        ],
      },
      {
        titulo: "Sistema de Filtragem",
        paragrafos: [
          "Estágios de filtragem definidos pelos requisitos de qualidade do ar do ambiente atendido.",
        ],
      },
      {
        titulo: "Monitoramento",
        paragrafos: [
          "Manômetros de pressão diferencial para acompanhamento da perda de carga dos filtros.",
        ],
      },
    ],
    caracteristicas: [
      "Serpentina de água gelada",
      "Ventilador eletrônico de alta eficiência",
      "Vazão constante com automação",
      "IHM e supervisório opcional",
      "Filtragem em múltiplos estágios",
      "Monitoramento de pressão diferencial",
      "Portas de inspeção",
      "Configuração sob medida",
    ],
  },
  "UTA-DX": {
    titulo: "UTA Expansão Direta · Unidade de Tratamento de Ar",
    subtitulo:
      "Tratamento de ar com condicionamento por expansão direta, configurado sob projeto.",
    resumo: [
      "A UTA Expansão Direta HD integra ventilação, filtragem e condicionamento térmico por serpentina de expansão direta de fluido refrigerante em um único equipamento, selecionada conforme a compatibilidade com o sistema de climatização previsto.",
      "Equipada com ventiladores eletrônicos com automação, mantém vazão constante ao longo da vida útil dos filtros, com operação por IHM e integração ao sistema supervisório quando necessário.",
      "Cada unidade é desenvolvida sob medida: dimensões, posição das conexões e acessos, estágios de filtragem e materiais são definidos conforme o projeto e o espaço de instalação.",
    ],
    highlights: [
      { label: "Condicionamento", value: "serpentina de expansão direta" },
      { label: "Ventilação", value: "ventilador eletrônico com automação" },
      { label: "Controle", value: "IHM e supervisório opcional" },
      { label: "Filtragem", value: "múltiplos estágios, conforme projeto" },
      { label: "Monitoramento", value: "pressão diferencial nos filtros" },
      { label: "Configuração", value: "sob medida" },
    ],
    secoesLivres: [
      {
        titulo: "Construção",
        paragrafos: [
          "Gabinete em painéis com estrutura em perfis e portas de inspeção para manutenção.",
          "Dimensões, materiais e posição das conexões são definidos conforme o projeto e o espaço de instalação.",
        ],
      },
      {
        titulo: "Condicionamento Térmico",
        paragrafos: ["Serpentina de expansão direta de fluido refrigerante, dimensionada para a capacidade térmica da aplicação e compatível com a unidade condensadora do sistema de climatização previsto."],
      },
      {
        titulo: "Ventilação e Automação",
        paragrafos: [
          "Ventiladores eletrônicos de alta eficiência com controle automático de vazão, que mantêm o fluxo de ar estável mesmo com a saturação progressiva dos filtros.",
          "Operação por IHM local e, quando necessário, integração ao sistema supervisório da planta.",
        ],
      },
      {
        titulo: "Sistema de Filtragem",
        paragrafos: [
          "Estágios de filtragem definidos pelos requisitos de qualidade do ar do ambiente atendido.",
        ],
      },
      {
        titulo: "Monitoramento",
        paragrafos: [
          "Manômetros de pressão diferencial para acompanhamento da perda de carga dos filtros.",
        ],
      },
    ],
    caracteristicas: [
      "Serpentina de expansão direta",
      "Ventilador eletrônico de alta eficiência",
      "Vazão constante com automação",
      "IHM e supervisório opcional",
      "Filtragem em múltiplos estágios",
      "Monitoramento de pressão diferencial",
      "Portas de inspeção",
      "Configuração sob medida",
    ],
  },
} as const;

const conteudoModelosFanFilterUnit = {
  UVF: {
    titulo: "UVF · Fan Filter Unit",
    subtitulo:
      "Unidade de ventilação e filtragem absoluta para insuflação de ar em ambientes controlados.",
    resumo: [
      "A UVF – Fan Filter Unit HD integra ventilação e filtragem absoluta em uma única unidade modular, permitindo controle preciso da insuflação de ar em ambientes que exigem elevado padrão de limpeza e estabilidade operacional.",
      "Equipada com ventilador eletrônico de alta eficiência e filtros HEPA de alto desempenho, a unidade mantém fluxo de ar constante e estável mesmo com a saturação progressiva dos filtros.",
      "Além da função de ventilação e filtragem, a UVF pode atuar como caixa terminal de insuflação, permitindo instalação direta em forros técnicos ou estruturas modulares.",
      "O equipamento pode ser configurado com vedação de filtro em gel ou vedação em borracha, conforme o padrão do sistema de filtragem, e também pode incorporar lâmpada de iluminação integrada, oferecendo solução compacta para ambientes controlados.",
    ],
    highlights: [
      { label: "Conexão", value: "instalação em forro técnico" },
      { label: "Filtragem", value: "HEPA de alta eficiência" },
      { label: "Vedação", value: "gel ou borracha" },
      { label: "Monitoramento", value: "pressão diferencial" },
      { label: "Teste", value: "leitura de concentração de aerossol" },
      { label: "Iluminação", value: "lâmpada integrada opcional" },
    ],
  },
} as const;

const conteudoModelosCaixasFiltragem = {
  CFD: {
    titulo: "CFD · Caixa de Filtragem para Duto",
    subtitulo:
      "Unidade de filtragem para instalação em linhas de dutos, permitindo a aplicação de estágios intermediários de filtragem em sistemas de tratamento de ar.",
    resumo: [
      "A CFD - Caixa de Filtragem para Duto é uma unidade desenvolvida para instalação em redes de dutos de ventilação e climatização, permitindo a aplicação de estágios intermediários de filtragem ao longo do sistema de tratamento de ar.",
      "Sua construção robusta e a possibilidade de operar com diferentes classes de filtros tornam o equipamento adequado para aplicações industriais e sistemas HVAC que exigem proteção progressiva dos elementos filtrantes finais.",
    ],
    highlights: [
      { label: "Instalação", value: "em linhas de dutos" },
      { label: "Filtragem", value: "intermediária" },
      { label: "Compatível", value: "diferentes classes de filtros" },
      { label: "Proteção", value: "filtros finais do sistema" },
      { label: "Construção", value: "robusta para sistemas HVAC" },
    ],
    titulosSecoes: {
      manutencaoAcesso: "Manutenção",
      aplicacaoSistema: "Aplicação no Sistema",
    },
    secoes: {
      construcao: [
        "A CFD é fabricada em chapa de aço galvanizado, podendo também ser fornecida em aço inox ou alumínio, conforme os requisitos do ambiente e do sistema HVAC.",
        "Sua estrutura é desenvolvida para instalação segura em linhas de dutos, oferecendo rigidez mecânica, vedação adequada e compatibilidade com diferentes configurações de montagem.",
      ],
      sistemaFiltragem: [
        "O equipamento é projetado para receber filtros de diferentes classes de eficiência, permitindo sua utilização como estágio intermediário de filtragem dentro do sistema.",
        "Essa configuração contribui para redução da carga de partículas sobre os filtros finais e para melhor distribuição da filtragem ao longo da rede.",
      ],
      manutencaoAcesso: [
        "A CFD possui acesso facilitado para substituição dos filtros, permitindo manutenção mais rápida e segura.",
        "Esse recurso reduz o tempo de parada do sistema e melhora a rotina de inspeção dos elementos filtrantes.",
      ],
      aplicacaoSistema: [
        "A unidade é indicada para sistemas de ventilação e climatização que necessitam incorporar etapas intermediárias de filtragem ao longo do duto.",
        "Sua instalação favorece maior flexibilidade no arranjo do sistema e melhor proteção dos componentes localizados a jusante.",
      ],
      principaisCaracteristicas: [
        "Construção em aço galvanizado, inox ou alumínio",
        "Instalação em linhas de dutos",
        "Aplicação de estágios intermediários de filtragem",
        "Compatível com diferentes classes de filtros",
        "Estrutura robusta para sistemas HVAC",
        "Acesso facilitado para manutenção",
        "Melhoria da proteção dos filtros finais",
        "Contribuição para estabilidade operacional do sistema",
      ],
    },
  },
  CFV: {
    titulo: "CFV · Caixa de Filtragem Vertical",
    subtitulo:
      "Unidade de filtragem com acesso vertical projetada para facilitar substituição de filtros em sistemas HVAC.",
    resumo: [
      "A CFV - Caixa de Filtragem Vertical é uma unidade desenvolvida para aplicações que exigem facilidade de manutenção e substituição frequente de filtros.",
      "Seu acesso vertical melhora a ergonomia das operações de manutenção e facilita a substituição dos elementos filtrantes em instalações com restrição de espaço lateral.",
    ],
    highlights: [
      { label: "Acesso", value: "vertical para troca de filtros" },
      { label: "Manutenção", value: "facilitada" },
      { label: "Aplicação", value: "sistemas HVAC industriais" },
      { label: "Compatível", value: "diferentes classes de filtragem" },
      { label: "Construção", value: "robusta" },
    ],
    titulosSecoes: {
      manutencaoAcesso: "Manutenção e Acesso",
      aplicacaoSistema: "Aplicação",
    },
    secoes: {
      construcao: [
        "A CFV é fabricada em chapa de aço galvanizado, podendo também ser fornecida em aço inox ou alumínio, conforme a necessidade do projeto e das condições de instalação.",
        "Sua estrutura foi desenvolvida para oferecer robustez mecânica, vedação adequada e praticidade operacional em aplicações com manutenção recorrente.",
      ],
      sistemaFiltragem: [
        "O equipamento pode operar com diferentes tipos e classes de filtros, permitindo sua integração a sistemas HVAC com exigências distintas de qualidade do ar.",
        "Essa versatilidade favorece adequação a múltiplos arranjos de filtragem dentro da instalação.",
      ],
      manutencaoAcesso: [
        "O principal diferencial da CFV é o acesso vertical para substituição dos filtros, que melhora a ergonomia da operação e reduz dificuldades durante a manutenção.",
        "Essa configuração é especialmente vantajosa em sistemas com limitação de espaço lateral e em instalações onde a troca de filtros precisa ser realizada com frequência.",
      ],
      aplicacaoSistema: [
        "A CFV é indicada para sistemas HVAC industriais e aplicações em que a facilidade de manutenção seja um fator relevante para a operação.",
        "Seu arranjo construtivo favorece intervenções mais rápidas e organizadas, contribuindo para redução do tempo de parada.",
      ],
      principaisCaracteristicas: [
        "Construção em aço galvanizado, inox ou alumínio",
        "Acesso vertical para substituição dos filtros",
        "Compatível com diferentes classes de filtragem",
        "Estrutura robusta para aplicações industriais",
        "Melhor ergonomia de manutenção",
        "Redução do tempo de parada para troca de filtros",
        "Adequada para sistemas com restrição de espaço lateral",
        "Integração com sistemas HVAC de diferentes configurações",
      ],
    },
  },
} as const;

const conteudoModelosBibo = {
  "BIBO-C": {
    titulo: "BIBO-C · Bag In Bag Out – Caixa de Filtragem",
    subtitulo:
      "Sistema de filtragem com troca segura de filtros contaminados através de bolsas seladas.",
    resumo: [
      "O Sistema Bag In Bag Out (BIBO) é projetado para permitir a substituição segura de filtros contaminados em aplicações que envolvem materiais perigosos ou potencialmente nocivos.",
      "O equipamento utiliza um sistema de bolsas de contenção seladas, permitindo que o operador remova e substitua os filtros sem exposição direta aos contaminantes retidos.",
      "Esse conceito garante maior segurança operacional, controle ambiental e conformidade com requisitos de biossegurança em instalações críticas.",
    ],
    highlights: [
      { label: "Troca", value: "segura de filtros contaminados" },
      { label: "Contenção", value: "bolsas seladas" },
      { label: "Proteção", value: "do operador" },
      { label: "Isolamento", value: "do contaminante" },
      { label: "Aplicação", value: "ambientes críticos" },
      { label: "Filtros", value: "HEPA e absolutos" },
    ],
    secoes: {
      construcao: [
        "O sistema BIBO é fabricado em chapa de aço galvanizado, podendo também ser fornecido em aço inox ou alumínio, dependendo das exigências do processo e das condições do ambiente de instalação.",
      ],
      sistemaContencao: [
        "O equipamento utiliza bolsas de contenção especiais fixadas ao gabinete, permitindo a remoção e instalação de filtros sem contato direto com os contaminantes.",
      ],
      sistemaFiltragem: [
        "O sistema pode operar com diferentes configurações de filtragem, incluindo pré-filtros, filtros finos e filtros HEPA.",
      ],
      operacaoManutencao: [
        "Durante a troca de filtros o operador manipula os elementos filtrantes através da bolsa de contenção, garantindo isolamento completo do contaminante.",
      ],
      aplicacoes: [
        "Laboratórios",
        "Indústrias farmacêuticas",
        "Instalações nucleares",
        "Hospitais",
        "Processos industriais com contaminantes perigosos",
      ],
      principaisCaracteristicas: [
        "Sistema de troca segura de filtros",
        "Bolsas de contenção seladas",
        "Isolamento do contaminante",
        "Proteção do operador",
        "Compatível com filtros HEPA",
        "Construção robusta e estanque",
      ],
    },
  },
  "BIBO-V": {
    titulo: "BIBO-V · Bag In Bag Out – Caixa de Ventilação e Filtragem",
    subtitulo:
      "Equipamento integrado com ventilação, filtragem e troca segura de filtros contaminados para ambientes críticos.",
    resumo: [
      "O Sistema Bag In Bag Out (BIBO) é projetado para permitir a substituição segura de filtros contaminados em aplicações que envolvem materiais perigosos ou potencialmente nocivos.",
      "O equipamento utiliza um sistema de bolsas de contenção seladas, permitindo que o operador remova e substitua os filtros sem exposição direta aos contaminantes retidos.",
      "Esse conceito garante maior segurança operacional, controle ambiental e conformidade com requisitos de biossegurança em instalações críticas.",
    ],
    highlights: [
      { label: "Troca", value: "segura de filtros contaminados" },
      { label: "Contenção", value: "bolsas seladas" },
      { label: "Proteção", value: "do operador" },
      { label: "Isolamento", value: "do contaminante" },
      { label: "Aplicação", value: "ambientes críticos" },
      { label: "Filtros", value: "HEPA e absolutos" },
    ],
    secoes: {
      construcao: [
        "O sistema BIBO é fabricado em chapa de aço galvanizado, podendo também ser fornecido em aço inox ou alumínio, dependendo das exigências do processo e das condições do ambiente de instalação.",
      ],
      sistemaContencao: [
        "O equipamento utiliza bolsas de contenção especiais fixadas ao gabinete, permitindo a remoção e instalação de filtros sem contato direto com os contaminantes.",
      ],
      sistemaFiltragem: [
        "O sistema pode operar com diferentes configurações de filtragem, incluindo pré-filtros, filtros finos e filtros HEPA.",
      ],
      operacaoManutencao: [
        "Durante a troca de filtros o operador manipula os elementos filtrantes através da bolsa de contenção, garantindo isolamento completo do contaminante.",
      ],
      aplicacoes: [
        "Laboratórios",
        "Indústrias farmacêuticas",
        "Instalações nucleares",
        "Hospitais",
        "Processos industriais com contaminantes perigosos",
      ],
      principaisCaracteristicas: [
        "Sistema de troca segura de filtros",
        "Bolsas de contenção seladas",
        "Isolamento do contaminante",
        "Proteção do operador",
        "Compatível com filtros HEPA",
        "Construção robusta e estanque",
      ],
    },
  },
} as const;

const conteudoModelosVentilacaoExaustao = {
  CFVE: {
    titulo: "CFVE · Caixa de Filtragem com Ventilador",
    subtitulo:
      "Unidade compacta que integra ventilador e sistema de filtragem em um único equipamento para sistemas HVAC.",
    resumo: [
      "A CFVE – Caixa de Filtragem com Ventilador integra ventilação e filtragem em um único equipamento compacto, eliminando a necessidade de componentes separados na rede de dutos.",
      "Essa configuração permite controle preciso de vazão, aplicação de estágios de filtragem e monitoramento do sistema através de pontos de medição de pressão diferencial.",
      "O equipamento é indicado para aplicações industriais e sistemas HVAC que exigem unidades compactas, eficientes e de fácil instalação.",
    ],
    highlights: [
      {
        label: "Ventilador",
        value: "integrado ao sistema de filtragem",
      },
      { label: "Unidade", value: "compacta para sistemas HVAC" },
      { label: "Instalação", value: "simplificada em redes de dutos" },
      {
        label: "Filtragem",
        value: "múltiplos estágios de filtragem",
      },
      { label: "Manutenção", value: "acesso facilitado" },
    ],
    secoes: {
      construcao: [
        "A CFVE é fabricada em chapa metálica com estrutura reforçada, garantindo robustez e estanqueidade adequadas para aplicações industriais e sistemas HVAC.",
        "O equipamento pode ser fornecido em aço galvanizado, alumínio ou aço inox, dependendo das exigências do ambiente de instalação.",
      ],
      sistemaVentilacao: [
        "O ventilador é integrado diretamente ao conjunto filtrante, garantindo fluxo de ar adequado e reduzindo a necessidade de equipamentos externos na rede de dutos.",
        "Essa configuração permite maior compactação do sistema e simplifica o arranjo de ventilação.",
      ],
      sistemaFiltragem: [
        "O equipamento pode operar com diferentes classes de filtros, permitindo a aplicação de estágios de filtragem conforme a necessidade do sistema de tratamento de ar.",
        "A configuração pode incluir pré-filtros, filtros finos ou filtros de alta eficiência.",
      ],
      manutencao: [
        "O acesso ao conjunto filtrante é projetado para permitir substituição rápida dos filtros e inspeção do sistema.",
        "Essa característica reduz o tempo de parada para manutenção e facilita a operação do sistema.",
      ],
      aplicacoes: [
        "sistemas HVAC industriais",
        "sistemas compactos de ventilação",
        "exaustão de salas técnicas",
        "sistemas dedicados de ventilação",
      ],
    },
  },
} as const;

const conteudoModelosCabinePintura = {
  PEM: {
    titulo: "PEM · Cabine de Pintura Modular",
    subtitulo:
      "Sistema modular de captação e filtragem para processos de pintura industrial.",
    resumo: [
      "A Cabine de Pintura PEM é um sistema modular desenvolvido para capturar partículas de tinta e vapores gerados em processos de pintura industrial.",
      "O equipamento cria um fluxo de ar direcionado que conduz o overspray para o sistema de filtragem, evitando a dispersão de partículas no ambiente de trabalho.",
      "A configuração pode incluir diferentes estágios de filtragem, permitindo retenção eficiente de partículas de tinta e contribuindo para melhor qualidade de acabamento, segurança operacional e controle ambiental.",
    ],
    highlights: [
      { label: "Captação", value: "eficiente de overspray" },
      { label: "Filtragem", value: "sistema modular" },
      { label: "Fluxo de ar", value: "controle na área de pintura" },
      { label: "Acabamento", value: "melhoria na qualidade" },
      { label: "Proteção", value: "operador e ambiente" },
    ],
    secoes: {
      construcao: [
        "A cabine é construída em estrutura metálica robusta, projetada para suportar condições industriais e garantir estabilidade durante o processo de pintura.",
      ],
      sistemaCaptacao: [
        "O equipamento cria um fluxo de ar direcionado sobre a área de pintura, conduzindo partículas de tinta e vapores para o sistema de filtragem.",
      ],
      sistemaFiltragem: [
        "O sistema de filtragem captura as partículas de tinta geradas durante o processo de pintura, podendo utilizar diferentes tipos de elementos filtrantes.",
      ],
      manutencao: [
        "A estrutura permite acesso aos filtros para substituição e inspeção do sistema.",
      ],
      aplicacoes: [
        "pintura industrial de peças metálicas",
        "pintura automotiva",
        "linhas produtivas de pintura",
        "processos industriais com controle de overspray",
      ],
    },
  },
} as const;

export default function EquipamentoModeloPage() {
  const params = useParams<{ familia: string; modelo: string }>();
  const router = useRouter();

  const familia = useMemo(
    () => familias.find((f) => f.slug === params.familia),
    [params.familia],
  );

  const modelo = useMemo(
    () =>
      familia?.modelos.find((m) => {
        const slug = (m.slug ?? m.codigo).toLowerCase();
        return slug === params.modelo.toLowerCase();
      }),
    [familia, params.modelo],
  );

  if (!familia || !modelo) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 text-slate-200">
        <p className="text-sm">Modelo não encontrado.</p>
        <button
          type="button"
          onClick={() =>
            router.push(
              familia ? `/equipamentos/${familia.slug}` : "/equipamentos",
            )
          }
          className="btn-primary px-6 py-2 text-xs"
        >
          Voltar
        </button>
      </div>
    );
  }

  const codigoModelo = modelo.codigo.toUpperCase();

  // Imagem principal em destaque
  const mainImg =
    modelo.imagem ??
    `/equipamentos/${familia.slug}/${modelo.codigo.toLowerCase()}-1.webp`;

  // Imagens adicionais por modelo (equipamento aberto)
  let extraImages: string[] = [];
  if (familia.slug === "caixas-terminais") {
    if (modelo.codigo === "CTSC") {
      extraImages = ["/equipamentos/caixas-terminais/ctsc-hd-aberta.webp"];
    } else if (modelo.codigo === "CTLR") {
      extraImages = ["/equipamentos/caixas-terminais/ctlr-hd-aberta.webp"];
    } else {
      extraImages = ["/equipamentos/caixas-terminais/ctlc-hd-aberta.webp"];
    }
  }
  if (familia.slug === "caixas-filtragem" && modelo.codigo === "CFD") {
    extraImages = ["/equipamentos/caixas-filtragem/entre-dutos-hd-aberta.webp"];
  }
  if (familia.slug === "fan-filter-unit") {
    extraImages = ["/equipamentos/fan-filter-unit/ffu-hd-aberto.webp"];
  }
  if (familia.slug === "bibo") {
    if (modelo.codigo === "BIBO-C") {
      extraImages = ["/equipamentos/bibo/bibo-c-hd-aberto.webp"];
    } else if (modelo.codigo === "BIBO-V") {
      extraImages = ["/equipamentos/bibo/bibo-v-hd-aberto.webp"];
    }
  }
  if (familia.slug === "ventilacao-exaustao-compacta" && modelo.codigo === "CVE1E") {
    extraImages = ["/equipamentos/ventilacao-exaustao-compacta/cve1e-hd-aberta-2.webp"];
  }
  if (familia.slug === "ventilacao-exaustao") {
    extraImages = ["/equipamentos/ventilacao-exaustao/cfve-hd-aberta-2.webp"];
  }
  if (familia.slug === "caixas-filtragem" && modelo.codigo === "CFV") {
    extraImages = ["/equipamentos/caixas-filtragem/cfv-hd-aberta-2.webp"];
  }

  // Modelos com volta completa em 360°
  const pastaGiro = ({ "BIBO-C": "bibo", CTSC: "ctsc", UVF: "ffu", CVE1E: "cve1e" } as Record<string, string>)[modelo.codigo];
  const giro = GIROS_PRONTOS.includes(pastaGiro) ? pastaGiro : undefined;

  const galeriaGrande = ["ventilacao-exaustao-compacta", "fan-filter-unit", "caixas-terminais", "caixas-filtragem"].includes(familia.slug);

  const conteudoModelo =
    familia.slug === "caixas-terminais"
      ? conteudoModelosCaixasTerminais[
          codigoModelo as keyof typeof conteudoModelosCaixasTerminais
        ]
      : familia.slug === "fan-filter-unit"
        ? conteudoModelosFanFilterUnit[
            codigoModelo as keyof typeof conteudoModelosFanFilterUnit
          ]
        : familia.slug === "caixas-filtragem"
          ? conteudoModelosCaixasFiltragem[
              codigoModelo as keyof typeof conteudoModelosCaixasFiltragem
            ]
          : familia.slug === "bibo"
            ? conteudoModelosBibo[
                codigoModelo as keyof typeof conteudoModelosBibo
              ]
            : familia.slug === "ventilacao-exaustao"
              ? conteudoModelosVentilacaoExaustao[
                  codigoModelo as keyof typeof conteudoModelosVentilacaoExaustao
                ]
              : familia.slug === "cabine-pintura"
                ? conteudoModelosCabinePintura[
                    codigoModelo as keyof typeof conteudoModelosCabinePintura
                  ]
                : familia.slug === "uta"
                  ? conteudoModelosUta[
                      codigoModelo as keyof typeof conteudoModelosUta
                    ]
                  : familia.slug === "ventilacao-exaustao-compacta"
                    ? conteudoModelosVentilacaoCompacta[
                        codigoModelo as keyof typeof conteudoModelosVentilacaoCompacta
                      ]
                    : undefined;

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 py-6 pt-24 sm:gap-8 sm:py-10 sm:pt-28">
        {/* Breadcrumb premium */}
        <header className="space-y-3 sm:space-y-4">
          <nav className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-700/70 bg-slate-900/80 px-3 py-1.5 text-xs font-medium  text-slate-300 sm:px-4 sm:py-1.5 sm:text-xs">
            <Link href="/" className="hover:text-cyan-200">
              Home
            </Link>
            <span>/</span>
            <Link href="/equipamentos" className="hover:text-cyan-200">
              Equipamentos
            </Link>
            <span>/</span>
            <Link
              href={`/equipamentos/${familia.slug}`}
              className="hover:text-cyan-200"
            >
              {familia.nome}
            </Link>
            <span>/</span>
            <span className="text-cyan-300">{modelo.codigo}</span>
          </nav>

          {/* Cabeçalho técnico do produto */}
          <div className="space-y-2">
            <h1 className="text-[2rem] font-semibold leading-tight tracking-tight text-slate-50 sm:text-4xl">
              {conteudoModelo
                ? conteudoModelo.titulo
                : `${modelo.codigo} · ${modelo.nome}`}
            </h1>
            <p className="max-w-3xl text-xs leading-relaxed text-slate-300 sm:text-sm md:text-sm">
              {conteudoModelo ? conteudoModelo.subtitulo : familia.descricao}
            </p>
          </div>
        </header>

        {/* Card principal: mobile empilhado, desktop 2 colunas */}
        <section className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/80 sm:rounded-3xl">
          <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-start sm:gap-6 sm:p-6">
            {/* Coluna esquerda: imagem + mini-galeria */}
            <div className="flex flex-1 flex-col gap-3">
              {!giro && (
              <div
                className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-slate-900 sm:rounded-2xl ${
                  preencheMoldura(mainImg)
                    ? "aspect-[5/4] w-full"
                    : "min-h-[160px] max-h-[240px] sm:max-h-[300px] md:max-h-[340px]"
                }`}
              >
                <Image
                  src={mainImg}
                  alt={modelo.nome}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                  className={preencheMoldura(mainImg) ? "object-cover" : "object-contain"}
                />
                <AmpliarImagem src={mainImg} alt={modelo.nome} />
              </div>
              )}
              {giro && (
                <Giro360 pasta={giro} alt={modelo.nome} className="aspect-square w-full overflow-hidden rounded-xl bg-estudio" />
              )}
              {extraImages.length > 0 && (
                <div className="flex gap-2">
                  {extraImages.map((src) => (
                    <div
                      key={src}
                      className={`relative flex flex-1 items-center justify-center overflow-hidden rounded-xl bg-slate-900/80 ring-1 ring-slate-700/70 ${
                        preencheMoldura(src) ? "aspect-[5/4]" : galeriaGrande ? "h-44 sm:h-56" : "h-16"
                      }`}
                    >
                      <Image
                        src={src}
                        alt={modelo.nome}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        loading="lazy"
                        className={galeriaGrande && !preencheMoldura(src) ? "object-contain p-2" : "object-cover"}
                        onError={(e) => {
                          e.currentTarget.parentElement?.parentElement?.classList.add(
                            "hidden",
                          );
                        }}
                      />
                      <AmpliarImagem src={src} alt={modelo.nome} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Coluna direita: texto resumido + highlights */}
            <div className="flex-1 space-y-4">
              <p className="text-xs font-semibold  text-cyan-300">
                Modelo {modelo.codigo}
              </p>

              {conteudoModelo ? (
                <div className="space-y-3 text-sm leading-relaxed text-slate-200 sm:text-sm">
                  {conteudoModelo.resumo.map((paragrafo) => (
                    <p key={paragrafo}>{paragrafo}</p>
                  ))}
                </div>
              ) : (
                <div className="space-y-3 text-sm leading-relaxed text-slate-200 sm:text-sm">
                  <p>{modelo.descricao}</p>
                  <p className="text-slate-300">{familia.descricao}</p>
                </div>
              )}

              {conteudoModelo && (
                <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-slate-200 sm:grid-cols-3">
                  {conteudoModelo.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-700/80 bg-slate-900/80 px-2.5 py-1.5 sm:rounded-2xl sm:px-3 sm:py-2"
                    >
                      <p className="text-xs font-semibold  text-slate-400 sm:text-xs">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-slate-50 sm:mt-1 sm:text-sm">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex flex-wrap gap-3 pt-2">
                <a href="#orcamento" className="btn-primary">
                  Pedir orçamento
                </a>
                <a href={whatsappLink(`Olá! Quero um orçamento do ${modelo.codigo} (${modelo.nome}).`)} target="_blank" rel="noreferrer" className="btn-secundario">
                  Falar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {familia.slug === "caixas-terminais" && <CaixasTerminaisExtra />}

        {conteudoModelo ? (
          <>
            {familia.slug === "caixas-filtragem" &&
            "secoes" in conteudoModelo &&
            conteudoModelo.secoes &&
            "manutencaoAcesso" in conteudoModelo.secoes ? (
              (() => {
                const s = conteudoModelo.secoes as unknown as {
                  construcao: string[];
                  sistemaFiltragem: string[];
                  manutencaoAcesso: string[];
                  aplicacaoSistema: string[];
                  principaisCaracteristicas: string[];
                };
                return (
                  <div className="space-y-6">
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Construção
                      </h2>
                      {s.construcao.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Sistema de Filtragem
                      </h2>
                      {s.sistemaFiltragem.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        {"titulosSecoes" in conteudoModelo &&
                        conteudoModelo.titulosSecoes
                          ? conteudoModelo.titulosSecoes.manutencaoAcesso
                          : "Manutenção e Acesso"}
                      </h2>
                      {s.manutencaoAcesso.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        {"titulosSecoes" in conteudoModelo &&
                        conteudoModelo.titulosSecoes
                          ? conteudoModelo.titulosSecoes.aplicacaoSistema
                          : "Aplicação no Sistema"}
                      </h2>
                      {s.aplicacaoSistema.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Principais Características
                      </h2>
                      <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                        {s.principaisCaracteristicas.map((item) => (
                          <div key={item} className="flex gap-2">
                            <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                );
              })()
            ) : familia.slug === "bibo" &&
              "secoes" in conteudoModelo &&
              conteudoModelo.secoes &&
              "sistemaContencao" in conteudoModelo.secoes ? (
              (() => {
                const s = conteudoModelo.secoes as unknown as {
                  construcao: string[];
                  sistemaContencao: string[];
                  sistemaFiltragem: string[];
                  operacaoManutencao: string[];
                  aplicacoes: string[];
                  principaisCaracteristicas: string[];
                };
                return (
                  <div className="space-y-6">
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Construção
                      </h2>
                      {s.construcao.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Sistema de Contenção
                      </h2>
                      {s.sistemaContencao.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Sistema de Filtragem
                      </h2>
                      {s.sistemaFiltragem.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Operação e Manutenção
                      </h2>
                      {s.operacaoManutencao.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Aplicações
                      </h2>
                      <ul className="list-inside list-disc space-y-1 text-slate-300">
                        {s.aplicacoes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Principais Características
                      </h2>
                      <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                        {s.principaisCaracteristicas.map((item) => (
                          <div key={item} className="flex gap-2">
                            <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                );
              })()
            ) : familia.slug === "ventilacao-exaustao" &&
              "secoes" in conteudoModelo &&
              conteudoModelo.secoes &&
              "sistemaVentilacao" in conteudoModelo.secoes ? (
              (() => {
                const s = conteudoModelo.secoes as unknown as {
                  construcao: string[];
                  sistemaVentilacao: string[];
                  sistemaFiltragem: string[];
                  manutencao: string[];
                  aplicacoes: string[];
                };
                return (
                  <div className="space-y-6">
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Construção
                      </h2>
                      {s.construcao.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Sistema de Ventilação
                      </h2>
                      {s.sistemaVentilacao.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Sistema de Filtragem
                      </h2>
                      {s.sistemaFiltragem.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Manutenção
                      </h2>
                      {s.manutencao.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Aplicações
                      </h2>
                      <ul className="list-inside list-disc space-y-1 text-slate-300">
                        {s.aplicacoes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  </div>
                );
              })()
            ) : familia.slug === "cabine-pintura" &&
              "secoes" in conteudoModelo &&
              conteudoModelo.secoes &&
              "sistemaCaptacao" in conteudoModelo.secoes ? (
              (() => {
                const s = conteudoModelo.secoes as unknown as {
                  construcao: string[];
                  sistemaCaptacao: string[];
                  sistemaFiltragem: string[];
                  manutencao: string[];
                  aplicacoes: string[];
                };
                return (
                  <div className="space-y-6">
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Construção
                      </h2>
                      {s.construcao.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Sistema de Captação
                      </h2>
                      {s.sistemaCaptacao.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Sistema de Filtragem
                      </h2>
                      {s.sistemaFiltragem.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Manutenção
                      </h2>
                      {s.manutencao.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </section>
                    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                        Aplicações
                      </h2>
                      <ul className="list-inside list-disc space-y-1 text-slate-300">
                        {s.aplicacoes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  </div>
                );
              })()
            ) : "secoesLivres" in conteudoModelo ? (
              <div className="space-y-6">
                {conteudoModelo.secoesLivres.map((secao) => (
                  <section
                    key={secao.titulo}
                    className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6"
                  >
                    <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                      {secao.titulo}
                    </h2>
                    {secao.paragrafos.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {"itens" in secao && (
                      <div className="grid gap-2 text-slate-300 sm:grid-cols-2">
                        {secao.itens.map((item) => (
                          <div key={item} className="flex gap-2">
                            <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-cyan-300" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                ))}
                <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
                  <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                    Principais Características
                  </h2>
                  <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                    {conteudoModelo.caracteristicas.map((item) => (
                      <div key={item} className="flex gap-2">
                        <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-cyan-300" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </section>
                {"destaqueCustomizacao" in conteudoModelo && (
                  <section className="space-y-4 rounded-3xl border border-orange-500/50 bg-gradient-to-br from-slate-950 via-slate-950 to-orange-950/40 p-6 text-slate-200 sm:p-8">
                    <p className="text-xs font-semibold  text-orange-400">
                      {conteudoModelo.destaqueCustomizacao.kicker}
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
                      {conteudoModelo.destaqueCustomizacao.titulo}
                    </h2>
                    {conteudoModelo.destaqueCustomizacao.paragrafos.map((p) => (
                      <p key={p} className="max-w-2xl text-sm text-slate-300 sm:text-sm">
                        {p}
                      </p>
                    ))}
                    <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-1">
                        <p className="inline-flex items-center gap-2 text-base font-bold tracking-wide text-orange-400 sm:text-lg">
                          <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                          {conteudoModelo.destaqueCustomizacao.selo}
                        </p>
                        <p className="max-w-xl text-sm text-slate-300">
                          {conteudoModelo.destaqueCustomizacao.fecho}
                        </p>
                      </div>
                      <Link
                        href="#orcamento"
                        className="btn-primary whitespace-nowrap px-6 py-2.5 text-sm"
                      >
                        Enviar especificação
                      </Link>
                    </div>
                  </section>
                )}
              </div>
            ) : (
              <>
                {/* Construção */}
            <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
              <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                Construção
              </h2>
              {familia.slug === "fan-filter-unit" ? (
                <>
                  <p>
                    A UVF é construída em chapa de aço galvanizado, podendo
                    também ser fornecida em aço inox ou alumínio conforme os
                    requisitos do projeto e do ambiente de instalação.
                  </p>
                  <p>
                    Quando fabricada em aço galvanizado, recebe acabamento em
                    pintura epóxi branca, garantindo maior durabilidade e
                    resistência em ambientes que exigem rotinas frequentes de
                    limpeza e sanitização.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    A caixa terminal é fabricada em chapa de aço galvanizado,
                    podendo também ser fornecida em aço inox ou alumínio,
                    conforme os requisitos de processo e sanitização exigidos
                    pelo projeto.
                  </p>
                  <p>
                    Quando produzida em aço galvanizado, recebe acabamento em
                    pintura epóxi branca, proporcionando maior durabilidade e
                    resistência em ambientes submetidos a rotinas frequentes de
                    limpeza.
                  </p>
                  <p>
                    A estrutura do equipamento é desenvolvida para oferecer
                    rigidez mecânica, vedação e segurança de montagem.
                  </p>
                </>
              )}
            </section>

            {/* Sistema de Filtragem */}
            <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
              <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                Sistema de Filtragem
              </h2>
              {familia.slug === "fan-filter-unit" ? (
                <>
                  <p>
                    A unidade é preparada para receber filtros HEPA de alta
                    eficiência, garantindo retenção de partículas e estabilidade
                    da qualidade do ar insuflado.
                  </p>
                  <p>Pode operar com vedação em gel ou vedação em borracha.</p>
                </>
              ) : (
                <p>
                  A caixa pode ser configurada para operar com filtros com
                  vedação em borracha ou vedação em gel, garantindo elevada
                  estanqueidade do sistema e compatibilidade com diferentes
                  padrões de filtragem.
                </p>
              )}
            </section>

            {/* Monitoramento e Validação */}
            <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
              <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                Monitoramento e Validação
              </h2>
              <p>
                O equipamento possui tomadas de pressão diferencial e pontos para
                leitura de concentração de aerossol, permitindo monitoramento da
                perda de carga e execução de testes de integridade do filtro.
              </p>
            </section>

            {/* Difusão de Ar */}
            <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
              <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                Difusão de Ar
              </h2>
              {familia.slug === "fan-filter-unit" ? (
                <p>
                  A descarga de ar ocorre diretamente através do conjunto
                  filtrante, promovendo distribuição uniforme do fluxo de ar no
                  ambiente.
                </p>
              ) : (
                <p>
                  A descarga de ar é realizada por difusor de quatro vias,
                  garantindo distribuição uniforme do ar insuflado no ambiente.
                </p>
              )}
            </section>

            {/* Principais Características */}
            <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
              <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                Principais Características
              </h2>
              <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                {(familia.slug === "fan-filter-unit"
                  ? [
                      "Ventilador eletrônico de alta eficiência",
                      "Filtragem HEPA integrada",
                      "Instalação em forro técnico",
                      "Possibilidade de atuar como caixa terminal",
                      "Vedação em gel ou borracha",
                      "Monitoramento de pressão diferencial",
                      "Leitura de concentração de aerossol",
                      "Iluminação integrada opcional",
                      "Construção em galvanizado, inox ou alumínio",
                    ]
                  : [
                      "Construção em aço galvanizado, inox ou alumínio",
                      "Pintura epóxi branca para versão galvanizada",
                      "Conexão superior para duto circular",
                      "Compatível com vedação em borracha ou gel",
                      "Suporte para proteção e acomodação do filtro",
                      "Tomadas de pressão diferencial",
                      "Pontos para leitura de concentração de aerossol",
                      "Pontos de medição a montante e a jusante",
                      "Difusor de 4 vias",
                      "Pontos de içamento para instalação no teto",
                      "Flanges para conexão ao sistema de dutos",
                    ]
                ).map((item) => (
                  <div key={item} className="flex gap-2">
                    <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>
              </>
            )}

            {/* CTA final */}
            <section className="mt-2 flex flex-col items-start justify-between gap-4 rounded-3xl border border-slate-800/80 bg-slate-950/90 p-5 text-sm text-slate-200 sm:flex-row sm:items-center sm:p-6">
              <div className="space-y-1.5">
                <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                  Solicite informações técnicas deste modelo
                </h2>
                <p className="max-w-xl text-sm text-slate-300">
                  Nossa equipe pode orientar a especificação da melhor
                  configuração para o seu projeto.
                </p>
              </div>
              <Link
                href="#orcamento"
                className="btn-primary px-6 py-2.5 text-sm"
              >
                Falar com engenharia
              </Link>
            </section>
          </>
        ) : (
          <>
            {/* Seções técnicas genéricas para os demais modelos, com mesma hierarquia visual */}
            <section className="grid gap-4 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:grid-cols-3 sm:p-6">
              <div className="space-y-2">
                <h2 className="text-sm font-semibold text-slate-50">
                  Características construtivas
                </h2>
                <ul className="space-y-1 text-slate-300">
                  {modelo.caracteristicas.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-cyan-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h2 className="text-sm font-semibold text-slate-50">
                  Aplicações típicas
                </h2>
                <ul className="space-y-1 text-slate-300">
                  {modelo.aplicacoes.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-emerald-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h2 className="text-sm font-semibold text-slate-50">
                  Benefícios operacionais
                </h2>
                <ul className="space-y-1 text-slate-300">
                  {modelo.beneficios.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-sky-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* CTA final genérico para demais modelos */}
            <section className="mt-2 flex flex-col items-start justify-between gap-4 rounded-3xl border border-slate-800/80 bg-slate-950/90 p-5 text-sm text-slate-200 sm:flex-row sm:items-center sm:p-6">
              <div className="space-y-1.5">
                <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                  Solicite informações técnicas deste modelo
                </h2>
                <p className="max-w-xl text-sm text-slate-300">
                  Nossa equipe pode apoiar na seleção e configuração técnica do
                  equipamento de acordo com o seu projeto.
                </p>
              </div>
              <Link
                href="#orcamento"
                className="btn-primary px-6 py-2.5 text-sm"
              >
                Falar com engenharia
              </Link>
            </section>
          </>
        )}
        <LeadCapture
          origem={`Equipamento: ${modelo.codigo} — ${modelo.nome}`}
          titulo={`Peça o orçamento do ${modelo.codigo}`}
          subtitulo="Informe medida, vazão ou o problema que precisa resolver. A engenharia responde em até 1 dia útil."
          botao="Enviar pedido"
        />
      </div>
    </div>
  );
}

