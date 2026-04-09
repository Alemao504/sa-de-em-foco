import { useCallback, useState } from "react";
import { QUESTIONS } from "../data/questions";
import type { QuizResult } from "../types";
import { saveQuizResult } from "../types";

interface Props {
  userEmail: string;
  onBack: () => void;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function QuizScreen({ userEmail, onBack }: Props) {
  const [questions] = useState(() => shuffle(QUESTIONS).slice(0, 10));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finalScore, setFinalScore] = useState(0);
  const [details, setDetails] = useState<
    { questionId: number; correct: boolean }[]
  >([]);
  const [finished, setFinished] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const q = questions[current];
  const isCorrect = selected !== null && selected === q.correct;
  const isWrong = selected !== null && selected !== q.correct;
  const progress = ((current + 1) / questions.length) * 100;

  const handleSelect = useCallback(
    (idx: number) => {
      if (selected !== null) return;
      const correct = idx === q.correct;
      setSelected(idx);
      setDetails((d) => [...d, { questionId: q.id, correct }]);
    },
    [selected, q],
  );

  const handleNext = useCallback(() => {
    if (current + 1 >= questions.length) {
      const computedScore = details.filter((d) => d.correct).length;
      setFinalScore(computedScore);
      setFinished(true);
      const result: QuizResult = {
        id: `quiz-${Date.now()}`,
        type: "quiz",
        score: computedScore,
        total: questions.length,
        date: new Date().toISOString(),
        user: userEmail,
        details,
      };
      saveQuizResult(result);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnimKey((k) => k + 1);
    }
  }, [current, questions.length, userEmail, details]);

  const handleRestart = useCallback(() => {
    window.location.reload();
  }, []);

  if (finished) {
    const pct = Math.round((finalScore / questions.length) * 100);
    let msg = "";
    let emoji = "";
    if (pct >= 90) {
      msg = "Excelente! Você domina o tema!";
      emoji = "🏆";
    } else if (pct >= 70) {
      msg = "Muito bem! Continue estudando!";
      emoji = "🎯";
    } else if (pct >= 50) {
      msg = "Bom esforço! Revise os conteúdos.";
      emoji = "📚";
    } else {
      msg = "Continue praticando, você consegue!";
      emoji = "💪";
    }

    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-8 animate-slide-in-right">
        <div
          className="w-full max-w-sm rounded-2xl p-6 text-center"
          style={{ background: "#232638", border: "1px solid #2e3248" }}
        >
          <div className="text-5xl mb-3">{emoji}</div>
          <h2
            className="font-display text-2xl font-bold mb-1"
            style={{ color: "#f0ece4" }}
          >
            Quiz Concluído!
          </h2>
          <p className="text-sm mb-5" style={{ color: "#7a7e96" }}>
            {msg}
          </p>

          <div
            className="rounded-xl p-4 mb-5"
            style={{ background: "#14151f" }}
          >
            <p
              className="font-display text-4xl font-black"
              style={{ color: "#e05a45" }}
            >
              {finalScore}/{questions.length}
            </p>
            <p className="text-sm mt-1" style={{ color: "#7a7e96" }}>
              {pct}% de acerto
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="flex-1 py-3 rounded-xl font-semibold text-sm transition-smooth"
              style={{ background: "#e05a45", color: "#fff" }}
              data-ocid="quiz-repeat-btn"
            >
              Repetir Quiz
            </button>
            <button
              type="button"
              onClick={onBack}
              className="flex-1 py-3 rounded-xl font-medium text-sm transition-smooth"
              style={{ background: "#2e3248", color: "#f0ece4" }}
              data-ocid="quiz-back-btn"
            >
              Voltar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-5">
      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium" style={{ color: "#7a7e96" }}>
            Questão {current + 1} de {questions.length}
          </span>
          <span className="text-xs font-bold" style={{ color: "#e05a45" }}>
            {details.filter((d) => d.correct).length} ✓
          </span>
        </div>
        <div className="rounded-full h-2" style={{ background: "#2e3248" }}>
          <div
            className="h-2 rounded-full transition-smooth"
            style={{ width: `${progress}%`, background: "#e05a45" }}
          />
        </div>
      </div>

      {/* Question card */}
      <div
        key={animKey}
        className="rounded-2xl p-5 mb-4 animate-slide-in-right"
        style={{ background: "#232638", border: "1px solid #2e3248" }}
        data-ocid="quiz-question-card"
      >
        <span
          className="inline-block px-2 py-0.5 rounded-full text-xs font-medium mb-3"
          style={{ background: "rgba(224,90,69,0.15)", color: "#e05a45" }}
        >
          {q.type === "tf" ? "Verdadeiro ou Falso" : "Múltipla Escolha"}
        </span>
        <p
          className="text-base font-medium leading-relaxed"
          style={{ color: "#f0ece4" }}
        >
          {q.question}
        </p>
      </div>

      {/* Options */}
      <div className="space-y-2 mb-4">
        {q.options.map((opt, idx) => {
          let bg = "#232638";
          let border = "#2e3248";
          let textColor = "#f0ece4";

          if (selected !== null) {
            if (idx === q.correct) {
              bg = "rgba(61,186,122,0.15)";
              border = "#3dba7a";
              textColor = "#3dba7a";
            } else if (idx === selected && selected !== q.correct) {
              bg = "rgba(224,90,69,0.15)";
              border = "#e05a45";
              textColor = "#f07060";
            }
          }

          const label = q.type === "mc" ? String.fromCharCode(65 + idx) : null;

          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelect(idx)}
              disabled={selected !== null}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-smooth min-h-[48px]"
              style={{
                background: bg,
                border: `1px solid ${border}`,
                color: textColor,
                cursor: selected !== null ? "default" : "pointer",
              }}
              data-ocid={`quiz-option-${idx}`}
            >
              {label && (
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{
                    background:
                      idx === q.correct && selected !== null
                        ? "#3dba7a"
                        : idx === selected && isWrong
                          ? "#e05a45"
                          : "#2e3248",
                    color: "#fff",
                  }}
                >
                  {label}
                </span>
              )}
              <span className="text-sm font-medium">{opt}</span>
              {idx === q.correct && selected !== null && (
                <span className="ml-auto text-base">✓</span>
              )}
              {idx === selected && isWrong && (
                <span className="ml-auto text-base">✗</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {selected !== null && (
        <div
          className="rounded-xl p-4 mb-4 animate-slide-in-right"
          style={{
            background: isCorrect
              ? "rgba(61,186,122,0.08)"
              : "rgba(224,90,69,0.08)",
            border: `1px solid ${isCorrect ? "rgba(61,186,122,0.3)" : "rgba(224,90,69,0.3)"}`,
          }}
        >
          <p
            className="text-xs font-semibold mb-1"
            style={{ color: isCorrect ? "#3dba7a" : "#f07060" }}
          >
            {isCorrect ? "✓ Correto!" : "✗ Incorreto"}
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "#f0ece4" }}>
            {q.explanation}
          </p>
        </div>
      )}

      {/* Next button */}
      <button
        type="button"
        onClick={handleNext}
        disabled={selected === null}
        className="w-full py-3 rounded-xl font-semibold text-sm transition-smooth"
        style={{
          background: selected !== null ? "#e05a45" : "#2e3248",
          color: selected !== null ? "#fff" : "#7a7e96",
          cursor: selected !== null ? "pointer" : "not-allowed",
        }}
        data-ocid="quiz-next-btn"
      >
        {current + 1 >= questions.length ? "Ver Resultado" : "Próxima →"}
      </button>
    </div>
  );
}
