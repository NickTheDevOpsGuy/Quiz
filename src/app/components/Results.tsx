import React from "react";
import type { QuestionItem } from "../../types/quiz";

type ResultsProps = {
  questions: QuestionItem[];
  /** map of questionId -> answerId chosen by the user */
  answers: Record<string, string>;
  onRestart: () => void;
};

function optionTextById(q: QuestionItem, optionId: string | undefined) {
  if (!optionId) return "—";
  return q.options.find((o) => o.id === optionId)?.text ?? "—";
}

export default function Results({
  questions,
  answers,
  onRestart,
}: ResultsProps) {
  const total = questions.length;
  const score = questions.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctAnswerId ? 1 : 0),
    0,
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-2xl bg-slate-800 rounded-xl shadow-md p-6 md:p-8 text-slate-100">
        <h2 className="text-3xl font-bold mb-2">Results 🎉</h2>
        <p className="text-slate-300 mb-6">
          Score: <span className="font-semibold text-slate-100">{score}</span> /{" "}
          {total}
        </p>

        <ul className="space-y-4">
          {questions.map((q) => {
            const chosen = answers[q.id];
            const correct = q.correctAnswerId;
            const isCorrect = chosen === correct;

            return (
              <li key={q.id} className="rounded-lg border border-slate-700 p-4">
                <p className="font-medium mb-2">{q.text}</p>
                <div className="grid gap-1 text-sm">
                  <div
                    className={isCorrect ? "text-green-400" : "text-red-400"}
                  >
                    Your answer: {optionTextById(q, chosen)}
                    {!isCorrect && " ✖"}
                  </div>
                  {!isCorrect && (
                    <div className="text-slate-300">
                      Correct answer:{" "}
                      <span className="text-green-400">
                        {optionTextById(q, correct)}
                      </span>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex justify-center">
          <button
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition"
            onClick={onRestart}
          >
            Restart Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
