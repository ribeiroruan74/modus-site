/** Conteúdo editorial da página inicial. Nada aqui deve ser inventado: só fatos confirmados. */
import { Globe, Layers, Brain, Workflow, type LucideIcon } from "lucide-react";

export type ProductKey = "web" | "care" | "ai" | "flow";

/* ------------------------------------------------------------------ */
/* Soluções: os três pilares                                           */
/* ------------------------------------------------------------------ */

export type Pillar = {
  key: "web" | "ai" | "flow";
  label: string;
  title: string;
  text: string;
  benefits: string[];
  cta: { label: string; href: string };
};

export const pillars: Pillar[] = [
  {
    key: "web",
    label: "WEB",
    title: "Presença digital",
    text: "Presença digital que transmite profissionalismo e transforma visitantes em oportunidades.",
    benefits: ["Sites institucionais e landing pages", "Experiências pensadas para o celular", "Rápido, acessível e preparado para busca"],
    cta: { label: "Ver projeto real", href: "#cases" },
  },
  {
    key: "ai",
    label: "AI",
    title: "Inteligência artificial",
    text: "Inteligência artificial aplicada ao atendimento, ao relacionamento e às operações.",
    benefits: ["Atendimento que responde na hora", "Qualificação de contatos e oportunidades", "Contexto pronto para a sua equipe"],
    cta: { label: "Experimentar Modus.AI", href: "/demos/modus-ai" },
  },
  {
    key: "flow",
    label: "FLOW",
    title: "Automação de processos",
    text: "Automações que conectam ferramentas, organizam processos e reduzem tarefas manuais.",
    benefits: ["Integração entre sistemas e planilhas", "Fluxos com etapas, regras e registros", "Menos retrabalho e cópia manual"],
    cta: { label: "Experimentar Modus.Flow", href: "/demos/modus-flow" },
  },
];

/* ------------------------------------------------------------------ */
/* Produtos                                                            */
/* ------------------------------------------------------------------ */

export type Product = {
  key: ProductKey;
  name: string;
  headline: string;
  text: string;
  model: string;
  features: string[];
};

export const products: Product[] = [
  {
    key: "web",
    name: "modus.web",
    headline: "Sites e experiências digitais.",
    text: "Criação de sites institucionais, landing pages e experiências digitais sob medida, do conteúdo à publicação.",
    model: "Projeto com compra única.",
    features: ["Sites institucionais", "Landing pages", "Guias e experiências digitais"],
  },
  {
    key: "ai",
    name: "modus.ai",
    headline: "Agentes inteligentes para atender e qualificar.",
    text: "Agentes de IA para atendimento, qualificação de contatos e relacionamento, com passagem organizada para a sua equipe.",
    model: "Projeto sob medida.",
    features: ["Atendimento", "Qualificação", "Relacionamento"],
  },
  {
    key: "flow",
    name: "modus.flow",
    headline: "Processos que acontecem sozinhos.",
    text: "Automação de processos e integração de ferramentas para que a informação circule sem retrabalho.",
    model: "Projeto sob medida.",
    features: ["Integrações", "Automação de tarefas", "Fluxos com regras"],
  },
  {
    key: "care",
    name: "modus.care",
    headline: "Sua presença digital, sempre em dia.",
    text: "Gestão e manutenção contínua da presença digital: hospedagem, atualizações e acompanhamento por assinatura.",
    model: "Assinatura.",
    features: ["Hospedagem", "Manutenção", "Acompanhamento"],
  },
];

export const productIcons: Record<ProductKey, LucideIcon> = {
  web: Globe,
  care: Layers,
  ai: Brain,
  flow: Workflow,
};

/* ------------------------------------------------------------------ */
/* Processo                                                            */
/* ------------------------------------------------------------------ */

export const steps = [
  { n: "01", title: "Diagnóstico", text: "Entendemos a operação e identificamos oportunidades." },
  { n: "02", title: "Estratégia", text: "Definimos a solução mais adequada ao negócio." },
  { n: "03", title: "Desenvolvimento", text: "Construímos e implementamos a solução." },
  { n: "04", title: "Evolução", text: "Acompanhamos os resultados e identificamos melhorias." },
] as const;

export const principles = [
  { title: "Problema antes da ferramenta", text: "Cada projeto começa pela operação real do cliente, não por uma tecnologia escolhida de antemão." },
  { title: "Simplicidade", text: "Tecnologia deve reduzir a complexidade do dia a dia, não acrescentar mais uma camada a ela." },
  { title: "Evolução contínua", text: "Entregar é o começo. Acompanhamos o uso e ajustamos o que pode funcionar melhor." },
] as const;

/* ------------------------------------------------------------------ */
/* Cases                                                               */
/* ------------------------------------------------------------------ */

/**
 * Para publicar um novo case: adicione um item com status "publicado",
 * coloque as imagens em /public/cases/<slug>/ e descreva apenas o que foi
 * entregue. Não inclua resultados, métricas ou depoimentos sem autorização.
 */
export type CaseItem = {
  slug: string;
  name: string;
  category: string;
  location?: string;
  summary: string;
  deliverables: string[];
  products: ProductKey[];
  /** Capturas de tela do produto real (formato celular). */
  screens: { src: string; alt: string }[];
  cover?: { src: string; alt: string };
  url?: string;
};

export const cases: CaseItem[] = [
  {
    slug: "flat-do-mar",
    name: "Flat do Mar",
    category: "Hospitalidade · Guia digital",
    location: "Muro Alto, Pernambuco",
    summary:
      "Guia digital para os hóspedes de um flat no Makia Beach Experience. Tudo o que a estadia pede, reunido em uma experiência pensada para o celular, com acesso por QR Code.",
    deliverables: [
      "Guia digital para hóspedes",
      "Organização das informações da estadia",
      "Experiência mobile-first",
      "Acesso por QR Code",
      "Hospedagem, praias, marés, gastronomia e passeios da região",
    ],
    products: ["web"],
    screens: [
      { src: "/cases/flat-do-mar/guia-inicio.webp", alt: "Tela inicial do guia do Flat do Mar no celular" },
      { src: "/cases/flat-do-mar/guia-gastronomia.webp", alt: "Seção Onde comer do guia, com restaurantes próximos" },
      { src: "/cases/flat-do-mar/guia-praias.webp", alt: "Seção Experiências e praias do guia" },
    ],
    cover: { src: "/cases/flat-do-mar/makia-piscina.webp", alt: "Piscina do Makia Beach Experience, onde fica o Flat do Mar" },
  },
];

/** Projetos em andamento que ainda não podem ser divulgados. */
export const casesInApproval = 1;
