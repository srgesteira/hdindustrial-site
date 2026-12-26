export type Equipment = {
  id: string;
  name: string;
  description: string;
  image: string;
  href: string;
};

const E = "/equipamentos";

/** Vitrine da página inicial e da página de equipamentos: nome, para que serve e imagem. */
export const equipments: Equipment[] = [
  { id: "caixas-terminais", name: "Caixas terminais HEPA", description: "O último filtro antes da sala. Entrada superior ou lateral, com difusor.", image: `${E}/caixas-terminais/ctsc-hd-aberta.webp`, href: `${E}/caixas-terminais` },
  { id: "ffu", name: "Fan filter", description: "Ventilador e filtro HEPA no mesmo módulo, para forro de sala limpa.", image: `${E}/fan-filter-unit/ffu-hd-montado.webp`, href: `${E}/fan-filter-unit` },
  { id: "flv-4p", name: "Bancada de fluxo laminar FLV 4P", description: "Área de trabalho ISO 5 para manipulação estéril.", image: `${E}/flv-4p/flv-4p-hd-real-frente.webp`, href: `${E}/flv-4p` },
  { id: "bibo", name: "BIBO", description: "Troca de filtro contaminado dentro de saco, sem contato com o operador.", image: `${E}/bibo/bibo-c-hd-aberto.webp`, href: `${E}/bibo` },
  { id: "caixas-filtragem", name: "Caixas de filtragem para duto", description: "Um ou dois estágios de filtro no meio da rede de dutos.", image: `${E}/caixas-filtragem/entre-dutos-hd-aberta.webp`, href: `${E}/caixas-filtragem` },
  { id: "caixa-gaveta", name: "Caixa gaveta", description: "Filtro que sai pela lateral, sem desmontar o duto.", image: `${E}/caixa-gaveta/cfg-hd-aberta.webp`, href: `${E}/caixa-gaveta` },
  { id: "cve1e", name: "Ventilação compacta CVE1E", description: "Ventilador, filtro e isolamento acústico numa caixa só.", image: `${E}/ventilacao-exaustao-compacta/cve1e-hd-montada.webp`, href: `${E}/ventilacao-exaustao-compacta` },
  { id: "cfve", name: "Ventilação e exaustão com filtragem", description: "Pré-filtro, carvão e ventilador em módulos.", image: `${E}/ventilacao-exaustao/cfve-hd-aberta-2.webp`, href: `${E}/ventilacao-exaustao` },
  { id: "uta", name: "Unidade de tratamento de ar", description: "Filtra, resfria e controla a umidade do ambiente inteiro.", image: `${E}/uta/uta-hd-real.webp`, href: `${E}/uta` },
  { id: "fluxo-laminar", name: "Fluxo laminar de teto", description: "Área limpa montada em volta da sua máquina ou bancada.", image: `${E}/fluxo-laminar/ufl-hd-montado.webp`, href: `${E}/fluxo-laminar` },
  { id: "cabine-pintura", name: "Cabine de pintura", description: "Retém a névoa de tinta antes de o ar sair.", image: `${E}/cabine-pintura/pem-hd-montada.webp`, href: `${E}/cabine-pintura` },
  { id: "fxsq", name: "Flanges de sucção para Daikin", description: "Porta-filtro sob medida para FXSQ e FXMQ.", image: `${E}/fxsq/fxsq.jpeg`, href: `${E}/fxsq` },
];
