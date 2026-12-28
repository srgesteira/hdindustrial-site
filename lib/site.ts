/**
 * Dados centrais do site (um lugar só para trocar endereço, WhatsApp, redes).
 */

/** Endereço oficial (com www — é para onde o domínio sem www redireciona). */
export const SITE_URL = "https://www.hdindustrial.ind.br";

export const SITE_NAME = "HD Industrial";

/** WhatsApp comercial (só números, com DDI). */
export const WHATSAPP_NUMBER = "5511988795861";

/** E-mail que recebe os pedidos do formulário do site. */
export const LEAD_EMAIL = "contato@hdindustrial.ind.br";

/** Cópia dos pedidos: é a caixa que o ERP e os robôs leem (a contato@ eles não leem). */
export const LEAD_EMAIL_COPIA = "helder@hdindustrial.ind.br";

/** Perfis oficiais. */
export const SOCIAL_LINKS: { name: string; url: string }[] = [
  { name: "Instagram", url: "https://www.instagram.com/hdindustrialbr/" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/hdindustrialbrasil/" },
];

/** Autor dos artigos técnicos (dá credibilidade no Google — E-E-A-T). */
export const AUTHOR = {
  name: "Helder Gesteira",
  jobTitle: "Engenheiro de HVAC e salas limpas — 23 anos de experiência",
};

/** Link de WhatsApp com mensagem pronta (a mensagem diz de qual página veio). */
export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Banco de dados do painel (Supabase) — onde os pedidos do site ficam guardados.
 * A chave abaixo é a PÚBLICA (feita para ficar no site): ela só consegue
 * INSERIR pedidos, não lê nem apaga nada (regra no banco, migração 015_leads.sql).
 */
export const LEADS_SUPABASE_URL = process.env.LEADS_SUPABASE_URL ?? "https://emyozhdphxaodbiacbdy.supabase.co";
export const LEADS_SUPABASE_KEY = process.env.LEADS_SUPABASE_KEY ?? "sb_publishable_cM5BojqI2VG87bn65DoMow_cg6w8xJg";
