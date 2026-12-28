/**
 * Bloco extra da família Cabine de Pintura: como funciona a filtragem e
 * perguntas frequentes (com dados estruturados FAQ). Usado em /equipamentos/cabine-pintura.
 * Só usa informações que já estão no site (descrição da família e modelo PEM).
 */
import Link from "next/link";

const estagios = [
  "Separação inercial: retém as partículas maiores de tinta logo na entrada do ar.",
  "Mantas de retenção: seguram o overspray (névoa de tinta que não aderiu à peça).",
  "Módulos de carvão ativado: retêm os compostos orgânicos voláteis (VOC) dos solventes.",
];

const faq = [
  {
    q: "O que é uma cabine de pintura industrial?",
    a: "É um sistema de exaustão e filtragem que dirige o fluxo de ar sobre a área de pintura e captura as partículas e os vapores gerados no processo, protegendo operadores, equipamentos e o meio ambiente.",
  },
  {
    q: "Quais filtros a cabine de pintura HD usa?",
    a: "Múltiplos estágios: separação inercial, mantas de retenção de overspray e módulos de carvão ativado para os compostos orgânicos voláteis. A combinação é definida conforme a tinta e o processo.",
  },
  {
    q: "Para que serve o carvão ativado na cabine de pintura?",
    a: "Para reter os compostos orgânicos voláteis (VOC) dos solventes, que os filtros de partículas não seguram. Isso ajuda a manter o ambiente de trabalho seguro e em conformidade com as normas ambientais.",
  },
  {
    q: "A cabine de pintura é feita sob medida?",
    a: "Sim. A Cabine de Pintura PEM tem estrutura modular e o projeto é ajustado às dimensões da peça e ao processo, para indústria metalúrgica, automotiva e linhas de pintura de componentes industriais.",
  },
];

export function CabinePinturaExtra() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <div className="space-y-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-[13px] text-slate-200 sm:p-6">
        <h2 className="text-sm font-semibold text-slate-50 sm:text-base">Como funciona a filtragem da cabine de pintura industrial</h2>
        <p className="leading-relaxed">
          O ar é dirigido sobre a área de pintura e exaurido através de estágios de filtragem em sequência,
          cada um retendo um tipo de contaminante:
        </p>
        <ul className="list-disc space-y-1 pl-5 leading-relaxed">
          {estagios.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <p className="leading-relaxed">
          O resultado é melhor acabamento de pintura e um ambiente de trabalho mais seguro. O filtro G4 também
          aparece como pré-filtro em cabines de pintura — veja{" "}
          <Link href="/blog/filtro-g4-o-que-e-iso-coarse-quando-trocar" className="text-cyan-300 underline hover:text-cyan-200">
            o que é o filtro G4 e quando trocar
          </Link>{" "}
          e o{" "}
          <Link href="/filtros/filtro-g4-plano" className="text-cyan-300 underline hover:text-cyan-200">
            filtro G4 plano HD
          </Link>
          .
        </p>
      </section>
      <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-[13px] text-slate-200 sm:p-6">
        <h2 className="text-sm font-semibold text-slate-50 sm:text-base">Perguntas frequentes sobre cabine de pintura</h2>
        <div className="space-y-3">
          {faq.map((f) => (
            <div key={f.q}>
              <h3 className="text-[13px] font-semibold text-slate-50 sm:text-sm">{f.q}</h3>
              <p className="leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
