/**
 * Bloco extra da família Fluxo Laminar: link para o lançamento FLV 4P (bancada de fluxo laminar vertical).
 * Usado na página da família /equipamentos/fluxo-laminar. Texto = frases aprovadas da página da FLV 4P.
 */
import Link from "next/link";

export function FluxoLaminarFlvExtra() {
  return (
    <section className="space-y-3 rounded-3xl border border-cyan-500/30 bg-slate-950/80 p-5 text-[13px] text-slate-200 sm:p-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300/80">Lançamento HD Industrial</p>
      <h2 className="text-sm font-semibold text-slate-50 sm:text-base">Bancada de Fluxo Laminar Vertical HD — FLV 4P</h2>
      <p className="leading-relaxed">
        Área de trabalho ISO Classe 5 para manipulação estéril, cultura de células, preparo de meios, PCR e
        montagem de precisão.
      </p>
      <Link href="/equipamentos/flv-4p" className="inline-flex text-cyan-300 underline hover:text-cyan-200">
        Conheça a FLV 4P
      </Link>
    </section>
  );
}
