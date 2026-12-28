import { LEAD_EMAIL } from "@/lib/site";

export const metadata = {
  alternates: { canonical: "/privacidade" },
  title: "Privacidade | HD Industrial",
  description: "Quais dados o site da HD Industrial coleta, para que usa e como pedir para ver, corrigir ou apagar os seus.",
};

/** Texto aprovado pelo Helder em 26/12/2026. Se o site passar a usar Analytics ou anúncios, revisar "Cookies". */
const secoes = [
  { titulo: "Quem somos", texto: "Este site é da HD Industrial, fabricante de equipamentos de ar limpo em São Paulo, SP." },
  {
    titulo: "O que coletamos",
    texto:
      "No formulário: nome, empresa, e-mail, telefone e a mensagem que você escrever. Quando você clica no WhatsApp, registramos só o clique e a página. A conversa fica no WhatsApp.",
  },
  {
    titulo: "Para que usamos",
    texto: "Para responder seu pedido, fazer orçamento e dar atendimento técnico e comercial. Não vendemos seus dados.",
  },
  {
    titulo: "Onde ficam",
    texto:
      "Em serviços de hospedagem, banco de dados e mensagens que a HD usa para trabalhar, que podem ficar fora do Brasil. Só usam os dados para prestar esse serviço.",
  },
  {
    titulo: "Cookies",
    texto:
      "Não usamos cookies de propaganda nem de rastreamento. Se você liberar o checklist, seu navegador guarda essa informação para não pedir o formulário de novo.",
  },
  {
    titulo: "Por quanto tempo",
    texto: "Enquanto durar o atendimento ou a relação comercial, e pelo prazo que a lei exigir.",
  },
];

export default function PrivacidadePage() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-8 pb-24 pt-20 sm:pt-24">
      <h1 className="text-[2rem] font-semibold leading-tight tracking-tight text-slate-50 sm:text-4xl">Privacidade</h1>
      {secoes.map((s) => (
        <section key={s.titulo} className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-50">{s.titulo}</h2>
          <p className="leading-relaxed text-slate-300">{s.texto}</p>
        </section>
      ))}
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-slate-50">Seus direitos</h2>
        <p className="leading-relaxed text-slate-300">
          Você pode pedir para ver, corrigir ou apagar seus dados pelo e-mail{" "}
          <a href={`mailto:${LEAD_EMAIL}`} className="text-cyan-300 underline">
            {LEAD_EMAIL}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
