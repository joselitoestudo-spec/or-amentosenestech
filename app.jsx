import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { createRoot } from "react-dom/client";
import {
  LayoutDashboard, Users, ClipboardList, Package, Wallet, Settings as SettingsIcon,
  Plus, Search, X, Pencil, Trash2, Copy, ChevronRight, ChevronDown, ChevronLeft,
  Check, Phone, MessageCircle, Printer, Share2, ArrowLeft, Upload, TrendingUp,
  Clock, CheckCircle2, AlertCircle, Calendar, MapPin, CreditCard, Percent,
  Filter, Zap, Gauge, Building2, User, Save, Loader2, FileText, Wrench,
  ChevronsUpDown, RotateCcw, Info
} from "lucide-react";

/* ============================================================
   DADOS: Tabela de preços importada (Engehall / Meu Ajudante 2026)
   Fonte: PDF enviado pelo usuário — valores preservados, não inventados.
   ============================================================ */
const SERVICOS_SEED = [
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE INTERRUPTOR SIMPLES ou PULSADOR","min":55,"max":80,"medio":68},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE INTERRUPTOR TREE-WAY ou FOUR WAY","min":70,"max":90,"medio":80},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE INTERRUPTOR DUPLO ou BIPOLAR","min":70,"max":90,"medio":80},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE INTERRUPTOR E TOMADA ( Juntos )","min":70,"max":90,"medio":80},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE ARANDELA, PENDENTE OU SPOT COMUM","min":75,"max":110,"medio":93},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE LÂMPADA FLUORESCENTE ou LED (TUBULAR)","min":80,"max":105,"medio":93},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE LUSTRES SIMPLES ou LUMINÁRIA","min":105,"max":135,"medio":120},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE LUSTRES GRANDES ou LUMINÁRIA","min":160,"max":200,"medio":180},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE REFLETOR DE JARDIM","min":115,"max":150,"medio":133},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE REFLETOR DE POSTE COMUM","min":145,"max":200,"medio":173},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE REFLETOR DE POSTE COM LÂMPADA A VAPOR","min":145,"max":200,"medio":173},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE REATOR DE LÂMPADA A VAPOR","min":90,"max":120,"medio":105.5},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE FOTOCÉLULA ou SENSOR PRESENÇA","min":90,"max":140,"medio":115},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE REFLETOR LED + FOTOCÉLULA ou SENSOR DE PRESENÇA","min":80,"max":130,"medio":105},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE LUMINÁRIA DE EMERGÊNCIA DE SOBREPOR","min":90,"max":140,"medio":115},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE LUMINÁRIA DE EMERGÊNCIA DE EMBUTIR (caixinha 2x4)","min":70,"max":105,"medio":88},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE PERFIL DE LED (o metro linear)","min":180,"max":230,"medio":205},
{"categoria":"Iluminação","descricao":"INSTALAÇÃO DE LUMINÁRIA TUBULAR ou TROCA REATOR/LED","min":90,"max":130,"medio":110},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE TOMADA SIMPLES","min":45,"max":70,"medio":58},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE TOMADA DUPLA","min":55,"max":80,"medio":68},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE TOMADA TRIPLA","min":70,"max":90,"medio":80},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE TOMADA DE PISO E OU TELEFONE","min":70,"max":90,"medio":80},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE TOMADA INDUSTRIAL ( 3P+T )","min":105,"max":150,"medio":128},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE TOMADA DE SOBREPOR COM CANALETA","min":70,"max":90,"medio":80},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE CHAVE DE BÓIA SUPERIOR E INFERIOR (RESIDÊNCIA)","min":135,"max":175,"medio":155},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE VENTILADOR DE TETO","min":160,"max":200,"medio":180},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE VENTILADOR DE PAREDE","min":105,"max":125,"medio":115},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE CHUVEIRO ELÉTRICO SIMPLES","min":105,"max":125,"medio":115},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE CHUVEIRO LUXO (Eletrônico/Pressurizado/Ducha)","min":160,"max":180,"medio":170},
{"categoria":"Ponto de Utilização","descricao":"TROCA DE RESISTÊNCIA DE CHUVEIRO (Elétrico ou Eletrônico)","min":90,"max":115,"medio":103},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE TORNEIRA ELÉTRICA","min":105,"max":120,"medio":113},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE CAMPAINHA ATÉ 20 MTS","min":80,"max":100,"medio":90},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE INTERFONE 1 CHAMADA","min":170,"max":230,"medio":200},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE INTERFONE 2 CHAMADAS","min":220,"max":170,"medio":195},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE INTERFONE 4 CHAMADAS","min":480,"max":550,"medio":515},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE VÍDEO PORTEIRO","min":205,"max":230,"medio":218},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE CÂMERA CFTV 1 CÂMERA WI-FI (sem ponto elétrico)","min":170,"max":210,"medio":190},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE CÂMERAS CFTV 3 CÂMERAS WI-FI (sem ponto elétrico)","min":410,"max":450,"medio":430},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE PORTÃO ELETRÔNICO DESLIZANTE","min":300,"max":350,"medio":325},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE PORTÃO ELETRÔNICO PIVOTANTE E/OU BASCULANTE","min":560,"max":610,"medio":585},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE BOTOEIRA PARA FECHADURA ELETRÔNICA (Portão Social)","min":70,"max":100,"medio":85},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE FECHADURA ELETRÔNICA (Portão Social)","min":170,"max":200,"medio":185},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE EXAUSTOR COZINHA OU BANHEIRO","min":260,"max":300,"medio":280},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE SISTEMA DE ALARME RESIDENCIAL","min":900,"max":1200,"medio":1050},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE AQUECEDOR ELÉTRICO (com passagem de cabos)","min":2330,"max":3200,"medio":2765},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE DETECTOR DE FUMAÇA (varia c/ dificuldade/altura/distância)","min":1290,"max":1800,"medio":1545},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE CERCA ELÉTRICA (cobrado por metro de cerca)","min":70,"max":110,"medio":90},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE NOBREAK","min":325,"max":360,"medio":343},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE AQUECEDOR A GÁS","min":350,"max":450,"medio":400},
{"categoria":"Ponto de Utilização","descricao":"INSTALAÇÃO DE TERMOSTATO ou TEMPORIZADOR","min":105,"max":150,"medio":128},
{"categoria":"Quadros de Distribuição / Painel","descricao":"SUBSTITUIÇÃO DE DISJUNTOR MONOFÁSICO","min":60,"max":80,"medio":70},
{"categoria":"Quadros de Distribuição / Painel","descricao":"SUBSTITUIÇÃO DE DISJUNTOR BIFÁSICO","min":80,"max":100,"medio":90},
{"categoria":"Quadros de Distribuição / Painel","descricao":"SUBSTITUIÇÃO DE DISJUNTOR TRIFÁSICO","min":120,"max":130,"medio":115},
{"categoria":"Quadros de Distribuição / Painel","descricao":"INSTALAÇÃO DE IDR (Interruptor Diferencial Residual)","min":150,"max":170,"medio":160},
{"categoria":"Quadros de Distribuição / Painel","descricao":"INSTALAÇÃO DE DPS - Dispositivo de Proteção Contra Surtos","min":120,"max":140,"medio":130},
{"categoria":"Quadros de Distribuição / Painel","descricao":"INSTALAÇÃO DE BARRAMENTO PENTE MONOPOLAR NO QDC","min":70,"max":90,"medio":80},
{"categoria":"Quadros de Distribuição / Painel","descricao":"INSTALAÇÃO DE BARRAMENTO PENTE BIPOLAR NO QDC","min":80,"max":100,"medio":90},
{"categoria":"Quadros de Distribuição / Painel","descricao":"INSTALAÇÃO DE BARRAMENTO PENTE TRIPOLAR NO QDC","min":90,"max":110,"medio":100},
{"categoria":"Quadros de Distribuição / Painel","descricao":"INSTALAÇÃO DE BARRAMENTO DE NEUTRO E/OU TERRA","min":100,"max":120,"medio":110},
{"categoria":"Quadros de Distribuição / Painel","descricao":"INSTALAÇÃO DE HASTE DE ATERRAMENTO","min":250,"max":500,"medio":350},
{"categoria":"Quadros de Distribuição / Painel","descricao":"INSTALAÇÃO DE CONTATOR E/OU RELÉ TÉRMICO","min":200,"max":250,"medio":230},
{"categoria":"Quadros de Distribuição / Painel","descricao":"INSTALAÇÃO E MONTAGEM QDC (6 CIRCUITOS + DR + DPS)","min":650,"max":800,"medio":725},
{"categoria":"Quadros de Distribuição / Painel","descricao":"INSTALAÇÃO E MONTAGEM QDC (12 CIRCUITOS + DR + DPS)","min":850,"max":1000,"medio":925},
{"categoria":"Quadros de Distribuição / Painel","descricao":"INSTALAÇÃO E MONTAGEM QDC (18 CIRCUITOS + DR + DPS)","min":1000,"max":1500,"medio":1250},
{"categoria":"Quadros de Distribuição / Painel","descricao":"INSTALAÇÃO E MONTAGEM QDC (24 CIRCUITOS + DR + DPS)","min":1500,"max":3000,"medio":2300},
{"categoria":"Passagem de Cabos (até 20m)","descricao":"ENTRADA MONOFÁSICA (QM PARA QDC)","min":220,"max":250,"medio":230},
{"categoria":"Passagem de Cabos (até 20m)","descricao":"ENTRADA BIFÁSICA OU TRIFÁSICA (QM PARA QDC)","min":250,"max":300,"medio":280},
{"categoria":"Passagem de Cabos (até 20m)","descricao":"ALIMENTAÇÃO PARA MOTORES","min":300,"max":350,"medio":325},
{"categoria":"Solução de Problemas Elétricos","descricao":"CURTO CIRCUITO MONOFÁSICO","min":130,"max":600,"medio":400},
{"categoria":"Solução de Problemas Elétricos","descricao":"CURTO CIRCUITO BIFÁSICO","min":200,"max":1000,"medio":600},
{"categoria":"Solução de Problemas Elétricos","descricao":"CURTO CIRCUITO TRIFÁSICO","min":300,"max":1200,"medio":800},
{"categoria":"Padrão de Entrada","descricao":"INSTALAÇÃO DE MEDIDOR - Padrão Monofásico 127V ou 220V","min":1200,"max":1800,"medio":1500},
{"categoria":"Padrão de Entrada","descricao":"INSTALAÇÃO DE MEDIDOR - Padrão Bifásico 220V","min":1400,"max":2000,"medio":1700},
{"categoria":"Padrão de Entrada","descricao":"INSTALAÇÃO DE MEDIDOR - Padrão Trifásico 220V","min":2000,"max":2500,"medio":2250},
{"categoria":"Carregador Veicular","descricao":"INSTALAÇÃO DE CARREGADOR VEICULAR","min":1200,"max":1800,"medio":1500},
{"categoria":"Automação Residencial","descricao":"INSTALAÇÃO DE INTERRUPTOR INTELIGENTE","min":150,"max":300,"medio":225},
{"categoria":"Automação Residencial","descricao":"INSTALAÇÃO DE MINI RELÉ INTERRUPTOR","min":200,"max":300,"medio":250},
{"categoria":"Automação Residencial","descricao":"INSTALAÇÃO DE RELÉ DE IMPULSO","min":150,"max":220,"medio":175},
{"categoria":"Automação Residencial","descricao":"INSTALAÇÃO DE RELÉ DIMMER","min":200,"max":300,"medio":250},
{"categoria":"Automação Residencial","descricao":"INSTALAÇÃO E CONFIGURAÇÃO DE CONTROLE REMOTO UNIVERSAL","min":110,"max":150,"medio":130},
{"categoria":"Automação Residencial","descricao":"INSTALAÇÃO DE TOMADA INTELIGENTE","min":150,"max":200,"medio":175},
{"categoria":"Automação Residencial","descricao":"INSTALAÇÃO DE MINI RELÉ CONTROLE DE PERSIANA","min":200,"max":300,"medio":250},
{"categoria":"Automação Residencial","descricao":"INSTALAÇÃO E CONFIGURAÇÃO DE HUB","min":200,"max":250,"medio":225},
{"categoria":"Automação Residencial","descricao":"INSTALAÇÃO E CONFIGURAÇÃO DE ROTEADOR","min":150,"max":300,"medio":225},
{"categoria":"Automação Residencial","descricao":"INSTALAÇÃO E CONFIGURAÇÃO DE FECHADURA INTELIGENTE","min":250,"max":400,"medio":325},
{"categoria":"Automação Residencial","descricao":"INSTALAÇÃO E CONFIGURAÇÃO DE ASSISTENTE VIRTUAL","min":200,"max":300,"medio":250},
].map((s, i) => ({
  id: "svc_seed_" + i,
  categoria: s.categoria,
  descricao: s.descricao,
  unidade: "un",
  precoMin: s.min,
  precoMax: s.max,
  precoMedio: s.medio,
  ajustePercentual: null, // null = usa ajuste global
  ativo: true,
  origem: "tabela_2026",
}));

const CATEGORIAS_ORDEM = [
  "Iluminação", "Ponto de Utilização", "Quadros de Distribuição / Painel",
  "Passagem de Cabos (até 20m)", "Solução de Problemas Elétricos",
  "Padrão de Entrada", "Carregador Veicular", "Automação Residencial", "CFTV / Outros",
];

const STATUS_LIST = [
  { id: "orcamento", label: "Orçamento", color: "#6B7280", bg: "#F3F4F6" },
  { id: "aguardando", label: "Aguardando aprovação", color: "#B5651D", bg: "#FBEBDD" },
  { id: "aprovado", label: "Aprovado", color: "#1B6E4F", bg: "#E3F5EC" },
  { id: "agendado", label: "Agendado", color: "#1B3A6B", bg: "#E5EBF7" },
  { id: "execucao", label: "Em execução", color: "#946200", bg: "#FCF0D6" },
  { id: "concluido", label: "Concluído", color: "#1B6E4F", bg: "#E3F5EC" },
  { id: "cancelado", label: "Cancelado", color: "#A1272C", bg: "#FAE4E4" },
  { id: "pago", label: "Pago", color: "#1B6E4F", bg: "#E3F5EC" },
  { id: "parcial", label: "Parcialmente pago", color: "#946200", bg: "#FCF0D6" },
];

const FORMAS_PAGAMENTO = ["Pix", "Dinheiro", "Cartão de crédito", "Cartão de débito", "Transferência", "Boleto", "Outro"];
const GARANTIA_OPCOES = ["30 dias", "60 dias", "90 dias", "180 dias", "1 ano", "Personalizada"];

/* ============================================================
   UTILITÁRIOS
   ============================================================ */
const fmtBRL = (v) => (Number(v) || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const fmtNum = (v) => (Number(v) || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtDate = (d) => {
  if (!d) return "—";
  const dt = typeof d === "string" ? new Date(d) : d;
  if (isNaN(dt.getTime())) return "—";
  return dt.toLocaleDateString("pt-BR");
};
const fmtDateTime = (d) => {
  if (!d) return "—";
  const dt = typeof d === "string" ? new Date(d) : d;
  if (isNaN(dt.getTime())) return "—";
  return dt.toLocaleDateString("pt-BR") + " às " + dt.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
};
const uid = (p = "id") => p + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
const todayISO = () => new Date().toISOString();
const addDays = (dateStr, days) => {
  const d = dateStr ? new Date(dateStr) : new Date();
  d.setDate(d.getDate() + Number(days || 0));
  return d.toISOString();
};

function precoAjustado(servico, ajusteGlobalPct) {
  const pct = servico.ajustePercentual !== null && servico.ajustePercentual !== undefined
    ? servico.ajustePercentual : ajusteGlobalPct;
  return Math.round(servico.precoMedio * (1 + pct / 100) * 100) / 100;
}

function calcItemSubtotal(item) {
  const bruto = (Number(item.quantidade) || 0) * (Number(item.valorUnitario) || 0);
  let desconto = 0;
  if (item.desconto && item.desconto.valor) {
    desconto = item.desconto.tipo === "percentual" ? bruto * (Number(item.desconto.valor) / 100) : Number(item.desconto.valor);
  }
  return Math.max(0, bruto - desconto);
}

function calcDeslocamento(d) {
  if (!d) return 0;
  if (d.tipo === "fixo") return Number(d.valorFixo || 0) + Number(d.pedagio || 0) + Number(d.outros || 0);
  return (Number(d.distanciaKm || 0) * Number(d.valorPorKm || 0)) + Number(d.pedagio || 0) + Number(d.outros || 0);
}

function calcTotais(orc) {
  const itensServico = (orc.itens || []).filter((i) => i.tipo === "servico");
  const itensMaterial = (orc.itens || []).filter((i) => i.tipo === "material");
  const maoDeObra = itensServico.reduce((s, i) => s + calcItemSubtotal(i), 0);
  const materiais = itensMaterial.reduce((s, i) => s + calcItemSubtotal(i), 0);
  const deslocamento = calcDeslocamento(orc.deslocamento);
  const subtotal = maoDeObra + materiais + deslocamento;
  let descontoGeralValor = 0;
  if (orc.descontoGeral && orc.descontoGeral.valor) {
    descontoGeralValor = orc.descontoGeral.tipo === "percentual"
      ? subtotal * (Number(orc.descontoGeral.valor) / 100) : Number(orc.descontoGeral.valor);
  }
  const total = Math.max(0, subtotal - descontoGeralValor);
  const pago = (orc.pagamentos || []).reduce((s, p) => s + Number(p.valor || 0), 0);
  return { maoDeObra, materiais, deslocamento, subtotal, descontoGeralValor, total, pago, restante: Math.max(0, total - pago) };
}

/* ============================================================
   ARMAZENAMENTO PERSISTENTE (localStorage do navegador)
   ============================================================ */
const STORAGE_KEY = "eletricista_os_app_v1";

const DEFAULT_STATE = {
  empresa: {
    nome: "", nomeFantasia: "", cpfCnpj: "", telefone: "", whatsapp: "", email: "",
    endereco: "", cidade: "Jaboatão dos Guararapes", estado: "PE", instagram: "", logo: "",
  },
  config: {
    ajusteRegionalGlobal: 0,
    margemPadraoMaterial: 20,
    validadeOrcamentoDias: 7,
    garantiaPadrao: "90 dias",
    prefixoOrcamento: "ORC",
    prefixoOS: "OS",
    proximoNumeroOrcamento: 1,
    proximoNumeroOS: 1,
    formasPagamentoAtivas: [...FORMAS_PAGAMENTO],
    termos: "Este orçamento não inclui serviços não especificados acima. Eventuais adicionais serão orçados à parte. Material de terceiros (quando fornecido pelo cliente) não possui garantia de mão de obra sobre defeito de fábrica.",
  },
  clientes: [],
  servicos: SERVICOS_SEED,
  materiais: [],
  orcamentos: [],
};

function useAppState() {
  const [state, setState] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const saveTimer = useRef(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setState({ ...DEFAULT_STATE, ...parsed,
          empresa: { ...DEFAULT_STATE.empresa, ...(parsed.empresa || {}) },
          config: { ...DEFAULT_STATE.config, ...(parsed.config || {}) },
          servicos: parsed.servicos && parsed.servicos.length ? parsed.servicos : SERVICOS_SEED,
        });
      } else {
        setState(DEFAULT_STATE);
      }
    } catch (e) {
      setState(DEFAULT_STATE);
    } finally {
      setLoading(false);
    }
  }, []);

  const persist = useCallback((next) => {
    setState(next);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    setSaving(true);
    saveTimer.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (e) {
        console.error("Erro ao salvar:", e);
      } finally {
        setSaving(false);
      }
    }, 400);
  }, []);

  return { state, setState: persist, loading, saving };
}

/* ============================================================
   COMPONENTES DE UI GENÉRICOS
   ============================================================ */
function LcdTotal({ label, value, size = "lg", tone = "amber" }) {
  const toneMap = {
    amber: { fg: "#FFB92E", glow: "rgba(255,185,46,0.35)" },
    green: { fg: "#5CF29A", glow: "rgba(92,242,154,0.3)" },
  };
  const t = toneMap[tone];
  return (
    <div style={{
      background: "linear-gradient(160deg,#12181f,#1b232c)",
      borderRadius: 10, padding: size === "lg" ? "14px 18px" : "8px 12px",
      border: "1px solid #2a333d", boxShadow: "inset 0 2px 6px rgba(0,0,0,0.5)",
    }}>
      <div style={{ fontSize: 10, letterSpacing: "0.12em", color: "#8b98a5", fontFamily: "'IBM Plex Mono', monospace", textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
      <div style={{
        fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600,
        fontSize: size === "lg" ? 26 : 16, color: t.fg,
        textShadow: `0 0 10px ${t.glow}`, letterSpacing: "0.02em",
      }}>{fmtBRL(value)}</div>
    </div>
  );
}

function Badge({ statusId }) {
  const s = STATUS_LIST.find((x) => x.id === statusId) || STATUS_LIST[0];
  return (
    <span style={{ background: s.bg, color: s.color, fontWeight: 600 }} className="text-xs px-2 py-1 rounded-full whitespace-nowrap">
      {s.label}
    </span>
  );
}

function Field({ label, children, hint, required }) {
  return (
    <label className="block mb-3">
      <span className="block text-xs font-semibold t-text-slate-light mb-1 uppercase tracking-wide">
        {label}{required && <span className="t-text-copper"> *</span>}
      </span>
      {children}
      {hint && <span className="block t-11 t-text-gray mt-1">{hint}</span>}
    </label>
  );
}

const inputCls = "w-full border t-border-light rounded-lg px-3 py-2.5 t-15 t-text-ink bg-white t-input-focus";
const selectCls = inputCls + " appearance-none";
const btnPrimary = "t-bg-navy text-white font-semibold rounded-lg px-4 py-2.5 flex items-center justify-center gap-2 active:scale-95 transition disabled:opacity-50";
const btnAccent = "t-bg-copper text-white font-semibold rounded-lg px-4 py-2.5 flex items-center justify-center gap-2 active:scale-95 transition disabled:opacity-50";
const btnGhost = "border t-border-light t-text-slate font-semibold rounded-lg px-4 py-2.5 flex items-center justify-center gap-2 active:scale-95 transition bg-white";
const btnDanger = "t-text-red font-semibold rounded-lg px-3 py-2 flex items-center justify-center gap-1.5 active:scale-95 transition";

function Modal({ open, onClose, title, children, footer, wide }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className={`relative t-bg-cream w-full ${wide ? "sm:max-w-2xl" : "sm:max-w-md"} sm:rounded-2xl rounded-t-2xl t-maxh-92vh flex flex-col shadow-2xl`}>
        <div className="flex items-center justify-between px-5 py-4 border-b t-border-cream shrink-0">
          <h3 className="font-bold t-text-ink text-lg">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:t-bg-cream-hover"><X size={20} /></button>
        </div>
        <div className="overflow-y-auto px-5 py-4 flex-1">{children}</div>
        {footer && <div className="px-5 py-3 border-t t-border-cream flex gap-2 shrink-0 t-bg-cream sm:rounded-b-2xl">{footer}</div>}
      </div>
    </div>
  );
}

function EmptyState({ icon: Icon, title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6">
      <div className="w-14 h-14 rounded-2xl t-bg-tan flex items-center justify-center mb-3">
        <Icon size={26} className="t-text-copper" />
      </div>
      <p className="font-bold t-text-ink">{title}</p>
      <p className="text-sm t-text-muted mt-1 max-w-xs">{subtitle}</p>
      {action}
    </div>
  );
}

/* ============================================================
   APP RAIZ
   ============================================================ */
function App() {
  const { state, setState, loading, saving } = useAppState();
  const [tab, setTab] = useState("dashboard");
  const [route, setRoute] = useState({ view: null, id: null }); // navegação para detalhe

  if (loading || !state) {
    return (
      <div className="t-minh-600 flex items-center justify-center t-bg-cream">
        <div className="flex flex-col items-center gap-3 t-text-muted">
          <Loader2 className="animate-spin" size={28} />
          <span className="text-sm font-medium">Carregando sistema…</span>
        </div>
      </div>
    );
  }

  const update = (fn) => setState(fn(state));

  const NAV = [
    { id: "dashboard", label: "Início", icon: LayoutDashboard },
    { id: "clientes", label: "Clientes", icon: Users },
    { id: "orcamentos", label: "Orç. / OS", icon: ClipboardList },
    { id: "precos", label: "Preços", icon: Gauge },
    { id: "materiais", label: "Materiais", icon: Package },
    { id: "financeiro", label: "Financeiro", icon: Wallet },
    { id: "config", label: "Ajustes", icon: SettingsIcon },
  ];

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif" }} className="w-full max-w-md mx-auto t-bg-cream t-minh-640 flex flex-col relative" >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Barlow+Condensed:wght@600;700&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .font-display { font-family: 'Barlow Condensed', sans-serif; letter-spacing: 0.01em; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-thumb { background: #d8d3c5; border-radius: 3px; }
        @media print {
          .no-print { display: none !important; }
          .print-only { display: block !important; }
        }
        .print-only { display: none; }

        /* ---- Paleta de cores (classes utilitárias próprias, já que o
           ambiente de artefatos não compila classes arbitrárias tipo bg-[#hex]) ---- */
        .t-bg-navy-dark { background-color: #1B2A34; }
        .t-bg-navy { background-color: #1B3A4B; }
        .t-bg-green { background-color: #1B6E4F; }
        .t-bg-copper { background-color: #B5651D; }
        .t-bg-green-light { background-color: #E3F5EC; }
        .t-bg-tan { background-color: #EAE6DA; }
        .t-bg-cream-mid { background-color: #F0EDE4; }
        .t-bg-cream { background-color: #F7F5F0; }
        .t-bg-red-light { background-color: #FAE4E4; }
        .t-bg-orange-light { background-color: #FBEBDD; }
        .t-bg-cream-hover { background-color: #eae7dd; }

        .t-border-navy-dark { border-color: #1B2A34; }
        .t-border-ink { border-color: #1c2126; }
        .t-border-copper { border-color: #B5651D; }
        .t-border-light { border-color: #d8dde2; }
        .t-border-cream { border-color: #e4e1d8; }
        .t-border-cream2 { border-color: #efece3; }
        .t-border-orange-light { border-color: #f0d3b2; }
        .t-border-cream3 { border-color: #f0ede4; }
        .t-border-cream4 { border-color: #f2f0e8; }

        .t-text-green { color: #1B6E4F; }
        .t-text-ink { color: #1c2126; }
        .t-text-slate { color: #3a4450; }
        .t-text-slate-light { color: #5a6472; }
        .t-text-muted { color: #6b7480; }
        .t-text-brown { color: #7a4a1a; }
        .t-text-gray { color: #8b98a5; }
        .t-text-red { color: #A1272C; }
        .t-text-copper { color: #B5651D; }
        .t-text-red-light { color: #FF8A80; }
        .t-text-placeholder { color: #a7afb8; }
        .t-text-faint { color: #c3c9cf; }

        .t-10 { font-size: 10px; }
        .t-11 { font-size: 11px; }
        .t-13 { font-size: 13px; }
        .t-15 { font-size: 15px; }

        .t-maxh-50vh { max-height: 50vh; }
        .t-maxh-92vh { max-height: 92vh; }
        .t-minh-600 { min-height: 600px; }
        .t-minh-640 { min-height: 640px; }

        .t-nav-shadow { box-shadow: 0 -2px 10px rgba(0,0,0,0.04); }

        .t-input-focus:focus { outline: none; box-shadow: 0 0 0 3px rgba(181,101,29,0.28); border-color: #B5651D; }
        input::placeholder, textarea::placeholder { color: #a7afb8; opacity: 1; }
      `}</style>

      <Header empresa={state.empresa} saving={saving} tab={tab} route={route} setRoute={setRoute} />

      <main className="flex-1 overflow-y-auto pb-20">
        {tab === "dashboard" && <Dashboard state={state} goTo={(t, r) => { setTab(t); if (r) setRoute(r); }} />}
        {tab === "clientes" && <ClientesView state={state} update={update} route={route} setRoute={setRoute} goTo={(t, r) => { setTab(t); setRoute(r || { view: null, id: null }); }} />}
        {tab === "orcamentos" && <OrcamentosView state={state} update={update} route={route} setRoute={setRoute} />}
        {tab === "precos" && <PrecosView state={state} update={update} />}
        {tab === "materiais" && <MateriaisView state={state} update={update} />}
        {tab === "financeiro" && <FinanceiroView state={state} update={update} setTab={setTab} setRoute={setRoute} />}
        {tab === "config" && <ConfigView state={state} update={update} />}
      </main>

      <nav className="no-print fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t t-border-cream flex justify-around items-stretch t-nav-shadow z-40">
        {NAV.map((n) => {
          const Icon = n.icon;
          const active = tab === n.id;
          return (
            <button key={n.id} onClick={() => { setTab(n.id); setRoute({ view: null, id: null }); }}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 py-2.5"
            >
              <Icon size={20} strokeWidth={active ? 2.6 : 2} color={active ? "#B5651D" : "#8b98a5"} />
              <span style={{ color: active ? "#B5651D" : "#8b98a5" }} className="t-10 font-semibold">{n.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function Header({ empresa, saving, tab, route, setRoute }) {
  const titles = { dashboard: "Painel", clientes: "Clientes", orcamentos: "Orçamentos & OS", precos: "Tabela de Preços", materiais: "Materiais", financeiro: "Financeiro", config: "Ajustes" };
  return (
    <header className="no-print sticky top-0 z-30 t-bg-navy-dark text-white px-4 pt-4 pb-3">
      <div className="flex items-center gap-3">
        {route.view ? (
          <button onClick={() => setRoute({ view: null, id: null })} className="p-1 -ml-1"><ArrowLeft size={20} /></button>
        ) : empresa.logo ? (
          <img src={empresa.logo} alt="logo" className="w-9 h-9 rounded-lg object-cover border border-white/20" />
        ) : (
          <div className="w-9 h-9 rounded-lg t-bg-copper flex items-center justify-center"><Zap size={18} /></div>
        )}
        <div className="flex-1 min-w-0">
          <div className="font-display font-bold text-lg leading-none truncate">{titles[tab]}</div>
          <div className="t-11 text-white/50 truncate">{empresa.nomeFantasia || empresa.nome || "Configure sua empresa em Ajustes"}</div>
        </div>
        <div className="t-10 text-white/40 flex items-center gap-1 shrink-0">
          {saving ? <><Loader2 size={11} className="animate-spin" /> salvando</> : <><Check size={11} /> salvo</>}
        </div>
      </div>
    </header>
  );
}

/* ============================================================
   DASHBOARD
   ============================================================ */
function Dashboard({ state, goTo }) {
  const orcs = state.orcamentos || [];
  const abertos = orcs.filter((o) => ["orcamento", "aguardando"].includes(o.status));
  const aprovados = orcs.filter((o) => o.status === "aprovado");
  const agendados = orcs.filter((o) => o.status === "agendado");
  const execucao = orcs.filter((o) => o.status === "execucao");
  const concluidos = orcs.filter((o) => ["concluido", "pago"].includes(o.status));
  const osAtivas = orcs.filter((o) => o.numeroOS);

  let faturamento = 0, aReceber = 0, custoMaterialEstimado = 0;
  orcs.forEach((o) => {
    if (["aprovado", "agendado", "execucao", "concluido", "pago", "parcial"].includes(o.status)) {
      const t = calcTotais(o);
      faturamento += t.total;
      aReceber += t.restante;
    }
  });
  const lucroEstimado = faturamento * 0.65; // estimativa simples (65% após materiais/desloc. típicos)

  const recentes = [...orcs].sort((a, b) => new Date(b.dataCriacao) - new Date(a.dataCriacao)).slice(0, 5);

  return (
    <div className="px-4 pt-4 space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <LcdTotal label="A receber" value={aReceber} tone="amber" />
        <LcdTotal label="Faturamento total" value={faturamento} tone="green" />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <StatChip label="Orçamentos" value={abertos.length} icon={ClipboardList} onClick={() => goTo("orcamentos", { view: null, filter: "orcamento" })} />
        <StatChip label="Aprovados" value={aprovados.length} icon={CheckCircle2} onClick={() => goTo("orcamentos", { view: null, filter: "aprovado" })} />
        <StatChip label="Agendados" value={agendados.length} icon={Calendar} onClick={() => goTo("orcamentos", { view: null, filter: "agendado" })} />
        <StatChip label="Em execução" value={execucao.length} icon={Wrench} onClick={() => goTo("orcamentos", { view: null, filter: "execucao" })} />
        <StatChip label="Concluídos" value={concluidos.length} icon={Check} onClick={() => goTo("orcamentos", { view: null, filter: "concluido" })} />
        <StatChip label="OS emitidas" value={osAtivas.length} icon={FileText} onClick={() => goTo("orcamentos", { view: null, filter: "os" })} />
      </div>

      <div className="bg-white rounded-2xl border t-border-cream p-4">
        <div className="flex items-center gap-2 t-text-ink font-bold mb-1"><TrendingUp size={16} className="t-text-green" /> Lucro estimado</div>
        <div className="font-mono text-2xl font-semibold t-text-green">{fmtBRL(lucroEstimado)}</div>
        <div className="t-11 t-text-gray mt-1">Estimativa aproximada sobre orçamentos aprovados em diante (65% do faturamento). Ajuste conforme seus custos reais.</div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-bold t-text-ink">Orçamentos recentes</h4>
          <button onClick={() => goTo("orcamentos")} className="text-xs font-semibold t-text-copper">ver todos</button>
        </div>
        {recentes.length === 0 ? (
          <EmptyState icon={ClipboardList} title="Nenhum orçamento ainda" subtitle="Crie seu primeiro orçamento na aba Orç. / OS." />
        ) : (
          <div className="space-y-2">
            {recentes.map((o) => {
              const cliente = state.clientes.find((c) => c.id === o.clienteId);
              const t = calcTotais(o);
              return (
                <button key={o.id} onClick={() => goTo("orcamentos", { view: "detalhe", id: o.id })} className="w-full text-left bg-white border t-border-cream rounded-xl p-3 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold t-text-ink text-sm truncate">{cliente ? cliente.nome : "Cliente não definido"}</div>
                    <div className="t-11 t-text-gray">{o.numeroOS ? `OS ${o.numeroOS}` : `Orç. ${o.numero}`} · {fmtDate(o.dataCriacao)}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-semibold text-sm t-text-ink">{fmtBRL(t.total)}</div>
                    <Badge statusId={o.status} />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function StatChip({ label, value, icon: Icon, onClick }) {
  return (
    <button onClick={onClick} className="bg-white border t-border-cream rounded-xl p-2.5 flex flex-col items-start gap-1 text-left">
      <Icon size={15} className="t-text-copper" />
      <div className="font-mono font-bold text-lg t-text-ink leading-none">{value}</div>
      <div className="t-10 t-text-gray font-medium leading-tight">{label}</div>
    </button>
  );
}

/* ============================================================
   CLIENTES
   ============================================================ */
function emptyCliente() {
  return { id: uid("cli"), nome: "", cpfCnpj: "", telefone: "", whatsapp: "", email: "", endereco: "", numero: "", complemento: "", bairro: "", cidade: "", estado: "PE", cep: "", observacoes: "", criadoEm: todayISO() };
}

function ClientesView({ state, update, route, setRoute }) {
  const [busca, setBusca] = useState("");
  const [modal, setModal] = useState(null); // cliente sendo editado, ou null

  const clientes = (state.clientes || []).filter((c) =>
    !busca || c.nome.toLowerCase().includes(busca.toLowerCase()) || (c.telefone || "").includes(busca)
  ).sort((a, b) => a.nome.localeCompare(b.nome));

  const salvar = (cli) => {
    update((s) => {
      const existe = s.clientes.some((c) => c.id === cli.id);
      const clientes = existe ? s.clientes.map((c) => (c.id === cli.id ? cli : c)) : [...s.clientes, cli];
      return { ...s, clientes };
    });
    setModal(null);
  };

  const excluir = (id) => {
    update((s) => ({ ...s, clientes: s.clientes.filter((c) => c.id !== id) }));
    setRoute({ view: null, id: null });
  };

  if (route.view === "detalhe" && route.id) {
    const cliente = state.clientes.find((c) => c.id === route.id);
    if (!cliente) { setRoute({ view: null, id: null }); return null; }
    const historico = (state.orcamentos || []).filter((o) => o.clienteId === cliente.id).sort((a, b) => new Date(b.dataCriacao) - new Date(a.dataCriacao));
    return (
      <div className="px-4 pt-4 space-y-4">
        <div className="bg-white rounded-2xl border t-border-cream p-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-bold text-lg t-text-ink">{cliente.nome}</h3>
              <p className="text-sm t-text-muted">{cliente.cpfCnpj || "CPF/CNPJ não informado"}</p>
            </div>
            <div className="flex gap-1">
              <button onClick={() => setModal(cliente)} className="p-2 rounded-lg t-bg-cream-mid"><Pencil size={16} /></button>
              <button onClick={() => { if (confirm("Excluir este cliente?")) excluir(cliente.id); }} className="p-2 rounded-lg t-bg-red-light t-text-red"><Trash2 size={16} /></button>
            </div>
          </div>
          <div className="mt-3 space-y-1.5 text-sm t-text-slate">
            {cliente.telefone && <div className="flex items-center gap-2"><Phone size={14} className="t-text-gray" /> {cliente.telefone}</div>}
            {cliente.endereco && <div className="flex items-center gap-2"><MapPin size={14} className="t-text-gray" /> {cliente.endereco}{cliente.numero ? `, ${cliente.numero}` : ""} {cliente.bairro ? `— ${cliente.bairro}` : ""}{cliente.cidade ? `, ${cliente.cidade}/${cliente.estado}` : ""}</div>}
            {cliente.observacoes && <div className="t-text-muted italic mt-1.5">{cliente.observacoes}</div>}
          </div>
          {cliente.whatsapp && (
            <a href={`https://wa.me/55${cliente.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className={btnPrimary + " mt-3 w-full"}>
              <MessageCircle size={16} /> Chamar no WhatsApp
            </a>
          )}
        </div>

        <div>
          <h4 className="font-bold t-text-ink mb-2">Histórico ({historico.length})</h4>
          {historico.length === 0 ? (
            <p className="text-sm t-text-gray">Nenhum orçamento ou OS registrado para este cliente.</p>
          ) : (
            <div className="space-y-2">
              {historico.map((o) => {
                const t = calcTotais(o);
                return (
                  <div key={o.id} className="bg-white border t-border-cream rounded-xl p-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-semibold">{o.numeroOS ? `OS ${o.numeroOS}` : `Orç. ${o.numero}`}</span>
                      <Badge statusId={o.status} />
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <span className="t-11 t-text-gray">{fmtDate(o.dataCriacao)} · {o.itens.length} item(ns)</span>
                      <span className="font-mono font-semibold text-sm">{fmtBRL(t.total)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <ClienteModal key={modal ? modal.id : "closed"} open={!!modal} cliente={modal} onClose={() => setModal(null)} onSave={salvar} />
      </div>
    );
  }

  return (
    <div className="px-4 pt-4">
      <div className="flex gap-2 mb-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 t-text-gray" />
          <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar cliente…" className={inputCls + " pl-9"} />
        </div>
        <button onClick={() => setModal(emptyCliente())} className={btnAccent + " px-3"}><Plus size={18} /></button>
      </div>

      {clientes.length === 0 ? (
        <EmptyState icon={Users} title="Nenhum cliente cadastrado" subtitle="Cadastre clientes para agilizar seus orçamentos." action={<button onClick={() => setModal(emptyCliente())} className={btnAccent + " mt-4"}><Plus size={16} /> Novo cliente</button>} />
      ) : (
        <div className="space-y-2 pb-2">
          {clientes.map((c) => (
            <button key={c.id} onClick={() => setRoute({ view: "detalhe", id: c.id })} className="w-full text-left bg-white border t-border-cream rounded-xl p-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full t-bg-navy text-white flex items-center justify-center font-bold text-sm shrink-0">{c.nome.charAt(0).toUpperCase() || "?"}</div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold t-text-ink text-sm truncate">{c.nome || "Sem nome"}</div>
                <div className="t-11 t-text-gray truncate">{c.telefone || c.cidade || "—"}</div>
              </div>
              <ChevronRight size={16} className="t-text-faint shrink-0" />
            </button>
          ))}
        </div>
      )}
      <ClienteModal key={modal ? modal.id : "closed"} open={!!modal} cliente={modal} onClose={() => setModal(null)} onSave={salvar} />
    </div>
  );
}

function ClienteModal({ open, cliente, onClose, onSave }) {
  const [form, setForm] = useState(cliente || emptyCliente());
  if (!open || !form) return null;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  return (
    <Modal open={open} onClose={onClose} title={cliente?.nome ? "Editar cliente" : "Novo cliente"}
      footer={<><button onClick={onClose} className={btnGhost + " flex-1"}>Cancelar</button><button onClick={() => form.nome.trim() && onSave(form)} className={btnAccent + " flex-1"}><Save size={16} /> Salvar</button></>}>
      <Field label="Nome" required><input className={inputCls} value={form.nome} onChange={set("nome")} placeholder="Nome completo" /></Field>
      <Field label="CPF / CNPJ"><input className={inputCls} value={form.cpfCnpj} onChange={set("cpfCnpj")} placeholder="000.000.000-00" /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Telefone"><input className={inputCls} value={form.telefone} onChange={set("telefone")} placeholder="(81) 9...." /></Field>
        <Field label="WhatsApp"><input className={inputCls} value={form.whatsapp} onChange={set("whatsapp")} placeholder="81 9...." /></Field>
      </div>
      <Field label="E-mail"><input className={inputCls} value={form.email} onChange={set("email")} placeholder="cliente@email.com" /></Field>
      <Field label="Endereço"><input className={inputCls} value={form.endereco} onChange={set("endereco")} placeholder="Rua, avenida…" /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Número"><input className={inputCls} value={form.numero} onChange={set("numero")} /></Field>
        <Field label="Complemento"><input className={inputCls} value={form.complemento} onChange={set("complemento")} /></Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Bairro"><input className={inputCls} value={form.bairro} onChange={set("bairro")} /></Field>
        <Field label="CEP"><input className={inputCls} value={form.cep} onChange={set("cep")} /></Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Cidade"><input className={inputCls} value={form.cidade} onChange={set("cidade")} /></Field>
        <Field label="Estado"><input className={inputCls} value={form.estado} onChange={set("estado")} maxLength={2} /></Field>
      </div>
      <Field label="Observações"><textarea className={inputCls} rows={2} value={form.observacoes} onChange={set("observacoes")} /></Field>
    </Modal>
  );
}

/* ============================================================
   TABELA DE PREÇOS
   ============================================================ */
function PrecosView({ state, update }) {
  const [busca, setBusca] = useState("");
  const [catAberta, setCatAberta] = useState(null);
  const [modal, setModal] = useState(null);
  const [ajusteInput, setAjusteInput] = useState(state.config.ajusteRegionalGlobal);

  const servicos = (state.servicos || []).filter((s) => s.ativo !== false && (!busca || s.descricao.toLowerCase().includes(busca.toLowerCase())));
  const categorias = CATEGORIAS_ORDEM.filter((c) => servicos.some((s) => s.categoria === c));

  const aplicarAjusteGlobal = () => {
    update((s) => ({ ...s, config: { ...s.config, ajusteRegionalGlobal: Number(ajusteInput) || 0 } }));
  };

  const salvarServico = (svc) => {
    update((s) => {
      const existe = s.servicos.some((x) => x.id === svc.id);
      const servicos = existe ? s.servicos.map((x) => (x.id === svc.id ? svc : x)) : [...s.servicos, svc];
      return { ...s, servicos };
    });
    setModal(null);
  };

  const duplicar = (svc) => {
    update((s) => ({ ...s, servicos: [...s.servicos, { ...svc, id: uid("svc"), descricao: svc.descricao + " (cópia)" }] }));
  };

  const excluir = (id) => {
    update((s) => ({ ...s, servicos: s.servicos.map((x) => (x.id === id ? { ...x, ativo: false } : x)) }));
  };

  return (
    <div className="px-4 pt-4 space-y-4">
      <div className="t-bg-navy-dark rounded-2xl p-4 text-white">
        <div className="flex items-center gap-2 font-display font-bold text-base mb-1"><Percent size={16} /> Ajuste regional — Pernambuco</div>
        <p className="t-11 text-white/60 mb-3">Aplica um percentual sobre o preço médio original da tabela importada. O valor original nunca é alterado — apenas o preço final exibido nos orçamentos.</p>
        <div className="flex items-center gap-2">
          <button onClick={() => setAjusteInput((n) => Number(n) - 5)} className="w-9 h-9 rounded-lg bg-white/10 font-bold text-lg">−</button>
          <div className="flex-1 relative">
            <input type="number" value={ajusteInput} onChange={(e) => setAjusteInput(e.target.value)}
              className="w-full text-center bg-white/10 rounded-lg py-2 font-mono font-bold text-xl border border-white/20" />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 text-sm">%</span>
          </div>
          <button onClick={() => setAjusteInput((n) => Number(n) + 5)} className="w-9 h-9 rounded-lg bg-white/10 font-bold text-lg">+</button>
        </div>
        <div className="flex gap-2 mt-3">
          <button onClick={() => setAjusteInput(0)} className="flex-1 text-xs font-semibold bg-white/10 rounded-lg py-2 flex items-center justify-center gap-1"><RotateCcw size={12} /> Original</button>
          <button onClick={aplicarAjusteGlobal} className="flex-1 text-xs font-semibold t-bg-copper rounded-lg py-2">Aplicar a todos*</button>
        </div>
        <p className="t-10 text-white/40 mt-2">*Não afeta serviços com ajuste individual definido.</p>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 t-text-gray" />
          <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar serviço…" className={inputCls + " pl-9"} />
        </div>
        <button onClick={() => setModal({ id: uid("svc"), categoria: categorias[0] || "Iluminação", descricao: "", unidade: "un", precoMin: 0, precoMax: 0, precoMedio: 0, ajustePercentual: null, ativo: true, origem: "manual" })} className={btnAccent + " px-3"}><Plus size={18} /></button>
      </div>

      <div className="space-y-2 pb-2">
        {categorias.map((cat) => {
          const itens = servicos.filter((s) => s.categoria === cat);
          const open = catAberta === cat || busca;
          return (
            <div key={cat} className="bg-white border t-border-cream rounded-xl overflow-hidden">
              <button onClick={() => setCatAberta(open && !busca ? null : cat)} className="w-full flex items-center justify-between px-3.5 py-3">
                <span className="font-bold text-sm t-text-ink">{cat}</span>
                <span className="flex items-center gap-2 t-text-gray"><span className="text-xs font-semibold">{itens.length}</span>{open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}</span>
              </button>
              {open && (
                <div className="border-t t-border-cream2">
                  {itens.map((s) => {
                    const preco = precoAjustado(s, state.config.ajusteRegionalGlobal);
                    const alterado = preco !== s.precoMedio;
                    return (
                      <div key={s.id} className="px-3.5 py-2.5 border-b t-border-cream4 last:border-0 flex items-center gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="t-13 font-medium t-text-ink leading-snug">{s.descricao}</div>
                          <div className="t-11 t-text-gray flex items-center gap-1.5 mt-0.5">
                            <span className="font-mono">{fmtBRL(preco)}</span>
                            {alterado && <span className="line-through t-text-faint font-mono">{fmtBRL(s.precoMedio)}</span>}
                            {s.ajustePercentual !== null && <span className="t-text-copper font-semibold">(individual {s.ajustePercentual}%)</span>}
                          </div>
                        </div>
                        <button onClick={() => setModal(s)} className="p-1.5 t-text-gray"><Pencil size={14} /></button>
                        <button onClick={() => duplicar(s)} className="p-1.5 t-text-gray"><Copy size={14} /></button>
                        <button onClick={() => excluir(s.id)} className="p-1.5 t-text-red"><Trash2 size={14} /></button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <ServicoModal key={modal ? modal.id : "closed"} open={!!modal} servico={modal} onClose={() => setModal(null)} onSave={salvarServico} ajusteGlobal={state.config.ajusteRegionalGlobal} />
    </div>
  );
}

function ServicoModal({ open, servico, onClose, onSave, ajusteGlobal }) {
  const [form, setForm] = useState(servico);
  if (!open || !form) return null;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const usaIndividual = form.ajustePercentual !== null && form.ajustePercentual !== undefined;
  const precoFinal = precoAjustado(form, ajusteGlobal);
  return (
    <Modal open={open} onClose={onClose} title={form.origem === "manual" && !form.descricao ? "Novo serviço" : "Editar serviço"}
      footer={<><button onClick={onClose} className={btnGhost + " flex-1"}>Cancelar</button><button onClick={() => form.descricao.trim() && onSave({ ...form, precoMin: Number(form.precoMin), precoMax: Number(form.precoMax), precoMedio: Number(form.precoMedio) })} className={btnAccent + " flex-1"}><Save size={16} /> Salvar</button></>}>
      <Field label="Categoria">
        <select className={selectCls} value={form.categoria} onChange={set("categoria")}>
          {CATEGORIAS_ORDEM.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </Field>
      <Field label="Descrição" required><textarea className={inputCls} rows={2} value={form.descricao} onChange={set("descricao")} /></Field>
      <div className="grid grid-cols-3 gap-2">
        <Field label="Mín. (R$)"><input type="number" className={inputCls} value={form.precoMin} onChange={set("precoMin")} /></Field>
        <Field label="Médio (R$)"><input type="number" className={inputCls} value={form.precoMedio} onChange={set("precoMedio")} /></Field>
        <Field label="Máx. (R$)"><input type="number" className={inputCls} value={form.precoMax} onChange={set("precoMax")} /></Field>
      </div>
      <Field label="Unidade"><input className={inputCls} value={form.unidade} onChange={set("unidade")} placeholder="un, m, ponto…" /></Field>
      <div className="t-bg-cream-mid rounded-lg p-3 mt-1">
        <label className="flex items-center gap-2 text-sm font-semibold t-text-ink">
          <input type="checkbox" checked={usaIndividual} onChange={(e) => setForm({ ...form, ajustePercentual: e.target.checked ? 0 : null })} />
          Ajuste individual (ignora o ajuste regional geral)
        </label>
        {usaIndividual && (
          <input type="number" className={inputCls + " mt-2"} value={form.ajustePercentual} onChange={(e) => setForm({ ...form, ajustePercentual: Number(e.target.value) })} placeholder="% de ajuste" />
        )}
        <div className="text-xs t-text-muted mt-2">Preço final atual: <span className="font-mono font-bold t-text-ink">{fmtBRL(precoFinal)}</span></div>
      </div>
    </Modal>
  );
}

/* ============================================================
   MATERIAIS
   ============================================================ */
function emptyMaterial() {
  return { id: uid("mat"), nome: "", marca: "", unidade: "un", precoCusto: 0, margem: 20, precoVenda: 0, pesquisas: [], criadoEm: todayISO() };
}

function MateriaisView({ state, update }) {
  const [busca, setBusca] = useState("");
  const [modal, setModal] = useState(null);

  const materiais = (state.materiais || []).filter((m) => !busca || m.nome.toLowerCase().includes(busca.toLowerCase()));

  const salvar = (mat) => {
    update((s) => {
      const existe = s.materiais.some((m) => m.id === mat.id);
      const materiais = existe ? s.materiais.map((m) => (m.id === mat.id ? mat : m)) : [...s.materiais, mat];
      return { ...s, materiais };
    });
    setModal(null);
  };
  const excluir = (id) => update((s) => ({ ...s, materiais: s.materiais.filter((m) => m.id !== id) }));

  return (
    <div className="px-4 pt-4 space-y-3">
      <div className="t-bg-orange-light border t-border-orange-light rounded-xl p-3 flex gap-2">
        <Info size={16} className="t-text-copper shrink-0 mt-0.5" />
        <p className="t-11 t-text-brown leading-snug">Não pesquisamos preços automaticamente pela internet dentro do app (por segurança, artefatos não acessam a web). Registre manualmente os preços que você encontrar em lojas/sites e o sistema calcula a média e sugere o preço com margem.</p>
      </div>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 t-text-gray" />
          <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar material…" className={inputCls + " pl-9"} />
        </div>
        <button onClick={() => setModal(emptyMaterial())} className={btnAccent + " px-3"}><Plus size={18} /></button>
      </div>

      {materiais.length === 0 ? (
        <EmptyState icon={Package} title="Nenhum material cadastrado" subtitle="Cadastre cabos, disjuntores, canaletas e outros materiais usados nos orçamentos." action={<button onClick={() => setModal(emptyMaterial())} className={btnAccent + " mt-4"}><Plus size={16} /> Novo material</button>} />
      ) : (
        <div className="space-y-2 pb-2">
          {materiais.map((m) => (
            <div key={m.id} className="bg-white border t-border-cream rounded-xl p-3">
              <div className="flex items-center gap-2">
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm t-text-ink truncate">{m.nome}{m.marca ? ` · ${m.marca}` : ""}</div>
                  <div className="t-11 t-text-gray">Custo {fmtBRL(m.precoCusto)} · margem {m.margem}% · un: {m.unidade}</div>
                </div>
                <div className="font-mono font-bold t-text-ink">{fmtBRL(m.precoVenda)}</div>
                <button onClick={() => setModal(m)} className="p-1.5 t-text-gray"><Pencil size={14} /></button>
                <button onClick={() => excluir(m.id)} className="p-1.5 t-text-red"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      <MaterialModal key={modal ? modal.id : "closed"} open={!!modal} material={modal} onClose={() => setModal(null)} onSave={salvar} />
    </div>
  );
}

function MaterialModal({ open, material, onClose, onSave }) {
  const [form, setForm] = useState(material);
  const [pesquisaForm, setPesquisaForm] = useState({ preco: "", fonte: "", observacao: "" });
  if (!open || !form) return null;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const recalcularVenda = (custo, margem) => Math.round(Number(custo) * (1 + Number(margem) / 100) * 100) / 100;

  const mediaPesquisas = form.pesquisas && form.pesquisas.length
    ? form.pesquisas.reduce((s, p) => s + Number(p.preco), 0) / form.pesquisas.length : null;
  const sugerido = mediaPesquisas !== null ? recalcularVenda(mediaPesquisas, form.margem) : null;

  const addPesquisa = () => {
    if (!pesquisaForm.preco) return;
    setForm({ ...form, pesquisas: [...(form.pesquisas || []), { ...pesquisaForm, preco: Number(pesquisaForm.preco), data: todayISO() }] });
    setPesquisaForm({ preco: "", fonte: "", observacao: "" });
  };

  return (
    <Modal open={open} onClose={onClose} title={form.nome ? "Editar material" : "Novo material"} wide
      footer={<><button onClick={onClose} className={btnGhost + " flex-1"}>Cancelar</button><button onClick={() => form.nome.trim() && onSave({ ...form, precoCusto: Number(form.precoCusto), margem: Number(form.margem), precoVenda: Number(form.precoVenda) })} className={btnAccent + " flex-1"}><Save size={16} /> Salvar</button></>}>
      <Field label="Material" required><input className={inputCls} value={form.nome} onChange={set("nome")} placeholder="Ex: Cabo flexível 2,5mm²" /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Marca"><input className={inputCls} value={form.marca} onChange={set("marca")} /></Field>
        <Field label="Unidade"><input className={inputCls} value={form.unidade} onChange={set("unidade")} placeholder="m, un, cx…" /></Field>
      </div>
      <div className="grid grid-cols-3 gap-2 items-end">
        <Field label="Custo (R$)"><input type="number" className={inputCls} value={form.precoCusto} onChange={(e) => setForm({ ...form, precoCusto: e.target.value, precoVenda: recalcularVenda(e.target.value, form.margem) })} /></Field>
        <Field label="Margem (%)"><input type="number" className={inputCls} value={form.margem} onChange={(e) => setForm({ ...form, margem: e.target.value, precoVenda: recalcularVenda(form.precoCusto, e.target.value) })} /></Field>
        <Field label="Venda (R$)"><input type="number" className={inputCls} value={form.precoVenda} onChange={set("precoVenda")} /></Field>
      </div>

      <div className="border-t t-border-cream pt-3 mt-2">
        <div className="font-bold text-sm t-text-ink mb-2">Pesquisa de preços (manual)</div>
        {form.pesquisas && form.pesquisas.length > 0 && (
          <div className="space-y-1.5 mb-2">
            {form.pesquisas.map((p, i) => (
              <div key={i} className="flex justify-between items-center text-xs t-bg-cream-mid rounded-lg px-2.5 py-1.5">
                <span>{fmtBRL(p.preco)} {p.fonte && `· ${p.fonte}`} <span className="t-text-gray">({fmtDate(p.data)})</span></span>
                <button onClick={() => setForm({ ...form, pesquisas: form.pesquisas.filter((_, idx) => idx !== i) })}><X size={13} className="t-text-red" /></button>
              </div>
            ))}
          </div>
        )}
        <div className="flex gap-2">
          <input type="number" placeholder="Preço" className={inputCls} value={pesquisaForm.preco} onChange={(e) => setPesquisaForm({ ...pesquisaForm, preco: e.target.value })} />
          <input placeholder="Fonte (loja/site)" className={inputCls} value={pesquisaForm.fonte} onChange={(e) => setPesquisaForm({ ...pesquisaForm, fonte: e.target.value })} />
          <button onClick={addPesquisa} className={btnGhost + " px-3 shrink-0"}><Plus size={16} /></button>
        </div>
        {sugerido !== null && (
          <div className="t-bg-green-light rounded-lg p-3 mt-2 flex items-center justify-between">
            <div>
              <div className="t-11 t-text-green font-semibold">Preço médio pesquisado: {fmtBRL(mediaPesquisas)}</div>
              <div className="t-11 t-text-green">Sugerido com margem de {form.margem}%: <b>{fmtBRL(sugerido)}</b></div>
            </div>
            <button onClick={() => setForm({ ...form, precoCusto: Math.round(mediaPesquisas * 100) / 100, precoVenda: sugerido })} className="text-xs font-bold t-bg-green text-white rounded-lg px-2.5 py-1.5 shrink-0">Usar sugerido</button>
          </div>
        )}
      </div>
    </Modal>
  );
}

/* ============================================================
   ORÇAMENTOS / OS
   ============================================================ */
function emptyOrcamento(config) {
  return {
    id: uid("orc"), numero: null, numeroOS: null, clienteId: null,
    itens: [], deslocamento: { tipo: "fixo", valorFixo: 0, distanciaKm: 0, valorPorKm: 0, pedagio: 0, outros: 0 },
    descontoGeral: { tipo: "percentual", valor: 0 },
    garantia: { opcao: config.garantiaPadrao, condicoes: "" },
    observacoes: "", validade: addDays(null, config.validadeOrcamentoDias),
    prazoExecucao: "", condicoesPagamento: "", status: "orcamento",
    dataCriacao: todayISO(), dataAprovacao: null, dataExecucao: "", tecnicoResponsavel: "",
    pagamentos: [],
  };
}

function OrcamentosView({ state, update, route, setRoute }) {
  const [filtro, setFiltro] = useState(route.filter || "todos");
  const [busca, setBusca] = useState("");

  useEffect(() => { if (route.filter) setFiltro(route.filter); }, [route.filter]);

  const abrirNovo = () => {
    const novo = emptyOrcamento(state.config);
    setRoute({ view: "editar", id: novo.id, novoRascunho: novo });
  };

  let lista = [...(state.orcamentos || [])];
  if (filtro === "os") lista = lista.filter((o) => o.numeroOS);
  else if (filtro !== "todos") lista = lista.filter((o) => o.status === filtro);
  if (busca) {
    lista = lista.filter((o) => {
      const cli = state.clientes.find((c) => c.id === o.clienteId);
      return (cli && cli.nome.toLowerCase().includes(busca.toLowerCase())) || String(o.numero).includes(busca) || (o.numeroOS && String(o.numeroOS).includes(busca));
    });
  }
  lista.sort((a, b) => new Date(b.dataCriacao) - new Date(a.dataCriacao));

  if (route.view === "detalhe" && route.id) {
    const orc = state.orcamentos.find((o) => o.id === route.id);
    if (!orc) { setRoute({ view: null, id: null }); return null; }
    return <OrcamentoDetalhe state={state} update={update} orc={orc} setRoute={setRoute} />;
  }

  if (route.view === "editar") {
    const orc = state.orcamentos.find((o) => o.id === route.id) || route.novoRascunho;
    return <OrcamentoEditor state={state} update={update} orcInicial={orc} setRoute={setRoute} />;
  }

  return (
    <div className="px-4 pt-4">
      <div className="flex gap-2 mb-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 t-text-gray" />
          <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar por cliente ou nº…" className={inputCls + " pl-9"} />
        </div>
        <button onClick={abrirNovo} className={btnAccent + " px-3"}><Plus size={18} /></button>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-2 mb-1 -mx-4 px-4">
        {[{ id: "todos", label: "Todos" }, ...STATUS_LIST, { id: "os", label: "Com OS" }].map((f) => (
          <button key={f.id} onClick={() => setFiltro(f.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 ${filtro === f.id ? "t-bg-navy text-white" : "bg-white border t-border-cream t-text-slate-light"}`}>
            {f.label}
          </button>
        ))}
      </div>

      {lista.length === 0 ? (
        <EmptyState icon={ClipboardList} title="Nenhum orçamento encontrado" subtitle="Crie um novo orçamento para começar." action={<button onClick={abrirNovo} className={btnAccent + " mt-4"}><Plus size={16} /> Novo orçamento</button>} />
      ) : (
        <div className="space-y-2 pb-2">
          {lista.map((o) => {
            const cliente = state.clientes.find((c) => c.id === o.clienteId);
            const t = calcTotais(o);
            return (
              <button key={o.id} onClick={() => setRoute({ view: "detalhe", id: o.id })} className="w-full text-left bg-white border t-border-cream rounded-xl p-3">
                <div className="flex justify-between items-start gap-2">
                  <div className="min-w-0">
                    <div className="font-semibold text-sm t-text-ink truncate">{cliente ? cliente.nome : "Sem cliente"}</div>
                    <div className="t-11 t-text-gray">{o.numeroOS ? `OS ${o.numeroOS}` : `Orç. ${o.numero || "rascunho"}`} · {fmtDate(o.dataCriacao)}</div>
                  </div>
                  <Badge statusId={o.status} />
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="t-11 t-text-gray">{o.itens.length} item(ns)</span>
                  <span className="font-mono font-bold t-text-ink">{fmtBRL(t.total)}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ---------- Editor de Orçamento ---------- */
function OrcamentoEditor({ state, update, orcInicial, setRoute }) {
  const [orc, setOrc] = useState(orcInicial);
  const [modalServico, setModalServico] = useState(false);
  const [modalMaterial, setModalMaterial] = useState(false);
  const totais = calcTotais(orc);
  const custoEstimadoMinimo = (orc.itens || []).filter(i => i.tipo === 'servico').reduce((s, i) => {
    const svc = state.servicos.find(x => x.id === i.refId);
    return s + (svc ? svc.precoMin * i.quantidade : 0);
  }, 0);
  const abaixoDoCusto = totais.maoDeObra < custoEstimadoMinimo && custoEstimadoMinimo > 0;

  const salvarRascunho = (novoStatus) => {
    update((s) => {
      const existe = s.orcamentos.some((o) => o.id === orc.id);
      let numero = orc.numero;
      let config = s.config;
      if (!numero) {
        numero = `${s.config.prefixoOrcamento}-${String(s.config.proximoNumeroOrcamento).padStart(4, "0")}`;
        config = { ...config, proximoNumeroOrcamento: config.proximoNumeroOrcamento + 1 };
      }
      const salvo = { ...orc, numero, status: novoStatus || orc.status };
      const orcamentos = existe ? s.orcamentos.map((o) => (o.id === orc.id ? salvo : o)) : [...s.orcamentos, salvo];
      return { ...s, orcamentos, config };
      });
    setRoute({ view: "detalhe", id: orc.id });
  };

  const cliente = state.clientes.find((c) => c.id === orc.clienteId);

  const addItemServico = (svc, qtd) => {
    const preco = precoAjustado(svc, state.config.ajusteRegionalGlobal);
    setOrc({ ...orc, itens: [...orc.itens, { id: uid("item"), tipo: "servico", refId: svc.id, descricao: svc.descricao, categoria: svc.categoria, quantidade: qtd, unidade: svc.unidade, valorUnitario: preco, desconto: { tipo: "percentual", valor: 0 } }] });
    setModalServico(false);
  };
  const addItemMaterial = (mat, qtd) => {
    setOrc({ ...orc, itens: [...orc.itens, { id: uid("item"), tipo: "material", refId: mat.id, descricao: mat.nome, categoria: "Material", quantidade: qtd, unidade: mat.unidade, valorUnitario: mat.precoVenda, desconto: { tipo: "percentual", valor: 0 } }] });
    setModalMaterial(false);
  };
  const removerItem = (id) => setOrc({ ...orc, itens: orc.itens.filter((i) => i.id !== id) });
  const updateItem = (id, patch) => setOrc({ ...orc, itens: orc.itens.map((i) => (i.id === id ? { ...i, ...patch } : i)) });

  return (
    <div className="px-4 pt-4 space-y-4 pb-4">
      <Field label="Cliente" required>
        <select className={selectCls} value={orc.clienteId || ""} onChange={(e) => setOrc({ ...orc, clienteId: e.target.value })}>
          <option value="">Selecione um cliente…</option>
          {state.clientes.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
        </select>
      </Field>
      {!state.clientes.length && <p className="text-xs t-text-copper -mt-2">Cadastre um cliente na aba Clientes primeiro.</p>}

      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-bold text-sm t-text-ink">Serviços (mão de obra)</h4>
          <button onClick={() => setModalServico(true)} className="text-xs font-bold t-text-copper flex items-center gap-1"><Plus size={14} /> adicionar</button>
        </div>
        <ItensLista itens={orc.itens.filter((i) => i.tipo === "servico")} onRemove={removerItem} onUpdate={updateItem} />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-bold text-sm t-text-ink">Materiais</h4>
          <button onClick={() => setModalMaterial(true)} className="text-xs font-bold t-text-copper flex items-center gap-1"><Plus size={14} /> adicionar</button>
        </div>
        <ItensLista itens={orc.itens.filter((i) => i.tipo === "material")} onRemove={removerItem} onUpdate={updateItem} />
      </div>

      <div className="bg-white border t-border-cream rounded-xl p-3.5">
        <h4 className="font-bold text-sm t-text-ink mb-2">Deslocamento</h4>
        <div className="flex gap-2 mb-2">
          <button onClick={() => setOrc({ ...orc, deslocamento: { ...orc.deslocamento, tipo: "fixo" } })} className={`flex-1 text-xs font-semibold py-2 rounded-lg ${orc.deslocamento.tipo === "fixo" ? "t-bg-navy text-white" : "t-bg-cream-mid"}`}>Valor fixo</button>
          <button onClick={() => setOrc({ ...orc, deslocamento: { ...orc.deslocamento, tipo: "km" } })} className={`flex-1 text-xs font-semibold py-2 rounded-lg ${orc.deslocamento.tipo === "km" ? "t-bg-navy text-white" : "t-bg-cream-mid"}`}>Cálculo por km</button>
        </div>
        {orc.deslocamento.tipo === "fixo" ? (
          <Field label="Valor fixo (R$)"><input type="number" className={inputCls} value={orc.deslocamento.valorFixo} onChange={(e) => setOrc({ ...orc, deslocamento: { ...orc.deslocamento, valorFixo: e.target.value } })} /></Field>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <Field label="Distância (km)"><input type="number" className={inputCls} value={orc.deslocamento.distanciaKm} onChange={(e) => setOrc({ ...orc, deslocamento: { ...orc.deslocamento, distanciaKm: e.target.value } })} /></Field>
            <Field label="Valor por km (R$)"><input type="number" className={inputCls} value={orc.deslocamento.valorPorKm} onChange={(e) => setOrc({ ...orc, deslocamento: { ...orc.deslocamento, valorPorKm: e.target.value } })} /></Field>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          <Field label="Pedágio (R$)"><input type="number" className={inputCls} value={orc.deslocamento.pedagio} onChange={(e) => setOrc({ ...orc, deslocamento: { ...orc.deslocamento, pedagio: e.target.value } })} /></Field>
          <Field label="Outros custos (R$)"><input type="number" className={inputCls} value={orc.deslocamento.outros} onChange={(e) => setOrc({ ...orc, deslocamento: { ...orc.deslocamento, outros: e.target.value } })} /></Field>
        </div>
      </div>

      <div className="bg-white border t-border-cream rounded-xl p-3.5">
        <h4 className="font-bold text-sm t-text-ink mb-2">Desconto geral</h4>
        <div className="flex gap-2">
          <select className={selectCls + " w-28"} value={orc.descontoGeral.tipo} onChange={(e) => setOrc({ ...orc, descontoGeral: { ...orc.descontoGeral, tipo: e.target.value } })}>
            <option value="percentual">%</option>
            <option value="fixo">R$</option>
          </select>
          <input type="number" className={inputCls} value={orc.descontoGeral.valor} onChange={(e) => setOrc({ ...orc, descontoGeral: { ...orc.descontoGeral, valor: e.target.value } })} />
        </div>
        {abaixoDoCusto && (
          <div className="mt-2 flex items-start gap-1.5 t-bg-red-light rounded-lg p-2.5 t-11 t-text-red">
            <AlertCircle size={14} className="shrink-0 mt-0.5" /> Atenção: o valor da mão de obra está abaixo do preço mínimo estimado da tabela ({fmtBRL(custoEstimadoMinimo)}).
          </div>
        )}
      </div>

      <div className="bg-white border t-border-cream rounded-xl p-3.5">
        <h4 className="font-bold text-sm t-text-ink mb-2">Garantia</h4>
        <select className={selectCls} value={orc.garantia.opcao} onChange={(e) => setOrc({ ...orc, garantia: { ...orc.garantia, opcao: e.target.value } })}>
          {GARANTIA_OPCOES.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        <textarea className={inputCls + " mt-2"} rows={2} placeholder="Condições específicas da garantia (opcional)" value={orc.garantia.condicoes} onChange={(e) => setOrc({ ...orc, garantia: { ...orc.garantia, condicoes: e.target.value } })} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Validade do orçamento"><input type="date" className={inputCls} value={orc.validade ? orc.validade.slice(0, 10) : ""} onChange={(e) => setOrc({ ...orc, validade: e.target.value })} /></Field>
        <Field label="Prazo de execução"><input className={inputCls} value={orc.prazoExecucao} onChange={(e) => setOrc({ ...orc, prazoExecucao: e.target.value })} placeholder="Ex: 2 dias úteis" /></Field>
      </div>
      <Field label="Condições de pagamento"><input className={inputCls} value={orc.condicoesPagamento} onChange={(e) => setOrc({ ...orc, condicoesPagamento: e.target.value })} placeholder="Ex: 50% entrada + 50% na conclusão" /></Field>
      <Field label="Observações"><textarea className={inputCls} rows={2} value={orc.observacoes} onChange={(e) => setOrc({ ...orc, observacoes: e.target.value })} /></Field>

      <div className="t-bg-navy-dark rounded-2xl p-4 space-y-1.5 text-white text-sm">
        <Row label="Mão de obra" value={totais.maoDeObra} />
        <Row label="Materiais" value={totais.materiais} />
        <Row label="Deslocamento" value={totais.deslocamento} />
        {totais.descontoGeralValor > 0 && <Row label="Desconto" value={-totais.descontoGeralValor} negative />}
        <div className="border-t border-white/15 mt-2 pt-2">
          <LcdTotal label="Total do orçamento" value={totais.total} tone="amber" />
        </div>
      </div>

      <div className="flex gap-2 sticky bottom-2">
        <button onClick={() => setRoute(orc.numero ? { view: "detalhe", id: orc.id } : { view: null, id: null })} className={btnGhost + " flex-1"}>Cancelar</button>
        <button disabled={!orc.clienteId || !orc.itens.length} onClick={() => salvarRascunho(orc.status)} className={btnAccent + " flex-1"}><Save size={16} /> Salvar orçamento</button>
      </div>

      <ServicoPicker open={modalServico} onClose={() => setModalServico(false)} servicos={state.servicos.filter(s => s.ativo !== false)} ajusteGlobal={state.config.ajusteRegionalGlobal} onAdd={addItemServico} />
      <MaterialPicker open={modalMaterial} onClose={() => setModalMaterial(false)} materiais={state.materiais} onAdd={addItemMaterial} />
    </div>
  );
}

function Row({ label, value, negative }) {
  return (
    <div className="flex justify-between t-13">
      <span className="text-white/60">{label}</span>
      <span className={"font-mono font-medium " + (negative ? "t-text-red-light" : "")}>{negative ? "− " : ""}{fmtBRL(Math.abs(value))}</span>
    </div>
  );
}

function ItensLista({ itens, onRemove, onUpdate }) {
  if (!itens.length) return <p className="text-xs t-text-gray bg-white border border-dashed t-border-light rounded-xl p-4 text-center">Nenhum item adicionado.</p>;
  return (
    <div className="space-y-2">
      {itens.map((i) => (
        <div key={i.id} className="bg-white border t-border-cream rounded-xl p-3">
          <div className="flex justify-between items-start gap-2">
            <span className="t-13 font-medium t-text-ink flex-1">{i.descricao}</span>
            <button onClick={() => onRemove(i.id)}><X size={15} className="t-text-red" /></button>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-2">
            <div>
              <span className="t-10 t-text-gray font-semibold">QTD</span>
              <input type="number" min="0" step="0.01" className="w-full border t-border-light rounded-lg px-2 py-1.5 text-sm font-mono" value={i.quantidade} onChange={(e) => onUpdate(i.id, { quantidade: Number(e.target.value) })} />
            </div>
            <div>
              <span className="t-10 t-text-gray font-semibold">VALOR UNIT.</span>
              <input type="number" min="0" step="0.01" className="w-full border t-border-light rounded-lg px-2 py-1.5 text-sm font-mono" value={i.valorUnitario} onChange={(e) => onUpdate(i.id, { valorUnitario: Number(e.target.value) })} />
            </div>
            <div>
              <span className="t-10 t-text-gray font-semibold">SUBTOTAL</span>
              <div className="px-2 py-1.5 text-sm font-mono font-bold t-text-ink">{fmtBRL(calcItemSubtotal(i))}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ServicoPicker({ open, onClose, servicos, ajusteGlobal, onAdd }) {
  const [busca, setBusca] = useState("");
  const [selecionado, setSelecionado] = useState(null);
  const [qtd, setQtd] = useState(1);
  const filtrados = servicos.filter((s) => !busca || s.descricao.toLowerCase().includes(busca.toLowerCase()));
  useEffect(() => { if (!open) { setBusca(""); setSelecionado(null); setQtd(1); } }, [open]);
  return (
    <Modal open={open} onClose={onClose} title="Adicionar serviço" wide>
      {!selecionado ? (
        <>
          <div className="relative mb-3">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 t-text-gray" />
            <input autoFocus value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar serviço da tabela…" className={inputCls + " pl-9"} />
          </div>
          <div className="space-y-1.5 t-maxh-50vh overflow-y-auto">
            {filtrados.map((s) => (
              <button key={s.id} onClick={() => setSelecionado(s)} className="w-full text-left bg-white border t-border-cream rounded-lg p-2.5 flex justify-between items-center gap-2">
                <span className="t-13 t-text-ink">{s.descricao}</span>
                <span className="font-mono text-sm font-bold t-text-copper shrink-0">{fmtBRL(precoAjustado(s, ajusteGlobal))}</span>
              </button>
            ))}
            {!filtrados.length && <p className="text-sm t-text-gray text-center py-6">Nenhum serviço encontrado.</p>}
          </div>
        </>
      ) : (
        <div>
          <p className="font-semibold t-text-ink mb-1">{selecionado.descricao}</p>
          <p className="text-sm t-text-gray mb-3">Valor unitário: <b className="font-mono t-text-ink">{fmtBRL(precoAjustado(selecionado, ajusteGlobal))}</b> / {selecionado.unidade}</p>
          <Field label="Quantidade"><input type="number" min="0.01" step="0.01" className={inputCls} value={qtd} onChange={(e) => setQtd(e.target.value)} /></Field>
          <div className="flex gap-2 mt-3">
            <button onClick={() => setSelecionado(null)} className={btnGhost + " flex-1"}>Voltar</button>
            <button onClick={() => onAdd(selecionado, Number(qtd))} className={btnAccent + " flex-1"}><Plus size={16} /> Adicionar</button>
          </div>
        </div>
      )}
    </Modal>
  );
}

function MaterialPicker({ open, onClose, materiais, onAdd }) {
  const [busca, setBusca] = useState("");
  const [selecionado, setSelecionado] = useState(null);
  const [qtd, setQtd] = useState(1);
  const filtrados = (materiais || []).filter((m) => !busca || m.nome.toLowerCase().includes(busca.toLowerCase()));
  useEffect(() => { if (!open) { setBusca(""); setSelecionado(null); setQtd(1); } }, [open]);
  return (
    <Modal open={open} onClose={onClose} title="Adicionar material" wide>
      {!materiais || !materiais.length ? (
        <EmptyState icon={Package} title="Nenhum material cadastrado" subtitle="Cadastre materiais na aba Materiais antes de adicioná-los aqui." />
      ) : !selecionado ? (
        <>
          <div className="relative mb-3">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 t-text-gray" />
            <input autoFocus value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar material…" className={inputCls + " pl-9"} />
          </div>
          <div className="space-y-1.5 t-maxh-50vh overflow-y-auto">
            {filtrados.map((m) => (
              <button key={m.id} onClick={() => setSelecionado(m)} className="w-full text-left bg-white border t-border-cream rounded-lg p-2.5 flex justify-between items-center gap-2">
                <span className="t-13 t-text-ink">{m.nome}</span>
                <span className="font-mono text-sm font-bold t-text-copper shrink-0">{fmtBRL(m.precoVenda)}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div>
          <p className="font-semibold t-text-ink mb-1">{selecionado.nome}</p>
          <p className="text-sm t-text-gray mb-3">Valor unitário: <b className="font-mono t-text-ink">{fmtBRL(selecionado.precoVenda)}</b> / {selecionado.unidade}</p>
          <Field label="Quantidade"><input type="number" min="0.01" step="0.01" className={inputCls} value={qtd} onChange={(e) => setQtd(e.target.value)} /></Field>
          <div className="flex gap-2 mt-3">
            <button onClick={() => setSelecionado(null)} className={btnGhost + " flex-1"}>Voltar</button>
            <button onClick={() => onAdd(selecionado, Number(qtd))} className={btnAccent + " flex-1"}><Plus size={16} /> Adicionar</button>
          </div>
        </div>
      )}
    </Modal>
  );
}

/* ---------- Detalhe do Orçamento / OS ---------- */
function OrcamentoDetalhe({ state, update, orc, setRoute }) {
  const [showPrint, setShowPrint] = useState(false);
  const [showPagamento, setShowPagamento] = useState(false);
  const cliente = state.clientes.find((c) => c.id === orc.clienteId);
  const totais = calcTotais(orc);

  const setStatus = (status) => {
    update((s) => ({
      ...s,
      orcamentos: s.orcamentos.map((o) => o.id === orc.id ? {
        ...o, status,
        dataAprovacao: status === "aprovado" && !o.dataAprovacao ? todayISO() : o.dataAprovacao,
      } : o),
    }));
  };

  const gerarOS = () => {
    update((s) => {
      const numeroOS = `${s.config.prefixoOS}-${String(s.config.proximoNumeroOS).padStart(6, "0")}`;
      const orcamentos = s.orcamentos.map((o) => o.id === orc.id ? { ...o, numeroOS, status: "agendado" } : o);
      return { ...s, orcamentos, config: { ...s.config, proximoNumeroOS: s.config.proximoNumeroOS + 1 } };
    });
  };

  const registrarPagamento = (pag) => {
    update((s) => {
      const orcamentos = s.orcamentos.map((o) => {
        if (o.id !== orc.id) return o;
        const pagamentos = [...(o.pagamentos || []), pag];
        const t = calcTotais({ ...o, pagamentos });
        const status = t.restante <= 0.01 ? "pago" : "parcial";
        return { ...o, pagamentos, status };
      });
      return { ...s, orcamentos };
    });
    setShowPagamento(false);
  };

  const mensagemWhatsapp = `Olá${cliente ? ", " + cliente.nome : ""}! Segue o orçamento ${orc.numero ? "nº " + orc.numero : ""} referente ao serviço solicitado. Valor total: ${fmtBRL(totais.total)}. Válido até ${fmtDate(orc.validade)}.${state.empresa.nomeFantasia ? " — " + state.empresa.nomeFantasia : ""}`;
  const linkWhatsapp = cliente && cliente.whatsapp
    ? `https://wa.me/55${cliente.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensagemWhatsapp)}`
    : `https://wa.me/?text=${encodeURIComponent(mensagemWhatsapp)}`;

  if (showPrint) return <PrintView state={state} orc={orc} cliente={cliente} totais={totais} onClose={() => setShowPrint(false)} />;

  return (
    <div className="px-4 pt-4 space-y-4 pb-4">
      <div className="bg-white rounded-2xl border t-border-cream p-4">
        <div className="flex justify-between items-start">
          <div>
            <div className="t-11 font-semibold t-text-gray uppercase tracking-wide">{orc.numeroOS ? `Ordem de Serviço ${orc.numeroOS}` : `Orçamento ${orc.numero || "rascunho"}`}</div>
            <div className="font-bold text-lg t-text-ink">{cliente ? cliente.nome : "Sem cliente"}</div>
          </div>
          <Badge statusId={orc.status} />
        </div>
        <div className="grid grid-cols-2 gap-2 mt-3 t-11 t-text-muted">
          <div>Criado: {fmtDate(orc.dataCriacao)}</div>
          <div>Validade: {fmtDate(orc.validade)}</div>
          {orc.dataAprovacao && <div>Aprovado: {fmtDateTime(orc.dataAprovacao)}</div>}
          {orc.garantia?.opcao && <div>Garantia: {orc.garantia.opcao}</div>}
        </div>
        <button onClick={() => setRoute({ view: "editar", id: orc.id })} className={btnGhost + " w-full mt-3"}><Pencil size={14} /> Editar orçamento</button>
      </div>

      <div className="t-bg-navy-dark rounded-2xl p-4 space-y-1.5 text-white text-sm">
        <Row label="Mão de obra" value={totais.maoDeObra} />
        <Row label="Materiais" value={totais.materiais} />
        <Row label="Deslocamento" value={totais.deslocamento} />
        {totais.descontoGeralValor > 0 && <Row label="Desconto" value={-totais.descontoGeralValor} negative />}
        <div className="border-t border-white/15 mt-2 pt-2 grid grid-cols-2 gap-2">
          <LcdTotal label="Total" value={totais.total} tone="amber" size="sm" />
          <LcdTotal label="Restante" value={totais.restante} tone={totais.restante > 0 ? "amber" : "green"} size="sm" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button onClick={() => setShowPrint(true)} className={btnGhost}><Printer size={16} /> Gerar PDF</button>
        <a href={linkWhatsapp} target="_blank" rel="noreferrer" className={btnPrimary}><MessageCircle size={16} /> WhatsApp</a>
      </div>

      <div className="bg-white rounded-2xl border t-border-cream p-4">
        <h4 className="font-bold text-sm t-text-ink mb-2">Fluxo do orçamento</h4>
        <div className="flex flex-wrap gap-2">
          {orc.status === "orcamento" && <button onClick={() => setStatus("aguardando")} className={btnGhost + " text-xs px-3 py-2"}>Enviar p/ aprovação</button>}
          {["orcamento", "aguardando"].includes(orc.status) && <button onClick={() => setStatus("aprovado")} className={btnAccent + " text-xs px-3 py-2"}><Check size={14} /> Aprovar orçamento</button>}
          {orc.status === "aprovado" && !orc.numeroOS && <button onClick={gerarOS} className={btnPrimary + " text-xs px-3 py-2"}><FileText size={14} /> Gerar Ordem de Serviço</button>}
          {orc.numeroOS && orc.status === "agendado" && <button onClick={() => setStatus("execucao")} className={btnGhost + " text-xs px-3 py-2"}>Iniciar execução</button>}
          {orc.status === "execucao" && <button onClick={() => setStatus("concluido")} className={btnAccent + " text-xs px-3 py-2"}><CheckCircle2 size={14} /> Concluir serviço</button>}
          {!["cancelado", "pago", "concluido"].includes(orc.status) && <button onClick={() => setStatus("cancelado")} className={btnDanger + " text-xs"}>Cancelar</button>}
        </div>
      </div>

      {orc.numeroOS && (
        <div className="bg-white rounded-2xl border t-border-cream p-4">
          <h4 className="font-bold text-sm t-text-ink mb-2">Dados de execução</h4>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Data de execução"><input type="date" className={inputCls} value={orc.dataExecucao ? orc.dataExecucao.slice(0, 10) : ""} onChange={(e) => update((s) => ({ ...s, orcamentos: s.orcamentos.map((o) => o.id === orc.id ? { ...o, dataExecucao: e.target.value } : o) }))} /></Field>
            <Field label="Técnico responsável"><input className={inputCls} value={orc.tecnicoResponsavel} onChange={(e) => update((s) => ({ ...s, orcamentos: s.orcamentos.map((o) => o.id === orc.id ? { ...o, tecnicoResponsavel: e.target.value } : o) }))} /></Field>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border t-border-cream p-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-bold text-sm t-text-ink">Pagamentos</h4>
          <button onClick={() => setShowPagamento(true)} className="text-xs font-bold t-text-copper flex items-center gap-1"><Plus size={14} /> registrar</button>
        </div>
        {(!orc.pagamentos || !orc.pagamentos.length) ? (
          <p className="text-xs t-text-gray">Nenhum pagamento registrado.</p>
        ) : (
          <div className="space-y-1.5">
            {orc.pagamentos.map((p, i) => (
              <div key={i} className="flex justify-between text-sm border-b t-border-cream4 pb-1.5 last:border-0">
                <span className="t-text-slate">{p.forma} · {fmtDate(p.data)}</span>
                <span className="font-mono font-semibold">{fmtBRL(p.valor)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border t-border-cream p-4">
        <h4 className="font-bold text-sm t-text-ink mb-2">Itens</h4>
        <div className="space-y-1.5">
          {orc.itens.map((i) => (
            <div key={i.id} className="flex justify-between text-sm border-b t-border-cream4 pb-1.5 last:border-0">
              <span className="t-text-slate flex-1 pr-2">{i.descricao} <span className="t-text-gray">×{i.quantidade}</span></span>
              <span className="font-mono font-semibold shrink-0">{fmtBRL(calcItemSubtotal(i))}</span>
            </div>
          ))}
        </div>
        {orc.observacoes && <p className="text-xs t-text-muted italic mt-3">{orc.observacoes}</p>}
      </div>

      <PagamentoModal open={showPagamento} onClose={() => setShowPagamento(false)} onSave={registrarPagamento} restante={totais.restante} formas={state.config.formasPagamentoAtivas} />
    </div>
  );
}

function PagamentoModal({ open, onClose, onSave, restante, formas }) {
  const [form, setForm] = useState({ valor: "", forma: "Pix", data: new Date().toISOString().slice(0, 10), obs: "" });
  useEffect(() => { if (open) setForm({ valor: restante > 0 ? restante : "", forma: "Pix", data: new Date().toISOString().slice(0, 10), obs: "" }); }, [open]);
  return (
    <Modal open={open} onClose={onClose} title="Registrar pagamento"
      footer={<><button onClick={onClose} className={btnGhost + " flex-1"}>Cancelar</button><button onClick={() => form.valor && onSave({ ...form, valor: Number(form.valor) })} className={btnAccent + " flex-1"}><Save size={16} /> Salvar</button></>}>
      <Field label="Valor (R$)" hint={`Restante: ${fmtBRL(restante)}`}><input type="number" className={inputCls} value={form.valor} onChange={(e) => setForm({ ...form, valor: e.target.value })} /></Field>
      <Field label="Forma de pagamento">
        <select className={selectCls} value={form.forma} onChange={(e) => setForm({ ...form, forma: e.target.value })}>
          {(formas || FORMAS_PAGAMENTO).map((f) => <option key={f} value={f}>{f}</option>)}
        </select>
      </Field>
      <Field label="Data"><input type="date" className={inputCls} value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} /></Field>
      <Field label="Observação"><input className={inputCls} value={form.obs} onChange={(e) => setForm({ ...form, obs: e.target.value })} /></Field>
    </Modal>
  );
}

/* ============================================================
   GERAÇÃO DE IMAGEM DO ORÇAMENTO (substitui a impressão/PDF,
   que não funciona em muitos navegadores embutidos de celular)
   ============================================================ */
function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text).split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function gerarImagemOrcamento({ empresa, orc, cliente, totais, servicos }) {
  const S = 2; // escala p/ nitidez
  const W = 720;
  const M = 28; // margem
  const contentW = W - M * 2;

  const logoImg = await loadImage(empresa.logo);

  // ---- Passo 1: medir a altura total necessária num canvas de teste ----
  const measure = document.createElement("canvas").getContext("2d");
  let y = 0;
  const lineHeights = { title: 26, normal: 18, small: 15 };

  y += 24 + 56; // header (logo/nome) + espaço
  y += 46; // título + data
  y += 74; // caixa cliente
  y += 26; // cabeçalho da tabela

  measure.font = "13px Inter, sans-serif";
  const itemLineEstimates = orc.itens.map((i) => {
    const lines = wrapCanvasText(measure, i.descricao, contentW - 170);
    return Math.max(1, lines.length);
  });
  itemLineEstimates.forEach((n) => (y += 18 * n + 8));

  y += 10 + 4 * 20 + 30; // bloco de totais (linhas + total destacado)
  y += 60; // grade validade/prazo/garantia/pagamento
  if (orc.observacoes) y += 18 + wrapCanvasText(measure, orc.observacoes, contentW).length * 16;
  if (orc.numeroOS) y += 70; // assinaturas
  y += 40; // rodapé

  const H = Math.ceil(y + M * 2);

  // ---- Passo 2: desenhar de verdade ----
  const canvas = document.createElement("canvas");
  canvas.width = W * S;
  canvas.height = H * S;
  const ctx = canvas.getContext("2d");
  ctx.scale(S, S);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  ctx.textBaseline = "alphabetic";

  let cy = M;

  // Header
  if (logoImg) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(M, cy, 48, 48, 8) : ctx.rect(M, cy, 48, 48);
    ctx.clip();
    ctx.drawImage(logoImg, M, cy, 48, 48);
    ctx.restore();
  }
  const textX = logoImg ? M + 60 : M;
  ctx.fillStyle = "#1c2126";
  ctx.font = "bold 18px Inter, sans-serif";
  ctx.fillText(empresa.nomeFantasia || empresa.nome || "Serviços Elétricos", textX, cy + 18);
  ctx.fillStyle = "#6b7480";
  ctx.font = "12px Inter, sans-serif";
  ctx.fillText([empresa.cpfCnpj, empresa.telefone].filter(Boolean).join("  ·  "), textX, cy + 35);
  ctx.fillText([empresa.endereco, empresa.cidade && `${empresa.cidade}/${empresa.estado}`].filter(Boolean).join(" — "), textX, cy + 50);
  cy += 56;
  ctx.strokeStyle = "#1B2A34";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(M, cy); ctx.lineTo(W - M, cy); ctx.stroke();
  cy += 26;

  // Título
  ctx.fillStyle = "#1c2126";
  ctx.font = "bold 17px Barlow Condensed, sans-serif";
  const titulo = orc.numeroOS ? `ORDEM DE SERVIÇO ${orc.numeroOS}` : `ORÇAMENTO ${orc.numero || ""}`;
  ctx.fillText(titulo, M, cy);
  ctx.font = "12px Inter, sans-serif";
  ctx.fillStyle = "#6b7480";
  ctx.textAlign = "right";
  ctx.fillText(fmtDate(orc.dataCriacao), W - M, cy);
  ctx.textAlign = "left";
  cy += 20;

  // Caixa cliente
  ctx.fillStyle = "#F7F5F0";
  ctx.strokeStyle = "#e4e1d8";
  const boxH = 54;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(M, cy, contentW, boxH, 8); else ctx.rect(M, cy, contentW, boxH);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#1c2126";
  ctx.font = "bold 14px Inter, sans-serif";
  ctx.fillText(cliente ? cliente.nome : "—", M + 12, cy + 20);
  ctx.fillStyle = "#6b7480";
  ctx.font = "11px Inter, sans-serif";
  const clienteLinha = cliente ? [cliente.telefone, cliente.endereco && `${cliente.endereco}, ${cliente.numero || ""} ${cliente.bairro ? "— " + cliente.bairro : ""}`].filter(Boolean).join("   ") : "";
  ctx.fillText(clienteLinha, M + 12, cy + 38);
  cy += boxH + 20;

  // Tabela - cabeçalho
  ctx.fillStyle = "#1c2126";
  ctx.font = "bold 12px Inter, sans-serif";
  ctx.fillText("DESCRIÇÃO", M, cy);
  ctx.textAlign = "right";
  ctx.fillText("QTD", M + contentW - 150, cy);
  ctx.fillText("UNIT.", M + contentW - 80, cy);
  ctx.fillText("SUBTOTAL", M + contentW, cy);
  ctx.textAlign = "left";
  cy += 8;
  ctx.strokeStyle = "#1c2126";
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(M, cy); ctx.lineTo(W - M, cy); ctx.stroke();
  cy += 18;

  ctx.font = "13px Inter, sans-serif";
  orc.itens.forEach((item) => {
    const lines = wrapCanvasText(ctx, item.descricao, contentW - 170);
    ctx.fillStyle = "#1c2126";
    lines.forEach((ln, idx) => ctx.fillText(ln, M, cy + idx * 16));
    ctx.textAlign = "right";
    ctx.fillStyle = "#3a4450";
    ctx.fillText(String(item.quantidade), M + contentW - 150, cy);
    ctx.fillText(fmtBRL(item.valorUnitario), M + contentW - 80, cy);
    ctx.fillStyle = "#1c2126";
    ctx.font = "bold 13px Inter, sans-serif";
    ctx.fillText(fmtBRL(calcItemSubtotal(item)), M + contentW, cy);
    ctx.font = "13px Inter, sans-serif";
    ctx.textAlign = "left";
    cy += lines.length * 16 + 10;
    ctx.strokeStyle = "#f2f0e8";
    ctx.beginPath(); ctx.moveTo(M, cy - 6); ctx.lineTo(W - M, cy - 6); ctx.stroke();
  });

  cy += 6;
  const totalRows = [
    ["Mão de obra", totais.maoDeObra],
    ["Materiais", totais.materiais],
    ["Deslocamento", totais.deslocamento],
  ];
  if (totais.descontoGeralValor > 0) totalRows.push(["Desconto", -totais.descontoGeralValor]);
  ctx.font = "13px Inter, sans-serif";
  totalRows.forEach(([label, val]) => {
    ctx.fillStyle = "#6b7480";
    ctx.fillText(label, M, cy);
    ctx.textAlign = "right";
    ctx.fillStyle = val < 0 ? "#A1272C" : "#1c2126";
    ctx.fillText((val < 0 ? "− " : "") + fmtBRL(Math.abs(val)), W - M, cy);
    ctx.textAlign = "left";
    cy += 19;
  });
  cy += 4;
  // total destacado (estilo "visor")
  ctx.fillStyle = "#1B2A34";
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(M, cy, contentW, 40, 8); else ctx.rect(M, cy, contentW, 40);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "12px Inter, sans-serif";
  ctx.fillText("TOTAL", M + 14, cy + 25);
  ctx.fillStyle = "#FFB92E";
  ctx.font = "bold 18px 'IBM Plex Mono', monospace";
  ctx.textAlign = "right";
  ctx.fillText(fmtBRL(totais.total), M + contentW - 14, cy + 27);
  ctx.textAlign = "left";
  cy += 55;

  // Grade de metadados
  ctx.font = "11px Inter, sans-serif";
  const metaCols = [
    ["VALIDADE", fmtDate(orc.validade)],
    ["PRAZO DE EXECUÇÃO", orc.prazoExecucao || "—"],
    ["GARANTIA", orc.garantia?.opcao || "—"],
    ["PAGAMENTO", orc.condicoesPagamento || "—"],
  ];
  const colW = contentW / 2;
  metaCols.forEach(([label, val], idx) => {
    const cx = M + (idx % 2) * colW;
    const rowY = cy + Math.floor(idx / 2) * 34;
    ctx.fillStyle = "#8b98a5";
    ctx.font = "bold 9px Inter, sans-serif";
    ctx.fillText(label, cx, rowY);
    ctx.fillStyle = "#1c2126";
    ctx.font = "12px Inter, sans-serif";
    ctx.fillText(String(val), cx, rowY + 15);
  });
  cy += 60;

  if (orc.observacoes) {
    ctx.fillStyle = "#8b98a5";
    ctx.font = "bold 9px Inter, sans-serif";
    ctx.fillText("OBSERVAÇÕES", M, cy);
    cy += 14;
    ctx.fillStyle = "#3a4450";
    ctx.font = "12px Inter, sans-serif";
    const obsLines = wrapCanvasText(ctx, orc.observacoes, contentW);
    obsLines.forEach((ln) => { ctx.fillText(ln, M, cy); cy += 16; });
  }

  if (orc.numeroOS) {
    cy += 24;
    ctx.strokeStyle = "#1c2126";
    ctx.beginPath(); ctx.moveTo(M, cy); ctx.lineTo(M + contentW * 0.42, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(M + contentW * 0.58, cy); ctx.lineTo(W - M, cy); ctx.stroke();
    ctx.fillStyle = "#6b7480";
    ctx.font = "10px Inter, sans-serif";
    ctx.fillText("Assinatura do cliente", M, cy + 14);
    ctx.fillText("Assinatura do profissional", M + contentW * 0.58, cy + 14);
  }

  ctx.fillStyle = "#c3c9cf";
  ctx.font = "9px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Gerado pelo sistema de orçamentos — " + fmtDateTime(todayISO()), W / 2, H - 12);
  ctx.textAlign = "left";

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), "image/png", 0.95));
}

async function compartilharOuBaixarImagem({ blob, nomeArquivo, textoWhatsapp }) {
  const file = new File([blob], nomeArquivo, { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text: textoWhatsapp, title: nomeArquivo });
      return "compartilhado";
    } catch (e) {
      // usuário cancelou ou falhou — cai para download
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = nomeArquivo;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return "baixado";
}

/* ---------- Visualização para impressão / PDF ---------- */
function PrintView({ state, orc, cliente, totais, onClose }) {
  const { empresa } = state;
  useEffect(() => { document.body.style.background = "#fff"; return () => { document.body.style.background = ""; }; }, []);
  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="no-print sticky top-0 t-bg-navy-dark text-white px-4 py-3 flex items-center justify-between">
        <button onClick={onClose} className="flex items-center gap-1.5 text-sm font-semibold"><ArrowLeft size={16} /> Voltar</button>
        <button onClick={() => window.print()} className={btnAccent + " text-sm px-4 py-2"}><Printer size={15} /> Imprimir / Salvar PDF</button>
      </div>
      <div className="max-w-md mx-auto p-6 t-text-ink" style={{ fontFamily: "'Inter', sans-serif" }}>
        <div className="flex items-center gap-3 pb-4 border-b-2 t-border-navy-dark">
          {empresa.logo && <img src={empresa.logo} className="w-12 h-12 rounded-lg object-cover" />}
          <div>
            <div className="font-display font-bold text-xl">{empresa.nomeFantasia || empresa.nome || "Serviços Elétricos"}</div>
            <div className="t-11 t-text-muted">{empresa.cpfCnpj} {empresa.telefone && `· ${empresa.telefone}`}</div>
            <div className="t-11 t-text-muted">{empresa.endereco} {empresa.cidade && `— ${empresa.cidade}/${empresa.estado}`}</div>
          </div>
        </div>

        <div className="flex justify-between items-center mt-4">
          <h2 className="font-display font-bold text-lg">{orc.numeroOS ? `ORDEM DE SERVIÇO ${orc.numeroOS}` : `ORÇAMENTO ${orc.numero || ""}`}</h2>
          <span className="text-xs">{fmtDate(orc.dataCriacao)}</span>
        </div>

        <div className="mt-3 text-sm border t-border-cream rounded-lg p-3">
          <div className="font-bold">{cliente ? cliente.nome : "—"}</div>
          {cliente && <div className="t-text-muted text-xs mt-0.5">{cliente.telefone} {cliente.endereco && `· ${cliente.endereco}, ${cliente.numero || ""}`} {cliente.bairro && `— ${cliente.bairro}`} {cliente.cidade && `, ${cliente.cidade}/${cliente.estado}`}</div>}
        </div>

        <table className="w-full mt-4 text-xs">
          <thead><tr className="border-b t-border-ink text-left"><th className="py-1">Descrição</th><th className="py-1 text-right">Qtd</th><th className="py-1 text-right">Unit.</th><th className="py-1 text-right">Subtotal</th></tr></thead>
          <tbody>
            {orc.itens.map((i) => (
              <tr key={i.id} className="border-b t-border-cream3">
                <td className="py-1.5 pr-2">{i.descricao}</td>
                <td className="py-1.5 text-right">{i.quantidade}</td>
                <td className="py-1.5 text-right font-mono">{fmtBRL(i.valorUnitario)}</td>
                <td className="py-1.5 text-right font-mono">{fmtBRL(calcItemSubtotal(i))}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-3 text-sm space-y-1 border-t t-border-ink pt-2">
          <div className="flex justify-between"><span>Mão de obra</span><span className="font-mono">{fmtBRL(totais.maoDeObra)}</span></div>
          <div className="flex justify-between"><span>Materiais</span><span className="font-mono">{fmtBRL(totais.materiais)}</span></div>
          <div className="flex justify-between"><span>Deslocamento</span><span className="font-mono">{fmtBRL(totais.deslocamento)}</span></div>
          {totais.descontoGeralValor > 0 && <div className="flex justify-between t-text-red"><span>Desconto</span><span className="font-mono">− {fmtBRL(totais.descontoGeralValor)}</span></div>}
          <div className="flex justify-between font-bold text-base border-t t-border-ink pt-1.5 mt-1.5"><span>TOTAL</span><span className="font-mono">{fmtBRL(totais.total)}</span></div>
          {totais.pago > 0 && <div className="flex justify-between t-text-green"><span>Pago</span><span className="font-mono">{fmtBRL(totais.pago)}</span></div>}
          {totais.pago > 0 && <div className="flex justify-between font-semibold"><span>Restante</span><span className="font-mono">{fmtBRL(totais.restante)}</span></div>}
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4 text-xs">
          <div><span className="font-bold block">Validade</span>{fmtDate(orc.validade)}</div>
          <div><span className="font-bold block">Prazo de execução</span>{orc.prazoExecucao || "—"}</div>
          <div><span className="font-bold block">Garantia</span>{orc.garantia?.opcao}{orc.garantia?.condicoes ? ` — ${orc.garantia.condicoes}` : ""}</div>
          <div><span className="font-bold block">Pagamento</span>{orc.condicoesPagamento || "—"}</div>
        </div>

        {orc.observacoes && <div className="mt-3 text-xs"><span className="font-bold block">Observações</span>{orc.observacoes}</div>}
        {state.config.termos && <div className="mt-3 t-10 t-text-gray border-t t-border-cream pt-2">{state.config.termos}</div>}

        {orc.numeroOS && (
          <div className="grid grid-cols-2 gap-6 mt-10 text-xs text-center">
            <div><div className="border-t t-border-ink pt-1">Assinatura do cliente</div></div>
            <div><div className="border-t t-border-ink pt-1">Assinatura do profissional</div></div>
          </div>
        )}
        <div className="text-center t-10 t-text-faint mt-6">Documento gerado pelo sistema de orçamentos — {fmtDateTime(todayISO())}</div>
      </div>
    </div>
  );
}

/* ============================================================
   FINANCEIRO
   ============================================================ */
function FinanceiroView({ state, update, setTab, setRoute }) {
  const orcs = state.orcamentos || [];
  let recebido = 0, aReceber = 0, faturamentoTotal = 0;
  const pagamentosTodos = [];
  orcs.forEach((o) => {
    const t = calcTotais(o);
    if (["aprovado", "agendado", "execucao", "concluido", "pago", "parcial"].includes(o.status)) {
      faturamentoTotal += t.total;
      aReceber += t.restante;
    }
    recebido += t.pago;
    (o.pagamentos || []).forEach((p) => pagamentosTodos.push({ ...p, cliente: state.clientes.find((c) => c.id === o.clienteId)?.nome, orc: o }));
  });
  pagamentosTodos.sort((a, b) => new Date(b.data) - new Date(a.data));

  const porForma = {};
  pagamentosTodos.forEach((p) => { porForma[p.forma] = (porForma[p.forma] || 0) + p.valor; });

  return (
    <div className="px-4 pt-4 space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <LcdTotal label="Recebido" value={recebido} tone="green" />
        <LcdTotal label="A receber" value={aReceber} tone="amber" />
      </div>
      <div className="bg-white rounded-2xl border t-border-cream p-4">
        <div className="font-bold text-sm t-text-ink mb-2">Faturamento (aprovados em diante)</div>
        <div className="font-mono text-xl font-bold t-text-ink">{fmtBRL(faturamentoTotal)}</div>
      </div>

      {Object.keys(porForma).length > 0 && (
        <div className="bg-white rounded-2xl border t-border-cream p-4">
          <div className="font-bold text-sm t-text-ink mb-2">Recebimentos por forma de pagamento</div>
          <div className="space-y-1.5">
            {Object.entries(porForma).map(([f, v]) => (
              <div key={f} className="flex justify-between text-sm"><span className="t-text-slate">{f}</span><span className="font-mono font-semibold">{fmtBRL(v)}</span></div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h4 className="font-bold text-sm t-text-ink mb-2">Últimos pagamentos</h4>
        {!pagamentosTodos.length ? (
          <EmptyState icon={Wallet} title="Nenhum pagamento registrado" subtitle="Os pagamentos registrados nos orçamentos aparecerão aqui." />
        ) : (
          <div className="space-y-2">
            {pagamentosTodos.slice(0, 15).map((p, i) => (
              <button key={i} onClick={() => { setTab("orcamentos"); setRoute({ view: "detalhe", id: p.orc.id }); }} className="w-full text-left bg-white border t-border-cream rounded-xl p-3 flex justify-between items-center">
                <div>
                  <div className="text-sm font-semibold t-text-ink">{p.cliente || "Cliente"}</div>
                  <div className="t-11 t-text-gray">{p.forma} · {fmtDate(p.data)}</div>
                </div>
                <span className="font-mono font-bold t-text-green">+{fmtBRL(p.valor)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   CONFIGURAÇÕES
   ============================================================ */
function ConfigView({ state, update }) {
  const [empresa, setEmpresa] = useState(state.empresa);
  const [config, setConfig] = useState(state.config);
  const fileRef = useRef(null);
  const backupRef = useRef(null);
  const [avisoBackup, setAvisoBackup] = useState("");

  useEffect(() => setEmpresa(state.empresa), [state.empresa]);
  useEffect(() => setConfig(state.config), [state.config]);

  const salvarEmpresa = () => update((s) => ({ ...s, empresa }));
  const salvarConfig = () => update((s) => ({ ...s, config }));

  const handleLogo = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxW = 240;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        const novaEmpresa = { ...empresa, logo: dataUrl };
        setEmpresa(novaEmpresa);
        update((s) => ({ ...s, empresa: novaEmpresa }));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  const exportarBackup = () => {
    const dataStr = JSON.stringify(state, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dataHoje = new Date().toISOString().slice(0, 10);
    a.href = url; a.download = `backup-orcamentos-${dataHoje}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    setAvisoBackup("Backup baixado com sucesso.");
  };

  const importarBackup = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed || typeof parsed !== "object") throw new Error("formato inválido");
        if (!confirm("Isso vai SUBSTITUIR todos os dados atuais deste aparelho pelos dados do backup. Deseja continuar?")) return;
        update(() => ({ ...DEFAULT_STATE, ...parsed,
          empresa: { ...DEFAULT_STATE.empresa, ...(parsed.empresa || {}) },
          config: { ...DEFAULT_STATE.config, ...(parsed.config || {}) },
          servicos: parsed.servicos && parsed.servicos.length ? parsed.servicos : SERVICOS_SEED,
        }));
        setAvisoBackup("Backup importado com sucesso!");
      } catch (err) {
        setAvisoBackup("Arquivo inválido — não foi possível importar.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="px-4 pt-4 space-y-4 pb-4">
      <Section title="Empresa / Profissional" icon={Building2}>
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => fileRef.current.click()} className="w-16 h-16 rounded-xl t-bg-cream-mid border-2 border-dashed t-border-light flex items-center justify-center overflow-hidden shrink-0">
            {empresa.logo ? <img src={empresa.logo} className="w-full h-full object-cover" /> : <Upload size={18} className="t-text-gray" />}
          </button>
          <div className="text-xs t-text-muted">Toque para enviar sua logo. Ela aparecerá em orçamentos, OS e recibos.</div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleLogo} />
        </div>
        <Field label="Nome"><input className={inputCls} value={empresa.nome} onChange={(e) => setEmpresa({ ...empresa, nome: e.target.value })} /></Field>
        <Field label="Nome fantasia / da empresa"><input className={inputCls} value={empresa.nomeFantasia} onChange={(e) => setEmpresa({ ...empresa, nomeFantasia: e.target.value })} /></Field>
        <Field label="CPF/CNPJ"><input className={inputCls} value={empresa.cpfCnpj} onChange={(e) => setEmpresa({ ...empresa, cpfCnpj: e.target.value })} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Telefone"><input className={inputCls} value={empresa.telefone} onChange={(e) => setEmpresa({ ...empresa, telefone: e.target.value })} /></Field>
          <Field label="WhatsApp"><input className={inputCls} value={empresa.whatsapp} onChange={(e) => setEmpresa({ ...empresa, whatsapp: e.target.value })} /></Field>
        </div>
        <Field label="E-mail"><input className={inputCls} value={empresa.email} onChange={(e) => setEmpresa({ ...empresa, email: e.target.value })} /></Field>
        <Field label="Endereço"><input className={inputCls} value={empresa.endereco} onChange={(e) => setEmpresa({ ...empresa, endereco: e.target.value })} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Cidade"><input className={inputCls} value={empresa.cidade} onChange={(e) => setEmpresa({ ...empresa, cidade: e.target.value })} /></Field>
          <Field label="Estado"><input className={inputCls} value={empresa.estado} onChange={(e) => setEmpresa({ ...empresa, estado: e.target.value })} maxLength={2} /></Field>
        </div>
        <Field label="Instagram"><input className={inputCls} value={empresa.instagram} onChange={(e) => setEmpresa({ ...empresa, instagram: e.target.value })} placeholder="@seuusuario" /></Field>
        <button onClick={salvarEmpresa} className={btnAccent + " w-full mt-1"}><Save size={16} /> Salvar dados da empresa</button>
      </Section>

      <Section title="Padrões do sistema" icon={SettingsIcon}>
        <Field label="Margem padrão de materiais (%)"><input type="number" className={inputCls} value={config.margemPadraoMaterial} onChange={(e) => setConfig({ ...config, margemPadraoMaterial: e.target.value })} /></Field>
        <Field label="Validade padrão do orçamento (dias)"><input type="number" className={inputCls} value={config.validadeOrcamentoDias} onChange={(e) => setConfig({ ...config, validadeOrcamentoDias: e.target.value })} /></Field>
        <Field label="Garantia padrão">
          <select className={selectCls} value={config.garantiaPadrao} onChange={(e) => setConfig({ ...config, garantiaPadrao: e.target.value })}>
            {GARANTIA_OPCOES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Prefixo orçamento"><input className={inputCls} value={config.prefixoOrcamento} onChange={(e) => setConfig({ ...config, prefixoOrcamento: e.target.value })} /></Field>
          <Field label="Prefixo OS"><input className={inputCls} value={config.prefixoOS} onChange={(e) => setConfig({ ...config, prefixoOS: e.target.value })} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Próximo nº orçamento"><input type="number" className={inputCls} value={config.proximoNumeroOrcamento} onChange={(e) => setConfig({ ...config, proximoNumeroOrcamento: e.target.value })} /></Field>
          <Field label="Próximo nº OS"><input type="number" className={inputCls} value={config.proximoNumeroOS} onChange={(e) => setConfig({ ...config, proximoNumeroOS: e.target.value })} /></Field>
        </div>
        <Field label="Termos e condições padrão"><textarea className={inputCls} rows={3} value={config.termos} onChange={(e) => setConfig({ ...config, termos: e.target.value })} /></Field>
        <button onClick={() => salvarConfig()} className={btnAccent + " w-full mt-1"}><Save size={16} /> Salvar ajustes</button>
      </Section>

      <Section title="Backup dos dados" icon={Save}>
        <p className="t-11 t-text-muted mb-3">Os dados ficam salvos só neste aparelho/navegador. Exporte um backup regularmente e guarde num lugar seguro (ex: Google Drive) — e use "Importar" pra recuperar ou passar os dados pra outro aparelho.</p>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={exportarBackup} className={btnGhost}><Upload size={15} style={{ transform: "rotate(180deg)" }} /> Exportar backup</button>
          <button onClick={() => backupRef.current.click()} className={btnGhost}><Upload size={15} /> Importar backup</button>
        </div>
        <input ref={backupRef} type="file" accept="application/json" className="hidden" onChange={importarBackup} />
        {avisoBackup && <p className="t-11 t-text-copper font-semibold mt-2 text-center">{avisoBackup}</p>}
      </Section>

      <div className="text-center t-11 t-text-gray pt-2 pb-4">
        Sistema de Orçamento e OS para Eletricista · dados salvos automaticamente neste navegador.
      </div>
    </div>
  );
}

function Section({ title, icon: Icon, children }) {
  return (
    <div className="bg-white rounded-2xl border t-border-cream p-4">
      <div className="flex items-center gap-2 font-bold t-text-ink mb-3"><Icon size={16} className="t-text-copper" /> {title}</div>
      {children}
    </div>
  );
}

/* ============================================================
   INICIALIZAÇÃO
   ============================================================ */
const root = createRoot(document.getElementById("root"));
root.render(<App />);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
