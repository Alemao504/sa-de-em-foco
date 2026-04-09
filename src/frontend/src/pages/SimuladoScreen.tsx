import { useCallback, useState } from "react";
import { QUESTIONS, type Question } from "../data/questions";
import type { QuizResult, QuizResultDetail } from "../types";
import { saveQuizResult } from "../types";

interface Props {
  userEmail: string;
  onBack: () => void;
}

// Pick exactly one MC question per theme (themeNum 1-20)
function buildSimulado(): Question[] {
  const result: Question[] = [];
  for (let theme = 1; theme <= 20; theme++) {
    const candidates = QUESTIONS.filter(
      (q) => q.themeNum === theme && q.type === "mc",
    );
    if (candidates.length > 0) {
      result.push(candidates[Math.floor(Math.random() * candidates.length)]);
    }
  }
  return result;
}

function getConceito(pct: number) {
  if (pct >= 90) return { label: "A", color: "#3dba7a" };
  if (pct >= 75) return { label: "B", color: "#7dba3d" };
  if (pct >= 60) return { label: "C", color: "#e09a45" };
  if (pct >= 50) return { label: "D", color: "#e05a45" };
  return { label: "F", color: "#c94435" };
}

export function SimuladoScreen({ userEmail, onBack }: Props) {
  const [questions] = useState(() => buildSimulado());
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [current, setCurrent] = useState(0);
  const [finished, setFinished] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const q = questions[current];
  const totalAnswered = Object.keys(answers).length;
  const progress = (totalAnswered / questions.length) * 100;
  const allAnswered = totalAnswered === questions.length;

  const handleSelect = useCallback(
    (idx: number) => {
      setAnswers((prev) => ({ ...prev, [current]: idx }));
    },
    [current],
  );

  const handleNav = useCallback(
    (dir: "prev" | "next") => {
      setCurrent((c) => {
        const next = dir === "next" ? c + 1 : c - 1;
        setAnimKey((k) => k + 1);
        return Math.max(0, Math.min(questions.length - 1, next));
      });
    },
    [questions.length],
  );

  const handleFinish = useCallback(() => {
    const details: QuizResultDetail[] = questions.map((question, i) => ({
      questionId: question.id,
      correct: answers[i] === question.correct,
    }));
    const score = details.filter((d) => d.correct).length;

    const result: QuizResult = {
      id: `simulado-${Date.now()}`,
      type: "simulado",
      score,
      total: questions.length,
      date: new Date().toISOString(),
      user: userEmail,
      details,
    };
    saveQuizResult(result);
    setFinished(true);
  }, [questions, answers, userEmail]);

  const handleCopyResult = useCallback(() => {
    const score = questions.filter(
      (_, i) => answers[i] === questions[i].correct,
    ).length;
    const pct = Math.round((score / questions.length) * 100);
    const conceito = getConceito(pct);
    const text = `📋 Saúde em Foco — Simulado\n✅ Resultado: ${score}/${questions.length} (${pct}%)\n🎓 Conceito: ${conceito.label}\n📅 ${new Date().toLocaleDateString("pt-BR")}`;
    navigator.clipboard.writeText(text).catch(() => {});
  }, [questions, answers]);

  if (finished) {
    const score = questions.filter(
      (_, i) => answers[i] === questions[i].correct,
    ).length;
    const pct = Math.round((score / questions.length) * 100);
    const conceito = getConceito(pct);
    const wrongQuestions = questions
      .map((question, i) => ({
        question,
        correct: answers[i] === question.correct,
        answerIdx: answers[i],
      }))
      .filter((item) => !item.correct);

    return (
      <div className="px-4 py-5 animate-slide-in-right">
        {/* Score card */}
        <div
          className="rounded-2xl p-5 mb-5 text-center"
          style={{ background: "#232638", border: "1px solid #2e3248" }}
        >
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-3 font-display text-2xl font-black"
            style={{
              background: `${conceito.color}22`,
              color: conceito.color,
              border: `2px solid ${conceito.color}`,
            }}
          >
            {conceito.label}
          </div>
          <h2
            className="font-display text-2xl font-bold mb-1"
            style={{ color: "#f0ece4" }}
          >
            Simulado Concluído!
          </h2>

          <div className="grid grid-cols-3 gap-2 my-4">
            <div className="rounded-xl p-3" style={{ background: "#14151f" }}>
              <p className="font-bold text-xl" style={{ color: "#3dba7a" }}>
                {score}
              </p>
              <p className="text-xs" style={{ color: "#7a7e96" }}>
                Acertos
              </p>
            </div>
            <div className="rounded-xl p-3" style={{ background: "#14151f" }}>
              <p className="font-bold text-xl" style={{ color: "#e05a45" }}>
                {questions.length - score}
              </p>
              <p className="text-xs" style={{ color: "#7a7e96" }}>
                Erros
              </p>
            </div>
            <div className="rounded-xl p-3" style={{ background: "#14151f" }}>
              <p
                className="font-bold text-xl"
                style={{ color: conceito.color }}
              >
                {pct}%
              </p>
              <p className="text-xs" style={{ color: "#7a7e96" }}>
                Aproveit.
              </p>
            </div>
          </div>

          {/* Progress bar */}
          <div
            className="h-2 rounded-full mb-2"
            style={{ background: "#2e3248" }}
          >
            <div
              className="h-2 rounded-full transition-smooth"
              style={{ width: `${pct}%`, background: conceito.color }}
            />
          </div>
          <p className="text-xs" style={{ color: "#7a7e96" }}>
            {pct >= 60 ? "✅ Aprovado" : "📚 Precisa estudar mais"}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mb-5">
          <button
            type="button"
            onClick={handleCopyResult}
            className="flex-1 py-3 rounded-xl font-medium text-sm transition-smooth"
            style={{ background: "#2e3248", color: "#f0ece4" }}
            data-ocid="simulado-copy-btn"
          >
            📋 Copiar Resultado
          </button>
          <button
            type="button"
            onClick={onBack}
            className="flex-1 py-3 rounded-xl font-semibold text-sm transition-smooth"
            style={{ background: "#e05a45", color: "#fff" }}
            data-ocid="simulado-back-btn"
          >
            Voltar
          </button>
        </div>

        {/* Wrong answers review */}
        {wrongQuestions.length > 0 && (
          <div>
            <h3
              className="text-sm font-semibold mb-3"
              style={{ color: "#7a7e96" }}
            >
              Questões para revisar ({wrongQuestions.length})
            </h3>
            <div className="space-y-3">
              {wrongQuestions.map(({ question, answerIdx }) => (
                <div
                  key={question.id}
                  className="rounded-xl p-4"
                  style={{
                    background: "#232638",
                    border: "1px solid rgba(224,90,69,0.3)",
                  }}
                  data-ocid={`simulado-review-${question.id}`}
                >
                  <p
                    className="text-sm font-medium mb-2"
                    style={{ color: "#f0ece4" }}
                  >
                    {question.question}
                  </p>
                  {answerIdx !== undefined && (
                    <p className="text-xs mb-1" style={{ color: "#f07060" }}>
                      ✗ Sua resposta: {question.options[answerIdx]}
                    </p>
                  )}
                  <p className="text-xs mb-2" style={{ color: "#3dba7a" }}>
                    ✓ Correta: {question.options[question.correct]}
                  </p>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "#7a7e96" }}
                  >
                    {question.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="px-4 py-5">
      {/* Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium" style={{ color: "#7a7e96" }}>
            Questão {current + 1}/{questions.length}
          </span>
          <span className="text-xs font-medium" style={{ color: "#e05a45" }}>
            {totalAnswered} respondidas
          </span>
        </div>
        <div className="h-2 rounded-full" style={{ background: "#2e3248" }}>
          <div
            className="h-2 rounded-full transition-smooth"
            style={{ width: `${progress}%`, background: "#e05a45" }}
          />
        </div>
      </div>

      {/* Question */}
      <div
        key={animKey}
        className="rounded-2xl p-5 mb-4 animate-slide-in-right"
        style={{ background: "#232638", border: "1px solid #2e3248" }}
        data-ocid="simulado-question-card"
      >
        <div className="flex items-center gap-2 mb-3">
          <span
            className="px-2 py-0.5 rounded-full text-xs font-medium"
            style={{ background: "rgba(224,90,69,0.15)", color: "#e05a45" }}
          >
            Múltipla Escolha
          </span>
          {answers[current] !== undefined && (
            <span
              className="px-2 py-0.5 rounded-full text-xs font-medium"
              style={{ background: "rgba(61,186,122,0.15)", color: "#3dba7a" }}
            >
              ✓ Respondida
            </span>
          )}
        </div>
        <p
          className="text-base font-medium leading-relaxed"
          style={{ color: "#f0ece4" }}
        >
          {q.question}
        </p>
      </div>

      {/* Options */}
      <div className="space-y-2 mb-5">
        {q.options.map((opt, idx) => {
          const isSelected = answers[current] === idx;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelect(idx)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-smooth min-h-[48px]"
              style={{
                background: isSelected ? "rgba(224,90,69,0.15)" : "#232638",
                border: `1px solid ${isSelected ? "#e05a45" : "#2e3248"}`,
                color: isSelected ? "#f0ece4" : "#f0ece4",
              }}
              data-ocid={`simulado-option-${idx}`}
            >
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{
                  background: isSelected ? "#e05a45" : "#2e3248",
                  color: "#fff",
                }}
              >
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="text-sm font-medium">{opt}</span>
              {isSelected && <span className="ml-auto text-sm">●</span>}
            </button>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="flex gap-3 mb-4">
        <button
          type="button"
          onClick={() => handleNav("prev")}
          disabled={current === 0}
          className="flex-1 py-3 rounded-xl font-medium text-sm transition-smooth"
          style={{
            background: current === 0 ? "#14151f" : "#2e3248",
            color: current === 0 ? "#4a4e6a" : "#f0ece4",
          }}
          data-ocid="simulado-prev-btn"
        >
          ← Anterior
        </button>
        <button
          type="button"
          onClick={() => handleNav("next")}
          disabled={current === questions.length - 1}
          className="flex-1 py-3 rounded-xl font-medium text-sm transition-smooth"
          style={{
            background:
              current === questions.length - 1 ? "#14151f" : "#2e3248",
            color: current === questions.length - 1 ? "#4a4e6a" : "#f0ece4",
          }}
          data-ocid="simulado-next-btn"
        >
          Próxima →
        </button>
      </div>

      {/* Finish button */}
      {allAnswered && (
        <button
          type="button"
          onClick={handleFinish}
          className="w-full py-3 rounded-xl font-semibold text-sm transition-smooth animate-slide-in-right"
          style={{
            background: "#e05a45",
            color: "#fff",
            boxShadow: "0 4px 20px rgba(224,90,69,0.35)",
          }}
          data-ocid="simulado-finish-btn"
        >
          🏁 Finalizar Simulado
        </button>
      )}

      {/* Question dots */}
      <div className="flex flex-wrap justify-center gap-1.5 mt-4">
        {questions.map((question, i) => (
          <button
            key={question.id}
            type="button"
            onClick={() => {
              setCurrent(i);
              setAnimKey((k) => k + 1);
            }}
            className="w-7 h-7 rounded-full text-xs font-bold transition-smooth"
            style={{
              background:
                answers[i] !== undefined
                  ? "rgba(224,90,69,0.2)"
                  : i === current
                    ? "#2e3248"
                    : "#14151f",
              border: `1px solid ${i === current ? "#e05a45" : answers[i] !== undefined ? "#e05a45" : "#2e3248"}`,
              color:
                i === current
                  ? "#e05a45"
                  : answers[i] !== undefined
                    ? "#f07060"
                    : "#7a7e96",
            }}
            data-ocid={`simulado-dot-${i}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
