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
  tagline: "Tecnologia que transforma a forma como empresas fazem negócios.",
  title: "MODUS SOLUTIONS | Soluções Digitais, IA e Automação",
  description:
    "Desenvolvemos soluções tecnológicas para empresas: sites, plataformas digitais, inteligência artificial e automação de processos.",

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
    /** Telefone para exibição */
    phone: "(81) 99902-1480",
    /** WhatsApp apenas com dígitos, com DDI e DDD */
    whatsapp: "5581999021480",
    /** Mensagem inicial enviada no WhatsApp */
    whatsappMessage: "Olá! Vim pelo site da Modus e gostaria de conversar sobre uma solução para minha empresa.",
    /** PENDENTE: endereço ou cidade de atuação */
    address: "",
  },

  /**
   * PENDENTE: perfis oficiais. Apenas os preenchidos aparecem no rodapé.
   * O Project Discovery é configurado por variáveis de ambiente (docs/project-discovery.md).
   */
  social: {
    instagram: "",
    linkedin: "",
    youtube: "",
    github: "",
  },

  nav: [
    { label: "Início", href: "#topo" },
    { label: "Soluções", href: "#solucoes" },
    { label: "Projetos", href: "#projetos" },
    { label: "Sobre", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ],

  cta: { label: "Fale sobre seu projeto", href: "#contato" },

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
