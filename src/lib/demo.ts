export type Lead = {
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  volume: string;
  urgency: string;
  qualified: boolean;
};

export const emptyLead: Lead = {
  name: "", company: "", email: "", phone: "", interest: "", volume: "", urgency: "", qualified: false,
};

export const sampleLead: Lead = {
  name: "Marina Costa", company: "Ateliê Norte", email: "marina@atelienorte.com.br",
  phone: "(81) 99999-0000", interest: "Atendimento e vendas", volume: "80 contatos/semana",
  urgency: "Este mês", qualified: true,
};

export function interpret(input: string, current: Lead): { lead: Lead; reply: string; intent: string } {
  const t = input.trim();
  const s = t.toLocaleLowerCase("pt-BR");
  const lead = { ...current };
  const email = t.match(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/)?.[0];
  const phone = t.match(/(?:\+?55\s?)?\(?\d{2}\)?\s?9?\d{4}[-\s]?\d{4}/)?.[0];
  const name = t.match(/(?:me chamo|meu nome é|sou a|sou o)\s+([A-Za-zÀ-ÿ]+(?:\s+[A-Za-zÀ-ÿ]+){0,2})/i)?.[1];
  const company = t.match(/(?:empresa|negócio|da empresa|na empresa)\s+(?:é\s+|se chama\s+)?([A-Za-zÀ-ÿ0-9][\wÀ-ÿ .&-]{1,35})/i)?.[1];
  if (email) lead.email = email;
  if (phone) lead.phone = phone;
  if (name) lead.name = name.trim();
  if (company) lead.company = company.trim().replace(/[.!?,;]$/, "");
  const volume = s.match(/\d+\s*(?:leads|contatos|mensagens|clientes|atendimentos)(?:\s*(?:por|\/|a cada)\s*(?:dia|semana|mês))?/);
  if (volume) lead.volume = volume[0];
  if (/urgente|essa semana|esta semana|este mês|esse mês|agora/.test(s)) lead.urgency = /semana/.test(s) ? "Esta semana" : /mês/.test(s) ? "Este mês" : "Imediata";
  else if (/próximo mês|sem pressa/.test(s)) lead.urgency = "Planejamento";
  let intent = "Explorando";
  let reply: string;
  if (/preço|valor|quanto custa|orçamento|proposta/.test(s)) {
    intent = "Proposta comercial";
    reply = "O investimento depende do volume de atendimentos e das ferramentas envolvidas. Para dimensionar uma proposta, quantos contatos vocês recebem por dia ou semana?";
  } else if (/agend|reserva|marcar horário/.test(s)) {
    intent = "Agendamentos";
    lead.interest = "Agendamentos";
    reply = "Podemos entender o pedido, consultar regras de disponibilidade e encaminhar a reserva. Qual é o volume de agendamentos e em que sistema sua equipe trabalha hoje?";
  } else if (/whatsapp|atend|responder|suporte/.test(s)) {
    intent = "Atendimento";
    lead.interest = "Atendimento";
    reply = "A Modus.AI pode responder perguntas frequentes e identificar quando uma conversa precisa da equipe. Hoje o atendimento chega por WhatsApp, site ou ambos? Quantos contatos recebem por semana?";
  } else if (/venda|lead|qualific|crm/.test(s)) {
    intent = "Vendas";
    lead.interest = "Atendimento e vendas";
    reply = "Posso qualificar interesse, prazo e volume e passar o contexto para o vendedor. A Modus.Flow registra e distribui essas informações. Qual é sua empresa e quantos leads chegam por semana?";
  } else if (/integr|automat|flow/.test(s)) {
    intent = "Integração";
    lead.interest = "Integração de processos";
    reply = "Aqui a IA entende a conversa; o Flow executa as etapas, como registrar no CRM e avisar a equipe. Qual processo você gostaria de conectar primeiro?";
  } else if (name || company || email || phone || volume || /urgente|semana|mês|pressa/.test(s)) {
    intent = lead.interest ? "Qualificação" : "Identificação";
    reply = lead.interest
      ? "Anotei essas informações. Para qualificar o contato, preciso do nome, empresa, e-mail e volume de atendimentos. Você pode me contar o que ainda falta?"
      : "Prazer! Qual desafio você quer resolver: atendimento, vendas, agendamentos ou integração de processos?";
  } else {
    reply = "Posso mostrar como a Modus.AI atende e qualifica contatos. Conte o desafio da sua empresa ou escolha uma sugestão abaixo.";
  }
  lead.qualified = Boolean(lead.name && lead.company && lead.email && lead.interest && lead.volume);
  if (lead.qualified) reply = `Perfeito, ${lead.name.split(" ")[0]}. Registrei ${lead.company}, ${lead.volume} e o interesse em ${lead.interest.toLowerCase()}. O contato está qualificado para uma conversa comercial. Abra a Modus.Flow para ver o encaminhamento simulado.`;
  return { lead, reply, intent };
}
