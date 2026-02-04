import { useState, useCallback } from "react";
import QuestionCard from "./components/QuestionCard";
import ProgressBar from "./components/ProgressBar";
import Results from "./components/Results";
import { questions } from "./data/questions";

export default function Quiz() {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const restart = () => {
    setAnswers({});
    setIdx(0);
  };

  // 🎉 lazy-load confetti
  const fireConfetti = useCallback(async () => {
    const confetti = (await import("canvas-confetti")).default;
    confetti({
      particleCount: 120,
      spread: 70,
      gravity: 0.9,
      origin: { y: 0.6 },
    });
  }, []);

  if (!questions?.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-slate-100">
        No questions
      </div>
    );
  }

  if (idx >= questions.length) {
    return (
      <Results questions={questions} answers={answers} onRestart={restart} />
    );
  }

  const current = questions[idx];

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-xl">
        <ProgressBar current={idx} total={questions.length} />
        <QuestionCard
          question={current}
          onAnswer={(answerId) => {
            const isCorrect = answerId === current.correctAnswerId;
            setAnswers((a) => ({ ...a, [current.id]: answerId }));

            if (isCorrect) {
              fireConfetti();
              setTimeout(() => setIdx((i) => i + 1), 500); // pause to enjoy 🎉
            } else {
              setIdx((i) => i + 1);
            }
          }}
        />
      </div>
    </div>
  );
}
