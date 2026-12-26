import Image from "next/image";
import Link from "next/link";
import { equipments } from "@/data/equipments";

export const metadata = {
  alternates: { canonical: "/equipamentos" },
  title: "Equipamentos HVAC Industriais | Terminais, Fan Filter Units, Filtração HEPA",
  description:
    "Linha completa de equipamentos HVAC: Unidades de Tratamento de Ar (UTA), caixas de ventilação compactas CVE1E, terminais CTSC, CTLR e CTLC, Fan Filter Unit UVF, caixas de filtração, BIBO e cabines de pintura.",
};

export default function EquipamentosPage() {
  return (
    <div className="mx-auto max-w-6xl pb-20 pt-28 sm:pt-32">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="max-w-2xl text-[2.35rem] font-semibold leading-[1.06] text-slate-50 sm:text-5xl">Equipamentos para ambientes críticos</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">
            Todos saem sob medida. Não achou a medida ou o modelo? Mande o desenho ou um orçamento concorrente.
          </p>
        </div>
        <Link href="/contato" className="btn-primary">
          Pedir orçamento
        </Link>
      </header>

      <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {equipments.map((e, i) => (
          <Link key={e.id} href={e.href} className="group block">
            <span className="relative block aspect-[5/4] overflow-hidden rounded-2xl bg-white">
              <Image src={e.image} alt={e.name} fill priority={i < 2} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
            </span>
            <span className="mt-3 block text-xl font-semibold leading-snug text-slate-50 group-hover:text-cyan-300">{e.name}</span>
            <span className="mt-1 block text-sm text-slate-300">{e.description}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
