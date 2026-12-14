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
  slogan: "Uma nova forma de fazer negócios.",
  tagline: "Tecnologia para operar, atender e crescer.",
  description:
    "A Modus é uma empresa de tecnologia B2B que ajuda pequenas e médias empresas a modernizar suas operações com sites, automações, inteligência artificial e integração de processos.",

  /** URL pública do site (usada em SEO, Open Graph e sitemap). Defina NEXT_PUBLIC_SITE_URL no deploy. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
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
    { label: "Produtos", href: "#produtos" },
    { label: "Soluções", href: "#solucoes" },
    { label: "Cases", href: "#cases" },
    { label: "Sobre", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ],
} as const;

export function whatsappHref(): string | null {
  const n = siteConfig.contact.whatsapp.replace(/\D/g, "");
  if (!n) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`;
}
