/** Conteúdo editorial da página inicial. */
import { Globe, Layers, Brain, Share2, LayoutGrid, type LucideIcon } from "lucide-react";

export const pillars = [
  {
    n: "01",
    title: "Presença digital",
    text: "Sites e experiências digitais que fortalecem marcas e geram oportunidades.",
  },
  {
    n: "02",
    title: "Inteligência operacional",
    text: "Automações que eliminam tarefas repetitivas e conectam processos.",
  },
  {
    n: "03",
    title: "Inteligência artificial",
    text: "Soluções inteligentes para atendimento, vendas e produtividade.",
  },
] as const;

export type ProductKey = "web" | "care" | "ai" | "flow" | "hub";

export const products: {
  key: ProductKey;
  name: string;
  headline: string;
  text: string;
  model: string;
  status?: "em-desenvolvimento";
  features: string[];
}[] = [
  {
    key: "web",
    name: "modus.web",
    headline: "Sites e projetos digitais.",
    text: "Desenvolvimento de sites institucionais, landing pages e experiências digitais personalizadas.",
    model: "Compra única, sem mensalidade obrigatória.",
    features: ["Sites institucionais", "Landing pages", "Experiências sob medida"],
  },
  {
    key: "care",
    name: "modus.care",
    headline: "Seu site sempre atualizado.",
    text: "Hospedagem, manutenção e acompanhamento contínuo por assinatura.",
    model: "Assinatura.",
    features: ["Hospedagem", "Manutenção", "Acompanhamento"],
  },
  {
    key: "ai",
    name: "modus.ai",
    headline: "Atendimento e vendas com inteligência artificial.",
    text: "Agentes inteligentes para atendimento, qualificação de leads, suporte e relacionamento com clientes.",
    model: "Projeto sob medida.",
    features: ["Atendimento", "Qualificação de leads", "Suporte", "Relacionamento"],
  },
  {
    key: "flow",
    name: "modus.flow",
    headline: "Automações e integração de processos.",
    text: "Conecte ferramentas, automatize tarefas e elimine processos manuais.",
    model: "Projeto sob medida.",
    features: ["Integrações", "Automação de tarefas", "Fluxos conectados"],
  },
  {
    key: "hub",
    name: "modus.hub",
    headline: "Uma plataforma para gerenciar todas as soluções.",
    text: "A visão da Modus para reunir sites, automações e agentes de IA em um único ambiente de gestão. Em desenvolvimento.",
    model: "Em desenvolvimento.",
    status: "em-desenvolvimento",
    features: ["Visão unificada", "Gestão centralizada"],
  },
];

export const solutions: {
  problem: string;
  solution: string;
  detail: string;
  product: ProductKey;
}[] = [
  {
    problem: "Sua empresa perde oportunidades por demora no atendimento?",
    solution: "Atendimento imediato, a qualquer hora.",
    detail:
      "Agentes de IA respondem dúvidas, qualificam contatos e encaminham para sua equipe quem está pronto para comprar.",
    product: "ai",
  },
  {
    problem: "Sua equipe ainda realiza tarefas repetitivas manualmente?",
    solution: "Automação das rotinas que não precisam de pessoas.",
    detail:
      "Mapeamos as tarefas recorrentes e criamos fluxos automáticos para que o time foque no que gera valor.",
    product: "flow",
  },
  {
    problem: "Seus processos dependem de várias ferramentas desconectadas?",
    solution: "Ferramentas integradas, dados em um só fluxo.",
    detail:
      "Conectamos sistemas, planilhas e plataformas para que a informação circule sem retrabalho nem cópia manual.",
    product: "flow",
  },
  {
    problem: "Seu site não representa a qualidade do seu negócio?",
    solution: "Uma presença digital à altura da sua empresa.",
    detail:
      "Sites com design estratégico, rápidos e pensados para transformar visitantes em oportunidades reais.",
    product: "web",
  },
  {
    problem: "Você recebe muitos contatos e não consegue organizá-los?",
    solution: "Contatos organizados desde a primeira mensagem.",
    detail:
      "Captura, triagem e registro automáticos de cada contato, com IA para priorizar e automações para distribuir.",
    product: "ai",
  },
];

export const steps = [
  { n: "01", title: "Entendimento", text: "Conhecemos o negócio e identificamos oportunidades." },
  { n: "02", title: "Estratégia", text: "Definimos a solução mais adequada para a necessidade da empresa." },
  { n: "03", title: "Desenvolvimento", text: "Projetamos, desenvolvemos e implementamos a solução." },
  { n: "04", title: "Evolução", text: "Acompanhamos os resultados e identificamos novas oportunidades de melhoria." },
] as const;

export const principles = [
  {
    title: "Simplicidade",
    text: "Tecnologia deve reduzir a complexidade da operação, não acrescentar mais uma camada a ela.",
  },
  {
    title: "Proximidade",
    text: "Entendemos o negócio antes de propor qualquer solução. Cada projeto começa por uma conversa.",
  },
  {
    title: "Inteligência aplicada",
    text: "Design, automação e IA a serviço de resultados práticos: operar, atender e crescer melhor.",
  },
] as const;

/**
 * Cases / projetos.
 * PENDENTE: adicione aqui projetos reais. Enquanto a lista estiver vazia,
 * a seção exibe espaços reservados identificados como "em breve".
 * Coloque as imagens em /public/cases/ (ex.: /cases/projeto-x.jpg).
 */
export type CaseItem = {
  name: string;
  category: string;
  description: string;
  solution: string;
  image?: string;
  imageAlt?: string;
  url?: string;
};

export const cases: CaseItem[] = [];

export const productIcons: Record<ProductKey, LucideIcon> = {
  web: Globe,
  care: Layers,
  ai: Brain,
  flow: Share2,
  hub: LayoutGrid,
};
