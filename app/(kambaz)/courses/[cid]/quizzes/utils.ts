import type { Question, Quiz } from "../../../store/quizzesStore";

export const quizTypes = [
  ["GRADED_QUIZ", "Graded Quiz"],
  ["PRACTICE_QUIZ", "Practice Quiz"],
  ["GRADED_SURVEY", "Graded Survey"],
  ["UNGRADED_SURVEY", "Ungraded Survey"],
];

export const assignmentGroups = [
  ["QUIZZES", "Quizzes"],
  ["EXAMS", "Exams"],
  ["ASSIGNMENTS", "Assignments"],
  ["PROJECT", "Project"],
];

export const showCorrectOptions = [
  ["IMMEDIATELY", "Immediately"],
  ["AFTER_DUE_DATE", "After Due Date"],
  ["NEVER", "Never"],
];

export const questionTypes = [
  ["MULTIPLE_CHOICE", "Multiple Choice"],
  ["TRUE_FALSE", "True/False"],
  ["FILL_IN_BLANK", "Fill in the Blank"],
];

export const labelFor = (options: string[][], value: string) => {
  const found = options.find((o) => o[0] === value);
  return found ? found[1] : value;
};

export const formatDate = (value: string) => {
  if (!value) return "";
  return new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

export const availability = (quiz: Quiz, now: number) => {
  if (quiz.available && now < new Date(quiz.available).getTime()) {
    return `Not available until ${formatDate(quiz.available)}`;
  }
  if (quiz.until && now > new Date(quiz.until).getTime()) {
    return "Closed";
  }
  return "Available";
};

export const isFacultyRole = (role: string | undefined) =>
  role === "FACULTY" || role === "ADMIN";

export const isCorrect = (question: Question, answer: string | undefined) => {
  if (answer === undefined || answer === "") return false;
  if (question.type === "MULTIPLE_CHOICE") {
    const choice = question.choices.find((c) => c._id === answer);
    return choice ? choice.correct : false;
  }
  if (question.type === "TRUE_FALSE") {
    return answer === String(question.correctAnswer);
  }
  return question.possibleAnswers.some(
    (p) => p.trim().toLowerCase() === answer.trim().toLowerCase(),
  );
};

export const gradeQuiz = (quiz: Quiz, answers: Record<string, string>) => {
  let score = 0;
  quiz.questions.forEach((q) => {
    if (isCorrect(q, answers[q._id])) {
      score += Number(q.points) || 0;
    }
  });
  return score;
};

export const canShowCorrectAnswers = (quiz: Quiz, now: number) => {
  if (quiz.showCorrectAnswers === "IMMEDIATELY") return true;
  if (quiz.showCorrectAnswers === "AFTER_DUE_DATE") {
    return quiz.due !== "" && now > new Date(quiz.due).getTime();
  }
  return false;
};
