import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaCheckCircle } from "react-icons/fa";
import { IoEllipsisVertical, IoRocketOutline } from "react-icons/io5";
import { MdDoNotDisturbAlt } from "react-icons/md";
import { quizPoints, useQuizzesStore, type Quiz } from "../../../store/quizzesStore";
import { availability, formatDate } from "./utils";
import * as client from "../../client";

const menuItem = "block w-full px-4 py-1.5 text-left text-sm hover:bg-neutral-100";

export default function QuizItem({
  cid,
  quiz,
  isFaculty,
  now,
  score,
  onSort,
}: {
  cid: string;
  quiz: Quiz;
  isFaculty: boolean;
  now: number;
  score: number | undefined;
  onSort: (sortBy: string) => void;
}) {
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);
  const updateQuiz = useQuizzesStore((state) => state.updateQuiz);
  const deleteQuiz = useQuizzesStore((state) => state.deleteQuiz);

  const togglePublish = async () => {
    const saved = await client.updateQuiz({ ...quiz, published: !quiz.published });
    updateQuiz(saved);
    setShowMenu(false);
  };

  const removeQuiz = async () => {
    setShowMenu(false);
    const sure = window.confirm("Are you sure you want to remove this quiz?");
    if (sure) {
      await client.deleteQuiz(quiz._id);
      deleteQuiz(quiz._id);
    }
  };

  const sortBy = (value: string) => {
    onSort(value);
    setShowMenu(false);
  };

  let details = availability(quiz, now);
  if (quiz.due) {
    details += ` | Due ${formatDate(quiz.due)}`;
  }
  details += ` | ${quizPoints(quiz)} pts | ${quiz.questions.length} Questions`;
  if (!isFaculty && score !== undefined) {
    details += ` | Score ${score}/${quizPoints(quiz)}`;
  }

  return (
    <li
      className={
        "wd-quiz-list-item flex items-center gap-3 border-b border-l-[3px] border-neutral-300 p-3 " +
        (quiz.published ? "border-l-green-600" : "border-l-neutral-300")
      }
    >
      <IoRocketOutline
        className={"shrink-0 text-xl " + (quiz.published ? "text-green-700" : "text-neutral-500")}
      />
      <div className="flex-1">
        <Link
          href={`/courses/${cid}/quizzes/${quiz._id}`}
          className="wd-quiz-link font-semibold text-neutral-900 no-underline hover:underline"
        >
          {quiz.title}
        </Link>
        <div className="mt-1 text-sm text-neutral-600">{details}</div>
      </div>
      {isFaculty && (
        <>
          {quiz.published ? (
            <FaCheckCircle
              className="shrink-0 cursor-pointer text-xl text-green-600"
              onClick={togglePublish}
              title="Published. Click to unpublish"
            />
          ) : (
            <MdDoNotDisturbAlt
              className="shrink-0 cursor-pointer text-xl text-neutral-500"
              onClick={togglePublish}
              title="Unpublished. Click to publish"
            />
          )}
          <div className="relative">
            <IoEllipsisVertical
              className="cursor-pointer text-xl"
              onClick={() => setShowMenu(!showMenu)}
              title="Quiz menu"
            />
            {showMenu && (
              <div className="absolute right-0 z-10 mt-1 w-48 rounded border border-neutral-300 bg-white py-1 shadow">
                <button
                  type="button"
                  className={menuItem}
                  onClick={() => router.push(`/courses/${cid}/quizzes/${quiz._id}`)}
                >
                  Edit
                </button>
                <button type="button" className={menuItem} onClick={removeQuiz}>
                  Delete
                </button>
                <button type="button" className={menuItem} onClick={togglePublish}>
                  {quiz.published ? "Unpublish" : "Publish"}
                </button>
                <hr className="my-1" />
                <div className="px-4 py-1 text-xs text-neutral-500">Sort by</div>
                <button type="button" className={menuItem} onClick={() => sortBy("name")}>
                  Name
                </button>
                <button type="button" className={menuItem} onClick={() => sortBy("due")}>
                  Due Date
                </button>
                <button type="button" className={menuItem} onClick={() => sortBy("available")}>
                  Available Date
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </li>
  );
}
