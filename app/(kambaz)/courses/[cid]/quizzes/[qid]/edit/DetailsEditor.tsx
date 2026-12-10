import type { Quiz } from "../../../../../store/quizzesStore";
import RichTextEditor from "../../RichTextEditor";
import { assignmentGroups, quizTypes, showCorrectOptions } from "../../utils";

const field = "w-full rounded border border-neutral-300 px-3 py-2";
const label = "text-right";
const heading = "mb-1 block font-semibold";

export default function DetailsEditor({
  quiz,
  setQuiz,
}: {
  quiz: Quiz;
  setQuiz: (quiz: Quiz) => void;
}) {
  return (
    <div id="wd-quiz-details-editor" className="space-y-4">
      <input
        id="wd-quiz-title"
        value={quiz.title}
        onChange={(e) => setQuiz({ ...quiz, title: e.target.value })}
        className={field}
      />
      <div>
        <div className="mb-1">Quiz Instructions:</div>
        <RichTextEditor
          value={quiz.description}
          onChange={(value) => setQuiz({ ...quiz, description: value })}
        />
      </div>
      <div className="grid grid-cols-[10rem_1fr] items-center gap-4">
        <label htmlFor="wd-quiz-type" className={label}>
          Quiz Type
        </label>
        <select
          id="wd-quiz-type"
          value={quiz.quizType}
          onChange={(e) => setQuiz({ ...quiz, quizType: e.target.value })}
          className={field}
        >
          {quizTypes.map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>

        <label htmlFor="wd-quiz-group" className={label}>
          Assignment Group
        </label>
        <select
          id="wd-quiz-group"
          value={quiz.assignmentGroup}
          onChange={(e) => setQuiz({ ...quiz, assignmentGroup: e.target.value })}
          className={field}
        >
          {assignmentGroups.map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>

        <div className="self-start text-right">Options</div>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-shuffle"
              checked={quiz.shuffleAnswers}
              onChange={(e) => setQuiz({ ...quiz, shuffleAnswers: e.target.checked })}
            />
            <label htmlFor="wd-quiz-shuffle">Shuffle Answers</label>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-time-limit-check"
              checked={quiz.timeLimit > 0}
              onChange={(e) => setQuiz({ ...quiz, timeLimit: e.target.checked ? 20 : 0 })}
            />
            <label htmlFor="wd-quiz-time-limit-check">Time Limit</label>
            {quiz.timeLimit > 0 && (
              <>
                <input
                  type="number"
                  id="wd-quiz-time-limit"
                  min={1}
                  value={quiz.timeLimit}
                  onChange={(e) => setQuiz({ ...quiz, timeLimit: Number(e.target.value) })}
                  className="w-20 rounded border border-neutral-300 px-2 py-1"
                />
                <span>Minutes</span>
              </>
            )}
          </div>
          <div className="space-y-2 rounded border border-neutral-300 p-3">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="wd-quiz-multiple-attempts"
                checked={quiz.multipleAttempts}
                onChange={(e) => setQuiz({ ...quiz, multipleAttempts: e.target.checked })}
              />
              <label htmlFor="wd-quiz-multiple-attempts">Allow Multiple Attempts</label>
            </div>
            {quiz.multipleAttempts && (
              <div className="flex items-center gap-2">
                <label htmlFor="wd-quiz-how-many-attempts">How Many Attempts</label>
                <input
                  type="number"
                  id="wd-quiz-how-many-attempts"
                  min={1}
                  value={quiz.howManyAttempts}
                  onChange={(e) => setQuiz({ ...quiz, howManyAttempts: Number(e.target.value) })}
                  className="w-20 rounded border border-neutral-300 px-2 py-1"
                />
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="wd-quiz-show-correct">Show Correct Answers</label>
            <select
              id="wd-quiz-show-correct"
              value={quiz.showCorrectAnswers}
              onChange={(e) => setQuiz({ ...quiz, showCorrectAnswers: e.target.value })}
              className="rounded border border-neutral-300 px-2 py-1"
            >
              {showCorrectOptions.map(([value, text]) => (
                <option key={value} value={value}>
                  {text}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="wd-quiz-access-code">Access Code</label>
            <input
              id="wd-quiz-access-code"
              value={quiz.accessCode}
              onChange={(e) => setQuiz({ ...quiz, accessCode: e.target.value })}
              className="rounded border border-neutral-300 px-2 py-1"
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-one-at-a-time"
              checked={quiz.oneQuestionAtATime}
              onChange={(e) => setQuiz({ ...quiz, oneQuestionAtATime: e.target.checked })}
            />
            <label htmlFor="wd-quiz-one-at-a-time">One Question at a Time</label>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-webcam"
              checked={quiz.webcamRequired}
              onChange={(e) => setQuiz({ ...quiz, webcamRequired: e.target.checked })}
            />
            <label htmlFor="wd-quiz-webcam">Webcam Required</label>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-lock"
              checked={quiz.lockQuestionsAfterAnswering}
              onChange={(e) =>
                setQuiz({ ...quiz, lockQuestionsAfterAnswering: e.target.checked })
              }
            />
            <label htmlFor="wd-quiz-lock">Lock Questions After Answering</label>
          </div>
        </div>

        <div className="self-start pt-2 text-right">Assign</div>
        <div className="space-y-3 rounded border border-neutral-300 p-4">
          <div>
            <label htmlFor="wd-quiz-assign-to" className={heading}>
              Assign to
            </label>
            <input id="wd-quiz-assign-to" defaultValue="Everyone" className={field} />
          </div>
          <div>
            <label htmlFor="wd-quiz-due" className={heading}>
              Due
            </label>
            <input
              type="datetime-local"
              id="wd-quiz-due"
              value={quiz.due}
              onChange={(e) => setQuiz({ ...quiz, due: e.target.value })}
              className={field}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="wd-quiz-available" className={heading}>
                Available from
              </label>
              <input
                type="datetime-local"
                id="wd-quiz-available"
                value={quiz.available}
                onChange={(e) => setQuiz({ ...quiz, available: e.target.value })}
                className={field}
              />
            </div>
            <div>
              <label htmlFor="wd-quiz-until" className={heading}>
                Until
              </label>
              <input
                type="datetime-local"
                id="wd-quiz-until"
                value={quiz.until}
                onChange={(e) => setQuiz({ ...quiz, until: e.target.value })}
                className={field}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
