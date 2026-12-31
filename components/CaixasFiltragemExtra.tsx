/**
 * Bloco extra da família Caixas de Filtragem entre Dutos: como escolher, com links
 * para o artigo do blog, a caixa gaveta CFG e o filtro G4.
 * Usado na página da família /equipamentos/caixas-filtragem.
 */
import Link from "next/link";

export function CaixasFiltragemExtra() {
  return (
    <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-sm text-slate-200 sm:p-6">
      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">Como escolher a caixa de filtragem para duto</h2>
      <p className="leading-relaxed">
        A caixa de filtragem (ou caixa porta-filtro) coloca um ou mais estágios de filtro no meio da
        rede de dutos. A CFD tem acesso lateral aos filtros e a CFV, acesso vertical — escolha pelo
        espaço livre em volta do duto. Para o orçamento, informe a medida do duto, a vazão, as classes
        de filtragem, o material e o tipo de acesso para troca.
      </p>
      <p className="leading-relaxed">
        Para dutos circulares de Ø100 a Ø400 mm, veja também a{" "}
        <Link href="/equipamentos/caixa-gaveta" className="text-cyan-300 hover:text-cyan-200 underline">
          caixa gaveta porta-filtro CFG
        </Link>
        , com filtros G4, M5 ou HEPA H14 trocados pela lateral. O guia completo está no artigo{" "}
        <Link
          href="/blog/caixa-de-filtragem-para-duto-tipos-como-escolher"
          className="text-cyan-300 hover:text-cyan-200 underline"
        >
          caixa de filtragem para duto: tipos e como escolher
        </Link>
        . Para o pré-filtro, use o{" "}
        <Link href="/filtros/filtro-g4-plano" className="text-cyan-300 hover:text-cyan-200 underline">
          filtro G4 plano
        </Link>
        , 100% sem metal.
      </p>
    </section>
  );
}
