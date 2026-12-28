/**
 * Bloco extra da família Fan Filter Unit (FFU): o que é, o que a FFU HD tem e
 * perguntas frequentes (com dados estruturados FAQ). Usado na página /equipamentos/fan-filter-unit.
 * Só usa informações que já estão no site (modelo UVF e especificação técnica de FFU).
 */
import Link from "next/link";

const itens = [
  "Ventilador eletrônico de alta eficiência e filtro HEPA integrados em um único módulo.",
  "Instalação em forro técnico modular ou estrutura metálica; pode atuar como caixa terminal de insuflação.",
  "Vedação do filtro em gel ou em borracha, conforme o padrão do sistema de filtragem.",
  "Tomada de pressão diferencial para acompanhar a perda de carga do filtro.",
  "Pontos para leitura de concentração de aerossol, para o teste de integridade do filtro instalado.",
  "Construção em aço galvanizado com pintura epóxi branca, aço inox ou alumínio.",
  "Lâmpada de iluminação integrada como opcional.",
];

const faq = [
  {
    q: "O que é uma Fan Filter Unit (FFU)?",
    a: "É uma unidade modular que junta ventilador e filtro HEPA em um só equipamento. Instalada no forro da sala limpa, ela insufla ar filtrado direto no ambiente, sem precisar de caixa terminal separada no ponto atendido.",
  },
  {
    q: "FFU é o mesmo que ventilador com filtro HEPA?",
    a: "Sim. Fan Filter Unit (FFU) é o nome técnico do ventilador com filtro HEPA montado em um só módulo: o ventilador força o ar pelo filtro e a descarga sai direto no ambiente. Na HD, a FFU é o modelo UVF.",
  },
  {
    q: "Qual a diferença entre FFU e caixa terminal HEPA?",
    a: "A caixa terminal HEPA recebe o ar já movimentado pela UTA através do duto e só faz a filtragem final. A FFU tem ventilador próprio e insufla o ar pelo filtro HEPA direto no ambiente, com controle da vazão em cada unidade. Ela também pode atuar como caixa terminal de insuflação.",
  },
  {
    q: "Onde a FFU é usada?",
    a: "Em salas limpas e áreas classificadas que precisam de insuflação de ar filtrado, tanto em regime de fluxo unidirecional quanto não unidirecional.",
  },
  {
    q: "A vazão se mantém quando o filtro vai sujando?",
    a: "O ventilador eletrônico de alta eficiência mantém o fluxo de ar estável mesmo com a saturação progressiva do filtro. A tomada de pressão diferencial mostra quando o filtro está chegando ao fim da vida útil.",
  },
  {
    q: "Dá para fazer o teste de integridade do HEPA com a FFU instalada?",
    a: "Sim. A unidade tem pontos para leitura de concentração de aerossol, para o ensaio de integridade (vazamento) do filtro instalado.",
  },
  {
    q: "A FFU HD é feita sob medida?",
    a: "Sim. Dimensão, vazão, classe do filtro, tipo de vedação e material são definidos a partir do projeto. Veja a especificação técnica de FFU para memorial descritivo ou calcule quantas unidades sua sala precisa.",
  },
];

export function FanFilterUnitExtra() {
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
        <h2 className="text-sm font-semibold text-slate-50 sm:text-base">Como funciona a Fan Filter Unit</h2>
        <p className="leading-relaxed">
          A FFU fica no forro técnico da sala limpa. O ventilador força o ar através do filtro HEPA, e a
          descarga sai direto pelo conjunto filtrante, com distribuição uniforme do fluxo no ambiente.
          Cada unidade faz a própria insuflação, com controle preciso da vazão.
        </p>
        <h3 className="pt-2 text-[13px] font-semibold text-slate-50 sm:text-sm">O que a FFU HD tem</h3>
        <ul className="list-disc space-y-1 pl-5 leading-relaxed">
          {itens.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <p className="leading-relaxed">
          Para memorial descritivo, use a{" "}
          <Link href="/especificacoes/fan-filter-unit-ffu" className="text-cyan-300 underline hover:text-cyan-200">
            especificação técnica de Fan Filter Unit
          </Link>
          . Para saber quantas unidades a sala precisa, use a{" "}
          <Link href="/ferramentas/quantidade-de-ffu" className="text-cyan-300 underline hover:text-cyan-200">
            calculadora de quantidade de FFU
          </Link>
          . Insuflação por duto? Veja as{" "}
          <Link href="/equipamentos/caixas-terminais" className="text-cyan-300 underline hover:text-cyan-200">
            caixas terminais HEPA
          </Link>
          .
        </p>
      </section>
      <section className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-[13px] text-slate-200 sm:p-6">
        <h2 className="text-sm font-semibold text-slate-50 sm:text-base">Perguntas frequentes sobre Fan Filter Unit</h2>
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
