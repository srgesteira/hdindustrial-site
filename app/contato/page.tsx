import { whatsappLink } from "@/lib/site";
import { LeadCapture } from "@/components/LeadCapture";

export const metadata = {
  alternates: { canonical: "/contato" },
  title: "Contato | HD Industrial",
  description:
    "Fale com nossa engenharia para orçamentos de equipamentos HVAC, projetos de salas limpas e consultoria industrial.",
};

export default function ContatoPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 pb-16 pt-28 sm:gap-8 sm:pt-24 md:gap-10">
      <header className="space-y-2 sm:space-y-3">
        <h1 className="text-[2rem] font-semibold leading-tight tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
          Fale com a HD
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          Mande uma mensagem pelo formulário ou chame no WhatsApp. Quem responde é a engenharia.</p>
      </header>

      <section className="grid grid-cols-1 gap-4 items-start md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-6 [&>#orcamento]:mt-0">
        {/* Blocos de contato direto */}
        <div className="space-y-3 rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5 text-sm text-slate-300 sm:p-5 sm:space-y-4">
          <h2 className="text-base font-semibold text-slate-50 sm:text-lg">
            Canais diretos
          </h2>
          <div className="space-y-3 text-xs text-slate-300">
            <div>
              <p className="font-semibold text-slate-100">WhatsApp</p>
              <p className="mt-1 text-cyan-300">+55 11 98879-5861</p>
            </div>
            <div>
              <p className="font-semibold text-slate-100">E-mails</p>
              <ul className="mt-1 space-y-1 text-slate-300">
                <li><a href="mailto:contato@hdindustrial.ind.br">contato@hdindustrial.ind.br</a></li>
                <li><a href="mailto:engenharia@hdindustrial.ind.br">engenharia@hdindustrial.ind.br</a></li>
                <li><a href="mailto:helder@hdindustrial.ind.br">helder@hdindustrial.ind.br</a></li>
                <li><a href="mailto:gabriel@hdindustrial.ind.br">gabriel@hdindustrial.ind.br</a></li>
              </ul>
            </div>
          </div>
          <a
            href={whatsappLink("Olá! Vim pelo site da HD Industrial e gostaria de falar com a engenharia.")}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-2.5 text-xs font-semibold text-slate-950  ring-1 ring-emerald-300/80 transition hover:bg-emerald-400 sm:text-sm"
          >
            Falar com especialista no WhatsApp
          </a>
        </div>

        {/* Formulário — agora envia de verdade (e-mail + WhatsApp). Antes não enviava para lugar nenhum. */}
        <LeadCapture
          origem="Página de contato"
          titulo="Envie uma mensagem"
          subtitulo="Conte o que você precisa. Retornamos pelo canal informado em até 1 dia útil."
        />
      </section>
    </div>
  );
}

