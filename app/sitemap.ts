import type { MetadataRoute } from "next";
import { APLICACOES } from "@/data/aplicacoes";
import { ESPECIFICACOES } from "@/data/especificacoes";
import { FAMILIAS_SEO } from "@/data/equipment-seo";
import { SITE_URL } from "@/lib/site";
import { getPublishedPosts } from "./blog/library";

/**
 * Mapa do site para o Google.
 * - usa o endereço oficial (www);
 * - não lista artigos aposentados (assunto repetido);
 * - passa a listar TODAS as páginas de equipamento (antes só /equipamentos).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedPosts();
  const latestPost = posts[0] ? new Date(posts[0].publishedAt) : new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "/", priority: 1 },
    { path: "/equipamentos", priority: 0.9 },
    { path: "/filtros", priority: 0.9 },
    { path: "/filtros/filtro-g4-plano", priority: 0.9 },
    { path: "/equipamentos/caixa-gaveta", priority: 0.9 },
    { path: "/equipamentos/flv-4p", priority: 0.9 },
    { path: "/projetos", priority: 0.7 },
    { path: "/consultoria", priority: 0.8 },
    { path: "/empresa", priority: 0.6 },
    { path: "/contato", priority: 0.7 },
    { path: "/blog", priority: 0.6 },
    { path: "/aplicacoes", priority: 0.8 },
    { path: "/ferramentas", priority: 0.7 },
    { path: "/ferramentas/trocas-de-ar", priority: 0.8 },
    { path: "/ferramentas/cascata-de-pressao", priority: 0.8 },
    { path: "/ferramentas/quantidade-de-ffu", priority: 0.8 },
    { path: "/ferramentas/perda-de-carga-filtro-hepa", priority: 0.8 },
    { path: "/especificacoes", priority: 0.8 },
    { path: "/materiais/checklist-qualificacao-sala-limpa", priority: 0.8 },
    { path: "/manual/paineis-daikin", priority: 0.5 },
    { path: "/privacidade", priority: 0.2 },
  ].map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: path === "/blog" ? latestPost : undefined,
    priority,
  }));

  const equipmentRoutes: MetadataRoute.Sitemap = FAMILIAS_SEO.flatMap((f) => [
    { url: `${SITE_URL}/equipamentos/${f.slug}`, priority: 0.9 },
    ...f.modelos.map((m) => ({
      url: `${SITE_URL}/equipamentos/${f.slug}/${m.slug}`,
      priority: 0.8,
    })),
  ]);

  const aplicacaoRoutes: MetadataRoute.Sitemap = APLICACOES.map((a) => ({
    url: `${SITE_URL}/aplicacoes/${a.slug}`,
    priority: 0.9,
  }));

  const especificacaoRoutes: MetadataRoute.Sitemap = ESPECIFICACOES.map((e) => ({
    url: `${SITE_URL}/especificacoes/${e.slug}`,
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    priority: 0.5,
  }));

  return [...staticRoutes, ...equipmentRoutes, ...aplicacaoRoutes, ...especificacaoRoutes, ...blogRoutes];
}
