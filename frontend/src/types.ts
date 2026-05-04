export interface AnswerOption {
  id?: number;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id?: number;
  text: string;
  type: "input" | "boolean" | "checkbox";
  AnswerOptions?: AnswerOption[];
}

export interface Quiz {
  id: number;
  title: string;
  questionsCount?: number;
  Questions?: Question[];
}