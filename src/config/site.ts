/**
 * Configuração central da Modus.
 *
 * Tudo o que é editável (contatos, redes, links, integrações) fica aqui.
 * Campos vazios ("") são PENDÊNCIAS DE CONFIGURAÇÃO: o site esconde ou
 * adapta os elementos correspondentes até que sejam preenchidos.
 * Não preencha com dados fictícios.
 */
export const siteConfig = {
  name: "Modus",
  legalName: "MODUS SOLUTIONS",
  slogan: "Uma nova forma de fazer negócios.",
  tagline: "Tecnologia para negócios.",
  title: "MODUS SOLUTIONS — Tecnologia para negócios.",
  description:
    "Sites, inteligência artificial e automações para empresas que querem operar melhor, atender mais rápido e crescer com eficiência.",

  /**
   * URL pública oficial (SEO, canonical, Open Graph e sitemap).
   * Pode ser sobrescrita por NEXT_PUBLIC_SITE_URL quando houver domínio próprio.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://modussolutions.vercel.app").replace(/\/$/, ""),
  locale: "pt_BR",
  /** Ano exibido no rodapé */
  copyrightYear: 2026,

  contact: {
    /** PENDENTE: e-mail comercial. Ex.: "contato@seudominio.com.br" */
    email: "",
    /** PENDENTE: telefone para exibição. Ex.: "+55 11 0000-0000" */
    phone: "",
    /** PENDENTE: WhatsApp apenas com dígitos, com DDI e DDD. Ex.: "5511900000000" */
    whatsapp: "",
    /** Mensagem inicial enviada no WhatsApp */
    whatsappMessage: "Olá! Vim pelo site da Modus e gostaria de conversar sobre uma solução para minha empresa.",
    /** PENDENTE: endereço ou cidade de atuação */
    address: "",
  },

  /**
   * PENDENTE: endpoint que recebe o formulário de proposta (POST JSON).
   * Ex.: Formspree, Getform, uma API Route própria ou um webhook (n8n, Make, Zapier).
   * Enquanto vazio, o formulário valida os dados mas NÃO simula envio.
   */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",

  /** PENDENTE: perfis oficiais. Apenas os preenchidos aparecem no rodapé. */
  social: {
    instagram: "",
    linkedin: "",
    youtube: "",
    github: "",
  },

  nav: [
    { label: "Soluções", href: "#solucoes" },
    { label: "Produtos", href: "#produtos" },
    { label: "Demonstrações", href: "#demonstracoes" },
    { label: "Cases", href: "#cases" },
    { label: "Sobre", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ],

  demos: {
    ai: "/demos/modus-ai",
    flow: "/demos/modus-flow",
  },
} as const;

export function whatsappHref(): string | null {
  const n = siteConfig.contact.whatsapp.replace(/\D/g, "");
  if (!n) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`;
}
