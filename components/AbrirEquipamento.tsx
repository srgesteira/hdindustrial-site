"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const QUADROS = 12;
const src = (i: number) => `/giro/abrir-ctsc/${String(i).padStart(2, "0")}.webp`;

const partes = [
  { nome: "Caixa", texto: "Chapa pintada em branco, com colarinho para o duto, olhais para pendurar e tomadas de pressão." },
  { nome: "Filtro HEPA H14", texto: "Fica preso num berço com aperto próprio. A troca é feita por baixo, de dentro da sala." },
  { nome: "Difusor", texto: "Alumínio, quatro vias. Sai com um parafuso central para dar acesso ao filtro." },
];

/** Caixa terminal que abre ao tocar na foto. Abre sozinha uma vez, quando aparece na tela. */
export function AbrirEquipamento() {
  const [q, setQ] = useState(0);
  const [aberta, setAberta] = useState(false);
  const caixa = useRef<HTMLButtonElement>(null);
  const atual = useRef(0);
  const relogio = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const tocou = useRef(false);

  const mover = useCallback((abrir: boolean) => {
    setAberta(abrir);
    clearInterval(relogio.current);
    const fim = abrir ? QUADROS - 1 : 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      atual.current = fim;
      setQ(fim);
      return;
    }
    relogio.current = setInterval(() => {
      if (atual.current === fim) return clearInterval(relogio.current);
      atual.current += abrir ? 1 : -1;
      setQ(atual.current);
    }, 80);
  }, []);

  useEffect(() => {
    const el = caixa.current;
    if (!el) return;
    let prontas: Promise<unknown> | undefined;
    const carregar = () =>
      (prontas ??= Promise.all(
        Array.from({ length: QUADROS }, (_, i) => {
          const im = new Image();
          im.src = src(i);
          return im.decode().catch(() => undefined);
        }),
      ));
    const perto = new IntersectionObserver(([e]) => e.isIntersecting && (perto.disconnect(), carregar()), { rootMargin: "300px" });
    const naTela = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        naTela.disconnect();
        carregar().then(() => !tocou.current && mover(true));
      },
      { threshold: 0.6 },
    );
    perto.observe(el);
    naTela.observe(el);
    return () => {
      perto.disconnect();
      naTela.disconnect();
      clearInterval(relogio.current);
    };
  }, [mover]);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      <button
        ref={caixa}
        type="button"
        aria-pressed={aberta}
        aria-label={aberta ? "Fechar a caixa terminal" : "Abrir a caixa terminal"}
        onClick={() => {
          tocou.current = true;
          mover(!aberta);
        }}
        className="relative block w-full overflow-hidden rounded-2xl"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src(q)} alt="Caixa terminal HEPA da HD: caixa, filtro H14 e difusor" width={900} height={1000} loading="lazy" className="block aspect-[9/10] w-full object-cover sm:aspect-[5/4] lg:aspect-[9/9]" />
        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-estudio-fundo/90 px-4 py-2.5 text-sm font-semibold text-white">
          {aberta ? "Toque para fechar" : "Toque para abrir"}
        </span>
      </button>
      <div>
        <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">Veja a caixa terminal por dentro</h2>
        <p className="mt-3 max-w-md text-base text-slate-300">
          É por ela que o ar limpo entra na sala. O filtro é trocado por baixo, sem mexer no forro.
        </p>
        <dl className="mt-6 border-t border-slate-700">
          {partes.map((p) => (
            <div key={p.nome} className="border-b border-slate-700 py-4">
              <dt className="font-semibold text-slate-50">{p.nome}</dt>
              <dd className="mt-1 text-sm text-slate-300">{p.texto}</dd>
            </div>
          ))}
        </dl>
        <Link href="/equipamentos/caixas-terminais/ctsc" className="btn-primary mt-7">
          Ver a caixa terminal
        </Link>
      </div>
    </div>
  );
}
