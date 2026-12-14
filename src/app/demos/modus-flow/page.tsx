import type { Metadata } from "next";
import { FlowDemo } from "@/components/demos/FlowDemo";
export const metadata: Metadata = { title: "Modus.Flow — demonstração", description: "Explore uma automação Lead to Sale simulada." };
export default function Page() { return <FlowDemo />; }
