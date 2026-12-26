import Image from "next/image";
import Link from "next/link";
import { FAMILIAS_SEO } from "@/data/equipment-seo";
import { LEAD_EMAIL, SOCIAL_LINKS, whatsappLink } from "@/lib/site";

const colunas = [
  {
    titulo: "Serviços e apoio",
    links: [
      { href: "/projetos", label: "Projetos HVAC" },
      { href: "/consultoria", label: "Consultoria" },
      { href: "/filtros", label: "Filtros de ar" },
      { href: "/ferramentas", label: "Calculadoras" },
      { href: "/especificacoes", label: "Especificações para memorial" },
      { href: "/materiais/checklist-qualificacao-sala-limpa", label: "Checklist de qualificação" },
      { href: "/blog", label: "Artigos" },
      { href: "/empresa", label: "Quem somos" },
      { href: "/privacidade", label: "Privacidade" },
    ],
  },
];

export function Rodape() {
  const link = "text-white/80 hover:text-white";
  return (
    <footer className="bg-estudio-fundo px-5 pb-24 pt-14 text-sm text-white/80 sm:px-8 sm:pb-12 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image src="/marca/logo-hd-industrial-texto-branco.png" alt="HD Industrial" width={511} height={498} className="h-20 w-auto" />
          <p className="mt-4 max-w-xs">Equipamentos de ar limpo sob medida. São Paulo, SP.</p>
          <ul className="mt-4 space-y-1.5">
            <li>
              <a className={link} href={whatsappLink("Olá! Vim pelo site da HD e gostaria de falar com a engenharia.")} target="_blank" rel="noreferrer">
                WhatsApp (11) 98879-5861
              </a>
            </li>
            <li>
              <a className={link} href={`mailto:${LEAD_EMAIL}`}>
                {LEAD_EMAIL}
              </a>
            </li>
            {SOCIAL_LINKS.map((s) => (
              <li key={s.url}>
                <a className={link} href={s.url} target="_blank" rel="noreferrer">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Equipamentos</p>
          <ul className="mt-3 space-y-1.5">
            {FAMILIAS_SEO.map((f) => (
              <li key={f.slug}>
                <Link className={link} href={`/equipamentos/${f.slug}`}>
                  {f.nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {colunas.map((c) => (
          <div key={c.titulo}>
            <p className="font-semibold text-white">{c.titulo}</p>
            <ul className="mt-3 space-y-1.5">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link className={link} href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
