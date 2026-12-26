import Image from "next/image";
import Link from "next/link";
import { AbrirEquipamento } from "@/components/AbrirEquipamento";
import { HeroEquipamentos } from "@/components/HeroEquipamentos";
import { LeadCapture } from "@/components/LeadCapture";
import { APLICACOES } from "@/data/aplicacoes";
import { equipments } from "@/data/equipments";
import { cleanDescription, getPublishedPosts, seoTitle } from "./blog/library";

export const metadata = {
  alternates: { canonical: "/" },
  title: "HD Industrial | Fabricante de fan filter, caixa terminal HEPA, BIBO e fluxo laminar",
  description:
    "Fabricamos sob medida, em São Paulo, equipamentos de ar limpo para farmácias, hospitais, laboratórios e indústrias: fan filter, caixa terminal HEPA, BIBO, fluxo laminar, UTA e caixas de filtragem.",
};

const calculadoras = [
  { href: "/ferramentas/trocas-de-ar", nome: "Trocas de ar e vazão", texto: "Informe o tamanho da sala e a classe ISO." },
  { href: "/ferramentas/quantidade-de-ffu", nome: "Quantos fan filters ou caixas", texto: "Descubra a quantidade para a sua sala." },
  { href: "/ferramentas/cascata-de-pressao", nome: "Cascata de pressão", texto: "Confira a pressão entre as salas." },
  { href: "/ferramentas/perda-de-carga-filtro-hepa", nome: "Perda de carga do HEPA", texto: "Veja se o ventilador dá conta do filtro." },
];

export default function Home() {
  const posts = getPublishedPosts().slice(0, 3);
  const [a, b, ...resto] = equipments;

  return (
    <div className="mx-auto max-w-6xl">
      {/* Abertura */}
      <section className="faixa estudio pb-10 pt-28 lg:pb-14 lg:pt-28">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.08fr] lg:gap-6">
          <div className="max-w-xl">
            <h1 className="text-[2.35rem] font-semibold leading-[1.06] text-white sm:text-5xl xl:text-[3.6rem]">
              Equipamentos de ar limpo, fabricados sob medida
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/90">
              Fan filter, caixa terminal HEPA, BIBO, fluxo laminar e caixas de filtragem para farmácias, hospitais,
              laboratórios e indústrias. Projeto e fabricação em São Paulo.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#orcamento" className="btn-primary">
                Pedir orçamento
              </a>
              <Link href="/equipamentos" className="btn-secundario">
                Ver equipamentos
              </Link>
            </div>
          </div>
          <HeroEquipamentos />
        </div>
      </section>

      {/* Equipamentos */}
      <section className="py-16 sm:py-24">
        <h2 className="max-w-2xl text-3xl font-semibold text-slate-50 sm:text-4xl">O que fabricamos</h2>
        <p className="mt-3 max-w-2xl text-base text-slate-300">
          Cada equipamento sai na medida do seu projeto: tamanho, posição do duto, tipo de filtro e material.
        </p>
        <div className="mt-9 grid gap-x-5 gap-y-9 sm:grid-cols-2">
          {[a, b].map((e) => (
            <Link key={e.id} href={e.href} className="group block">
              <span className="relative block aspect-[5/4] overflow-hidden rounded-2xl bg-estudio">
                <Image src={e.image} alt={e.name} fill sizes="(max-width: 640px) 100vw, 600px" className="object-cover" />
              </span>
              <span className="mt-3 block text-xl font-semibold text-slate-50 group-hover:text-cyan-300">{e.name}</span>
              <span className="mt-1 block max-w-md text-sm text-slate-300">{e.description}</span>
            </Link>
          ))}
        </div>
        <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-5 lg:gap-x-5">
          {resto.map((e) => (
            <Link key={e.id} href={e.href} className="group block">
              <span className="relative block aspect-square overflow-hidden rounded-xl bg-white">
                <Image src={e.image} alt={e.name} fill sizes="(max-width: 1024px) 50vw, 240px" className="object-cover" />
              </span>
              <span className="mt-2.5 block font-semibold leading-snug text-slate-50 group-hover:text-cyan-300">{e.name}</span>
              <span className="mt-1 block text-xs text-slate-300">{e.description}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Abrir a caixa terminal */}
      <section className="faixa bg-white py-16 sm:py-24">
        <AbrirEquipamento />
      </section>

      {/* Setores */}
      <section className="grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">Para cada setor, uma exigência</h2>
          <p className="mt-3 max-w-md text-base text-slate-300">
            Farmácia não pede o mesmo que centro cirúrgico ou cabine de pintura. Veja o que se usa no seu.
          </p>
        </div>
        <ul className="border-t border-slate-700 sm:columns-2 sm:gap-10">
          {APLICACOES.map((x) => (
            <li key={x.slug} className="break-inside-avoid border-b border-slate-700">
              <Link href={`/aplicacoes/${x.slug}`} className="block py-3.5 text-base font-medium text-slate-100 hover:text-cyan-300">
                {x.setor}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Calculadoras */}
      <section className="faixa bg-estudio-fundo py-16 text-white sm:py-24">
        <h2 className="max-w-2xl text-3xl font-semibold sm:text-4xl">Está projetando? Faça a conta aqui</h2>
        <p className="mt-3 max-w-2xl text-base text-white/80">Calculadoras gratuitas, sem cadastro.</p>
        <div className="mt-8 grid gap-x-10 sm:grid-cols-2">
          {calculadoras.map((c) => (
            <Link key={c.href} href={c.href} className="group border-t border-white/25 py-5 text-white hover:text-white">
              <span className="block text-xl font-semibold underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-cyan-500">{c.nome}</span>
              <span className="mt-1 block text-sm text-white/75">{c.texto}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Quem faz */}
      <section className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <Link href="/equipamentos/caixas-filtragem/cfd" className="group block">
          <span className="relative block aspect-[5/4] overflow-hidden rounded-2xl">
            <Image src="/equipamentos/caixas-filtragem/entre-dutos-hd-montada.webp" alt="Caixa de filtragem para duto em aço galvanizado, com o puxador laranja da HD" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
          </span>
          <span className="mt-3 block font-semibold text-slate-50 underline underline-offset-4 group-hover:text-cyan-300">Ver a caixa de filtragem para duto</span>
        </Link>
        <div>
          <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">Quem projeta é quem já consertou</h2>
          <p className="mt-4 max-w-lg text-base text-slate-300">
            A HD nasceu do trabalho em campo, que começou em 2003: sala que reprovava no teste de filtro, pressão que não
            fechava, umidade fora do lugar. Por isso o equipamento já sai com tomada de pressão e acesso para o teste de
            integridade.
          </p>
          <p className="mt-4 max-w-lg text-base text-slate-300">Você fala direto com a engenharia, e a resposta vem em até 1 dia útil.</p>
          <Link href="/empresa" className="mt-6 inline-block font-semibold underline underline-offset-4">
            Conheça a HD
          </Link>
        </div>
      </section>

      <LeadCapture
        origem="Página inicial"
        titulo="Peça seu orçamento"
        subtitulo="Conte o que precisa: tamanho, vazão ou só o problema. A engenharia responde em até 1 dia útil."
        botao="Enviar pedido"
      />

      {/* Artigos */}
      <section className="py-16 sm:py-24">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">Para entender antes de comprar</h2>
          <Link href="/blog" className="font-semibold underline underline-offset-4">
            Ver todos os artigos
          </Link>
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {posts.map((p) => (
            <article key={p.slug} className="border-t-2 border-slate-50 pt-4">
              <h3 className="text-lg font-semibold leading-snug">
                <Link href={`/blog/${p.slug}`} className="text-slate-50 hover:text-cyan-300">
                  {seoTitle(p)}
                </Link>
              </h3>
              <p className="mt-2 line-clamp-3 text-sm text-slate-300">{cleanDescription(p)}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
