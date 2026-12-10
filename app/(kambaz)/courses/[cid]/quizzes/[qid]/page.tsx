"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaPencilAlt } from "react-icons/fa";
import { quizPoints, type Quiz, type QuizAttempt } from "../../../../store/quizzesStore";
import { useAccountContext } from "../../../../account/AccountContext";
import QuizResults from "../QuizResults";
import {
  assignmentGroups,
  availability,
  canShowCorrectAnswers,
  formatDate,
  isFacultyRole,
  labelFor,
  quizTypes,
  showCorrectOptions,
} from "../utils";
import * as client from "../../../client";

const yesNo = (value: boolean) => (value ? "Yes" : "No");
const button =
  "inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm text-black no-underline";

export default function QuizDetails() {
  const { cid, qid } = useParams();
  const { currentUser } = useAccountContext();
  const isFaculty = isFacultyRole(currentUser?.role);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [attemptCount, setAttemptCount] = useState(0);
  const [lastAttempt, setLastAttempt] = useState<QuizAttempt | null>(null);
  const [now] = useState(() => Date.now());

  useEffect(() => {
    client.findQuizById(String(qid)).then(setQuiz);
    if (currentUser && !isFacultyRole(currentUser.role)) {
      client.findMyQuizAttempts(String(qid)).then((data) => {
        setAttemptCount(data.count);
        setLastAttempt(data.last);
      });
    }
  }, [qid, currentUser]);

  if (!quiz) return null;

  const allowedAttempts = quiz.multipleAttempts ? quiz.howManyAttempts : 1;

  if (isFaculty) {
    const rows = [
      ["Quiz Type", labelFor(quizTypes, quiz.quizType)],
      ["Points", quizPoints(quiz)],
      ["Assignment Group", labelFor(assignmentGroups, quiz.assignmentGroup)],
      ["Shuffle Answers", yesNo(quiz.shuffleAnswers)],
      ["Time Limit", quiz.timeLimit > 0 ? `${quiz.timeLimit} Minutes` : "No Time Limit"],
      ["Multiple Attempts", yesNo(quiz.multipleAttempts)],
      ["How Many Attempts", allowedAttempts],
      ["Show Correct Answers", labelFor(showCorrectOptions, quiz.showCorrectAnswers)],
      ["Access Code", quiz.accessCode || "None"],
      ["One Question at a Time", yesNo(quiz.oneQuestionAtATime)],
      ["Webcam Required", yesNo(quiz.webcamRequired)],
      ["Lock Questions After Answering", yesNo(quiz.lockQuestionsAfterAnswering)],
    ];
    return (
      <div id="wd-quiz-details" className="max-w-3xl">
        <div className="mb-3 flex justify-center gap-2">
          <Link href={`/courses/${cid}/quizzes/${qid}/take`} id="wd-quiz-preview" className={button}>
            Preview
          </Link>
          <Link href={`/courses/${cid}/quizzes/${qid}/edit`} id="wd-quiz-edit" className={button}>
            <FaPencilAlt /> Edit
          </Link>
        </div>
        <hr className="mb-3" />
        <h2 className="mb-4 text-2xl font-semibold">{quiz.title}</h2>
        <div className="grid grid-cols-[14rem_1fr] gap-x-4 gap-y-2">
          {rows.map(([label, value]) => (
            <div key={label} className="contents">
              <div className="text-right font-semibold">{label}</div>
              <div>{value}</div>
            </div>
          ))}
        </div>
        <table className="mt-6 w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">Due</th>
              <th className="p-2">For</th>
              <th className="p-2">Available from</th>
              <th className="p-2">Until</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-2">{formatDate(quiz.due) || "-"}</td>
              <td className="p-2">Everyone</td>
              <td className="p-2">{formatDate(quiz.available) || "-"}</td>
              <td className="p-2">{formatDate(quiz.until) || "-"}</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  const status = availability(quiz, now);
  const attemptsLeft = allowedAttempts - attemptCount;
  const canStart = quiz.published && status === "Available" && attemptsLeft > 0;
  const lastAnswers: Record<string, string> = {};
  if (lastAttempt) {
    lastAttempt.answers.forEach((a) => {
      lastAnswers[a.question] = a.answer;
    });
  }

  if (!quiz.published) {
    return <p>This quiz is not available.</p>;
  }

  return (
    <div id="wd-quiz-details" className="max-w-3xl">
      <h2 className="mb-2 text-2xl font-semibold">{quiz.title}</h2>
      <hr className="mb-3" />
      <div className="mb-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <span><b>Due</b> {formatDate(quiz.due) || "-"}</span>
        <span><b>Points</b> {quizPoints(quiz)}</span>
        <span><b>Questions</b> {quiz.questions.length}</span>
        <span><b>Time Limit</b> {quiz.timeLimit > 0 ? `${quiz.timeLimit} Minutes` : "None"}</span>
        <span><b>Allowed Attempts</b> {allowedAttempts}</span>
      </div>
      <div className="mb-4" dangerouslySetInnerHTML={{ __html: quiz.description }} />
      <p className="mb-1 text-sm">{status}</p>
      <p className="mb-3 text-sm">
        Attempts used: {attemptCount} of {allowedAttempts}
      </p>
      {canStart ? (
        <Link
          href={`/courses/${cid}/quizzes/${qid}/take`}
          id="wd-quiz-start"
          className="inline-block rounded bg-red-600 px-4 py-2 text-sm text-white no-underline"
        >
          {attemptCount > 0 ? "Retake the Quiz" : "Take the Quiz"}
        </Link>
      ) : (
        attemptsLeft <= 0 && (
          <p className="text-sm text-neutral-600">You have no attempts left for this quiz.</p>
        )
      )}
      {lastAttempt && (
        <div className="mt-6">
          <h3 className="mb-1 text-xl font-semibold">Last Attempt</h3>
          <p className="mb-3 text-sm">
            Attempt {lastAttempt.attempt} submitted {formatDate(lastAttempt.submittedAt)}. Score:{" "}
            <b>
              {lastAttempt.score} / {quizPoints(quiz)}
            </b>
          </p>
          <QuizResults
            quiz={quiz}
            answers={lastAnswers}
            showCorrect={canShowCorrectAnswers(quiz, now)}
          />
        </div>
      )}
    </div>
  );
}
