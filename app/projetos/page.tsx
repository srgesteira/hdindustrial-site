import Link from "next/link";
import { HubLinks } from "@/components/HubLinks";
import { LeadCapture } from "@/components/LeadCapture";

export const metadata = {
  alternates: { canonical: "/projetos" },
  title: "Projetos HVAC Industriais | Salas Limpas, Ventilação e Exaustão",
  description:
    "Projeto de ar para salas limpas e indústrias: balanço de ar, cascata de pressão, filtragem, exaustão e especificação dos equipamentos. Engenharia HD Industrial, São Paulo.",
};

const tipos = [
  {
    titulo: "Salas limpas e laboratórios",
    texto: "Trocas de ar, diferencial de pressão e filtragem para a classe que o processo exige, conforme a ISO 14644.",
  },
  {
    titulo: "Ventilação industrial",
    texto: "Renovação de ar, conforto térmico e controle de contaminantes em áreas de produção.",
  },
  {
    titulo: "Exaustão de processo",
    texto: "Captação de vapores, pó e partículas no ponto em que são gerados, com filtragem antes da descarga.",
  },
  {
    titulo: "Cabine de pintura",
    texto: "Captação de névoa de tinta e vapores, com o ar filtrado na entrada e na saída.",
  },
  {
    titulo: "Reforma e ampliação",
    texto: "Avaliação do sistema que já existe, para trocar só o que precisa e parar a fábrica o mínimo possível.",
  },
  {
    titulo: "Estudo de viabilidade",
    texto: "Comparação de soluções e de consumo antes de investir.",
  },
];

const etapas = [
  { titulo: "Levantamento", texto: "Processo, requisitos da norma e espaço disponível no local." },
  { titulo: "Cálculo", texto: "Carga térmica, vazão, trocas de ar e perda de carga." },
  { titulo: "Projeto", texto: "Desenhos, memorial descritivo e lista de equipamentos." },
  { titulo: "Implantação", texto: "Acompanhamento de montagem, partida, testes e entrega." },
];

const entregas = [
  {
    titulo: "Balanço de ar e cascata de pressão",
    texto: "Insuflamento, retorno e exaustão por sala, já contando o ar que escapa pelas frestas das portas.",
  },
  {
    titulo: "Filtragem por estágio",
    texto: "Classe de cada filtro, tipo de vedação e pontos de teste, para a sala passar no ensaio de integridade e na contagem de partículas.",
  },
  {
    titulo: "Especificação dos equipamentos",
    texto: "UTA, fan filter, caixa terminal, fluxo laminar e caixas de filtragem com ficha técnica e desenho, na medida do local.",
  },
];

const h2 = "text-2xl font-semibold text-slate-50 sm:text-3xl";

export default function ProjetosPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-14 pb-20 pt-20 sm:gap-20 sm:pt-24">
      <section className="space-y-5">
        <h1 className="text-[2rem] font-semibold leading-tight tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
          Projetos HVAC para indústria e salas limpas
        </h1>
        <p className="max-w-2xl leading-relaxed text-slate-300">
          A HD projeta o sistema de ar e também fabrica os equipamentos. Quem calcula a vazão é quem desenha a caixa, então
          o que está no projeto cabe no local e funciona.
        </p>
        <a href="#orcamento" className="btn-primary">
          Falar sobre um projeto
        </a>
      </section>

      <section className="space-y-6">
        <h2 className={h2}>O que projetamos</h2>
        <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {tipos.map((t) => (
            <div key={t.titulo} className="border-t border-slate-700 pt-4">
              <h3 className="font-semibold text-slate-50">{t.titulo}</h3>
              <p className="mt-1.5 leading-relaxed text-slate-300">{t.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className={h2}>Como o projeto anda</h2>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {etapas.map((e, i) => (
            <li key={e.titulo} className="flex gap-3">
              <span className="text-2xl font-semibold leading-none text-cyan-300">{i + 1}</span>
              <div>
                <h3 className="font-semibold text-slate-50">{e.titulo}</h3>
                <p className="mt-1 leading-relaxed text-slate-300">{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-6">
        <h2 className={h2}>O que você recebe</h2>
        <div className="grid gap-x-10 gap-y-7 lg:grid-cols-3">
          {entregas.map((e) => (
            <div key={e.titulo} className="border-t border-slate-700 pt-4">
              <h3 className="font-semibold text-slate-50">{e.titulo}</h3>
              <p className="mt-1.5 leading-relaxed text-slate-300">{e.texto}</p>
            </div>
          ))}
        </div>
        <p className="text-slate-300">
          Quer conferir números antes? Use as{" "}
          <Link href="/ferramentas" className="font-semibold text-cyan-300 underline">
            calculadoras gratuitas
          </Link>
          .
        </p>
      </section>

      <HubLinks titulo="Equipamentos, setores e materiais técnicos" />

      <LeadCapture
        origem="Página de projetos"
        titulo="Conte o seu projeto"
        subtitulo="Diga o tipo de ambiente, a área e o problema que precisa resolver. A engenharia responde em até 1 dia útil."
      />
    </div>
  );
}
