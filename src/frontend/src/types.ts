// Simplified types — main app logic lives in App.tsx
export interface SefUser {
  email: string;
  senha: string;
  nome: string;
  univ: string;
  estado: string;
  cidade: string;
  criadoEm: string;
}

export interface Sorteio {
  num: number;
  ts: string;
  user: string;
}

export interface QuizResultDetail {
  questionId: number;
  correct: boolean;
}

export interface QuizResult {
  id: string;
  type: "quiz" | "joguinho" | "simulado";
  score: number;
  total: number;
  date: string;
  user: string;
  details?: QuizResultDetail[];
}

// ─── Storage helpers ──────────────────────────────────────────────────────────
const SEF_QUIZ_RESULTS = "sef_quiz_results";

export function getQuizResults(): QuizResult[] {
  try {
    const raw = localStorage.getItem(SEF_QUIZ_RESULTS);
    return raw ? (JSON.parse(raw) as QuizResult[]) : [];
  } catch {
    return [];
  }
}

export function saveQuizResult(result: QuizResult): void {
  const arr = getQuizResults();
  arr.push(result);
  localStorage.setItem(SEF_QUIZ_RESULTS, JSON.stringify(arr));
}
