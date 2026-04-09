export interface Question {
  id: number;
  themeNum: number;
  type: "mc" | "tf";
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const QUESTIONS: Question[] = [
  // ── Tema 1: Hipertensão ──────────────────────────────────────────────────
  {
    id: 1,
    themeNum: 1,
    type: "mc",
    question:
      "Qual percentual de adultos brasileiros sofre de hipertensão arterial?",
    options: ["15%", "22%", "36%", "51%"],
    correct: 2,
    explanation:
      "Cerca de 36% dos adultos brasileiros têm hipertensão, tornando-a uma das condições crônicas mais prevalentes no país.",
  },
  {
    id: 2,
    themeNum: 1,
    type: "tf",
    question:
      "A hipertensão arterial costuma ser chamada de 'assassina silenciosa' porque na maioria dos casos não apresenta sintomas.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. A hipertensão raramente causa sintomas perceptíveis, por isso metade dos hipertensos não sabe que tem a doença.",
  },
  {
    id: 3,
    themeNum: 1,
    type: "mc",
    question:
      "Qual das alternativas NÃO é uma complicação direta da hipertensão não tratada?",
    options: [
      "AVC (derrame)",
      "Insuficiência renal",
      "Catarata",
      "Infarto do miocárdio",
    ],
    correct: 2,
    explanation:
      "A catarata não é uma complicação direta da hipertensão. AVC, infarto e insuficiência renal são complicações clássicas.",
  },

  // ── Tema 2: Diabetes ─────────────────────────────────────────────────────
  {
    id: 4,
    themeNum: 2,
    type: "mc",
    question:
      "Quantos brasileiros vivem com diabetes segundo estimativas recentes?",
    options: ["5 milhões", "10 milhões", "16 milhões", "25 milhões"],
    correct: 2,
    explanation:
      "O Brasil tem aproximadamente 16 milhões de diabéticos, sendo o 3º país com mais casos no mundo.",
  },
  {
    id: 5,
    themeNum: 2,
    type: "tf",
    question:
      "O diabetes tipo 2 representa cerca de 90% de todos os casos de diabetes.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. O tipo 2, relacionado ao estilo de vida, representa aproximadamente 90% dos diagnósticos de diabetes.",
  },
  {
    id: 6,
    themeNum: 2,
    type: "mc",
    question:
      "Qual das opções é uma complicação grave do diabetes não controlado?",
    options: [
      "Hipertrofia muscular",
      "Amputação de membros",
      "Ganho de massa óssea",
      "Melhora da visão",
    ],
    correct: 1,
    explanation:
      "A amputação de membros inferiores é uma das complicações mais graves do diabetes não tratado, causada pela neuropatia e má circulação.",
  },

  // ── Tema 3: Automedicação ────────────────────────────────────────────────
  {
    id: 7,
    themeNum: 3,
    type: "mc",
    question:
      "A automedicação é a primeira causa de qual tipo de incidente no Brasil?",
    options: [
      "Acidentes de trânsito",
      "Intoxicação",
      "Infecção hospitalar",
      "Queda",
    ],
    correct: 1,
    explanation:
      "A automedicação é a principal causa de intoxicação no Brasil, levando a mais de 3.200 mortes por ano.",
  },
  {
    id: 8,
    themeNum: 3,
    type: "tf",
    question:
      "O uso indiscriminado de antibióticos pode gerar resistência bacteriana, dificultando tratamentos futuros.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. A resistência aos antibióticos é uma das maiores ameaças à saúde pública, causada em grande parte pelo uso inadequado.",
  },
  {
    id: 9,
    themeNum: 3,
    type: "mc",
    question:
      "Qual é o percentual de brasileiros que praticam automedicação regularmente?",
    options: ["10%", "20%", "35%", "60%"],
    correct: 2,
    explanation:
      "Aproximadamente 35% dos brasileiros se automedicam, muitas vezes sem orientação médica ou farmacêutica.",
  },

  // ── Tema 4: Ansiedade e Estresse ─────────────────────────────────────────
  {
    id: 10,
    themeNum: 4,
    type: "mc",
    question: "Qual país lidera o ranking mundial de transtornos de ansiedade?",
    options: ["EUA", "China", "Brasil", "Índia"],
    correct: 2,
    explanation:
      "O Brasil é o país mais ansioso do mundo, com 9,3% da população afetada por transtornos ansiosos.",
  },
  {
    id: 11,
    themeNum: 4,
    type: "tf",
    question:
      "A ansiedade crônica pode comprometer o sistema imunológico e aumentar o risco de doenças cardiovasculares.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. A ansiedade crônica eleva cortisol e adrenalina cronicamente, prejudicando imunidade e saúde cardiovascular.",
  },
  {
    id: 12,
    themeNum: 4,
    type: "mc",
    question:
      "Quantas pessoas no mundo são afetadas por transtornos de ansiedade?",
    options: ["64 milhões", "130 milhões", "264 milhões", "400 milhões"],
    correct: 2,
    explanation:
      "Segundo a OMS, cerca de 264 milhões de pessoas no mundo sofrem de transtornos ansiosos.",
  },

  // ── Tema 5: Depressão ────────────────────────────────────────────────────
  {
    id: 13,
    themeNum: 5,
    type: "mc",
    question:
      "Quantos brasileiros sofrem de depressão segundo estimativas da OMS?",
    options: ["3 milhões", "7 milhões", "12 milhões", "20 milhões"],
    correct: 2,
    explanation:
      "Aproximadamente 12 milhões de brasileiros vivem com depressão, a principal causa de incapacidade no mundo.",
  },
  {
    id: 14,
    themeNum: 5,
    type: "tf",
    question:
      "Cerca de 70% dos pacientes com depressão melhoram significativamente com o tratamento adequado.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. Com tratamento combinando psicoterapia e/ou medicação, a maioria dos pacientes apresenta melhora.",
  },
  {
    id: 15,
    themeNum: 5,
    type: "mc",
    question:
      "Qual canal de apoio em crise está disponível 24h pelo número 188 no Brasil?",
    options: ["SAMU", "CVV – Centro de Valorização da Vida", "CAPS", "INSS"],
    correct: 1,
    explanation:
      "O CVV (Centro de Valorização da Vida) oferece apoio emocional gratuito 24h pelo número 188.",
  },

  // ── Tema 6: Sedentarismo ─────────────────────────────────────────────────
  {
    id: 16,
    themeNum: 6,
    type: "mc",
    question:
      "Qual é a recomendação mínima de atividade física por semana para adultos segundo a OMS?",
    options: ["60 minutos", "90 minutos", "150 minutos", "300 minutos"],
    correct: 2,
    explanation:
      "A OMS recomenda pelo menos 150 minutos de atividade física moderada por semana para adultos.",
  },
  {
    id: 17,
    themeNum: 6,
    type: "tf",
    question: "O sedentarismo é a 4ª maior causa de morte no mundo.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. A inatividade física figura como a 4ª maior causa de morte globalmente segundo a OMS.",
  },
  {
    id: 18,
    themeNum: 6,
    type: "mc",
    question:
      "Qual o percentual de adultos brasileiros classificados como sedentários?",
    options: ["20%", "33%", "47%", "60%"],
    correct: 2,
    explanation:
      "Cerca de 47% dos adultos brasileiros não atingem as recomendações mínimas de atividade física.",
  },

  // ── Tema 7: Obesidade ────────────────────────────────────────────────────
  {
    id: 19,
    themeNum: 7,
    type: "mc",
    question:
      "Qual percentual da população brasileira está acima do peso ideal?",
    options: ["35%", "45%", "57%", "70%"],
    correct: 2,
    explanation:
      "57% dos brasileiros estão com sobrepeso, representando um custo de R$ 2,1 bilhões por ano ao SUS.",
  },
  {
    id: 20,
    themeNum: 7,
    type: "tf",
    question:
      "A obesidade está associada ao aumento do risco de mais de 200 condições médicas diferentes.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. A obesidade aumenta risco de diabetes, hipertensão, câncer, apneia do sono e muitas outras condições.",
  },
  {
    id: 21,
    themeNum: 7,
    type: "mc",
    question:
      "Qual percentual da população brasileira apresenta obesidade (não apenas sobrepeso)?",
    options: ["10%", "15%", "22%", "30%"],
    correct: 2,
    explanation:
      "Aproximadamente 22% dos brasileiros têm obesidade (IMC ≥ 30), além dos que estão com sobrepeso.",
  },

  // ── Tema 8: Dengue ───────────────────────────────────────────────────────
  {
    id: 22,
    themeNum: 8,
    type: "mc",
    question:
      "Quantos casos de dengue o Brasil registrou em 2024, o pior surto de sua história?",
    options: ["1,2 milhão", "3,5 milhões", "6,9 milhões", "10 milhões"],
    correct: 2,
    explanation:
      "Em 2024 o Brasil registrou 6,9 milhões de casos de dengue, com mais de 5.400 mortes, o pior surto da história.",
  },
  {
    id: 23,
    themeNum: 8,
    type: "tf",
    question:
      "O vírus da dengue possui 4 sorotipos diferentes, e a reinfecção por um sorotipo diferente pode causar dengue grave.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. A segunda infecção por um sorotipo diferente pode levar à dengue hemorrágica ou choque, com risco de morte.",
  },
  {
    id: 24,
    themeNum: 8,
    type: "mc",
    question:
      "Qual vacina contra dengue foi incluída no calendário vacinal brasileiro?",
    options: ["Dengvaxia", "Qdenga", "DengueVax", "TDR-VAC"],
    correct: 1,
    explanation:
      "A vacina Qdenga (TAK-003) foi aprovada e incorporada ao SUS, indicada para crianças e adolescentes de 6 a 16 anos.",
  },

  // ── Tema 9: Falta de Vacinação ───────────────────────────────────────────
  {
    id: 25,
    themeNum: 9,
    type: "mc",
    question:
      "Qual é a meta de cobertura vacinal ideal para garantir imunidade de rebanho?",
    options: ["70%", "80%", "95%", "100%"],
    correct: 2,
    explanation:
      "A meta de cobertura vacinal é de 95% para garantir a imunidade coletiva e impedir a circulação de doenças.",
  },
  {
    id: 26,
    themeNum: 9,
    type: "tf",
    question:
      "O sarampo voltou a circular no Brasil em 2019 após queda na cobertura vacinal.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. O Brasil perdeu o certificado de eliminação do sarampo após surtos relacionados à queda na vacinação.",
  },
  {
    id: 27,
    themeNum: 9,
    type: "mc",
    question:
      "Quantas vacinas compõem o calendário nacional de vacinação brasileiro?",
    options: ["8", "12", "20", "30"],
    correct: 2,
    explanation:
      "O calendário vacinal do Ministério da Saúde inclui 20 vacinas oferecidas gratuitamente no SUS em todas as fases da vida.",
  },

  // ── Tema 10: Saúde da Mulher ─────────────────────────────────────────────
  {
    id: 28,
    themeNum: 10,
    type: "mc",
    question:
      "Quantas mortes por câncer do colo do útero ocorrem no Brasil anualmente?",
    options: ["1.200", "3.500", "6.400", "12.000"],
    correct: 2,
    explanation:
      "O câncer do colo do útero mata cerca de 6.400 mulheres por ano no Brasil, sendo quase totalmente prevenível.",
  },
  {
    id: 29,
    themeNum: 10,
    type: "tf",
    question:
      "O Papanicolau e a vacina contra o HPV são estratégias eficazes para prevenir o câncer do colo do útero.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. O rastreamento com Papanicolau e a vacinação contra HPV são as principais ferramentas de prevenção.",
  },
  {
    id: 30,
    themeNum: 10,
    type: "mc",
    question:
      "Com que frequência a mulher deve realizar o exame Papanicolau preventivo?",
    options: [
      "A cada 6 meses",
      "A cada 1 ano até os 30 anos, depois a cada 3 anos",
      "A cada 5 anos",
      "Apenas se tiver sintomas",
    ],
    correct: 1,
    explanation:
      "Recomenda-se Papanicolau anual nas primeiras consultas, e após dois exames normais, a cada 3 anos segundo o INCA.",
  },

  // ── Tema 11: Gravidez na Adolescência ───────────────────────────────────
  {
    id: 31,
    themeNum: 11,
    type: "mc",
    question: "Qual percentual dos partos no Brasil ocorre em adolescentes?",
    options: ["5%", "12%", "20%", "35%"],
    correct: 2,
    explanation:
      "Aproximadamente 20% dos partos no Brasil são de adolescentes, tornando o país o 3º com maior taxa na América Latina.",
  },
  {
    id: 32,
    themeNum: 11,
    type: "tf",
    question:
      "A gravidez na adolescência está associada ao aumento do risco de pré-eclâmpsia e parto prematuro.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. Adolescentes gestantes têm maior risco de complicações obstétricas como pré-eclâmpsia e prematuridade.",
  },
  {
    id: 33,
    themeNum: 11,
    type: "mc",
    question:
      "Qual percentual das gestações na adolescência no Brasil ocorre em famílias de baixa renda?",
    options: ["30%", "50%", "66%", "85%"],
    correct: 2,
    explanation:
      "Cerca de 66% das gestações adolescentes no Brasil acontecem em famílias de baixa renda, reforçando a desigualdade social.",
  },

  // ── Tema 12: ISTs ────────────────────────────────────────────────────────
  {
    id: 34,
    themeNum: 12,
    type: "mc",
    question:
      "Em quanto aumentaram os casos de sífilis no Brasil nos últimos 10 anos?",
    options: ["300%", "800%", "1.500%", "3.000%"],
    correct: 3,
    explanation:
      "Os casos de sífilis cresceram 3.000% em 10 anos no Brasil, configurando uma crise de saúde pública.",
  },
  {
    id: 35,
    themeNum: 12,
    type: "tf",
    question:
      "A PrEP (profilaxia pré-exposição ao HIV) é disponibilizada gratuitamente pelo SUS.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. O SUS oferece PrEP gratuitamente para pessoas em situação de vulnerabilidade ao HIV.",
  },
  {
    id: 36,
    themeNum: 12,
    type: "mc",
    question: "Quantas novas infecções por HIV ocorrem no Brasil a cada ano?",
    options: ["5.000", "15.000", "40.000", "80.000"],
    correct: 2,
    explanation:
      "Aproximadamente 40.000 novas infecções por HIV são registradas anualmente no Brasil.",
  },

  // ── Tema 13: Álcool e Drogas ─────────────────────────────────────────────
  {
    id: 37,
    themeNum: 13,
    type: "mc",
    question:
      "O álcool está presente em qual percentual dos acidentes de trânsito fatais no Brasil?",
    options: ["20%", "35%", "50%", "70%"],
    correct: 2,
    explanation:
      "O álcool está associado a aproximadamente 50% dos acidentes de trânsito fatais no Brasil.",
  },
  {
    id: 38,
    themeNum: 13,
    type: "tf",
    question:
      "A dependência química ao álcool é considerada uma doença e deve ser tratada como tal.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. A OMS e o CID reconhecem a dependência química como doença, que exige tratamento médico e psicossocial.",
  },
  {
    id: 39,
    themeNum: 13,
    type: "mc",
    question:
      "O álcool é considerada a ______ causa de morte evitável no Brasil.",
    options: ["1ª", "2ª", "3ª", "5ª"],
    correct: 2,
    explanation:
      "O álcool é a 3ª causa de morte evitável no Brasil, estando ligado a cirrose, acidentes e violência.",
  },

  // ── Tema 14: Higiene Pessoal ─────────────────────────────────────────────
  {
    id: 40,
    themeNum: 14,
    type: "mc",
    question:
      "A lavagem correta das mãos pode reduzir em quanto as infecções respiratórias?",
    options: ["10%", "25%", "40%", "60%"],
    correct: 2,
    explanation:
      "A lavagem adequada das mãos pode reduzir em até 40% as infecções respiratórias e em 50% as diarreias.",
  },
  {
    id: 41,
    themeNum: 14,
    type: "tf",
    question:
      "A lavagem das mãos é considerada a medida de saúde pública mais custo-efetiva do mundo.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. O impacto da higiene das mãos na redução de doenças infecciosas a torna uma das intervenções mais custo-efetivas.",
  },
  {
    id: 42,
    themeNum: 14,
    type: "mc",
    question:
      "Quantas etapas tem a técnica correta de lavagem das mãos recomendada pela OMS?",
    options: ["3 passos", "5 passos", "7 passos", "10 passos"],
    correct: 2,
    explanation:
      "A técnica de lavagem das mãos da OMS compreende 7 passos para garantir limpeza completa de todas as superfícies.",
  },

  // ── Tema 15: Saúde do Idoso ──────────────────────────────────────────────
  {
    id: 43,
    themeNum: 15,
    type: "mc",
    question: "Qual a frequência de quedas em idosos no Brasil?",
    options: [
      "1 em 10 por ano",
      "1 em 3 por ano",
      "1 em 2 por ano",
      "2 em 3 por ano",
    ],
    correct: 1,
    explanation:
      "Estatisticamente, 1 em cada 3 idosos sofre pelo menos uma queda por ano, sendo a principal causa de morte acidental nessa faixa etária.",
  },
  {
    id: 44,
    themeNum: 15,
    type: "tf",
    question:
      "O uso de múltiplos medicamentos (polifarmácia) em idosos aumenta o risco de quedas e outros efeitos adversos.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. A polifarmácia pode causar tontura, hipotensão postural e interações medicamentosas, aumentando o risco de quedas.",
  },
  {
    id: 45,
    themeNum: 15,
    type: "mc",
    question:
      "Qual adaptação simples em casa é mais eficaz para prevenir quedas em idosos?",
    options: [
      "Comprar móveis novos",
      "Instalar barras de apoio no banheiro",
      "Aumentar a iluminação",
      "Remover todos os tapetes e instalar barras de apoio",
    ],
    correct: 3,
    explanation:
      "A combinação de remover tapetes escorregadios e instalar barras de apoio no banheiro são as adaptações mais eficazes.",
  },

  // ── Tema 16: Alimentação Infantil ────────────────────────────────────────
  {
    id: 46,
    themeNum: 16,
    type: "mc",
    question:
      "Qual é o período considerado 'os primeiros 1.000 dias' na alimentação infantil?",
    options: [
      "Do nascimento até os 2 anos",
      "Da concepção até os 2 anos",
      "Do nascimento até os 3 anos",
      "Da concepção até os 3 anos",
    ],
    correct: 1,
    explanation:
      "Os 1.000 dias contam da concepção (gestação) até os 2 anos da criança, período mais crítico para o desenvolvimento.",
  },
  {
    id: 47,
    themeNum: 16,
    type: "tf",
    question:
      "O Ministério da Saúde recomenda aleitamento materno exclusivo nos primeiros 6 meses de vida.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. O leite materno exclusivo por 6 meses fornece todos os nutrientes e proteção imunológica necessários.",
  },
  {
    id: 48,
    themeNum: 16,
    type: "mc",
    question:
      "Qual percentual de crianças menores de 2 anos no Brasil já consome alimentos ultraprocessados?",
    options: ["15%", "30%", "45%", "60%"],
    correct: 2,
    explanation:
      "Cerca de 45% das crianças menores de 2 anos consomem ultraprocessados, contribuindo para obesidade infantil.",
  },

  // ── Tema 17: Saúde Bucal ──────────────────────────────────────────────────
  {
    id: 49,
    themeNum: 17,
    type: "mc",
    question:
      "Qual percentual de adultos brasileiros já tiveram cárie dentária?",
    options: ["60%", "75%", "90%", "99%"],
    correct: 2,
    explanation:
      "Cerca de 90% dos adultos brasileiros já tiveram alguma experiência com cárie, a doença mais prevalente do mundo.",
  },
  {
    id: 50,
    themeNum: 17,
    type: "tf",
    question:
      "Doenças periodontais (na gengiva) podem estar associadas a doenças cardiovasculares e diabetes.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. Inflamações bucais crônicas liberam mediadores inflamatórios que afetam o coração e dificultam o controle glicêmico.",
  },
  {
    id: 51,
    themeNum: 17,
    type: "mc",
    question:
      "Com que frequência o dentista deve ser consultado para manutenção da saúde bucal?",
    options: [
      "A cada 3 meses",
      "A cada 6 meses",
      "Apenas quando sentir dor",
      "Uma vez por ano",
    ],
    correct: 1,
    explanation:
      "A consulta ao dentista a cada 6 meses permite detectar cáries e doenças periodontais precocemente.",
  },

  // ── Tema 18: Insônia ──────────────────────────────────────────────────────
  {
    id: 52,
    themeNum: 18,
    type: "mc",
    question: "Qual percentual de brasileiros tem problemas de sono?",
    options: ["30%", "52%", "73%", "88%"],
    correct: 2,
    explanation:
      "73% dos brasileiros relatam problemas de sono, gerando um prejuízo estimado de R$ 14 bilhões ao ano.",
  },
  {
    id: 53,
    themeNum: 18,
    type: "tf",
    question:
      "A insônia crônica é um fator de risco para depressão, obesidade e doenças cardiovasculares.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. A privação de sono altera hormônios como leptina e grelina, aumenta inflamação e eleva risco cardiovascular.",
  },
  {
    id: 54,
    themeNum: 18,
    type: "mc",
    question:
      "Qual é a quantidade ideal de horas de sono por noite para um adulto saudável?",
    options: ["5–6 horas", "6–7 horas", "7–9 horas", "9–11 horas"],
    correct: 2,
    explanation:
      "A National Sleep Foundation recomenda entre 7 e 9 horas de sono por noite para adultos saudáveis.",
  },

  // ── Tema 19: Desidratação ─────────────────────────────────────────────────
  {
    id: 55,
    themeNum: 19,
    type: "mc",
    question:
      "A partir de qual nível de desidratação já ocorre prejuízo na função cognitiva?",
    options: ["0,5%", "1%", "2%", "5%"],
    correct: 2,
    explanation:
      "Uma perda de apenas 2% do peso corporal em água já é suficiente para comprometer concentração, memória e humor.",
  },
  {
    id: 56,
    themeNum: 19,
    type: "tf",
    question:
      "Sentir sede é um sinal precoce e confiável de hidratação adequada do organismo.",
    options: ["Verdadeiro", "Falso"],
    correct: 1,
    explanation:
      "Falso. A sede aparece quando o corpo já está em nível leve de desidratação, portanto não deve ser o único guia.",
  },
  {
    id: 57,
    themeNum: 19,
    type: "mc",
    question:
      "Qual é a quantidade diária de água recomendada para adultos saudáveis?",
    options: ["0,5–1 litro", "1–1,5 litro", "2–3 litros", "4–5 litros"],
    correct: 2,
    explanation:
      "A recomendação geral é de 2 a 3 litros de água por dia, podendo variar com o clima, atividade física e peso.",
  },

  // ── Tema 20: COVID-19 e Respiratórias ────────────────────────────────────
  {
    id: 58,
    themeNum: 20,
    type: "mc",
    question:
      "Quantas mortes por COVID-19 foram registradas no Brasil desde o início da pandemia?",
    options: ["100 mil", "350 mil", "700 mil", "1,2 milhão"],
    correct: 2,
    explanation:
      "O Brasil registrou mais de 700 mil mortes por COVID-19, sendo o 2º país com maior número de óbitos no mundo.",
  },
  {
    id: 59,
    themeNum: 20,
    type: "tf",
    question: "A COVID-19 é atualmente a 3ª maior causa de morte no Brasil.",
    options: ["Verdadeiro", "Falso"],
    correct: 0,
    explanation:
      "Verdadeiro. Mesmo após o pico pandêmico, o COVID-19 continua figurando entre as principais causas de morte no país.",
  },
  {
    id: 60,
    themeNum: 20,
    type: "mc",
    question: "Quantos brasileiros vivem com asma, segundo estimativas?",
    options: ["2 milhões", "5 milhões", "10 milhões", "18 milhões"],
    correct: 2,
    explanation:
      "Aproximadamente 10 milhões de brasileiros têm asma, tornando-a uma das doenças respiratórias crônicas mais prevalentes.",
  },
];
