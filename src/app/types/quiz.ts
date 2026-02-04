// src/types/quiz.ts

export interface AnswerOption {
  id: string;
  text: string; // was: question
}

export interface QuestionItem {
  id: string;
  text: string; // was: question
  options: AnswerOption[];
  correctAnswerId: string; // was: answer
}
