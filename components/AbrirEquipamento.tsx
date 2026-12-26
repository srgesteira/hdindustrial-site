"use client";

import { useEffect, useRef, useState } from "react";

const QUADROS = 12;
const src = (i: number) => `/giro/abrir-ctsc/${String(i).padStart(2, "0")}.webp`;

const partes = [
  { nome: "Caixa", texto: "Chapa pintada em branco, com colarinho para o duto, olhais para pendurar e tomadas de pressão." },
  { nome: "Filtro HEPA H14", texto: "Fica preso num berço com aperto próprio. A troca é feita por baixo, de dentro da sala." },
  { nome: "Difusor", texto: "Alumínio, quatro vias. Sai com um parafuso central para dar acesso ao filtro." },
];

/** Controle que abre a caixa terminal e mostra o que tem dentro. */
export function AbrirEquipamento() {
  const [q, setQ] = useState(0);
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = caixa.current;
    if (!el) return;
    const ob = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        ob.disconnect();
        for (let i = 0; i < QUADROS; i++) new Image().src = src(i);
      },
      { rootMargin: "300px" },
    );
    ob.observe(el);
    return () => ob.disconnect();
  }, []);

  const aberto = q / (QUADROS - 1);

  return (
    <div ref={caixa} className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      <div className="overflow-hidden rounded-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src(q)} alt="Caixa terminal HEPA da HD abrindo: caixa, filtro H14 e difusor" width={900} height={1000} loading="lazy" className="block aspect-[9/10] w-full object-cover sm:aspect-[5/4] lg:aspect-[9/9]" />
      </div>
      <div>
        <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">Abra a caixa terminal</h2>
        <p className="mt-3 max-w-md text-base text-slate-300">
          É por ela que o ar limpo entra na sala. Arraste o controle e veja como o filtro é trocado sem mexer no forro.
        </p>
        <label className="mt-7 block">
          <span className="flex justify-between text-sm font-medium text-slate-200">
            <span>Fechada</span>
            <span>Aberta</span>
          </span>
          <input
            type="range"
            min={0}
            max={QUADROS - 1}
            value={q}
            onChange={(e) => setQ(Number(e.target.value))}
            aria-label="Abrir a caixa terminal"
            className="mt-2 h-10 w-full cursor-pointer accent-cyan-400"
          />
        </label>
        <dl className="mt-6 border-t border-slate-700">
          {partes.map((p, i) => (
            <div key={p.nome} className={`border-b border-slate-700 py-4 transition-opacity duration-300 ${i === 0 || aberto > 0.25 * i ? "opacity-100" : "opacity-60"}`}>
              <dt className="font-semibold text-slate-50">{p.nome}</dt>
              <dd className="mt-1 text-sm text-slate-300">{p.texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
