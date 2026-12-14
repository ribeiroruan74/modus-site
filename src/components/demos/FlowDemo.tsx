"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, CircleAlert, Play, RotateCcw, Grip, Workflow } from "lucide-react";
import { DemoShell } from "./DemoShell";
import { emptyLead, pendingLead, sampleLead, type Lead } from "@/lib/demo";

type Status = "aguardando" | "executando" | "concluído" | "erro";
type Node = { id: string; title: string; detail: string; x: number; y: number };
const initial: Node[] = [
  { id: "receive", title: "Recebimento de lead", detail: "Captura os dados qualificados pela Modus.AI.", x: 28, y: 145 },
  { id: "analysis", title: "Análise por IA", detail: "Consolida intenção, contexto e volume.", x: 270, y: 145 },
  { id: "decision", title: "Decisão de qualificação", detail: "Direciona o lead conforme os dados disponíveis.", x: 512, y: 145 },
  { id: "crm", title: "Registro no CRM", detail: "Cria uma ficha comercial fictícia.", x: 754, y: 55 },
  { id: "notify", title: "Notificação do vendedor", detail: "Prepara um resumo para a equipe de vendas.", x: 996, y: 55 },
  { id: "nurture", title: "Nutrição de leads", detail: "Insere o contato em uma jornada de acompanhamento simulada.", x: 754, y: 270 },
];
const edges: [string,string][] = [["receive","analysis"],["analysis","decision"],["decision","crm"],["crm","notify"],["decision","nurture"]];
const labels: Record<Status,string> = { aguardando: "Aguardando", executando: "Executando", concluído: "Concluído", erro: "Erro" };
const blank = (): Record<string,Status> => Object.fromEntries(initial.map(n => [n.id,"aguardando"])) as Record<string,Status>;
type Run = { id: number; outcome: string; time: string };

export function FlowDemo() {
  const [nodes,setNodes] = useState(initial);
  const [selected,setSelected] = useState("receive");
  const [statuses,setStatuses] = useState<Record<string,Status>>(blank);
  const [lead,setLead] = useState<Lead>(sampleLead);
  const [running,setRunning] = useState(false);
  const [logs,setLogs] = useState<string[]>([]);
  const [runs,setRuns] = useState<Run[]>([]);
  const [fail,setFail] = useState(false);
  const runToken = useRef(0);
  const pointer = useRef<{ id: string; x: number; y: number; startX: number; startY: number } | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    try { const raw = sessionStorage.getItem("modus-demo-lead"); if (raw) setLead({ ...emptyLead, ...JSON.parse(raw) }); } catch { /* dados da demo opcionais */ }
  }, []);
  useEffect(() => () => { runToken.current++; }, []);
  const current = nodes.find(n => n.id === selected)!;
  const path = ["receive","analysis","decision",...(lead.qualified ? ["crm","notify"] : ["nurture"])];
  function chooseScenario(next: Lead) {
    runToken.current++;
    setRunning(false); setStatuses(blank()); setLogs([]); setSelected("receive");
    setLead(next); setFail(false);
  }
  const addLog = (s: string) => setLogs(prev => [...prev, `${new Date().toLocaleTimeString("pt-BR")} · ${s}`]);
  const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve,ms));

  async function execute() {
    if (running) return;
    const token = ++runToken.current;
    setRunning(true); setStatuses(blank()); setLogs([]);
    for (const id of path) {
      if (token !== runToken.current) return;
      const title = initial.find(n => n.id === id)!.title;
      setStatuses(prev => ({ ...prev,[id]:"executando" })); setSelected(id); addLog(`Iniciando: ${title}`);
      await wait(reduced ? 120 : 700);
      if (token !== runToken.current) return;
      if (fail && id === "crm") {
        setStatuses(prev => ({ ...prev,[id]:"erro" })); addLog("Erro simulado: CRM indisponível. Reinicie ou tente novamente.");
        setRuns(prev => [{id:Date.now(),outcome:"Erro no CRM",time:new Date().toLocaleTimeString("pt-BR")},...prev].slice(0,5));
        setRunning(false); return;
      }
      setStatuses(prev => ({ ...prev,[id]:"concluído" })); addLog(`Concluído: ${title}`);
    }
    const outcome = lead.qualified ? "Vendedor notificado" : "Lead em nutrição";
    addLog(`Execução finalizada: ${outcome}`);
    setRuns(prev => [{id:Date.now(),outcome,time:new Date().toLocaleTimeString("pt-BR")},...prev].slice(0,5));
    setRunning(false);
  }
  function reset() { runToken.current++; setRunning(false); setStatuses(blank()); setLogs([]); setSelected("receive"); setNodes(initial); setFail(false); pointer.current=null; }
  function onPointerDown(e: PointerEvent<HTMLButtonElement>, node: Node) {
    if (running) return;
    pointer.current = {id:node.id,x:e.clientX,y:e.clientY,startX:node.x,startY:node.y};
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: PointerEvent<HTMLButtonElement>) {
    const p=pointer.current; if (!p || p.id !== e.currentTarget.dataset.id) return;
    setNodes(prev => prev.map(n => n.id === p.id ? {...n,x:Math.max(0,Math.min(1010,p.startX+e.clientX-p.x)),y:Math.max(0,Math.min(390,p.startY+e.clientY-p.y))} : n));
  }
  return <DemoShell kind="flow" title="modus.flow" description="Execução do primeiro contato à próxima ação. Selecione etapas, reposicione nós e acompanhe cada estado da automação Lead to Sale.">
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border border-line-strong bg-carbon-2 p-4">
          <div className="flex items-center gap-3"><Workflow className="text-lime" size={20}/><div><strong className="block font-display">Lead to Sale</strong><span className="text-xs text-graphite">Modus.AI → Modus.Flow</span></div></div>
          <div className="flex gap-2"><button type="button" onClick={reset} className="flex items-center gap-2 border border-line-strong px-3 py-2 text-sm hover:border-lime" aria-label="Reiniciar automação"><RotateCcw size={15}/> Reiniciar</button><button type="button" disabled={running} onClick={execute} className="flex items-center gap-2 bg-lime px-4 py-2 text-sm font-semibold text-carbon disabled:opacity-50"><Play size={15}/> {running ? "Executando" : "Executar"}</button></div>
        </div>
        <fieldset className="flex flex-wrap items-center gap-2 border border-line p-3 text-xs"><legend className="px-2 text-graphite">Cenário de qualificação</legend>
          <button type="button" onClick={() => chooseScenario(sampleLead)} disabled={running} aria-pressed={lead.qualified} className={`border px-3 py-2 disabled:opacity-50 ${lead.qualified ? "border-lime text-lime" : "border-line-strong"}`}>Qualificado → CRM e vendedor</button>
          <button type="button" onClick={() => chooseScenario(pendingLead)} disabled={running} aria-pressed={!lead.qualified} className={`border px-3 py-2 disabled:opacity-50 ${!lead.qualified ? "border-lime text-lime" : "border-line-strong"}`}>Pendente → nutrição</button>
          <span className="text-graphite">A seleção reinicia a execução atual.</span>
        </fieldset>
        <div className="overflow-x-auto border border-line-strong bg-carbon-2" aria-label="Canvas da automação">
          <div className="relative h-[470px] w-[1230px] bg-[radial-gradient(circle,#777c7830_1px,transparent_1px)] bg-[length:20px_20px]">
            <svg className="absolute inset-0 h-full w-full pointer-events-none" aria-hidden="true">
              {edges.map(([a,b]) => {const from=nodes.find(n=>n.id===a)!,to=nodes.find(n=>n.id===b)!;const x1=from.x+198,y1=from.y+42,x2=to.x,y2=to.y+42;return <path key={a+b} d={`M ${x1} ${y1} C ${x1+42} ${y1}, ${x2-42} ${y2}, ${x2} ${y2}`} fill="none" stroke={statuses[a]==="concluído" && path.includes(b) ? "#d5fa72" : "#777c7880"} strokeWidth="2" strokeDasharray={statuses[b]==="executando" ? "5 5" : undefined}/>;})}
            </svg>
            {nodes.map((n,i) => <motion.button key={n.id} type="button" data-id={n.id} onClick={() => setSelected(n.id)} onPointerDown={e=>onPointerDown(e,n)} onPointerMove={onPointerMove} onPointerUp={()=>{pointer.current=null}} onPointerCancel={()=>{pointer.current=null}} style={{left:n.x,top:n.y,touchAction:"none"}} className={`absolute w-[198px] cursor-grab border bg-carbon p-4 text-left shadow-xl active:cursor-grabbing ${selected===n.id ? "border-lime" : statuses[n.id]==="erro" ? "border-red-400" : "border-line-strong"}`} animate={reduced ? {} : {scale:statuses[n.id]==="executando" ? 1.04 : 1}}>
              <span className="flex items-center justify-between text-[10px] uppercase tracking-widest text-graphite">0{i+1} <Grip size={13}/></span>
              <strong className="mt-3 block font-display text-sm">{n.title}</strong>
              <span className={`mt-3 flex items-center gap-1.5 text-xs ${statuses[n.id]==="erro" ? "text-red-400" : statuses[n.id]==="concluído" ? "text-lime" : "text-graphite"}`}>{statuses[n.id]==="concluído" && <Check size={13}/>} {statuses[n.id]==="erro" && <CircleAlert size={13}/>} {labels[statuses[n.id]]}</span>
            </motion.button>)}
            <span className="absolute left-[730px] top-[18px] text-[10px] uppercase tracking-widest text-lime">Qualificado</span>
            <span className="absolute left-[730px] top-[425px] text-[10px] uppercase tracking-widest text-graphite">Pendente de qualificação</span>
          </div>
        </div>
        <p className="text-xs text-graphite">Arraste os nós para reorganizar a visualização. No celular, deslize o canvas horizontalmente.</p>
        <div className="grid gap-5 md:grid-cols-2">
          <section className="border border-line-strong p-5"><h2 className="font-display text-lg">Logs de execução</h2><div role="log" aria-live="polite" className="mt-4 h-40 overflow-y-auto border-t border-line pt-3 font-mono text-xs leading-7 text-soft/70">{logs.length ? logs.map((s,i)=><p key={i}>{s}</p>) : <p className="text-graphite">Execute o fluxo para acompanhar as etapas.</p>}</div></section>
          <section className="border border-line-strong p-5"><h2 className="font-display text-lg">Histórico de execuções</h2><ol className="mt-4 h-40 overflow-y-auto border-t border-line pt-3 text-xs">{runs.length ? runs.map(r=><li key={r.id} className="flex justify-between gap-3 border-b border-line py-2"><span>{r.outcome}</span><time className="text-graphite">{r.time}</time></li>) : <li className="text-graphite">Nenhuma execução nesta sessão.</li>}</ol></section>
        </div>
      </div>
      <aside className="self-start border border-line-strong bg-carbon-2 p-5 xl:sticky xl:top-5">
        <p className="eyebrow text-lime">Propriedades / etapa</p><h2 className="mt-3 font-display text-2xl">{current.title}</h2><p className="mt-3 text-sm leading-relaxed text-graphite">{current.detail}</p>
        <dl className="mt-6 divide-y divide-line border-y border-line text-sm"><div className="flex justify-between py-3"><dt className="text-graphite">Estado</dt><dd>{labels[statuses[selected]]}</dd></div><div className="flex justify-between py-3"><dt className="text-graphite">Tipo</dt><dd>{selected==="analysis"||selected==="decision" ? "Inteligência" : "Ação"}</dd></div></dl>
        <h3 className="mt-7 font-display text-lg">Contato da simulação</h3><p className="mt-3 text-sm text-soft/80">{lead.name || "Visitante sem nome"} · {lead.company || "Empresa não identificada"}</p><p className="mt-1 text-xs text-graphite">{lead.qualified ? "Qualificado: segue para CRM e vendedor." : "Pendente: segue para nutrição."}</p>
        <label className={`mt-7 flex items-center gap-3 border border-line px-3 py-3 text-xs ${lead.qualified && !running ? "cursor-pointer" : "cursor-not-allowed opacity-45"}`}><input type="checkbox" checked={fail} onChange={e=>setFail(e.target.checked)} disabled={running || !lead.qualified} className="accent-lime"/> Simular falha no CRM</label>
        {!lead.qualified && <p className="mt-2 text-xs text-graphite">Disponível apenas no caminho que passa pelo CRM.</p>}
        <Link href="/demos/modus-ai" className="mt-6 flex items-center justify-between text-sm text-lime hover:text-soft">Voltar à conversa AI <ArrowRight size={16}/></Link>
      </aside>
    </div>
  </DemoShell>;
}
