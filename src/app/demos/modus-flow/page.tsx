import type { Metadata } from "next";
import { FlowDemo } from "@/components/demos/FlowDemo";
import { demoMetadata } from "@/lib/seo";
export const metadata: Metadata = demoMetadata({ path: "/demos/modus-flow", title: "Modus.Flow — demonstração", description: "Explore uma automação Lead to Sale simulada: etapas, decisões, estados de execução e logs." });
export default function Page() { return <FlowDemo />; }
