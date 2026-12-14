import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

export function DemoShell({ kind, title, description, children }: { kind: "ai" | "flow"; title: string; description: string; children: ReactNode }) {
  return <div className="min-h-screen bg-carbon text-soft">
    <header className="border-b border-line"><div className="container-x flex min-h-20 items-center justify-between gap-4">
      <Link href="/#produtos" aria-label="Voltar ao site Modus"><Logo size={25} /></Link>
      <nav aria-label="Demonstrações" className="flex items-center gap-2 text-xs sm:text-sm">
        <Link href="/demos/modus-ai" aria-current={kind === "ai" ? "page" : undefined} className={kind === "ai" ? "border border-lime px-3 py-2 text-lime" : "border border-line px-3 py-2 text-soft/70 hover:text-lime"}>AI</Link>
        <Link href="/demos/modus-flow" aria-current={kind === "flow" ? "page" : undefined} className={kind === "flow" ? "border border-lime px-3 py-2 text-lime" : "border border-line px-3 py-2 text-soft/70 hover:text-lime"}>FLOW</Link>
      </nav>
    </div></header>
    <main id="conteudo" className="container-x pb-20 pt-10 md:pt-16">
      <Link href="/#produtos" className="inline-flex items-center gap-2 text-sm text-graphite hover:text-lime"><ArrowLeft size={16} /> Voltar ao site</Link>
      <div className="my-8 flex flex-wrap items-end justify-between gap-6">
        <div><p className="eyebrow text-lime">Experiência interativa / simulação</p><h1 className="mt-3 font-display text-5xl font-bold tracking-tight sm:text-7xl">{title}</h1><p className="mt-4 max-w-2xl text-graphite">{description}</p></div>
        <Link href="/#contato" className="inline-flex items-center gap-2 border border-line-strong px-4 py-3 text-sm hover:border-lime hover:text-lime">Conversar sobre um projeto <ArrowUpRight size={16}/></Link>
      </div>
      <div role="note" className="mb-6 border-l-2 border-lime bg-carbon-2 px-4 py-3 text-xs leading-relaxed text-soft/70">Demonstração simulada. Dados e ações são fictícios; nenhuma mensagem, contato ou integração é enviada.</div>
      {children}
    </main>
  </div>;
}
