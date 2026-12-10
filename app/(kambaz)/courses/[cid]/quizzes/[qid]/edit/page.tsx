"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { FaCheckCircle } from "react-icons/fa";
import { MdDoNotDisturbAlt } from "react-icons/md";
import { quizPoints, useQuizzesStore, type Quiz } from "../../../../../store/quizzesStore";
import DetailsEditor from "./DetailsEditor";
import QuestionsEditor from "./QuestionsEditor";
import * as client from "../../../../client";

const tabClass = (active: boolean) =>
  "rounded-t border px-4 py-2 text-sm " +
  (active ? "-mb-px border-neutral-300 border-b-white bg-white" : "border-transparent text-red-600");

export default function QuizEditor() {
  const { cid, qid } = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const updateQuizInStore = useQuizzesStore((state) => state.updateQuiz);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [tab, setTab] = useState(
    searchParams.get("tab") === "questions" ? "questions" : "details",
  );

  useEffect(() => {
    client.findQuizById(String(qid)).then(setQuiz);
  }, [qid]);

  if (!quiz) return null;

  const save = async (publish: boolean) => {
    const toSave = publish ? { ...quiz, published: true } : quiz;
    const saved = await client.updateQuiz(toSave);
    updateQuizInStore(saved);
    if (publish) {
      router.push(`/courses/${cid}/quizzes`);
    } else {
      router.push(`/courses/${cid}/quizzes/${qid}`);
    }
  };

  return (
    <div id="wd-quiz-editor" className="max-w-4xl">
      <div className="mb-2 flex items-center justify-end gap-4">
        <span id="wd-quiz-points">Points {quizPoints(quiz)}</span>
        {quiz.published ? (
          <span className="flex items-center gap-1 text-green-700">
            <FaCheckCircle /> Published
          </span>
        ) : (
          <span className="flex items-center gap-1 text-neutral-500">
            <MdDoNotDisturbAlt /> Not Published
          </span>
        )}
      </div>
      <div className="mb-4 flex border-b border-neutral-300">
        <button
          type="button"
          id="wd-quiz-details-tab"
          className={tabClass(tab === "details")}
          onClick={() => setTab("details")}
        >
          Details
        </button>
        <button
          type="button"
          id="wd-quiz-questions-tab"
          className={tabClass(tab === "questions")}
          onClick={() => setTab("questions")}
        >
          Questions
        </button>
      </div>
      {tab === "details" ? (
        <DetailsEditor quiz={quiz} setQuiz={setQuiz} />
      ) : (
        <QuestionsEditor
          questions={quiz.questions}
          setQuestions={(questions) => setQuiz({ ...quiz, questions })}
        />
      )}
      <hr className="my-4" />
      <div className="flex justify-end gap-2">
        <Link
          href={`/courses/${cid}/quizzes`}
          id="wd-quiz-cancel"
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2 text-sm text-black no-underline"
        >
          Cancel
        </Link>
        <button
          type="button"
          id="wd-quiz-save-publish"
          onClick={() => save(true)}
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2 text-sm"
        >
          Save and Publish
        </button>
        <button
          type="button"
          id="wd-quiz-save"
          onClick={() => save(false)}
          className="rounded bg-red-600 px-4 py-2 text-sm text-white"
        >
          Save
        </button>
      </div>
    </div>
  );
}
