import type { Metadata } from "next";
import { AiDemo } from "@/components/demos/AiDemo";
export const metadata: Metadata = { title: "Modus.AI — demonstração", description: "Explore um atendimento inteligente simulado." };
export default function Page() { return <AiDemo />; }
