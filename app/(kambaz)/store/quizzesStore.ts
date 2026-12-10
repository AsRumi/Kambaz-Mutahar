"use client";

import { create } from "zustand";

export type Choice = {
  _id: string;
  text: string;
  correct: boolean;
};

export type Question = {
  _id: string;
  type: string;
  title: string;
  points: number;
  question: string;
  choices: Choice[];
  correctAnswer: boolean;
  possibleAnswers: string[];
};

export type Quiz = {
  _id: string;
  course: string;
  title: string;
  description: string;
  quizType: string;
  assignmentGroup: string;
  shuffleAnswers: boolean;
  timeLimit: number;
  multipleAttempts: boolean;
  howManyAttempts: number;
  showCorrectAnswers: string;
  accessCode: string;
  oneQuestionAtATime: boolean;
  webcamRequired: boolean;
  lockQuestionsAfterAnswering: boolean;
  due: string;
  available: string;
  until: string;
  published: boolean;
  questions: Question[];
};

export type QuizAttempt = {
  _id: string;
  quiz: string;
  course: string;
  user: string;
  attempt: number;
  answers: { question: string; answer: string }[];
  score: number;
  submittedAt: string;
};

export const emptyQuiz: Quiz = {
  _id: "",
  course: "",
  title: "Unnamed Quiz",
  description: "",
  quizType: "GRADED_QUIZ",
  assignmentGroup: "QUIZZES",
  shuffleAnswers: true,
  timeLimit: 20,
  multipleAttempts: false,
  howManyAttempts: 1,
  showCorrectAnswers: "IMMEDIATELY",
  accessCode: "",
  oneQuestionAtATime: true,
  webcamRequired: false,
  lockQuestionsAfterAnswering: false,
  due: "",
  available: "",
  until: "",
  published: false,
  questions: [],
};

export const newQuestion = (): Question => ({
  _id: crypto.randomUUID(),
  type: "MULTIPLE_CHOICE",
  title: "New Question",
  points: 1,
  question: "",
  choices: [
    { _id: crypto.randomUUID(), text: "", correct: true },
    { _id: crypto.randomUUID(), text: "", correct: false },
  ],
  correctAnswer: true,
  possibleAnswers: [""],
});

export const quizPoints = (quiz: Quiz) => {
  let total = 0;
  quiz.questions.forEach((q) => {
    total += Number(q.points) || 0;
  });
  return total;
};

type QuizzesStore = {
  quizzes: Quiz[];
  setQuizzes: (quizzes: Quiz[]) => void;
  addQuiz: (quiz: Quiz) => void;
  updateQuiz: (quiz: Quiz) => void;
  deleteQuiz: (quizId: string) => void;
};

export const useQuizzesStore = create<QuizzesStore>((set) => ({
  quizzes: [],
  setQuizzes: (quizzes) => set({ quizzes }),
  addQuiz: (quiz) =>
    set((state) => ({
      quizzes: [...state.quizzes, quiz],
    })),
  updateQuiz: (quiz) =>
    set((state) => ({
      quizzes: state.quizzes.map((q) => (q._id === quiz._id ? quiz : q)),
    })),
  deleteQuiz: (quizId) =>
    set((state) => ({
      quizzes: state.quizzes.filter((q) => q._id !== quizId),
    })),
}));
