"use client";

import Link from "next/link";
import { useState } from "react";
import { Giro360 } from "@/components/Giro360";
import { GIROS_PRONTOS } from "@/lib/giros";

const itens = [
  { pasta: "bibo", nome: "BIBO", alt: "BIBO convencional da HD", href: "/equipamentos/bibo/bibo-c" },
  { pasta: "flv", nome: "Bancada FLV 4P", alt: "Bancada de fluxo laminar FLV 4P", href: "/equipamentos/flv-4p" },
  { pasta: "ctsc", nome: "Caixa terminal", alt: "Caixa terminal HEPA CTSC", href: "/equipamentos/caixas-terminais/ctsc" },
  { pasta: "ffu", nome: "Fan filter", alt: "Fan filter UVF", href: "/equipamentos/fan-filter-unit/uvf" },
  { pasta: "cve1e", nome: "CVE1E", alt: "Caixa de ventilação CVE1E", href: "/equipamentos/ventilacao-exaustao-compacta/cve1e" },
].filter((x) => GIROS_PRONTOS.includes(x.pasta));

export function HeroEquipamentos() {
  const [i, setI] = useState(0);
  const it = itens[i];
  return (
    <div className="min-w-0">
      <Giro360 key={it.pasta} pasta={it.pasta} alt={it.alt} href={it.href} apresentar className="mascara-estudio mx-auto aspect-square w-full max-w-[640px]" />
      <div className="mt-1 flex gap-x-5 gap-y-1 overflow-x-auto whitespace-nowrap pb-1 lg:justify-center" role="group" aria-label="Escolha o equipamento">
        {itens.map((x, n) => (
          <button
            key={x.pasta}
            type="button"
            aria-pressed={n === i}
            onClick={() => setI(n)}
            className={`min-h-[44px] border-b-[3px] text-sm font-medium transition-colors ${n === i ? "border-cyan-500 text-white" : "border-transparent text-white/75 hover:text-white"}`}
          >
            {x.nome}
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm lg:text-center">
        <Link href={it.href} className="inline-flex min-h-[44px] items-center font-semibold text-white underline underline-offset-4 hover:text-white">
          Ver {it.nome}
        </Link>
      </p>
    </div>
  );
}
