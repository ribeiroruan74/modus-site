"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, RotateCcw, Send, Sparkles } from "lucide-react";
import { DemoShell } from "./DemoShell";
import { demoScenarios, emptyLead, interpret, type Lead } from "@/lib/demo";

type Message = { id: number; role: "assistant" | "visitor"; text: string };
const greeting: Message = { id: 0, role: "assistant", text: "Olá! Sou a demonstração da Modus.AI. Posso entender seu desafio e mostrar como um atendimento inteligente qualifica contatos. Como posso ajudar?" };
const fields: { key: keyof Lead; label: string }[] = [
  { key: "name", label: "Nome" }, { key: "company", label: "Empresa" }, { key: "email", label: "E-mail" },
  { key: "phone", label: "Telefone" }, { key: "interest", label: "Interesse" }, { key: "volume", label: "Volume" }, { key: "urgency", label: "Prazo" },
];

export function AiDemo() {
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [lead, setLead] = useState<Lead>(emptyLead);
  const [intent, setIntent] = useState("Explorando");
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("modus-demo-session");
      if (saved) {
        const state = JSON.parse(saved) as { messages: Message[]; lead: Lead; intent: string; history: string[] };
        if (Array.isArray(state.messages) && state.messages.length && state.lead) {
          setMessages(state.messages); setLead(state.lead); setIntent(state.intent); setHistory(state.history);
        }
      }
    } catch { sessionStorage.removeItem("modus-demo-session"); }
  }, []);
  useEffect(() => {
    if (!typing && messages.length > 1) sessionStorage.setItem("modus-demo-session", JSON.stringify({ messages, lead, intent, history }));
  }, [messages, lead, intent, history, typing]);
  useEffect(() => { end.current?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "nearest" }); }, [messages, typing, reduced]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function send(value = input) {
    const text = value.trim().slice(0, 500);
    if (!text || typing) return;
    const result = interpret(text, lead);
    setMessages(prev => [...prev, { id: Date.now(), role: "visitor", text }]);
    setInput("");
    setTyping(true);
    timer.current = setTimeout(() => {
      setLead(result.lead);
      setIntent(result.intent);
      setMessages(prev => [...prev, { id: Date.now() + 1, role: "assistant", text: result.reply }]);
      setHistory(prev => [...prev, `${result.intent}: ${text.slice(0, 58)}`]);
      setTyping(false);
      sessionStorage.setItem("modus-demo-lead", JSON.stringify(result.lead));
    }, reduced ? 100 : 850);
  }
  function reset() {
    if (timer.current) clearTimeout(timer.current);
    setMessages([greeting]); setLead(emptyLead); setIntent("Explorando"); setHistory([]); setInput(""); setTyping(false);
    sessionStorage.removeItem("modus-demo-lead"); sessionStorage.removeItem("modus-demo-session");
  }
  return <DemoShell kind="ai" title="modus.ai" description="Inteligência no primeiro contato. Converse com o agente e acompanhe a qualificação do lead em tempo real.">
    <div className="grid min-h-[620px] overflow-hidden border border-line-strong lg:grid-cols-[minmax(0,1fr)_340px]">
      <section aria-label="Conversa simulada" className="flex min-h-[590px] flex-col">
        <div className="flex items-center justify-between border-b border-line bg-carbon-2 px-5 py-4">
          <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center bg-lime text-carbon"><Sparkles size={18}/></span><div><strong className="block font-display text-sm">Atendimento Modus.AI</strong><span className="text-xs text-graphite">Ambiente de demonstração</span></div></div>
          <button type="button" onClick={reset} className="flex items-center gap-2 p-2 text-xs text-graphite hover:text-lime" aria-label="Reiniciar conversa"><RotateCcw size={15}/> <span className="hidden sm:inline">Reiniciar</span></button>
        </div>
        <div aria-live="polite" aria-relevant="additions" className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-7">
          <AnimatePresence initial={false}>{messages.map(m => <motion.div key={m.id} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.role === "visitor" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed sm:max-w-[72%] ${m.role === "visitor" ? "bg-lime text-carbon" : "border border-line bg-carbon-2 text-soft"}`}><span className="mb-1 block text-[10px] font-bold uppercase tracking-widest opacity-55">{m.role === "visitor" ? "Você" : "Modus.AI"}</span>{m.text}</div>
          </motion.div>)}</AnimatePresence>
          {typing && <div className="inline-flex items-center gap-2 border border-line bg-carbon-2 px-4 py-3 text-xs text-graphite" role="status">Modus.AI está digitando <span className="animate-pulse text-lime">•••</span></div>}
          <div ref={end}/>
        </div>
        <div className="border-t border-line p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap gap-2" aria-label="Cenários de conversa">{demoScenarios.map(s => <button key={s.label} type="button" disabled={typing} onClick={() => send(s.prompt)} title={s.prompt} className="border border-line-strong px-3 py-2 text-left text-xs text-soft/75 hover:border-lime hover:text-lime disabled:opacity-40">{s.label}</button>)}</div>
          <form onSubmit={e => { e.preventDefault(); send(); }} className="flex gap-2"><input aria-label="Sua mensagem" value={input} onChange={e => setInput(e.target.value)} maxLength={500} placeholder="Escreva sua mensagem..." className="min-w-0 flex-1 border border-line-strong bg-carbon-2 px-4 py-3 text-sm outline-none placeholder:text-graphite focus:border-lime"/><button type="submit" disabled={!input.trim() || typing} aria-label="Enviar mensagem" className="flex w-12 items-center justify-center bg-lime text-carbon disabled:opacity-40"><Send size={18}/></button></form>
        </div>
      </section>
      <aside aria-label="Painel de inteligência" className="border-t border-line-strong bg-carbon-2 p-5 lg:border-l lg:border-t-0 sm:p-6">
        <p className="eyebrow text-lime">Inteligência / ao vivo</p><h2 className="mt-3 font-display text-2xl">Leitura do contato</h2>
        <div className="mt-7 grid grid-cols-2 gap-3"><div className="border border-line p-3"><span className="block text-xs text-graphite">Intenção</span><strong className="mt-2 block text-sm">{intent}</strong></div><div className="border border-line p-3"><span className="block text-xs text-graphite">Qualificação</span><strong className={`mt-2 block text-sm ${lead.qualified ? "text-lime" : ""}`}>{lead.qualified ? "Qualificado" : "Em andamento"}</strong></div></div>
        <h3 className="mt-8 text-xs font-semibold uppercase tracking-widest text-graphite">Dados identificados</h3><dl className="mt-3 divide-y divide-line border-y border-line">{fields.map(({key,label}) => <div key={key} className="flex justify-between gap-3 py-2.5 text-xs"><dt className="text-graphite">{label}</dt><dd className="max-w-[60%] break-words text-right">{key === "qualified" ? "" : lead[key] || "Aguardando"}</dd></div>)}</dl>
        <h3 className="mt-8 text-xs font-semibold uppercase tracking-widest text-graphite">Histórico do atendimento</h3><ol className="mt-3 max-h-36 space-y-2 overflow-y-auto text-xs text-soft/70">{history.length ? history.map((entry,i) => <li key={i} className="border-l border-lime/50 pl-3">{entry}</li>) : <li className="text-graphite">A conversa ainda não começou.</li>}</ol>
        <Link href="/demos/modus-flow" className="mt-8 flex items-center justify-between bg-lime px-4 py-3 text-sm font-semibold text-carbon hover:bg-soft">Ver execução no Modus.Flow <ArrowRight size={17}/></Link>
      </aside>
    </div>
  </DemoShell>;
}
