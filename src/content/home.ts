/**
 * Conteúdo editorial da página inicial.
 * Nada aqui deve ser inventado: só fatos confirmados pela Modus.
 */
import { Brain, Globe, Workflow, type LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Áreas de atuação                                                    */
/* ------------------------------------------------------------------ */

export type AreaKey = "digital" | "ai" | "automation";

export type Area = {
  key: AreaKey;
  index: string;
  name: string;
  short: string;
  description: string;
  services: string[];
  Icon: LucideIcon;
  /** Link de apoio (demonstração ou projeto) */
  proof: { label: string; href: string };
};

export const areas: Area[] = [
  {
    key: "digital",
    index: "01",
    name: "Soluções digitais",
    short: "Digital",
    description: "Transformamos negócios em experiências digitais.",
    services: [
      "Sites institucionais",
      "Landing pages",
      "E-commerce",
      "Catálogos digitais",
      "Plataformas web",
      "Sistemas personalizados",
      "Experiências digitais",
    ],
    Icon: Globe,
    proof: { label: "Ver projeto desenvolvido", href: "#projetos" },
  },
  {
    key: "ai",
    index: "02",
    name: "Inteligência artificial",
    short: "IA",
    description: "Aplicamos inteligência para tornar empresas mais eficientes.",
    services: [
      "Agentes inteligentes",
      "Assistentes empresariais",
      "Atendimento inteligente",
      "Qualificação de leads",
      "Organização de informações",
      "IA integrada a processos",
    ],
    Icon: Brain,
    proof: { label: "Abrir demonstração de IA", href: "/demos/modus-ai" },
  },
  {
    key: "automation",
    index: "03",
    name: "Automação e integrações",
    short: "Automação",
    description: "Conectamos processos, sistemas e operações.",
    services: [
      "Automação de processos",
      "Integrações entre sistemas",
      "Automação comercial",
      "Distribuição de leads",
      "Integrações com CRMs",
      "Notificações",
      "Fluxos operacionais personalizados",
    ],
    Icon: Workflow,
    proof: { label: "Abrir demonstração de automação", href: "/demos/modus-flow" },
  },
];

/* ------------------------------------------------------------------ */
/* Apresentação: como a operação muda                                  */
/* ------------------------------------------------------------------ */

export const shifts = [
  { from: "Processos manuais e repetitivos", to: "Fluxos automatizados" },
  { from: "Ferramentas que não conversam", to: "Sistemas integrados" },
  { from: "Contatos sem resposta", to: "Atendimento organizado" },
] as const;

/* ------------------------------------------------------------------ */
/* Processo                                                            */
/* ------------------------------------------------------------------ */

export const steps = [
  { n: "01", title: "Entender", text: "Conhecemos o negócio e identificamos os desafios." },
  { n: "02", title: "Planejar", text: "Definimos a solução, o escopo e as possibilidades tecnológicas." },
  { n: "03", title: "Desenvolver", text: "Construímos e implementamos a solução." },
  { n: "04", title: "Entregar", text: "Testamos, validamos e orientamos a utilização." },
] as const;

/* ------------------------------------------------------------------ */
/* Projetos e demonstrações                                            */
/* ------------------------------------------------------------------ */

/**
 * Portfólio. Para adicionar um projeto:
 * 1. coloque as imagens em /public/projetos/<slug>/ (ou /public/cases/<slug>/);
 * 2. adicione um item abaixo com `kind: "projeto"` (entregue a um cliente,
 *    publicado com autorização) ou `kind: "demonstracao"` (conceito da Modus);
 * 3. descreva só o que foi entregue. Sem resultados, métricas ou depoimentos
 *    que não tenham sido autorizados.
 */
export type ProjectKind = "projeto" | "demonstracao";

export type Project = {
  slug: string;
  name: string;
  kind: ProjectKind;
  area: AreaKey;
  category: string;
  summary: string;
  highlights: string[];
  /** Capturas de tela reais (formato celular, 600x1299). */
  screens?: { src: string; alt: string }[];
  cover?: { src: string; alt: string };
  link: { href: string; label: string; external?: boolean };
  /** Destaque ocupa a largura toda no portfólio. */
  featured?: boolean;
};

export const kindLabel: Record<ProjectKind, string> = {
  projeto: "Projeto desenvolvido",
  demonstracao: "Demonstração interativa",
};

export const projects: Project[] = [
  {
    slug: "flat-do-mar",
    name: "Flat do Mar",
    kind: "projeto",
    area: "digital",
    category: "Hospitalidade · Guia digital",
    summary:
      "Projeto digital de guia para hóspedes, reunindo informações úteis da hospedagem e facilitando o acesso por QR Code.",
    highlights: [
      "Guia digital para hóspedes",
      "Informações da estadia organizadas",
      "Experiência pensada para o celular",
      "Praias, marés, gastronomia e passeios da região",
    ],
    screens: [
      { src: "/cases/flat-do-mar/guia-inicio.webp", alt: "Tela inicial do guia do Flat do Mar no celular" },
      { src: "/cases/flat-do-mar/guia-gastronomia.webp", alt: "Seção Onde comer do guia, com restaurantes próximos" },
      { src: "/cases/flat-do-mar/guia-praias.webp", alt: "Seção Experiências e praias do guia" },
    ],
    cover: { src: "/cases/flat-do-mar/makia-piscina.webp", alt: "Piscina do Makia Beach Experience, onde fica o Flat do Mar" },
    link: { href: "https://flat-do-mar.vercel.app/#makia", label: "Ver projeto ao vivo", external: true },
    featured: true,
  },
  {
    slug: "modus-ai",
    name: "Modus.AI",
    kind: "demonstracao",
    area: "ai",
    category: "Inteligência artificial · Atendimento",
    summary: "Demonstração de inteligência artificial para atendimento e qualificação.",
    highlights: ["Conversa com texto livre ou cenários prontos", "Dados identificados em tempo real", "Qualificação da oportunidade"],
    link: { href: "/demos/modus-ai", label: "Abrir demonstração" },
  },
  {
    slug: "modus-flow",
    name: "Modus.Flow",
    kind: "demonstracao",
    area: "automation",
    category: "Automação · Integrações",
    summary: "Demonstração de automação e integração de processos.",
    highlights: ["Fluxo com nós conectados", "Etapas executadas automaticamente", "Logs e histórico de execução"],
    link: { href: "/demos/modus-flow", label: "Abrir demonstração" },
  },
];

/* ------------------------------------------------------------------ */
/* Sobre                                                               */
/* ------------------------------------------------------------------ */

export const aboutFacts = [
  { title: "Soluções personalizadas", text: "Cada projeto parte do desafio de um negócio, não de um produto pronto." },
  { title: "Três áreas integradas", text: "Desenvolvimento digital, inteligência artificial e automação trabalhando juntos." },
  { title: "Projetos com suporte opcional", text: "Trabalhamos por projeto. Depois da entrega, o suporte continua se você quiser." },
] as const;
