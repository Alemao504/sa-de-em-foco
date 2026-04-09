import { useCallback, useEffect, useRef, useState } from "react";
import { Confetti } from "./components/Confetti";
import { CountdownRing } from "./components/CountdownRing";
import { FallingHearts } from "./components/FallingHearts";
import { JoguinhoScreen } from "./pages/JoguinhoScreen";
import { QuizScreen } from "./pages/QuizScreen";
import { SimuladoScreen } from "./pages/SimuladoScreen";

// ─── Types ────────────────────────────────────────────────────────────────────

interface SefUser {
  email: string;
  senha: string;
  nome: string;
  univ: string;
  estado: string;
  cidade: string;
  criadoEm: string;
}

interface Sorteio {
  num: number;
  ts: string;
  user: string;
}

interface ThemeStat {
  v: string;
  l: string;
}

interface ThemeData {
  num: number;
  nome: string;
  badge: string;
  icon: string;
  c1: string;
  c2: string;
  desc: string;
  intro: string;
  stats: ThemeStat[];
  riscos: string[];
  prev: string[];
  roteiro: string;
}

type Screen = "login" | "home" | "player" | "admin";
type Overlay = "none" | "countdown" | "details";

// ─── Storage helpers ─────────────────────────────────────────────────────────

const SEF_USERS = "sef_users";
const SEF_SESSION = "sef_session";
const SEF_VIDEOS = "sef_videos";
const SEF_SORTEIOS = "sef_sorteios";

function getUsers(): SefUser[] {
  try {
    const raw = localStorage.getItem(SEF_USERS);
    return raw ? (JSON.parse(raw) as SefUser[]) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: SefUser[]): void {
  localStorage.setItem(SEF_USERS, JSON.stringify(users));
}

function getSession(): SefUser | null {
  try {
    const raw = localStorage.getItem(SEF_SESSION);
    return raw ? (JSON.parse(raw) as SefUser) : null;
  } catch {
    return null;
  }
}

function saveSession(user: SefUser | null): void {
  if (user) {
    localStorage.setItem(SEF_SESSION, JSON.stringify(user));
  } else {
    localStorage.removeItem(SEF_SESSION);
  }
}

function getVideos(): Record<string, string> {
  try {
    const raw = localStorage.getItem(SEF_VIDEOS);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function saveVideos(videos: Record<string, string>): void {
  localStorage.setItem(SEF_VIDEOS, JSON.stringify(videos));
}

function getSorteios(): Sorteio[] {
  try {
    const raw = localStorage.getItem(SEF_SORTEIOS);
    return raw ? (JSON.parse(raw) as Sorteio[]) : [];
  } catch {
    return [];
  }
}

function addSorteio(sorteio: Sorteio): void {
  const arr = getSorteios();
  arr.push(sorteio);
  localStorage.setItem(SEF_SORTEIOS, JSON.stringify(arr));
}

function getDriveEmbedUrl(url: string): string {
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? `https://drive.google.com/file/d/${match[1]}/preview` : url;
}

function parseRoteiro(html: string): React.ReactNode[] {
  const parts = html.split(/(<strong>.*?<\/strong>)/g);
  return parts.map((part, i) => {
    const strongMatch = part.match(/^<strong>(.*?)<\/strong>$/);
    if (strongMatch) {
      // biome-ignore lint/suspicious/noArrayIndexKey: static roteiro text, no reordering
      return <strong key={i}>{strongMatch[1]}</strong>;
    }
    // biome-ignore lint/suspicious/noArrayIndexKey: static roteiro text, no reordering
    return <span key={i}>{part}</span>;
  });
}

// ─── Theme data ───────────────────────────────────────────────────────────────

const THEMES: ThemeData[] = [
  {
    num: 1,
    nome: "Hipertensão",
    badge: "Doenças Crônicas",
    icon: "🫀",
    c1: "#7a1515",
    c2: "#b52b2b",
    desc: "A pressão alta afeta 1 em cada 3 adultos brasileiros — principal causa de AVC e infarto.",
    intro:
      "A hipertensão arterial sistêmica (HAS) é uma condição crônica em que a pressão nas artérias se mantém elevada. Silenciosa na maioria dos casos, danifica coração, rins, cérebro e vasos.",
    stats: [
      { v: "36%", l: "Adultos brasileiros" },
      { v: "300 mi", l: "Casos no mundo" },
      { v: "50%", l: "Não sabem que têm" },
    ],
    riscos: [
      "AVC (derrame)",
      "Infarto",
      "Insuficiência renal",
      "Perda de visão",
      "Aneurisma",
    ],
    prev: [
      "Reduzir sal",
      "Exercícios",
      "Evitar álcool/cigarro",
      "Medir pressão",
      "Controlar estresse",
    ],
    roteiro:
      "<strong>Início:</strong> 36% dos adultos têm hipertensão. <strong>Meio:</strong> Doença silenciosa e órgãos afetados. <strong>Final:</strong> Dieta DASH e medição regular.",
  },
  {
    num: 2,
    nome: "Diabetes",
    badge: "Doenças Crônicas",
    icon: "🩸",
    c1: "#6b3d00",
    c2: "#b86800",
    desc: "16 milhões de diabéticos no Brasil — 3º país com mais casos no mundo.",
    intro:
      "O diabetes tipo 2 representa 90% dos casos. Sem tratamento causa cegueira, amputações e falência renal.",
    stats: [
      { v: "16 mi", l: "Brasileiros" },
      { v: "3º", l: "No mundo" },
      { v: "30%", l: "Sem diagnóstico" },
    ],
    riscos: [
      "Cegueira",
      "Amputação",
      "Doença renal",
      "AVC",
      "Cicatrização lenta",
    ],
    prev: [
      "Baixo índice glicêmico",
      "Exercício diário",
      "Controle do peso",
      "Glicemia anual",
      "Menos açúcar",
    ],
    roteiro:
      "<strong>Início:</strong> 3º país com mais diabéticos. <strong>Meio:</strong> Tipo 1 vs tipo 2. <strong>Final:</strong> Dieta e exercício revertem pré-diabetes.",
  },
  {
    num: 3,
    nome: "Automedicação",
    badge: "Segurança",
    icon: "💊",
    c1: "#14336b",
    c2: "#2060b0",
    desc: "35% dos brasileiros se automedicam — mais de 3.000 mortes por ano.",
    intro:
      "A automedicação é a 1ª causa de intoxicação no Brasil, causando resistência a antibióticos e mascaramento de doenças.",
    stats: [
      { v: "35%", l: "Se automedicam" },
      { v: "3.200", l: "Mortes/ano" },
      { v: "1ª", l: "Causa de intox." },
    ],
    riscos: [
      "Intoxicação",
      "Resistência antibiótica",
      "Doenças mascaradas",
      "Interações",
      "Dependência",
    ],
    prev: [
      "Consultar médico",
      "Não compartilhar",
      "Ler bulas",
      "Guardar receita",
      "Descartar vencidos",
    ],
    roteiro:
      "<strong>Início:</strong> Dor de cabeça e remédio sem receita. <strong>Meio:</strong> Intoxicação e resistência bacteriana. <strong>Final:</strong> UBS, farmacêutico, telemedicina.",
  },
  {
    num: 4,
    nome: "Ansiedade e Estresse",
    badge: "Saúde Mental",
    icon: "🧠",
    c1: "#280f54",
    c2: "#5c2d91",
    desc: "Brasil é o país mais ansioso do mundo — 9,3% da população.",
    intro:
      "O Brasil lidera o ranking global de transtornos ansiosos. A ansiedade crônica compromete sistema imunológico, cardiovascular e qualidade de vida.",
    stats: [
      { v: "9,3%", l: "Da população" },
      { v: "1º", l: "País mais ansioso" },
      { v: "264 mi", l: "No mundo" },
    ],
    riscos: [
      "Insônia",
      "Doenças cardiovasc.",
      "Imunidade baixa",
      "Depressão",
      "Burnout",
    ],
    prev: [
      "Meditação",
      "Exercício",
      "Menos redes sociais",
      "Terapia TCC",
      "Sono de qualidade",
    ],
    roteiro:
      "<strong>Início:</strong> Situações do dia a dia. <strong>Meio:</strong> Normal vs. patológica. <strong>Final:</strong> Respiração 4-7-8, grounding.",
  },
  {
    num: 5,
    nome: "Depressão",
    badge: "Saúde Mental",
    icon: "🌧️",
    c1: "#122040",
    c2: "#1e3a7a",
    desc: "12 milhões de brasileiros com depressão — principal causa de incapacidade no mundo.",
    intro:
      "A depressão altera a química cerebral e pode ser fatal. Ainda carrega enorme estigma, impedindo o tratamento.",
    stats: [
      { v: "12 mi", l: "Brasileiros" },
      { v: "800 mil", l: "Suicídios/ano" },
      { v: "70%", l: "Melhoram com tratamento" },
    ],
    riscos: [
      "Pensamentos suicidas",
      "Isolamento",
      "Perda de emprego",
      "Drogas",
      "Doenças físicas",
    ],
    prev: [
      "Apoio psicológico",
      "Vínculos sociais",
      "Exercício",
      "Luz solar",
      "Falar sobre sentimentos",
    ],
    roteiro:
      "<strong>Início:</strong> Depressão não é frescura. <strong>Meio:</strong> Fadiga, dores, insônia. <strong>Final:</strong> CVV 188, CAPS, UBS.",
  },
  {
    num: 6,
    nome: "Sedentarismo",
    badge: "Estilo de Vida",
    icon: "🏃",
    c1: "#0f3d0f",
    c2: "#1e8449",
    desc: "47% dos brasileiros são sedentários — 4ª maior causa de morte no mundo.",
    intro:
      "O sedentarismo é a 4ª maior causa de morte no planeta. Quase metade dos adultos brasileiros não atinge as recomendações mínimas.",
    stats: [
      { v: "47%", l: "Sedentários" },
      { v: "4ª", l: "Causa de morte" },
      { v: "150 min", l: "Mínimo/semana" },
    ],
    riscos: [
      "Obesidade",
      "Diabetes tipo 2",
      "Doenças cardíacas",
      "Osteoporose",
      "Depressão",
    ],
    prev: [
      "30 min caminhada/dia",
      "Subir escadas",
      "Exercício em grupo",
      "Apps de atividade",
      "Pausas ativas",
    ],
    roteiro:
      "<strong>Início:</strong> Você se mexe o suficiente? <strong>Meio:</strong> Inatividade no corpo. <strong>Final:</strong> Atividades sem academia.",
  },
  {
    num: 7,
    nome: "Obesidade",
    badge: "Nutrição",
    icon: "🥗",
    c1: "#3d1f00",
    c2: "#c0651a",
    desc: "57% dos brasileiros acima do peso — R$ 2,1 bi/ano ao SUS.",
    intro:
      "A obesidade está associada a mais de 200 condições médicas e gera R$ 2,1 bi de custo anual ao SUS.",
    stats: [
      { v: "57%", l: "Com sobrepeso" },
      { v: "22%", l: "Com obesidade" },
      { v: "R$2,1bi", l: "Custo/ano" },
    ],
    riscos: [
      "Diabetes",
      "Hipertensão",
      "Apneia do sono",
      "Articulações",
      "Câncer",
    ],
    prev: [
      "Menos ultraprocessados",
      "Mais fibras",
      "Exercício",
      "Nutricionista",
      "Mindful eating",
    ],
    roteiro:
      "<strong>Início:</strong> Semáforo nutricional. <strong>Meio:</strong> Ambiente obesogênico. <strong>Final:</strong> Prato saudável.",
  },
  {
    num: 8,
    nome: "Dengue",
    badge: "Infectologia",
    icon: "🦟",
    c1: "#0a3d2a",
    c2: "#0e8a6a",
    desc: "6,9 milhões de casos em 2024 — pior surto da história do Brasil.",
    intro:
      "Com 4 sorotipos, a reinfecção pode ser grave e fatal. 2024 foi o pior surto da história.",
    stats: [
      { v: "6,9 mi", l: "Casos 2024" },
      { v: "5.400", l: "Mortes" },
      { v: "4", l: "Sorotipos" },
    ],
    riscos: [
      "Dengue hemorrágica",
      "Choque",
      "Sangramento",
      "Reinfecção grave",
      "Trombocitopenia",
    ],
    prev: [
      "Eliminar água parada",
      "Repelente",
      "Telas",
      "Vacina Qdenga",
      "Dengue Zero",
    ],
    roteiro:
      "<strong>Início:</strong> Números de 2024. <strong>Meio:</strong> Sinais de alarme. <strong>Final:</strong> 10 focos de água parada.",
  },
  {
    num: 9,
    nome: "Falta de Vacinação",
    badge: "Imunização",
    icon: "💉",
    c1: "#002a52",
    c2: "#0055a5",
    desc: "Cobertura vacinal caiu para 70% — sarampo voltou em 2019.",
    intro:
      "A cobertura caiu drasticamente, com o retorno de doenças como sarampo e poliomielite.",
    stats: [
      { v: "70%", l: "Cobertura atual" },
      { v: "95%", l: "Meta ideal" },
      { v: "20", l: "Vacinas no calendário" },
    ],
    riscos: [
      "Surtos de sarampo",
      "Retorno da pólio",
      "Coqueluche",
      "Mortes evitáveis",
      "Sem imunidade coletiva",
    ],
    prev: [
      "Caderneta atualizada",
      "Postos gratuitos",
      "Combater fake news",
      "Campanhas",
      "Calendário MS",
    ],
    roteiro:
      "<strong>Início:</strong> Doenças que a vacina eliminou. <strong>Meio:</strong> Imunidade de rebanho. <strong>Final:</strong> Como e onde vacinar.",
  },
  {
    num: 10,
    nome: "Saúde da Mulher",
    badge: "Ginecologia",
    icon: "🎗️",
    c1: "#5a0f2e",
    c2: "#a02050",
    desc: "6.400 mortes/ano por câncer do colo do útero — quase totalmente evitável.",
    intro:
      "O câncer do colo do útero é altamente prevenível pelo Papanicolau e vacina HPV.",
    stats: [
      { v: "6.400", l: "Mortes/ano" },
      { v: "3º", l: "Câncer mais comum" },
      { v: "100%", l: "Evitável" },
    ],
    riscos: [
      "Câncer cervical",
      "HPV não tratado",
      "Diagnóstico tardio",
      "Câncer de mama",
      "Osteoporose",
    ],
    prev: [
      "Papanicolau 3 anos",
      "Vacina HPV",
      "Mamografia >50",
      "Autoexame",
      "Ginecologista anual",
    ],
    roteiro:
      "<strong>Início:</strong> 5 minutos salvam vidas. <strong>Meio:</strong> HPV e Papanicolau. <strong>Final:</strong> Grátis no SUS.",
  },
  {
    num: 11,
    nome: "Gravidez na Adolescência",
    badge: "Saúde Sexual",
    icon: "🤰",
    c1: "#3d1500",
    c2: "#8c3a00",
    desc: "3ª maior taxa na América Latina — 20% dos partos são de adolescentes.",
    intro:
      "A gravidez na adolescência interrompe trajetórias escolares e perpetua ciclos de pobreza.",
    stats: [
      { v: "3º", l: "América Latina" },
      { v: "20%", l: "Dos partos" },
      { v: "66%", l: "Baixa renda" },
    ],
    riscos: [
      "Pré-eclâmpsia",
      "Parto prematuro",
      "Evasão escolar",
      "Depressão pós-parto",
      "Pobreza",
    ],
    prev: [
      "Ed. sexual",
      "Contraceptivos",
      "Diálogo familiar",
      "CRAS",
      "Combate ao abuso",
    ],
    roteiro:
      "<strong>Início:</strong> 1 em 5 partos: adolescente. <strong>Meio:</strong> Impactos na saúde. <strong>Final:</strong> Contraceptivos gratuitos no SUS.",
  },
  {
    num: 12,
    nome: "ISTs",
    badge: "Saúde Sexual",
    icon: "🔬",
    c1: "#0a2e2e",
    c2: "#0a6b5a",
    desc: "Sífilis cresceu 3.000% em 10 anos — crise silenciosa.",
    intro:
      "A sífilis ressurgiu em proporções alarmantes e o HIV ainda infecta 40.000 brasileiros por ano.",
    stats: [
      { v: "3.000%", l: "Aumento sífilis" },
      { v: "40.000", l: "Novos HIV/ano" },
      { v: "1 mi", l: "Com HIV" },
    ],
    riscos: [
      "HIV/AIDS",
      "Sífilis congênita",
      "HPV/câncer",
      "Infertilidade",
      "Herpes neonatal",
    ],
    prev: ["Preservativo", "Testagem", "PrEP no SUS", "Vacina HPV", "Diálogo"],
    roteiro:
      "<strong>Início:</strong> Dados da sífilis. <strong>Meio:</strong> ISTs assintomáticas. <strong>Final:</strong> PrEP, testagem gratuita.",
  },
  {
    num: 13,
    nome: "Álcool e Drogas",
    badge: "Saúde Mental",
    icon: "🍺",
    c1: "#231500",
    c2: "#6b3d00",
    desc: "Álcool: 3ª causa de morte evitável — 50% dos acidentes fatais.",
    intro:
      "O álcool está em 50% dos acidentes fatais. A dependência química é doença que exige tratamento.",
    stats: [
      { v: "3ª", l: "Morte evitável" },
      { v: "50%", l: "Acidentes fatais" },
      { v: "12%", l: "Leitos do SUS" },
    ],
    riscos: [
      "Cirrose",
      "Acidentes",
      "Psicose",
      "Violência doméstica",
      "Overdose",
    ],
    prev: [
      "CAPS-AD",
      "Apoio familiar",
      "Terapia TCC",
      "AA e NA",
      "Acolhimento",
    ],
    roteiro:
      "<strong>Início:</strong> Normalização do álcool. <strong>Meio:</strong> Dependência é doença. <strong>Final:</strong> CAPS-AD, CVV 188.",
  },
  {
    num: 14,
    nome: "Higiene Pessoal",
    badge: "Prevenção Básica",
    icon: "🧼",
    c1: "#002a40",
    c2: "#005b8a",
    desc: "Lavar as mãos certo: 40% menos infecções resp. e 50% menos diarreias.",
    intro:
      "A lavagem das mãos é a medida de saúde pública mais custo-efetiva do mundo.",
    stats: [
      { v: "40%", l: "Menos infecções" },
      { v: "50%", l: "Menos diarreias" },
      { v: "1,4 mi", l: "Crianças/ano" },
    ],
    riscos: [
      "Diarreias",
      "Infecções resp.",
      "Hepatite A",
      "Conjuntivite",
      "Pediculose",
    ],
    prev: [
      "Mãos: 7 passos",
      "Dentes 3x/dia",
      "Banho regular",
      "Não compartilhar",
      "Lavar roupas",
    ],
    roteiro:
      "<strong>Início:</strong> Germes no celular, maçaneta, dinheiro. <strong>Meio:</strong> 7 passos ao vivo. <strong>Final:</strong> Higiene em família.",
  },
  {
    num: 15,
    nome: "Saúde do Idoso",
    badge: "Geriatria",
    icon: "👴",
    c1: "#252500",
    c2: "#6b6b00",
    desc: "1 em cada 3 idosos cai por ano — principal causa de morte acidental.",
    intro:
      "Os idosos representam 15% da população. As quedas são preveníveis com adaptações no ambiente.",
    stats: [
      { v: "1 em 3", l: "Cai/ano" },
      { v: "30%", l: "Da pop. em 2050" },
      { v: "15%", l: "Da pop. atual" },
    ],
    riscos: [
      "Fraturas de quadril",
      "Isolamento",
      "Polifarmácia",
      "Demência",
      "Desnutrição",
    ],
    prev: [
      "Remover tapetes",
      "Barras de apoio",
      "Equilíbrio",
      "Revisar remédios",
      "Vacinação",
    ],
    roteiro:
      "<strong>Início:</strong> Uma queda muda tudo. <strong>Meio:</strong> Riscos em casa. <strong>Final:</strong> 3 adaptações simples.",
  },
  {
    num: 16,
    nome: "Alimentação Infantil",
    badge: "Nutrição",
    icon: "🍎",
    c1: "#0f3d00",
    c2: "#2e8b00",
    desc: "Os primeiros 1.000 dias de vida definem a saúde para sempre.",
    intro:
      "A introdução precoce de ultraprocessados forma uma geração com sobrepeso e deficiências.",
    stats: [
      { v: "1.000", l: "Dias decisivos" },
      { v: "45%", l: "<2a com ultraproc." },
      { v: "6 meses", l: "Amamentação exclusiva" },
    ],
    riscos: [
      "Obesidade infantil",
      "Anemia",
      "Cáries precoces",
      "Alergias",
      "Atraso no desenvolvimento",
    ],
    prev: [
      "Amamentação 6 meses",
      "Sem açúcar",
      "Sem ultraproc.",
      "Puericultura",
      "Alimentação colorida",
    ],
    roteiro:
      "<strong>Início:</strong> Açúcar oculto no rótulo infantil. <strong>Meio:</strong> Os 1.000 dias. <strong>Final:</strong> BLW e alimentação responsiva.",
  },
  {
    num: 17,
    nome: "Saúde Bucal",
    badge: "Odontologia",
    icon: "🦷",
    c1: "#002929",
    c2: "#005555",
    desc: "Cárie: doença mais prevalente do mundo — 90% dos adultos já tiveram.",
    intro:
      "Doenças na boca estão associadas a problemas cardíacos, diabetes e doenças respiratórias.",
    stats: [
      { v: "90%", l: "Com histórico de cárie" },
      { v: "1ª", l: "Mais prevalente" },
      { v: "47%", l: "Sem dentista" },
    ],
    riscos: [
      "Cárie",
      "Doença periodontal",
      "Infecção sistêmica",
      "Câncer bucal",
      "Mastigação",
    ],
    prev: [
      "Escovar 3x/dia",
      "Fio dental",
      "Dentista 6 meses",
      "Menos açúcar",
      "Não fumar",
    ],
    roteiro:
      "<strong>Início:</strong> Saúde bucal e coração. <strong>Meio:</strong> Técnica de escovação. <strong>Final:</strong> CEO do SUS.",
  },
  {
    num: 18,
    nome: "Insônia",
    badge: "Qualidade de Vida",
    icon: "😴",
    c1: "#080820",
    c2: "#14145e",
    desc: "73% dos brasileiros com problemas de sono — R$ 14 bi de prejuízo/ano.",
    intro:
      "A insônia crônica compromete imunidade, aumenta risco cardiovascular e é gatilho da depressão.",
    stats: [
      { v: "73%", l: "Prob. de sono" },
      { v: "R$14bi", l: "Prejuízo/ano" },
      { v: "7-9h", l: "Sono ideal" },
    ],
    riscos: [
      "Depressão",
      "Obesidade",
      "Doenças cardíacas",
      "Acidentes",
      "Cognitivo comprometido",
    ],
    prev: [
      "Horário fixo",
      "Sem telas 1h antes",
      "Quarto escuro",
      "Sem cafeína",
      "Relaxamento",
    ],
    roteiro:
      "<strong>Início:</strong> Acorda cansado? <strong>Meio:</strong> Fases do sono. <strong>Final:</strong> 5 regras de ouro.",
  },
  {
    num: 19,
    nome: "Desidratação",
    badge: "Hidratação",
    icon: "💧",
    c1: "#001e40",
    c2: "#004d99",
    desc: "60-70% das pessoas vivem em desidratação leve crônica sem saber.",
    intro:
      "A desidratação leve já compromete concentração, humor, rins e circulação.",
    stats: [
      { v: "60-70%", l: "Desidratados" },
      { v: "2-3L", l: "Recomendados/dia" },
      { v: "2%", l: "Prejudica cognição" },
    ],
    riscos: [
      "Cálculo renal",
      "Infecção urinária",
      "Queda de pressão",
      "Cefaleia",
      "UTI (grave)",
    ],
    prev: [
      "Beber ao acordar",
      "Garrafa sempre",
      "Frutas",
      "Monitorar urina",
      "Mais no calor",
    ],
    roteiro:
      "<strong>Início:</strong> Teste da cor da urina. <strong>Meio:</strong> Sede = já desidratado. <strong>Final:</strong> Hábitos para beber mais água.",
  },
  {
    num: 20,
    nome: "COVID-19 e Respiratórias",
    badge: "Infectologia",
    icon: "🫁",
    c1: "#180028",
    c2: "#3d006e",
    desc: "3ª maior causa de morte no Brasil — 700 mil mortes por COVID.",
    intro:
      "A COVID-19 matou mais de 700 mil brasileiros. Gripe, pneumonia, asma e DPOC afetam milhões.",
    stats: [
      { v: "700 mil", l: "Mortes COVID" },
      { v: "3ª", l: "Causa de morte" },
      { v: "10 mi", l: "Com asma" },
    ],
    riscos: ["Pneumonia", "Pós-COVID", "DPOC", "Asma mal controlada", "Sepse"],
    prev: [
      "Vacina gripe",
      "Vacina COVID",
      "Máscara",
      "Ventilação",
      "Não fumar",
    ],
    roteiro:
      "<strong>Início:</strong> COVID vs. outras respiratórias. <strong>Meio:</strong> Grupos de risco. <strong>Final:</strong> Sintomas de alerta e vacinação.",
  },
];

const ESTADOS = [
  "AC",
  "AL",
  "AP",
  "AM",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MT",
  "MS",
  "MG",
  "PA",
  "PB",
  "PR",
  "PE",
  "PI",
  "RJ",
  "RN",
  "RS",
  "RO",
  "RR",
  "SC",
  "SP",
  "SE",
  "TO",
];

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [overlay, setOverlay] = useState<Overlay>("none");
  const [currentUser, setCurrentUser] = useState<SefUser | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<ThemeData | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const session = getSession();
    if (session) {
      setCurrentUser(session);
      if (session.email === "admin@saudeemfoco.com") {
        setScreen("admin");
      } else {
        setScreen("home");
      }
    }
  }, []);

  const handleLogin = useCallback((user: SefUser) => {
    setCurrentUser(user);
    saveSession(user);
    if (user.email === "admin@saudeemfoco.com") {
      setScreen("admin");
    } else {
      setScreen("home");
    }
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    saveSession(null);
    setScreen("login");
    setOverlay("none");
    setSelectedTheme(null);
  }, []);

  const handleThemeSelected = useCallback(
    (theme: ThemeData) => {
      setSelectedTheme(theme);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
      if (currentUser) {
        addSorteio({
          num: theme.num,
          ts: new Date().toISOString(),
          user: currentUser.email,
        });
      }
      setTimeout(() => setOverlay("countdown"), 500);
    },
    [currentUser],
  );

  const handleCountdownDone = useCallback(() => {
    setOverlay("none");
    setScreen("player");
  }, []);

  const handlePlayerClose = useCallback(() => {
    setScreen("home");
  }, []);

  const handleShowDetails = useCallback((theme: ThemeData) => {
    setSelectedTheme(theme);
    setOverlay("details");
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#1a1c2a" }}>
      {screen === "login" && <LoginScreen onLogin={handleLogin} />}
      {screen === "home" && currentUser && (
        <HomeScreen
          user={currentUser}
          onLogout={handleLogout}
          onThemeSelected={handleThemeSelected}
          onShowDetails={handleShowDetails}
        />
      )}
      {screen === "player" && selectedTheme && (
        <PlayerScreen theme={selectedTheme} onClose={handlePlayerClose} />
      )}
      {screen === "admin" && <AdminScreen onLogout={handleLogout} />}

      {showConfetti && <Confetti />}

      {overlay === "countdown" && selectedTheme && (
        <CountdownOverlay theme={selectedTheme} onDone={handleCountdownDone} />
      )}
      {overlay === "details" && selectedTheme && (
        <DetailsSheet
          theme={selectedTheme}
          onClose={() => setOverlay("none")}
        />
      )}
    </div>
  );
}

// ─── ECG Line SVG ─────────────────────────────────────────────────────────────

function EcgLine() {
  return (
    <svg
      width="220"
      height="36"
      viewBox="0 0 220 36"
      fill="none"
      aria-hidden="true"
      className="mx-auto"
    >
      <path
        d="M0 18 L30 18 L38 18 L42 4 L46 32 L50 4 L54 28 L58 18 L70 18 L80 18 L84 10 L88 26 L92 18 L220 18"
        stroke="#e05a45"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ecg-line"
        fill="none"
      />
    </svg>
  );
}

// ─── Login Screen ─────────────────────────────────────────────────────────────

function LoginScreen({ onLogin }: { onLogin: (user: SefUser) => void }) {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [emailReg, setEmailReg] = useState("");
  const [senhaReg, setSenhaReg] = useState("");
  const [univ, setUniv] = useState("");
  const [estado, setEstado] = useState("");
  const [cidade, setCidade] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email || !senha) {
      setError("Preencha todos os campos.");
      return;
    }
    if (email === "admin@saudeemfoco.com" && senha === "admin2024") {
      const admin: SefUser = {
        email: "admin@saudeemfoco.com",
        senha: "admin2024",
        nome: "Administrador",
        univ: "Saúde em Foco",
        estado: "SP",
        cidade: "São Paulo",
        criadoEm: new Date().toISOString(),
      };
      onLogin(admin);
      return;
    }
    const users = getUsers();
    const user = users.find((u) => u.email === email && u.senha === senha);
    if (!user) {
      setError("E-mail ou senha incorretos.");
      return;
    }
    onLogin(user);
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!nome || !emailReg || !senhaReg || !univ || !estado || !cidade) {
      setError("Preencha todos os campos.");
      return;
    }
    if (senhaReg.length < 6) {
      setError("Senha deve ter ao menos 6 caracteres.");
      return;
    }
    const users = getUsers();
    if (users.find((u) => u.email === emailReg)) {
      setError("E-mail já cadastrado.");
      return;
    }
    const newUser: SefUser = {
      email: emailReg,
      senha: senhaReg,
      nome,
      univ,
      estado,
      cidade,
      criadoEm: new Date().toISOString(),
    };
    users.push(newUser);
    saveUsers(users);
    onLogin(newUser);
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #12141f 0%, #1a1c2a 45%, #1c1428 100%)",
      }}
    >
      {/* Falling hearts layer */}
      <FallingHearts count={20} />

      {/* Background glow orbs */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(224,90,69,0.18) 0%, transparent 70%)",
          transform: "translate(25%, -25%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(61,186,122,0.10) 0%, transparent 70%)",
          transform: "translate(-30%, 30%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(224,90,69,0.06) 0%, transparent 70%)",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Decorative medical cross – top left */}
      <div
        aria-hidden="true"
        className="absolute top-12 left-6 float-cross pointer-events-none select-none"
        style={{ opacity: 0.12 }}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="#e05a45"
          aria-hidden="true"
        >
          <rect x="14" y="2" width="12" height="36" rx="3" />
          <rect x="2" y="14" width="36" height="12" rx="3" />
        </svg>
      </div>
      {/* Decorative medical cross – bottom right */}
      <div
        aria-hidden="true"
        className="absolute bottom-16 right-6 float-cross pointer-events-none select-none"
        style={{ opacity: 0.08, animationDelay: "2s" }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 40 40"
          fill="#3dba7a"
          aria-hidden="true"
        >
          <rect x="14" y="2" width="12" height="36" rx="3" />
          <rect x="2" y="14" width="36" height="12" rx="3" />
        </svg>
      </div>

      {/* Small floating icons */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-8 pointer-events-none select-none"
        style={{
          opacity: 0.15,
          fontSize: 22,
          animation: "float-cross 5s ease-in-out 1s infinite",
        }}
      >
        🩺
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 left-8 pointer-events-none select-none"
        style={{
          opacity: 0.12,
          fontSize: 18,
          animation: "float-cross 6s ease-in-out 3s infinite",
        }}
      >
        💊
      </div>

      {/* Login card */}
      <div
        className="w-full max-w-sm relative z-10 login-card-enter"
        style={{ animationDelay: "0.1s" }}
      >
        {/* Logo area */}
        <div className="text-center mb-6">
          <div className="relative inline-flex flex-col items-center">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mb-3 glow-pulse"
              style={{
                background:
                  "linear-gradient(135deg, rgba(224,90,69,0.25) 0%, rgba(224,90,69,0.08) 100%)",
                border: "1px solid rgba(224,90,69,0.35)",
              }}
            >
              <span
                className="text-4xl heartbeat"
                role="img"
                aria-label="coração"
              >
                ❤️
              </span>
            </div>
            <h1 className="font-display text-4xl font-black leading-none mb-0.5">
              <span style={{ color: "#f0ece4" }}>Saúde em </span>
              <span style={{ color: "#e05a45" }}>Foco</span>
            </h1>
            <p
              className="text-xs mt-1.5 font-medium tracking-wide uppercase"
              style={{ color: "#7a7e96" }}
            >
              Educação Médica
            </p>
          </div>

          {/* ECG heartbeat line */}
          <div className="mt-4 mb-1 opacity-80">
            <EcgLine />
          </div>

          <p className="text-xs mt-1" style={{ color: "#4a4e6a" }}>
            Prof. Lucas Fernandes
          </p>
        </div>

        {/* Glassmorphism card */}
        <div
          className="rounded-2xl p-5"
          style={{
            background: "rgba(26, 28, 42, 0.85)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(224,90,69,0.18)",
            boxShadow:
              "0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.03) inset",
          }}
        >
          {/* Health icons row */}
          <div className="flex items-center justify-center gap-4 mb-5">
            {["🫀", "🧬", "🩺", "💉", "🩻"].map((icon, i) => (
              <span
                key={icon}
                className="text-base"
                style={{
                  opacity: 0.45,
                  animationName: "float-cross",
                  animationDuration: `${3.5 + i * 0.4}s`,
                  animationDelay: `${i * 0.5}s`,
                  animationTimingFunction: "ease-in-out",
                  animationIterationCount: "infinite",
                  display: "inline-block",
                }}
              >
                {icon}
              </span>
            ))}
          </div>

          {/* Tab switcher */}
          <div
            className="flex rounded-xl mb-5 p-1"
            style={{ background: "rgba(14,15,22,0.6)" }}
          >
            <button
              type="button"
              onClick={() => {
                setTab("login");
                setError("");
              }}
              className="flex-1 py-2 rounded-lg text-sm font-medium transition-smooth"
              style={{
                background:
                  tab === "login" ? "rgba(224,90,69,0.2)" : "transparent",
                color: tab === "login" ? "#f0ece4" : "#7a7e96",
                borderBottom:
                  tab === "login"
                    ? "2px solid #e05a45"
                    : "2px solid transparent",
              }}
              data-ocid="tab-login"
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("register");
                setError("");
              }}
              className="flex-1 py-2 rounded-lg text-sm font-medium transition-smooth"
              style={{
                background:
                  tab === "register" ? "rgba(224,90,69,0.2)" : "transparent",
                color: tab === "register" ? "#f0ece4" : "#7a7e96",
                borderBottom:
                  tab === "register"
                    ? "2px solid #e05a45"
                    : "2px solid transparent",
              }}
              data-ocid="tab-register"
            >
              Cadastrar
            </button>
          </div>

          {error && (
            <div
              className="mb-4 px-4 py-3 rounded-xl text-sm"
              style={{
                background: "rgba(224,90,69,0.12)",
                border: "1px solid rgba(224,90,69,0.3)",
                color: "#f07060",
              }}
            >
              {error}
            </div>
          )}

          {tab === "login" ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: "#7a7e96" }}
                >
                  E-mail
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-smooth"
                  style={{
                    background: "rgba(35,38,56,0.8)",
                    border: "1px solid rgba(46,50,72,0.8)",
                    color: "#f0ece4",
                  }}
                  data-ocid="input-email"
                />
              </div>
              <div>
                <label
                  htmlFor="login-senha"
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: "#7a7e96" }}
                >
                  Senha
                </label>
                <input
                  id="login-senha"
                  type="password"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="••••••"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-smooth"
                  style={{
                    background: "rgba(35,38,56,0.8)",
                    border: "1px solid rgba(46,50,72,0.8)",
                    color: "#f0ece4",
                  }}
                  data-ocid="input-password"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-semibold text-sm mt-2 transition-smooth"
                style={{
                  background:
                    "linear-gradient(135deg, #e05a45 0%, #c94435 100%)",
                  color: "#fff",
                  boxShadow: "0 4px 20px rgba(224,90,69,0.35)",
                }}
                data-ocid="btn-login"
              >
                Entrar
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-3">
              <div>
                <label
                  htmlFor="reg-nome"
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: "#7a7e96" }}
                >
                  Nome completo
                </label>
                <input
                  id="reg-nome"
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                  style={{
                    background: "rgba(35,38,56,0.8)",
                    border: "1px solid rgba(46,50,72,0.8)",
                    color: "#f0ece4",
                  }}
                  data-ocid="input-nome"
                />
              </div>
              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: "#7a7e96" }}
                >
                  E-mail
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={emailReg}
                  onChange={(e) => setEmailReg(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                  style={{
                    background: "rgba(35,38,56,0.8)",
                    border: "1px solid rgba(46,50,72,0.8)",
                    color: "#f0ece4",
                  }}
                  data-ocid="input-email-reg"
                />
              </div>
              <div>
                <label
                  htmlFor="reg-senha"
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: "#7a7e96" }}
                >
                  Senha
                </label>
                <input
                  id="reg-senha"
                  type="password"
                  value={senhaReg}
                  onChange={(e) => setSenhaReg(e.target.value)}
                  placeholder="Mín. 6 caracteres"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                  style={{
                    background: "rgba(35,38,56,0.8)",
                    border: "1px solid rgba(46,50,72,0.8)",
                    color: "#f0ece4",
                  }}
                  data-ocid="input-senha-reg"
                />
              </div>
              <div>
                <label
                  htmlFor="reg-univ"
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: "#7a7e96" }}
                >
                  Universidade
                </label>
                <input
                  id="reg-univ"
                  type="text"
                  value={univ}
                  onChange={(e) => setUniv(e.target.value)}
                  placeholder="Nome da faculdade"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                  style={{
                    background: "rgba(35,38,56,0.8)",
                    border: "1px solid rgba(46,50,72,0.8)",
                    color: "#f0ece4",
                  }}
                  data-ocid="input-univ"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="reg-estado"
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: "#7a7e96" }}
                  >
                    Estado
                  </label>
                  <select
                    id="reg-estado"
                    value={estado}
                    onChange={(e) => setEstado(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{
                      background: "rgba(35,38,56,0.8)",
                      border: "1px solid rgba(46,50,72,0.8)",
                      color: estado ? "#f0ece4" : "#7a7e96",
                    }}
                    data-ocid="select-estado"
                  >
                    <option value="">UF</option>
                    {ESTADOS.map((uf) => (
                      <option key={uf} value={uf}>
                        {uf}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="reg-cidade"
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: "#7a7e96" }}
                  >
                    Cidade
                  </label>
                  <input
                    id="reg-cidade"
                    type="text"
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    placeholder="Cidade"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{
                      background: "rgba(35,38,56,0.8)",
                      border: "1px solid rgba(46,50,72,0.8)",
                      color: "#f0ece4",
                    }}
                    data-ocid="input-cidade"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-semibold text-sm mt-2 transition-smooth"
                style={{
                  background:
                    "linear-gradient(135deg, #e05a45 0%, #c94435 100%)",
                  color: "#fff",
                  boxShadow: "0 4px 20px rgba(224,90,69,0.35)",
                }}
                data-ocid="btn-register"
              >
                Criar conta
              </button>
            </form>
          )}
        </div>

        {/* Footer tagline */}
        <p className="text-center text-xs mt-5" style={{ color: "#3a3e5a" }}>
          🏥 Educação médica para estudantes da saúde
        </p>
      </div>
    </div>
  );
}

type HomeTab = "home" | "quiz" | "joguinho" | "simulado";

// ─── Home Screen ──────────────────────────────────────────────────────────────

function HomeScreen({
  user,
  onLogout,
  onThemeSelected,
  onShowDetails,
}: {
  user: SefUser;
  onLogout: () => void;
  onThemeSelected: (theme: ThemeData) => void;
  onShowDetails: (theme: ThemeData) => void;
}) {
  const [activeTab, setActiveTab] = useState<HomeTab>("home");
  const [selectedTheme, setSelectedTheme] = useState<ThemeData>(THEMES[0]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasSelected, setHasSelected] = useState(false);
  const spinRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const videos = getVideos();

  function handleSortear() {
    if (isSpinning) return;
    setIsSpinning(true);
    let count = 0;
    spinRef.current = setInterval(() => {
      setSelectedTheme(THEMES[Math.floor(Math.random() * THEMES.length)]);
      count++;
      if (count >= 18) {
        if (spinRef.current) clearInterval(spinRef.current);
        const final = THEMES[Math.floor(Math.random() * THEMES.length)];
        setSelectedTheme(final);
        setIsSpinning(false);
        setHasSelected(true);
        setTimeout(() => onThemeSelected(final), 500);
      }
    }, 80);
  }

  function handleThemeRowClick(theme: ThemeData) {
    setSelectedTheme(theme);
    setHasSelected(true);
    setTimeout(() => onThemeSelected(theme), 500);
  }

  const initial = user.nome.charAt(0).toUpperCase();

  const tabs: { id: HomeTab; label: string; icon: string }[] = [
    { id: "home", label: "Início", icon: "🏠" },
    { id: "quiz", label: "Quiz", icon: "❓" },
    { id: "joguinho", label: "Joguinho", icon: "🎮" },
    { id: "simulado", label: "Simulado", icon: "📋" },
  ];

  return (
    <div className="min-h-screen pb-8" style={{ background: "#1a1c2a" }}>
      {/* Header */}
      <div
        className="sticky top-0 z-10 px-4 py-3 flex items-center justify-between"
        style={{ background: "#14151f", borderBottom: "1px solid #2e3248" }}
      >
        <div>
          <p className="text-xs" style={{ color: "#7a7e96" }}>
            Bem-vindo(a),
          </p>
          <p
            className="text-sm font-semibold truncate max-w-[200px]"
            style={{ color: "#f0ece4" }}
          >
            {user.nome}
          </p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-smooth"
          style={{ background: "#e05a45", color: "#fff" }}
          title="Sair"
          data-ocid="btn-avatar-logout"
        >
          {initial}
        </button>
      </div>

      {/* Tab navigation */}
      <div
        className="flex sticky z-10 scrollbar-hide overflow-x-auto"
        style={{
          background: "#14151f",
          borderBottom: "1px solid #2e3248",
          top: 56,
        }}
        data-ocid="tab-nav"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className="flex-1 min-w-[72px] py-3 flex flex-col items-center gap-0.5 text-xs font-medium transition-smooth"
            style={{
              color: activeTab === tab.id ? "#e05a45" : "#7a7e96",
              borderBottom:
                activeTab === tab.id
                  ? "2px solid #e05a45"
                  : "2px solid transparent",
            }}
            data-ocid={`home-tab-${tab.id}`}
          >
            <span className="text-base">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "quiz" && (
        <QuizScreen
          userEmail={user.email}
          onBack={() => setActiveTab("home")}
        />
      )}
      {activeTab === "joguinho" && (
        <JoguinhoScreen
          userEmail={user.email}
          onBack={() => setActiveTab("home")}
        />
      )}
      {activeTab === "simulado" && (
        <SimuladoScreen
          userEmail={user.email}
          onBack={() => setActiveTab("home")}
        />
      )}

      {activeTab === "home" && (
        <div className="px-4 pt-5">
          {/* Activity badge */}
          <div className="flex items-center gap-2 mb-3">
            <span
              className="w-2 h-2 rounded-full pulse-dot"
              style={{ background: "#3dba7a" }}
            />
            <span className="text-xs font-medium" style={{ color: "#3dba7a" }}>
              Atividade Avaliativa
            </span>
          </div>

          <h2
            className="font-display text-3xl font-black mb-5"
            style={{ color: "#e05a45" }}
          >
            Saúde em Foco
          </h2>

          {/* Sorteio card */}
          <div
            className="rounded-2xl overflow-hidden mb-6"
            style={{ background: "#232638", border: "1px solid #2e3248" }}
          >
            {/* Banner */}
            <div
              className="relative overflow-hidden"
              style={{
                height: 170,
                background: `linear-gradient(135deg, ${selectedTheme.c1} 0%, ${selectedTheme.c2} 100%)`,
              }}
            >
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-20"
                style={{
                  background: "rgba(255,255,255,0.15)",
                  transform: "translate(30%, -30%)",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-10"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  transform: "translate(-20%, 20%)",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-end justify-end pr-4 pb-2 opacity-10 pointer-events-none"
              >
                <span
                  className="font-display font-black"
                  style={{ fontSize: 80, color: "#fff", lineHeight: 1 }}
                >
                  {selectedTheme.num}
                </span>
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                <span className="text-5xl mb-2" style={{ fontSize: 56 }}>
                  {selectedTheme.icon}
                </span>
                <h3 className="font-display font-bold text-lg text-white text-center leading-tight">
                  {selectedTheme.nome}
                </h3>
                <span
                  className="mt-2 px-3 py-1 rounded-full text-xs font-medium"
                  style={{ background: "rgba(255,255,255,0.2)", color: "#fff" }}
                >
                  {selectedTheme.badge}
                </span>
              </div>
              {videos[String(selectedTheme.num)] && (
                <div
                  className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold"
                  style={{ background: "#3dba7a", color: "#fff" }}
                >
                  <span>▶</span> Vídeo disponível
                </div>
              )}
            </div>

            {/* Card body */}
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="px-2 py-0.5 rounded-full text-xs font-medium"
                  style={{
                    background: "rgba(224,90,69,0.15)",
                    color: "#e05a45",
                  }}
                >
                  {selectedTheme.badge}
                </span>
              </div>
              <h3
                className="font-display text-xl font-bold mb-1"
                style={{ color: "#f0ece4" }}
              >
                {selectedTheme.nome}
              </h3>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "#7a7e96" }}
              >
                {selectedTheme.desc}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {selectedTheme.stats.map((stat) => (
                  <div
                    key={stat.l}
                    className="rounded-xl p-2 text-center"
                    style={{ background: "#14151f" }}
                  >
                    <p
                      className="font-bold text-sm"
                      style={{ color: "#e05a45" }}
                    >
                      {stat.v}
                    </p>
                    <p
                      className="text-xs mt-0.5 leading-tight"
                      style={{ color: "#7a7e96" }}
                    >
                      {stat.l}
                    </p>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleSortear}
                  disabled={isSpinning}
                  className="flex-1 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-smooth"
                  style={{
                    background: "#e05a45",
                    color: "#fff",
                    opacity: isSpinning ? 0.7 : 1,
                  }}
                  data-ocid="btn-sortear"
                >
                  <span>{isSpinning ? "Sorteando…" : "🎲 Sortear"}</span>
                </button>
                {hasSelected && (
                  <button
                    type="button"
                    onClick={() => onShowDetails(selectedTheme)}
                    className="px-4 py-3 rounded-xl font-medium text-sm transition-smooth"
                    style={{ background: "#2e3248", color: "#f0ece4" }}
                    data-ocid="btn-detalhes"
                  >
                    Detalhes →
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Quick access to games */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              {
                tab: "quiz" as HomeTab,
                icon: "❓",
                label: "Quiz",
                color: "#5c2d91",
              },
              {
                tab: "joguinho" as HomeTab,
                icon: "🎮",
                label: "Joguinho",
                color: "#0a6b5a",
              },
              {
                tab: "simulado" as HomeTab,
                icon: "📋",
                label: "Simulado",
                color: "#6b3d00",
              },
            ].map(({ tab, icon, label, color }) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className="rounded-2xl p-3 flex flex-col items-center gap-1.5 transition-smooth"
                style={{
                  background: `${color}33`,
                  border: `1px solid ${color}66`,
                }}
                data-ocid={`quick-access-${tab}`}
              >
                <span className="text-2xl">{icon}</span>
                <span
                  className="text-xs font-semibold"
                  style={{ color: "#f0ece4" }}
                >
                  {label}
                </span>
              </button>
            ))}
          </div>

          {/* Themes list */}
          <h3
            className="text-sm font-semibold mb-3"
            style={{ color: "#7a7e96" }}
          >
            Todos os temas
          </h3>
          <div className="space-y-2">
            {THEMES.map((theme) => (
              <button
                key={theme.num}
                type="button"
                onClick={() => handleThemeRowClick(theme)}
                className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-smooth"
                style={{ background: "#232638", border: "1px solid #2e3248" }}
                data-ocid={`theme-row-${theme.num}`}
              >
                <span className="text-2xl w-8 text-center flex-shrink-0">
                  {theme.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-medium"
                      style={{ color: "#7a7e96" }}
                    >
                      #{theme.num}
                    </span>
                    <p
                      className="text-sm font-medium truncate"
                      style={{ color: "#f0ece4" }}
                    >
                      {theme.nome}
                    </p>
                  </div>
                  <p className="text-xs" style={{ color: "#7a7e96" }}>
                    {theme.badge}
                  </p>
                </div>
                {videos[String(theme.num)] && (
                  <span
                    className="flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{
                      background: "rgba(61,186,122,0.15)",
                      color: "#3dba7a",
                    }}
                  >
                    Vídeo
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Countdown Overlay ────────────────────────────────────────────────────────

function CountdownOverlay({
  theme,
  onDone,
}: { theme: ThemeData; onDone: () => void }) {
  const [count, setCount] = useState(2);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((c) => {
        if (c <= 1) {
          clearInterval(timer);
          setTimeout(() => onDoneRef.current(), 400);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center z-50"
      style={{ background: "rgba(14,15,22,0.97)" }}
      data-ocid="countdown-overlay"
    >
      <span className="text-7xl mb-4 animate-pop">{theme.icon}</span>
      <h2
        className="font-display text-3xl font-bold text-center mb-2 px-6"
        style={{ color: "#f0ece4" }}
      >
        {theme.nome}
      </h2>
      <p className="text-sm font-medium mb-8" style={{ color: "#e05a45" }}>
        {theme.badge}
      </p>

      <CountdownRing seconds={count} />

      <p className="mt-8 text-sm" style={{ color: "#7a7e96" }}>
        Abrindo em instantes…
      </p>
    </div>
  );
}

// ─── Player Screen ────────────────────────────────────────────────────────────

function PlayerScreen({
  theme,
  onClose,
}: { theme: ThemeData; onClose: () => void }) {
  const [timeLeft, setTimeLeft] = useState(300);
  const videos = getVideos();
  const videoUrl = videos[String(theme.num)];
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          onCloseRef.current();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeStr = `${minutes}:${seconds.toString().padStart(2, "0")}`;
  const circumference = 188;
  const offset = circumference - (timeLeft / 300) * circumference;

  return (
    <div
      className="fixed inset-0 z-60 flex flex-col"
      style={{ background: "#000", zIndex: 60 }}
    >
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center z-10 transition-smooth"
        style={{
          background: "rgba(255,255,255,0.2)",
          color: "#fff",
          border: "1px solid rgba(255,255,255,0.3)",
        }}
        aria-label="Fechar player"
        data-ocid="btn-close-player"
      >
        ✕
      </button>

      {videoUrl ? (
        <iframe
          src={getDriveEmbedUrl(videoUrl)}
          className="w-full h-full"
          allow="autoplay"
          allowFullScreen
          title={`Vídeo: ${theme.nome}`}
        />
      ) : (
        <div
          className="flex-1 flex flex-col items-center justify-center px-6"
          style={{
            background: `linear-gradient(160deg, ${theme.c1} 0%, ${theme.c2} 60%, #000 100%)`,
          }}
        >
          <span className="text-6xl mb-4">{theme.icon}</span>
          <h2
            className="font-display text-3xl font-bold text-center mb-2"
            style={{ color: "#f0ece4" }}
          >
            {theme.nome}
          </h2>
          <p className="text-sm mb-8" style={{ color: "#e05a45" }}>
            {theme.badge}
          </p>

          {/* 5-minute countdown ring */}
          <div className="relative flex items-center justify-center mb-6">
            <svg width="80" height="80" viewBox="0 0 80 80" aria-hidden="true">
              <circle
                cx="40"
                cy="40"
                r="30"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="4"
              />
              <circle
                cx="40"
                cy="40"
                r="30"
                fill="none"
                stroke="#e05a45"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                transform="rotate(-90 40 40)"
              />
            </svg>
            <span
              className="absolute font-bold text-sm"
              style={{ color: "#f0ece4" }}
            >
              {timeStr}
            </span>
          </div>

          <p
            className="text-center text-sm leading-relaxed px-4"
            style={{ color: "#7a7e96" }}
          >
            O professor ainda não adicionou o vídeo para este tema. O acesso
            será liberado após a contagem.
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Details Sheet ────────────────────────────────────────────────────────────

function DetailsSheet({
  theme,
  onClose,
}: { theme: ThemeData; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-45 flex flex-col justify-end"
      style={{ zIndex: 45 }}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 w-full h-full"
        style={{ background: "rgba(14,15,22,0.8)", cursor: "default" }}
        aria-label="Fechar detalhes"
        data-ocid="details-backdrop"
      />
      <div
        className="relative rounded-t-3xl overflow-y-auto max-h-[85vh] animate-slide-up"
        style={{
          background: "#1a1c2a",
          border: "1px solid #2e3248",
          borderBottom: "none",
        }}
        data-ocid="details-sheet"
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div
            className="w-10 h-1 rounded-full"
            style={{ background: "#2e3248" }}
          />
        </div>

        {/* Banner */}
        <div
          className="relative mx-4 rounded-2xl overflow-hidden mb-4"
          style={{
            height: 120,
            background: `linear-gradient(135deg, ${theme.c1} 0%, ${theme.c2} 100%)`,
          }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl mb-1">{theme.icon}</span>
            <p className="font-display font-bold text-white text-lg text-center px-4">
              {theme.nome}
            </p>
          </div>
        </div>

        <div className="px-4 pb-8">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-xs font-medium px-2 py-0.5 rounded-full"
              style={{ background: "rgba(224,90,69,0.15)", color: "#e05a45" }}
            >
              #{theme.num}
            </span>
            <span className="text-xs" style={{ color: "#7a7e96" }}>
              {theme.badge}
            </span>
          </div>
          <h2
            className="font-display text-2xl font-bold mb-3"
            style={{ color: "#f0ece4" }}
          >
            {theme.nome}
          </h2>
          <p
            className="text-sm leading-relaxed mb-5"
            style={{ color: "#7a7e96" }}
          >
            {theme.intro}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 mb-5">
            {theme.stats.map((stat) => (
              <div
                key={stat.l}
                className="rounded-xl p-3 text-center"
                style={{ background: "#232638" }}
              >
                <p className="font-bold text-base" style={{ color: "#e05a45" }}>
                  {stat.v}
                </p>
                <p
                  className="text-xs mt-0.5 leading-tight"
                  style={{ color: "#7a7e96" }}
                >
                  {stat.l}
                </p>
              </div>
            ))}
          </div>

          {/* Risks */}
          <div className="mb-5">
            <h4
              className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: "#7a7e96" }}
            >
              Riscos
            </h4>
            <div className="flex flex-wrap gap-2">
              {theme.riscos.map((r) => (
                <span
                  key={r}
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: "rgba(224,90,69,0.15)",
                    color: "#f07060",
                    border: "1px solid rgba(224,90,69,0.2)",
                  }}
                >
                  {r}
                </span>
              ))}
            </div>
          </div>

          {/* Prevention */}
          <div className="mb-5">
            <h4
              className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: "#7a7e96" }}
            >
              Prevenção
            </h4>
            <div className="flex flex-wrap gap-2">
              {theme.prev.map((p) => (
                <span
                  key={p}
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: "rgba(61,186,122,0.15)",
                    color: "#3dba7a",
                    border: "1px solid rgba(61,186,122,0.2)",
                  }}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Roteiro */}
          <div
            className="rounded-xl p-4"
            style={{ background: "#232638", border: "1px solid #2e3248" }}
          >
            <h4
              className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: "#7a7e96" }}
            >
              Roteiro sugerido
            </h4>
            <p className="text-sm leading-relaxed" style={{ color: "#f0ece4" }}>
              {parseRoteiro(theme.roteiro)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Admin Screen ─────────────────────────────────────────────────────────────

function AdminScreen({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<"videos" | "stats" | "users">("videos");
  const [videos, setVideos] = useState<Record<string, string>>(getVideos());
  const [expanded, setExpanded] = useState<number | null>(null);
  const [inputVals, setInputVals] = useState<Record<string, string>>({});

  function handleSaveVideo(num: number) {
    const url = inputVals[String(num)] ?? videos[String(num)] ?? "";
    const updated = { ...videos, [String(num)]: url };
    setVideos(updated);
    saveVideos(updated);
    setExpanded(null);
  }

  function handleRemoveVideo(num: number) {
    const updated = { ...videos };
    delete updated[String(num)];
    setVideos(updated);
    saveVideos(updated);
    setInputVals((prev) => {
      const n = { ...prev };
      delete n[String(num)];
      return n;
    });
  }

  const sorteios = getSorteios();
  const users = getUsers();

  const themeCounts: Record<number, number> = {};
  for (const s of sorteios) {
    themeCounts[s.num] = (themeCounts[s.num] ?? 0) + 1;
  }
  const topThemes = THEMES.slice()
    .sort((a, b) => (themeCounts[b.num] ?? 0) - (themeCounts[a.num] ?? 0))
    .slice(0, 5);

  return (
    <div className="min-h-screen" style={{ background: "#1a1c2a" }}>
      {/* Header */}
      <div
        className="sticky top-0 z-10 px-4 py-3 flex items-center justify-between"
        style={{ background: "#14151f", borderBottom: "1px solid #2e3248" }}
      >
        <h1 className="text-lg font-bold" style={{ color: "#f0ece4" }}>
          ⚙️ Painel Admin
        </h1>
        <button
          type="button"
          onClick={onLogout}
          className="px-4 py-2 rounded-xl text-sm font-semibold transition-smooth"
          style={{ background: "#e05a45", color: "#fff" }}
          data-ocid="btn-admin-logout"
        >
          Sair
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b" style={{ borderColor: "#2e3248" }}>
        {(["videos", "stats", "users"] as const).map((t) => {
          const labels = {
            videos: "📹 Vídeos",
            stats: "📊 Estatísticas",
            users: "👥 Usuários",
          };
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className="flex-1 py-3 text-sm font-medium transition-smooth"
              style={{
                color: tab === t ? "#e05a45" : "#7a7e96",
                borderBottom:
                  tab === t ? "2px solid #e05a45" : "2px solid transparent",
              }}
              data-ocid={`admin-tab-${t}`}
            >
              {labels[t]}
            </button>
          );
        })}
      </div>

      <div className="px-4 py-4">
        {/* Videos tab */}
        {tab === "videos" && (
          <div className="space-y-2">
            <p className="text-xs mb-3" style={{ color: "#7a7e96" }}>
              Use links do Google Drive com permissão "Qualquer pessoa com o
              link"
            </p>
            {THEMES.map((theme) => (
              <div
                key={theme.num}
                className="rounded-xl overflow-hidden"
                style={{ background: "#232638", border: "1px solid #2e3248" }}
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpanded(expanded === theme.num ? null : theme.num)
                  }
                  className="w-full flex items-center gap-3 p-3"
                  data-ocid={`video-accordion-${theme.num}`}
                >
                  <span className="text-xl">{theme.icon}</span>
                  <div className="flex-1 text-left min-w-0">
                    <span className="text-xs" style={{ color: "#7a7e96" }}>
                      #{theme.num}
                    </span>
                    <p
                      className="text-sm font-medium truncate"
                      style={{ color: "#f0ece4" }}
                    >
                      {theme.nome}
                    </p>
                  </div>
                  {videos[String(theme.num)] && (
                    <span
                      className="px-2 py-0.5 rounded-full text-xs"
                      style={{
                        background: "rgba(61,186,122,0.15)",
                        color: "#3dba7a",
                      }}
                    >
                      ✓
                    </span>
                  )}
                  <span style={{ color: "#7a7e96", fontSize: 12 }}>
                    {expanded === theme.num ? "▲" : "▼"}
                  </span>
                </button>
                {expanded === theme.num && (
                  <div
                    className="px-3 pb-3 pt-1 border-t"
                    style={{ borderColor: "#2e3248" }}
                  >
                    <input
                      type="url"
                      value={
                        inputVals[String(theme.num)] ??
                        videos[String(theme.num)] ??
                        ""
                      }
                      onChange={(e) =>
                        setInputVals((prev) => ({
                          ...prev,
                          [String(theme.num)]: e.target.value,
                        }))
                      }
                      placeholder="https://drive.google.com/file/d/..."
                      className="w-full px-3 py-2 rounded-xl text-sm outline-none mb-2"
                      style={{
                        background: "#14151f",
                        border: "1px solid #2e3248",
                        color: "#f0ece4",
                      }}
                      data-ocid={`video-input-${theme.num}`}
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleSaveVideo(theme.num)}
                        className="flex-1 py-2 rounded-xl text-sm font-semibold transition-smooth"
                        style={{ background: "#e05a45", color: "#fff" }}
                        data-ocid={`video-save-${theme.num}`}
                      >
                        Salvar
                      </button>
                      {videos[String(theme.num)] && (
                        <button
                          type="button"
                          onClick={() => handleRemoveVideo(theme.num)}
                          className="px-4 py-2 rounded-xl text-sm font-medium transition-smooth"
                          style={{ background: "#2e3248", color: "#7a7e96" }}
                          data-ocid={`video-remove-${theme.num}`}
                        >
                          Remover
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Stats tab */}
        {tab === "stats" && (
          <div>
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div
                className="rounded-xl p-4 text-center"
                style={{ background: "#232638", border: "1px solid #2e3248" }}
              >
                <p
                  className="font-display text-3xl font-bold"
                  style={{ color: "#e05a45" }}
                >
                  {users.length}
                </p>
                <p className="text-xs mt-1" style={{ color: "#7a7e96" }}>
                  Usuários
                </p>
              </div>
              <div
                className="rounded-xl p-4 text-center"
                style={{ background: "#232638", border: "1px solid #2e3248" }}
              >
                <p
                  className="font-display text-3xl font-bold"
                  style={{ color: "#3dba7a" }}
                >
                  {sorteios.length}
                </p>
                <p className="text-xs mt-1" style={{ color: "#7a7e96" }}>
                  Sorteios
                </p>
              </div>
            </div>
            <h3
              className="text-sm font-semibold mb-3"
              style={{ color: "#7a7e96" }}
            >
              Top 5 temas sorteados
            </h3>
            <div className="space-y-2">
              {topThemes.map((theme, i) => (
                <div
                  key={theme.num}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: "#232638", border: "1px solid #2e3248" }}
                >
                  <span
                    className="font-bold text-sm w-5"
                    style={{ color: i === 0 ? "#e05a45" : "#7a7e96" }}
                  >
                    #{i + 1}
                  </span>
                  <span className="text-xl">{theme.icon}</span>
                  <span
                    className="flex-1 text-sm font-medium"
                    style={{ color: "#f0ece4" }}
                  >
                    {theme.nome}
                  </span>
                  <span
                    className="text-sm font-bold"
                    style={{ color: "#e05a45" }}
                  >
                    {themeCounts[theme.num] ?? 0}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Users tab */}
        {tab === "users" && (
          <div className="space-y-2">
            {users.length === 0 ? (
              <p
                className="text-center text-sm py-8"
                style={{ color: "#7a7e96" }}
              >
                Nenhum usuário cadastrado.
              </p>
            ) : (
              users.map((u) => (
                <div
                  key={u.email}
                  className="rounded-xl p-3"
                  style={{ background: "#232638", border: "1px solid #2e3248" }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                      style={{ background: "#e05a45", color: "#fff" }}
                    >
                      {u.nome.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-sm font-medium truncate"
                        style={{ color: "#f0ece4" }}
                      >
                        {u.nome}
                      </p>
                      <p
                        className="text-xs truncate"
                        style={{ color: "#7a7e96" }}
                      >
                        {u.email}
                      </p>
                      <p className="text-xs" style={{ color: "#7a7e96" }}>
                        {u.univ} — {u.cidade}/{u.estado}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
