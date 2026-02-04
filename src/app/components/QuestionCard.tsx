import type { QuestionItem } from "../types/quiz";

type QuestionCardProps = {
  question: QuestionItem;
  onAnswer: (answerId: string) => void;
};

export default function QuestionCard({
  question,
  onAnswer,
}: QuestionCardProps) {
  const { text: questionText, options } = question;

  return (
    <div className="bg-slate-800 rounded-xl shadow-md p-6">
      <p className="text-xl font-semibold mb-4 text-slate-100">
        {questionText}
      </p>
      <ul className="space-y-3">
        {options.map(({ id, text }) => (
          <li key={id}>
            <button
              className="w-full text-left px-4 py-2 rounded-lg border border-slate-600 bg-slate-700 
                         hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-400 
                         text-slate-100 transition"
              onClick={() => onAnswer(id)}
            >
              {text}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
