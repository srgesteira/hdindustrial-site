export type Equipment = {
  id: string;
  name: string;
  description: string;
  image: string;
  href: string;
};

export const equipments: Equipment[] = [
  {
    id: "uta",
    name: "UTA",
    description: "Unidades de Tratamento de Ar sob medida, com ventilação eletrônica.",
    image: "/hero/uta.webp",
    href: "/equipamentos/uta",
  },
  {
    id: "cve1e",
    name: "CVE1E",
    description: "Ventilação e filtragem compacta, em diferentes vazões e sob medida.",
    image: "/hero/cve1e.webp",
    href: "/equipamentos/ventilacao-exaustao-compacta",
  },
  {
    id: "fxsq",
    name: "Flanges de Sucção DAIKIN",
    description: "Interface de sucção padronizada para FXSQ/FXMQ.",
    image: "/hero/fxsq.jpeg",
    href: "/equipamentos/fxsq",
  },
  {
    id: "fluxo-laminar",
    name: "Fluxo Laminar Unidirecional",
    description: "Fluxo unidirecional com HEPA/ULPA para áreas críticas.",
    image: "/hero/Fluxo%20laminar%20.jpeg",
    href: "/equipamentos/fluxo-laminar",
  },
  {
    id: "flv-4p",
    name: "FLV 4P",
    description: "Bancada de Fluxo Laminar Vertical HD — lançamento HD Industrial.",
    image: "/equipamentos/flv-4p/flv-4p-hd-real.webp",
    href: "/equipamentos/flv-4p",
  },
  {
    id: "bibo",
    name: "BIBO",
    description: "Bag-In/Bag-Out para troca segura em áreas contaminadas.",
    image: "/hero/Bibo%20convencional.jpeg",
    href: "/equipamentos/bibo",
  },
  {
    id: "ffu",
    name: "FFU",
    description: "Fan Filter Unit para salas limpas e áreas classificadas.",
    image: "/equipamentos/fan-filter-unit/ffu-hd-montado.webp",
    href: "/equipamentos/fan-filter-unit",
  },
  {
    id: "caixas-terminais",
    name: "Caixas Terminais",
    description: "Caixas terminais HEPA para ambientes críticos.",
    image: "/equipamentos/caixas-terminais/ctsc-hd-montada.webp",
    href: "/equipamentos/caixas-terminais",
  },
  {
    id: "cabine-pintura",
    name: "Cabine de Pintura",
    description: "Captação e filtragem de overspray em processos industriais.",
    image: "/hero/Cabine%20de%20pintura.jpeg",
    href: "/equipamentos/cabine-pintura",
  },
  {
    id: "caixas-filtragem",
    name: "Caixas entre dutos",
    description: "Filtragem intermediária integrada em redes de dutos HVAC.",
    image: "/equipamentos/caixas-filtragem/entre-dutos-hd-aberta.webp",
    href: "/equipamentos/caixas-filtragem",
  },
];

