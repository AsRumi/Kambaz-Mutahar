import type { Question } from "../../../../../store/quizzesStore";

export default function TrueFalseEditor({
  question,
  setQuestion,
}: {
  question: Question;
  setQuestion: (question: Question) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <input
          type="radio"
          id={`true-${question._id}`}
          name={`tf-${question._id}`}
          checked={question.correctAnswer}
          onChange={() => setQuestion({ ...question, correctAnswer: true })}
        />
        <label
          htmlFor={`true-${question._id}`}
          className={question.correctAnswer ? "text-green-700" : ""}
        >
          True
        </label>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="radio"
          id={`false-${question._id}`}
          name={`tf-${question._id}`}
          checked={!question.correctAnswer}
          onChange={() => setQuestion({ ...question, correctAnswer: false })}
        />
        <label
          htmlFor={`false-${question._id}`}
          className={!question.correctAnswer ? "text-green-700" : ""}
        >
          False
        </label>
      </div>
    </div>
  );
}
