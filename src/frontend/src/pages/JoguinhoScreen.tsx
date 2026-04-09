import { useCallback, useRef, useState } from "react";
import { Confetti } from "../components/Confetti";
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

type CardState = "idle" | "correct" | "wrong";

export function JoguinhoScreen({ userEmail, onBack }: Props) {
  const [questions] = useState(() =>
    shuffle(QUESTIONS.filter((q) => q.type === "tf")).slice(0, 10),
  );
  const [current, setCurrent] = useState(0);
  const [cardState, setCardState] = useState<CardState>("idle");
  const [flipped, setFlipped] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showFireStreak, setShowFireStreak] = useState(false);
  const [finished, setFinished] = useState(false);
  const [details, setDetails] = useState<
    { questionId: number; correct: boolean }[]
  >([]);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const q = questions[current];

  const handleAnswer = useCallback(
    (userSaysTrue: boolean) => {
      if (cardState !== "idle") return;

      const correctAnswerIsTrue = q.correct === 0; // index 0 = "Verdadeiro"
      const correct = userSaysTrue === correctAnswerIsTrue;

      setFlipped(true);
      setCardState(correct ? "correct" : "wrong");
      setDetails((d) => [...d, { questionId: q.id, correct }]);

      if (correct) {
        setScore((s) => s + 1);
        const newStreak = streak + 1;
        setStreak(newStreak);
        if (newStreak > maxStreak) setMaxStreak(newStreak);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
        if (newStreak >= 5) {
          setShowFireStreak(true);
          setTimeout(() => setShowFireStreak(false), 2500);
        }
      } else {
        setStreak(0);
      }

      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        if (current + 1 >= questions.length) {
          setFinished(true);
          const result: QuizResult = {
            id: `joguinho-${Date.now()}`,
            type: "joguinho",
            score: correct ? score + 1 : score,
            total: questions.length,
            date: new Date().toISOString(),
            user: userEmail,
            details: [...details, { questionId: q.id, correct }],
          };
          saveQuizResult(result);
        } else {
          setCurrent((c) => c + 1);
          setFlipped(false);
          setCardState("idle");
        }
      }, 2000);
    },
    [
      cardState,
      q,
      streak,
      maxStreak,
      score,
      current,
      questions.length,
      details,
      userEmail,
    ],
  );

  const handleRestart = useCallback(() => {
    window.location.reload();
  }, []);

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    let emoji = pct >= 80 ? "🔥" : pct >= 60 ? "🎯" : "💪";
    let msg =
      pct >= 80
        ? "Você arrasou!"
        : pct >= 60
          ? "Muito bom!"
          : "Continue praticando!";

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
            Joguinho Concluído!
          </h2>
          <p className="text-sm mb-5" style={{ color: "#7a7e96" }}>
            {msg}
          </p>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="rounded-xl p-3" style={{ background: "#14151f" }}>
              <p
                className="font-display text-3xl font-black"
                style={{ color: "#e05a45" }}
              >
                {score}/{questions.length}
              </p>
              <p className="text-xs mt-1" style={{ color: "#7a7e96" }}>
                Acertos
              </p>
            </div>
            <div className="rounded-xl p-3" style={{ background: "#14151f" }}>
              <p
                className="font-display text-3xl font-black"
                style={{ color: "#3dba7a" }}
              >
                {maxStreak}🔥
              </p>
              <p className="text-xs mt-1" style={{ color: "#7a7e96" }}>
                Sequência máx.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="flex-1 py-3 rounded-xl font-semibold text-sm transition-smooth"
              style={{ background: "#e05a45", color: "#fff" }}
              data-ocid="joguinho-restart-btn"
            >
              Jogar Novamente
            </button>
            <button
              type="button"
              onClick={onBack}
              className="flex-1 py-3 rounded-xl font-medium text-sm transition-smooth"
              style={{ background: "#2e3248", color: "#f0ece4" }}
              data-ocid="joguinho-back-btn"
            >
              Voltar
            </button>
          </div>
        </div>
      </div>
    );
  }

  const borderColor =
    cardState === "correct"
      ? "#3dba7a"
      : cardState === "wrong"
        ? "#e05a45"
        : "#2e3248";

  return (
    <div className="px-4 py-5">
      {showConfetti && <Confetti />}

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium" style={{ color: "#7a7e96" }}>
            {current + 1}/{questions.length} cards
          </span>
        </div>
        <div className="flex items-center gap-3">
          {streak >= 5 && showFireStreak && (
            <span
              className="text-sm font-bold animate-slide-in-right"
              style={{ color: "#e05a45" }}
            >
              🔥 {streak} em sequência!
            </span>
          )}
          {streak > 0 && !showFireStreak && (
            <span className="text-xs font-medium" style={{ color: "#e05a45" }}>
              🔥 ×{streak}
            </span>
          )}
          <span
            className="px-3 py-1 rounded-full text-xs font-bold"
            style={{ background: "rgba(61,186,122,0.15)", color: "#3dba7a" }}
          >
            {score} ✓
          </span>
        </div>
      </div>

      {/* Flip card */}
      <div
        className="mb-6"
        style={{ perspective: "1000px" }}
        data-ocid="joguinho-card"
      >
        <div
          className={cardState === "wrong" ? "animate-shake" : ""}
          style={{
            position: "relative",
            width: "100%",
            minHeight: 220,
            transformStyle: "preserve-3d",
            transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* Front */}
          <div
            className="rounded-2xl p-5 flex flex-col items-center justify-center absolute inset-0"
            style={{
              background: "#232638",
              border: `2px solid ${borderColor}`,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transition: "border-color 0.3s",
              minHeight: 220,
            }}
          >
            <span
              className="inline-block px-2 py-0.5 rounded-full text-xs font-medium mb-4"
              style={{ background: "rgba(224,90,69,0.15)", color: "#e05a45" }}
            >
              Verdadeiro ou Falso?
            </span>
            <p
              className="text-base font-medium leading-relaxed text-center"
              style={{ color: "#f0ece4" }}
            >
              {q.question}
            </p>
          </div>

          {/* Back */}
          <div
            className="rounded-2xl p-5 flex flex-col items-center justify-center absolute inset-0"
            style={{
              background:
                cardState === "correct"
                  ? "rgba(61,186,122,0.12)"
                  : "rgba(224,90,69,0.12)",
              border: `2px solid ${borderColor}`,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              minHeight: 220,
            }}
          >
            <div className="text-4xl mb-3">
              {cardState === "correct" ? "✓" : "✗"}
            </div>
            <p
              className="text-lg font-bold mb-3 text-center"
              style={{ color: cardState === "correct" ? "#3dba7a" : "#f07060" }}
            >
              {q.options[q.correct]}
            </p>
            <p
              className="text-xs leading-relaxed text-center"
              style={{ color: "#7a7e96" }}
            >
              {q.explanation}
            </p>
          </div>
        </div>
      </div>

      {/* Answer buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => handleAnswer(true)}
          disabled={cardState !== "idle"}
          className="py-4 rounded-2xl font-bold text-base transition-smooth min-h-[56px]"
          style={{
            background:
              cardState === "idle" ? "rgba(61,186,122,0.15)" : "#14151f",
            border: `2px solid ${cardState === "idle" ? "#3dba7a" : "#2e3248"}`,
            color: cardState === "idle" ? "#3dba7a" : "#7a7e96",
          }}
          data-ocid="joguinho-verdade-btn"
        >
          👍 VERDADE
        </button>
        <button
          type="button"
          onClick={() => handleAnswer(false)}
          disabled={cardState !== "idle"}
          className="py-4 rounded-2xl font-bold text-base transition-smooth min-h-[56px]"
          style={{
            background:
              cardState === "idle" ? "rgba(224,90,69,0.15)" : "#14151f",
            border: `2px solid ${cardState === "idle" ? "#e05a45" : "#2e3248"}`,
            color: cardState === "idle" ? "#f07060" : "#7a7e96",
          }}
          data-ocid="joguinho-mito-btn"
        >
          👎 MITO
        </button>
      </div>

      {/* Progress dots */}
      <div className="flex justify-center gap-1.5 mt-5">
        {questions.map((question, i) => (
          <div
            key={question.id}
            className="w-2 h-2 rounded-full transition-smooth"
            style={{
              background:
                i < current
                  ? details[i]?.correct
                    ? "#3dba7a"
                    : "#e05a45"
                  : i === current
                    ? "#f0ece4"
                    : "#2e3248",
            }}
          />
        ))}
      </div>
    </div>
  );
}
