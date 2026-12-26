"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/equipamentos", label: "Equipamentos" },
  { href: "/filtros", label: "Filtros" },
  { href: "/aplicacoes", label: "Setores" },
  { href: "/projetos", label: "Projetos" },
  { href: "/ferramentas", label: "Calculadoras" },
  { href: "/blog", label: "Artigos" },
  { href: "/empresa", label: "Empresa" },
];

export function Navbar() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [aberto]);

  const ativo = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="nav-blur fixed inset-x-0 top-0 z-40">
      <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-0" aria-label="Principal">
        <Link href="/" onClick={() => setAberto(false)} aria-label="HD Industrial, página inicial" className="shrink-0">
          <Image src="/marca/logo-hd-industrial-texto-escuro.png" alt="HD Industrial" width={511} height={498} className="h-14 w-auto" priority />
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={ativo(l.href) ? "page" : undefined}
              className={`border-b-[3px] pb-1 pt-2 text-sm font-medium ${ativo(l.href) ? "border-cyan-500 text-slate-50" : "border-transparent text-slate-200 hover:text-cyan-300"}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link href="/contato" onClick={() => setAberto(false)} className="btn-primary whitespace-nowrap">
            Pedir orçamento
          </Link>
          <button
            type="button"
            onClick={() => setAberto((o) => !o)}
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={aberto}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 text-slate-100 lg:hidden"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden>
              <path d={aberto ? "M6 18L18 6M6 6l12 12" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
      </nav>

      {aberto && (
        <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-slate-800 bg-white px-5 pb-6 lg:hidden">
          {[...links, { href: "/consultoria", label: "Consultoria" }, { href: "/contato", label: "Contato" }].map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setAberto(false)} className={`block border-b border-slate-800 py-4 text-lg font-medium ${ativo(l.href) ? "text-cyan-300" : "text-slate-100"}`}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
