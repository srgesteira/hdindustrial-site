"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  /** pasta em /giro com os quadros 00.webp, 01.webp… */
  pasta: string;
  quadros?: number;
  alt: string;
  className?: string;
  /** carrega e dá uma volta curta sozinho, para mostrar que gira */
  apresentar?: boolean;
  /** toque sem arrastar abre esta página; sem href, o toque gira um quarto de volta */
  href?: string;
};

const src = (pasta: string, i: number) => `/giro/${pasta}/${String(i).padStart(2, "0")}.webp`;

/** Equipamento em 360°: arrastar com o dedo ou o mouse, ou usar as setas do teclado. */
export function Giro360({ pasta, quadros = 36, alt, className = "", apresentar = false, href }: Props) {
  const router = useRouter();
  const caixa = useRef<HTMLDivElement>(null);
  const imagens = useRef<HTMLImageElement[]>([]);
  const [quadro, setQuadro] = useState(0);
  const [pronto, setPronto] = useState(false);
  const [usou, setUsou] = useState(false);
  const arraste = useRef<{ x: number; q: number; moveu: boolean } | null>(null);
  const pedido = useRef(false);

  const carregar = useCallback(() => {
    if (pedido.current) return;
    pedido.current = true;
    let faltam = quadros;
    imagens.current = Array.from({ length: quadros }, (_, i) => {
      const im = new Image();
      im.onload = im.onerror = () => {
        faltam -= 1;
        if (faltam === 0) setPronto(true);
      };
      im.src = src(pasta, i);
      return im;
    });
  }, [pasta, quadros]);

  // só baixa os quadros quando o equipamento aparece na tela
  useEffect(() => {
    const el = caixa.current;
    if (!el) return;
    const ob = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        ob.disconnect();
        const ocioso = (window as Window & { requestIdleCallback?: (f: () => void) => void }).requestIdleCallback;
        if (ocioso) ocioso(carregar);
        else setTimeout(carregar, 600);
      },
      { rootMargin: "100px" },
    );
    ob.observe(el);
    return () => ob.disconnect();
  }, [carregar]);

  // meia volta de apresentação, uma vez só
  useEffect(() => {
    if (!apresentar || !pronto || usou) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setQuadro(i % quadros);
      if (i >= quadros) clearInterval(t);
    }, 95);
    return () => clearInterval(t);
  }, [apresentar, pronto, usou, quadros]);

  const mover = (q: number) => setQuadro(((Math.round(q) % quadros) + quadros) % quadros);

  const girarUmQuarto = () => {
    if (!pronto) return;
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setQuadro((q) => (q + 1) % quadros);
      if (i >= quadros / 4) clearInterval(t);
    }, 60);
  };

  return (
    <div
      ref={caixa}
      role="slider"
      tabIndex={0}
      aria-label={`${alt}. Arraste para girar.`}
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={Math.round((quadro * 360) / quadros)}
      className={`relative cursor-grab touch-pan-y select-none active:cursor-grabbing ${className}`}
      onPointerDown={(e) => {
        carregar();
        setUsou(true);
        arraste.current = { x: e.clientX, q: quadro, moveu: false };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!arraste.current) return;
        if (Math.abs(e.clientX - arraste.current.x) > 6) arraste.current.moveu = true;
        if (!pronto) return;
        const largura = e.currentTarget.clientWidth || 400;
        mover(arraste.current.q - ((e.clientX - arraste.current.x) / largura) * quadros);
      }}
      onPointerUp={() => {
        const toque = arraste.current && !arraste.current.moveu;
        arraste.current = null;
        if (!toque) return;
        if (href) router.push(href);
        else girarUmQuarto();
      }}
      onPointerCancel={() => (arraste.current = null)}
      onKeyDown={(e) => {
        if (e.key === "Enter" && href) return router.push(href);
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        setUsou(true);
        carregar();
        mover(quadro + (e.key === "ArrowRight" ? 1 : -1));
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src(pasta, pronto ? quadro : 0)} alt={alt} width={720} height={720} draggable={false} fetchPriority={apresentar ? "high" : "auto"} className="block h-full w-full object-cover" />
      {!usou && (
        <span className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-md bg-estudio-fundo/85 px-3 py-1.5 text-xs font-medium text-white">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M3 12h18" />
          </svg>
          Arraste para girar
        </span>
      )}
    </div>
  );
}
