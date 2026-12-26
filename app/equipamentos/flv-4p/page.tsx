/**
 * Lançamento "Bancada de Fluxo Laminar Vertical HD — FLV 4P" (página fixa, server component).
 * Fica em /equipamentos/flv-4p (a pasta fixa tem prioridade sobre [familia]).
 * Texto aprovado pelo Helder (13/12/2026): não alterar sem OK. Sem preço e sem prazo.
 * Não usar "testada", "certificada" nem "conforme NBR 15767" antes dos ensaios do protótipo.
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_URL, absoluteUrl, whatsappLink } from "@/lib/site";

const URL_PATH = "/equipamentos/flv-4p";
const DIR = "/equipamentos/flv-4p";
const IMG = `${DIR}/flv-4p-hd-real.webp`;

const TITLE = "Capela de Fluxo Laminar Vertical ISO 5 — Bancada FLV 4P | HD Industrial";
/** Frase aprovada (texto visível da página — não alterar sem OK). */
const DESCRIPTION =
  "Área de trabalho ISO Classe 5 para manipulação estéril, cultura de células, preparo de meios, PCR e montagem de precisão.";
/** Meta description para o Google (OK do Helder 13/12): cita capela/cabine de fluxo laminar e ISO 5. */
const META_DESCRIPTION =
  "Capela (cabine) de fluxo laminar vertical HD FLV 4P: área de trabalho ISO Classe 5 para manipulação estéril, cultura de células, preparo de meios, PCR e montagem de precisão.";

export const metadata: Metadata = {
  title: TITLE,
  description: META_DESCRIPTION,
  keywords: [
    "bancada de fluxo laminar vertical",
    "fluxo laminar vertical",
    "capela de fluxo laminar",
    "fluxo laminar ISO 5",
    "bancada fluxo laminar HEPA H14",
    "fluxo laminar 4 pés",
    "cabine de fluxo laminar",
    "capela de fluxo laminar vertical",
  ],
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: TITLE,
    description: META_DESCRIPTION,
    locale: "pt_BR",
    images: [{ url: IMG, width: 1280, height: 1600, alt: "Bancada de fluxo laminar vertical HD FLV 4P" }],
  },
};

const diferenciais = [
  "Controle automático de vazão: a IHM mede o fluxo e ajusta o ventilador EC sozinha, mantendo 0,45 m/s mesmo com o filtro sujando. Alarme de filtro saturado e de vazão baixa.",
  "Recirculação parcial pelo fundo: sem redemoinho no canto traseiro e menos ar soprado no operador.",
  "Silenciosa: projetada para até 55 dB(A), com ventilador EC de baixa rotação montado sobre coxins.",
  "Fluxo validado em simulação computacional (CFD): uniformidade dentro de ±20% em toda a área de trabalho.",
  "Manutenção simples: HEPA H14 trocado por baixo, pela área de trabalho; pré-filtros G4 laterais sem ferramenta.",
  "Guilhotina em vidro temperado com contrapeso: para em qualquer posição. UV-C com intertravamento: só liga com o vidro fechado. Horímetro e aviso de troca da lâmpada.",
  "Mesa e assoalho em inox AISI 304; corpo em aço galvanizado com pintura epóxi a pó.",
];

const dados = [
  "Área de trabalho: 1245 × 610 × 610 mm",
  "Dimensões externas: 1440 × 835 × 2250 mm (base desmontável — passa em porta comum)",
  "Filtragem: pré-filtro G4 + HEPA H14 (EN 1822)",
  "Velocidade do ar: 0,45 m/s",
  "Alimentação: 220 V monofásico",
  "Iluminação LED, tomada interna, preparação para gás/vácuo",
];

const galeria = [
  { src: `${DIR}/flv-4p-hd-real-uv-c.webp`, w: 1280, h: 1600, alt: "FLV 4P de frente, com o vidro fechado e a lâmpada UV-C acesa na área de trabalho" },
  { src: `${DIR}/flv-4p-hd-real-ihm.webp`, w: 1600, h: 1280, alt: "Testeira da FLV 4P com o logo HD Industrial e a IHM de controle de vazão" },
  { src: `${DIR}/flv-4p-hd-real-troca-hepa.webp`, w: 1600, h: 1280, alt: "Troca do filtro HEPA H14 por baixo, pela área de trabalho: filtro meio abaixado" },
  { src: `${DIR}/flv-4p-hd-real-troca-g4.webp`, w: 1600, h: 1280, alt: "Pré-filtro G4 lateral saindo pela lateral da FLV 4P, sem ferramenta" },
  { src: `${DIR}/flv-4p-caminho-do-ar.webp`, w: 1600, h: 1200, alt: "Corte da FLV 4P com o caminho do ar: entrada lateral pelos G4, descida pelo HEPA e retorno pelo fundo" },
  { src: `${DIR}/flv-4p-cfd.webp`, w: 1600, h: 1280, alt: "Simulação CFD: mapa da velocidade do ar 150 mm abaixo do HEPA, em m/s" },
];

export default function Flv4pPage() {
  const wa = whatsappLink("Olá! Vim pelo site e quero um orçamento da Bancada de Fluxo Laminar Vertical FLV 4P.");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Bancada de Fluxo Laminar Vertical HD — FLV 4P",
      description: DESCRIPTION,
      image: [absoluteUrl(IMG), ...galeria.map((g) => absoluteUrl(g.src))],
      sku: "HD-FLV-4P",
      category: "Fluxo laminar",
      brand: { "@type": "Brand", name: "HD Industrial" },
      manufacturer: { "@type": "Organization", name: "HD Industrial", url: SITE_URL },
      material: "Mesa e assoalho em inox AISI 304; corpo em aço galvanizado com pintura epóxi a pó",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Equipamentos", item: absoluteUrl("/equipamentos") },
        { "@type": "ListItem", position: 3, name: "FLV 4P", item: absoluteUrl(URL_PATH) },
      ],
    },
  ];

  const card = "space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-[13px] text-slate-200 sm:p-6";
  const bullet = (i: string) => (
    <li key={i} className="flex gap-2">
      <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
      <span>{i}</span>
    </li>
  );

  return (
    <div
      className="fixed inset-0 overflow-x-hidden overflow-y-auto overscroll-contain px-4 sm:px-8 lg:px-20 xl:px-32"
      style={{ WebkitOverflowScrolling: "touch", touchAction: "pan-y" }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 py-6 pt-20 sm:gap-8 sm:py-10 sm:pt-24">
        <header className="space-y-3 sm:space-y-4">
          <nav className="inline-flex flex-wrap items-center gap-1 rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300 sm:px-4 sm:tracking-[0.22em]">
            <Link href="/" className="hover:text-cyan-200">Home</Link>
            <span>/</span>
            <Link href="/equipamentos" className="hover:text-cyan-200">Equipamentos</Link>
            <span>/</span>
            <span className="text-cyan-300">FLV 4P</span>
          </nav>
        </header>

        <section className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/80 sm:rounded-3xl">
          <div className="flex flex-col gap-4 p-3 sm:flex-row sm:items-start sm:gap-6 sm:p-6">
            <div className="w-full sm:w-1/2">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-white sm:rounded-2xl">
                <Image
                  src={IMG}
                  alt="Bancada de fluxo laminar vertical HD FLV 4P em vista 3/4, com o vidro meio aberto e a mesa em inox"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300/80">Lançamento HD Industrial</p>
              <h1 className="text-[1.15rem] font-semibold leading-tight tracking-tight text-slate-50 sm:text-xl md:text-2xl lg:text-[1.9rem]">
                BANCADA DE FLUXO LAMINAR VERTICAL HD — FLV 4P
              </h1>
              <p className="text-[13px] leading-relaxed text-slate-200 sm:text-sm">{DESCRIPTION}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex min-h-[44px] items-center px-6 py-2.5 text-sm">
                  Solicite orçamento
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className={card}>
          <h2 className="text-sm font-semibold text-slate-50 sm:text-base">Diferenciais</h2>
          <ul className="space-y-2 text-slate-300">{diferenciais.map(bullet)}</ul>
        </section>

        <section className={card}>
          <h2 className="text-sm font-semibold text-slate-50 sm:text-base">Dados técnicos</h2>
          <ul className="space-y-2 text-slate-300">{dados.map(bullet)}</ul>
          <p className="pt-1 text-[13px] text-slate-200">Também disponível nas larguras de 3, 5 e 6 pés e em versão inox total.</p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galeria.map((g) => (
            <a
              key={g.src}
              href={g.src}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[5/4] overflow-hidden rounded-2xl border border-slate-800/80 bg-white"
            >
              <Image src={g.src} alt={g.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain" />
            </a>
          ))}
        </section>

        <section className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-cyan-500/30 bg-slate-950/90 p-5 sm:flex-row sm:items-center sm:p-6">
          <p className="max-w-xl text-sm font-medium text-slate-100">BANCADA DE FLUXO LAMINAR VERTICAL HD — FLV 4P</p>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-2.5 text-[12px]">
            Solicite orçamento
          </a>
        </section>
      </div>
    </div>
  );
}
