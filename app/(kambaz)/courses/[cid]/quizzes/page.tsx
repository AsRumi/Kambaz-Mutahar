"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaPlus } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import QuizItem from "./QuizItem";
import {
  emptyQuiz,
  useQuizzesStore,
  type Quiz,
  type QuizAttempt,
} from "../../../store/quizzesStore";
import { useAccountContext } from "../../../account/AccountContext";
import { isFacultyRole } from "./utils";
import * as client from "../../client";

const sortValue = (quiz: Quiz, sortBy: string) => {
  if (sortBy === "due") return quiz.due || "9999";
  if (sortBy === "available") return quiz.available || "9999";
  return quiz.title.toLowerCase();
};

export default function Quizzes() {
  const { cid } = useParams();
  const router = useRouter();
  const quizzes = useQuizzesStore((state) => state.quizzes);
  const setQuizzes = useQuizzesStore((state) => state.setQuizzes);
  const addQuiz = useQuizzesStore((state) => state.addQuiz);
  const { currentUser } = useAccountContext();
  const isFaculty = isFacultyRole(currentUser?.role);
  const [sortBy, setSortBy] = useState("");
  const [scores, setScores] = useState<Record<string, number>>({});
  const [now] = useState(() => Date.now());

  useEffect(() => {
    client.findQuizzesForCourse(String(cid)).then(setQuizzes);
    if (currentUser && !isFacultyRole(currentUser.role)) {
      client.findMyQuizAttemptsForCourse(String(cid)).then((attempts: QuizAttempt[]) => {
        const lastScores: Record<string, number> = {};
        attempts.forEach((a) => {
          lastScores[a.quiz] = a.score;
        });
        setScores(lastScores);
      });
    }
  }, [cid, currentUser, setQuizzes]);

  const onAddQuiz = async () => {
    const created = await client.createQuizForCourse(String(cid), {
      ...emptyQuiz,
      course: String(cid),
    });
    addQuiz(created);
    router.push(`/courses/${cid}/quizzes/${created._id}/edit`);
  };

  let visible = quizzes.filter((q) => isFaculty || q.published);
  if (sortBy) {
    visible = [...visible].sort((a, b) =>
      sortValue(a, sortBy).localeCompare(sortValue(b, sortBy)),
    );
  }

  return (
    <div id="wd-quizzes">
      {isFaculty && (
        <div className="mb-4 flex justify-end">
          <button
            id="wd-add-quiz"
            type="button"
            onClick={onAddQuiz}
            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm text-white"
          >
            <FaPlus /> Quiz
          </button>
        </div>
      )}
      <h3
        id="wd-quizzes-title"
        className="flex items-center gap-1 border border-neutral-300 bg-neutral-200 p-3 text-base font-bold"
      >
        <IoMdArrowDropdown className="text-xl" /> Assignment Quizzes
      </h3>
      {visible.length === 0 ? (
        <p id="wd-quizzes-empty" className="border border-t-0 border-neutral-300 p-4 text-neutral-600">
          {isFaculty
            ? "There are no quizzes yet. Click the + Quiz button to add a quiz."
            : "There are no quizzes available yet."}
        </p>
      ) : (
        <ul id="wd-quiz-list" className="m-0 list-none border-x border-neutral-300 p-0">
          {visible.map((quiz) => (
            <QuizItem
              key={quiz._id}
              cid={String(cid)}
              quiz={quiz}
              isFaculty={isFaculty}
              now={now}
              score={scores[quiz._id]}
              onSort={setSortBy}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
