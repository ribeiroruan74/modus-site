/**
 * MODUS / PROJECT DISCOVERY
 * Opções, tipos e validação compartilhados entre o formulário (cliente)
 * e a API Route (servidor). A validação roda nos dois lados.
 */

/** Versão do aviso de privacidade aceito. Atualize ao mudar /privacidade. */
export const PRIVACY_VERSION = "2026-12-15";

export const interestOptions = [
  { value: "web", label: "Desenvolvimento digital" },
  { value: "ai", label: "Inteligência artificial" },
  { value: "flow", label: "Automação e integrações" },
  { value: "integrated", label: "Uma solução integrada" },
  { value: "unknown", label: "Ainda não sei" },
] as const;

export const challengeOptions = [
  { value: "site", label: "Desenvolver um site ou plataforma" },
  { value: "automation", label: "Automatizar tarefas e processos" },
  { value: "service", label: "Melhorar o atendimento" },
  { value: "integration", label: "Integrar ferramentas e sistemas" },
  { value: "sales", label: "Organizar processos comerciais" },
  { value: "custom", label: "Desenvolver uma solução personalizada" },
  { value: "other", label: "Outro desafio" },
] as const;

export const sizeOptions = [
  { value: "small", label: "Pequena empresa" },
  { value: "medium", label: "Média empresa" },
  { value: "mid_market", label: "Empresa de médio porte" },
] as const;

export type Interest = (typeof interestOptions)[number]["value"];
export type Challenge = (typeof challengeOptions)[number]["value"];
export type CompanySize = (typeof sizeOptions)[number]["value"];

export type DiscoveryData = {
  interest: Interest | "";
  challenge: Challenge | "";
  challengeOther: string;
  companyName: string;
  segment: string;
  companySize: CompanySize | "";
  contactName: string;
  email: string;
  whatsapp: string;
  website: string;
  details: string;
  consent: boolean;
};

export const emptyDiscovery: DiscoveryData = {
  interest: "",
  challenge: "",
  challengeOther: "",
  companyName: "",
  segment: "",
  companySize: "",
  contactName: "",
  email: "",
  whatsapp: "",
  website: "",
  details: "",
  consent: false,
};

export const limits = {
  challengeOther: 500,
  companyName: 160,
  segment: 120,
  contactName: 120,
  email: 200,
  website: 300,
  details: 3000,
} as const;

export type DiscoveryErrors = Partial<Record<keyof DiscoveryData, string>>;

const has = <T extends { value: string }>(opts: readonly T[], v: string) => opts.some((o) => o.value === v);
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Campos validados em cada etapa (1 a 5). */
export const stepFields: (keyof DiscoveryData)[][] = [
  ["interest"],
  ["challenge", "challengeOther"],
  ["companyName", "segment", "companySize"],
  ["contactName", "email", "whatsapp", "website"],
  ["details", "consent"],
];

export function validateDiscovery(d: DiscoveryData): DiscoveryErrors {
  const e: DiscoveryErrors = {};
  if (!has(interestOptions, d.interest)) e.interest = "Escolha uma opção para continuar.";
  if (!has(challengeOptions, d.challenge)) e.challenge = "Escolha o desafio principal.";
  if (d.challenge === "other" && d.challengeOther.trim().length < 3) e.challengeOther = "Descreva o desafio em poucas palavras.";
  if (d.challengeOther.length > limits.challengeOther) e.challengeOther = `Use até ${limits.challengeOther} caracteres.`;

  if (d.companyName.trim().length < 2) e.companyName = "Informe o nome da empresa.";
  else if (d.companyName.length > limits.companyName) e.companyName = "Nome muito longo.";
  if (d.segment.length > limits.segment) e.segment = "Use até 120 caracteres.";
  if (!has(sizeOptions, d.companySize)) e.companySize = "Selecione o porte da empresa.";

  if (d.contactName.trim().length < 2) e.contactName = "Informe seu nome.";
  else if (d.contactName.length > limits.contactName) e.contactName = "Nome muito longo.";
  if (!emailRe.test(d.email.trim()) || d.email.length > limits.email) e.email = "Informe um e-mail válido.";
  const digits = d.whatsapp.replace(/\D/g, "");
  if (d.whatsapp && (digits.length < 10 || digits.length > 13)) e.whatsapp = "Informe o número com DDD.";
  if (d.website && (d.website.length > limits.website || !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+\S*$/i.test(d.website.trim())))
    e.website = "Informe um endereço válido, como suaempresa.com.br.";

  if (d.details.length > limits.details) e.details = `Use até ${limits.details} caracteres.`;
  if (d.consent !== true) e.consent = "Para enviar, é preciso concordar com o uso dos dados.";
  return e;
}

export function errorsForStep(d: DiscoveryData, step: number): DiscoveryErrors {
  const all = validateDiscovery(d);
  const keys = stepFields[step] ?? [];
  return Object.fromEntries(Object.entries(all).filter(([k]) => keys.includes(k as keyof DiscoveryData)));
}

export function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export const labelOf = {
  interest: (v: string) => interestOptions.find((o) => o.value === v)?.label ?? v,
  challenge: (v: string) => challengeOptions.find((o) => o.value === v)?.label ?? v,
  size: (v: string) => sizeOptions.find((o) => o.value === v)?.label ?? v,
};
