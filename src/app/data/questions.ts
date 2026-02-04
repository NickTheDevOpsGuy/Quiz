import type { QuestionItem } from "../types/quiz";

export const questions: QuestionItem[] = [
  {
    id: "q1",
    text: "What’s 2 + 2?",
    options: [
      { id: "a", text: "3" },
      { id: "b", text: "4" },
    ],
    correctAnswerId: "b",
  },
  {
    id: "q2",
    text: "What’s 8 + 8?",
    options: [
      { id: "a", text: "10" },
      { id: "b", text: "16" },
    ],
    correctAnswerId: "b",
  },
  {
    id: "q3",
    text: "What’s 8 + 16?",
    options: [
      { id: "a", text: "-5" },
      { id: "b", text: "24" },
    ],
    correctAnswerId: "b",
  },
  // add more...
];
