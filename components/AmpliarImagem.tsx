"use client";

import { useRef, useState } from "react";

/** Cobre a imagem (o pai precisa ser `relative`): tocar abre a foto grande. */
export function AmpliarImagem({ src, alt }: { src: string; alt: string }) {
  const janela = useRef<HTMLDialogElement>(null);
  const [aberta, setAberta] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-label={`Ampliar foto: ${alt}`}
        className="absolute inset-0 flex cursor-zoom-in items-end justify-end p-2.5"
        onClick={() => {
          setAberta(true);
          janela.current?.showModal();
        }}
      >
        <span className="rounded-md bg-estudio-fundo/85 p-1.5 text-white">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
          </svg>
        </span>
      </button>
      <dialog
        ref={janela}
        aria-label={alt}
        onClick={() => janela.current?.close()}
        onClose={() => setAberta(false)}
        className="m-auto w-[min(96vw,1200px)] max-w-none bg-transparent p-0 backdrop:bg-black/80"
      >
        <button type="button" className="mb-2 ml-auto block min-h-[44px] rounded-md bg-white px-5 text-sm font-semibold text-slate-50">
          Fechar
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {aberta && <img src={src} alt={alt} className="block max-h-[82dvh] w-full rounded-xl object-contain" />}
      </dialog>
    </>
  );
}
