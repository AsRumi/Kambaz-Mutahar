"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaExclamationCircle, FaPencilAlt } from "react-icons/fa";
import { quizPoints, type Quiz } from "../../../../../store/quizzesStore";
import { useAccountContext } from "../../../../../account/AccountContext";
import QuizResults from "../../QuizResults";
import TakeQuestion from "./TakeQuestion";
import {
  availability,
  canShowCorrectAnswers,
  formatDate,
  gradeQuiz,
  isFacultyRole,
} from "../../utils";
import * as client from "../../../../client";

const button = "rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm";

const shuffleChoices = (quiz: Quiz) => {
  const questions = quiz.questions.map((q) => {
    const choices = [...q.choices];
    for (let i = choices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = choices[i];
      choices[i] = choices[j];
      choices[j] = temp;
    }
    return { ...q, choices };
  });
  return { ...quiz, questions };
};

export default function TakeQuiz() {
  const { cid, qid } = useParams();
  const { currentUser } = useAccountContext();
  const isFaculty = isFacultyRole(currentUser?.role);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [attemptCount, setAttemptCount] = useState(0);
  const [attemptsLoaded, setAttemptsLoaded] = useState(false);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState("");
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [index, setIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    client.findQuizById(String(qid)).then((data: Quiz) => {
      setQuiz(data.shuffleAnswers ? shuffleChoices(data) : data);
      if (!data.accessCode || isFacultyRole(currentUser?.role)) {
        setStartedAt(Date.now());
        setNow(Date.now());
      }
    });
    if (currentUser && !isFacultyRole(currentUser.role)) {
      client.findMyQuizAttempts(String(qid)).then((data) => {
        setAttemptCount(data.count);
        setAttemptsLoaded(true);
      });
    }
  }, [qid, currentUser]);

  const timed = quiz !== null && quiz.timeLimit > 0 && startedAt > 0 && score === null;
  let secondsLeft = 0;
  if (quiz && timed) {
    secondsLeft = quiz.timeLimit * 60 - Math.floor((now - startedAt) / 1000);
  }

  const submit = async () => {
    if (!quiz || submitting) return;
    setSubmitting(true);
    const total = gradeQuiz(quiz, answers);
    if (!isFaculty) {
      try {
        await client.submitQuizAttempt(quiz._id, {
          answers: Object.keys(answers).map((question) => ({
            question,
            answer: answers[question],
          })),
          score: total,
        });
      } catch {
        setError("Your quiz could not be submitted.");
        setSubmitting(false);
        return;
      }
    }
    setScore(total);
    setSubmitting(false);
  };

  useEffect(() => {
    if (!timed) return;
    const timer = setTimeout(() => {
      if (secondsLeft <= 1) {
        submit();
      } else {
        setNow(Date.now());
      }
    }, 1000);
    return () => clearTimeout(timer);
  });

  if (!quiz) return null;

  if (!isFaculty) {
    if (!currentUser) {
      return <p>Please sign in to take this quiz.</p>;
    }
    if (!attemptsLoaded) return null;
    const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    const status = availability(quiz, now);
    let blocked = "";
    if (!quiz.published) {
      blocked = "This quiz is not available.";
    } else if (status !== "Available") {
      blocked = status;
    } else if (score === null && attemptCount >= allowed) {
      blocked = "You have no attempts left for this quiz.";
    }
    if (blocked) {
      return (
        <div>
          <p className="mb-3">{blocked}</p>
          <Link href={`/courses/${cid}/quizzes/${qid}`}>Back to the quiz</Link>
        </div>
      );
    }
  }

  if (startedAt === 0) {
    const checkCode = () => {
      if (code === quiz.accessCode) {
        setStartedAt(Date.now());
        setNow(Date.now());
      } else {
        setCodeError("The access code is not correct.");
      }
    };
    return (
      <div id="wd-quiz-access-code" className="max-w-sm">
        <h2 className="mb-3 text-2xl font-semibold">{quiz.title}</h2>
        <label htmlFor="wd-access-code" className="mb-1 block">
          This quiz requires an access code
        </label>
        <input
          id="wd-access-code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
        />
        {codeError && <p className="mb-2 text-sm text-red-600">{codeError}</p>}
        <button type="button" onClick={checkCode} className="rounded bg-red-600 px-4 py-2 text-sm text-white">
          Start Quiz
        </button>
      </div>
    );
  }

  if (score !== null) {
    return (
      <div id="wd-quiz-take" className="max-w-3xl">
        <h2 className="mb-2 text-2xl font-semibold">{quiz.title}</h2>
        <p className="mb-4 text-lg">
          Score: <b>{score} / {quizPoints(quiz)}</b>
        </p>
        <QuizResults
          quiz={quiz}
          answers={answers}
          showCorrect={isFaculty || canShowCorrectAnswers(quiz, now)}
        />
        <div className="mt-4">
          {isFaculty ? (
            <Link
              href={`/courses/${cid}/quizzes/${qid}/edit?tab=questions`}
              className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm text-black no-underline"
            >
              <FaPencilAlt /> Keep Editing This Quiz
            </Link>
          ) : (
            <Link href={`/courses/${cid}/quizzes/${qid}`}>Back to the quiz</Link>
          )}
        </div>
      </div>
    );
  }

  const setAnswer = (questionId: string, answer: string) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  let shown = quiz.questions;
  if (quiz.oneQuestionAtATime) {
    shown = quiz.questions.slice(index, index + 1);
  }

  return (
    <div id="wd-quiz-take" className="max-w-3xl">
      <h2 className="mb-2 text-2xl font-semibold">{quiz.title}</h2>
      {isFaculty && (
        <p className="mb-2 flex items-center gap-2 rounded bg-red-50 p-2 text-sm text-red-700">
          <FaExclamationCircle /> This is a preview of the published version of the quiz
        </p>
      )}
      <div className="mb-2 flex justify-between text-sm">
        <span>Started: {formatDate(new Date(startedAt).toString())}</span>
        {timed && (
          <span id="wd-quiz-timer">
            Time remaining: {Math.floor(secondsLeft / 60)}:
            {String(secondsLeft % 60).padStart(2, "0")}
          </span>
        )}
      </div>
      <h3 className="mb-2 text-xl font-semibold">Quiz Instructions</h3>
      <div className="mb-4" dangerouslySetInnerHTML={{ __html: quiz.description }} />
      <hr className="mb-4" />
      <div className="space-y-4">
        {shown.map((q) => (
          <TakeQuestion
            key={q._id}
            question={q}
            number={quiz.questions.indexOf(q) + 1}
            answer={answers[q._id] || ""}
            setAnswer={(answer) => setAnswer(q._id, answer)}
          />
        ))}
      </div>
      {quiz.oneQuestionAtATime && (
        <div className="mt-3 flex justify-between">
          <div>
            {index > 0 && !quiz.lockQuestionsAfterAnswering && (
              <button type="button" className={button} onClick={() => setIndex(index - 1)}>
                Previous
              </button>
            )}
          </div>
          <div>
            {index < quiz.questions.length - 1 && (
              <button type="button" className={button} onClick={() => setIndex(index + 1)}>
                Next
              </button>
            )}
          </div>
        </div>
      )}
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      <div className="mt-4 flex justify-end rounded border border-neutral-300 p-3">
        <button
          type="button"
          id="wd-quiz-submit"
          onClick={submit}
          disabled={submitting}
          className={button}
        >
          Submit Quiz
        </button>
      </div>
      {isFaculty && (
        <Link
          href={`/courses/${cid}/quizzes/${qid}/edit?tab=questions`}
          id="wd-quiz-keep-editing"
          className="mt-4 flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 p-2 text-sm text-black no-underline"
        >
          <FaPencilAlt /> Keep Editing This Quiz
        </Link>
      )}
    </div>
  );
}
