import type { Metadata } from "next";
import { AiDemo } from "@/components/demos/AiDemo";
import { demoMetadata } from "@/lib/seo";
export const metadata: Metadata = demoMetadata({ path: "/demos/modus-ai", title: "Modus.AI — demonstração", description: "Explore um atendimento inteligente simulado: conversa, identificação de oportunidades e qualificação do contato em tempo real." });
export default function Page() { return <AiDemo />; }
