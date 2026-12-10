import { FaPlus, FaTrash } from "react-icons/fa";
import type { Question } from "../../../../../store/quizzesStore";

export default function FillInBlankEditor({
  question,
  setQuestion,
}: {
  question: Question;
  setQuestion: (question: Question) => void;
}) {
  const setAnswer = (index: number, text: string) => {
    setQuestion({
      ...question,
      possibleAnswers: question.possibleAnswers.map((a, i) => (i === index ? text : a)),
    });
  };

  const addAnswer = () => {
    setQuestion({ ...question, possibleAnswers: [...question.possibleAnswers, ""] });
  };

  const removeAnswer = (index: number) => {
    setQuestion({
      ...question,
      possibleAnswers: question.possibleAnswers.filter((a, i) => i !== index),
    });
  };

  return (
    <div className="space-y-2">
      {question.possibleAnswers.map((answer, index) => (
        <div key={index} className="flex items-center gap-2">
          <span className="w-32 text-sm">Possible Answer:</span>
          <input
            value={answer}
            onChange={(e) => setAnswer(index, e.target.value)}
            className="flex-1 rounded border border-neutral-300 px-2 py-1"
          />
          <FaTrash
            className="cursor-pointer text-red-600"
            onClick={() => removeAnswer(index)}
            title="Remove answer"
          />
        </div>
      ))}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={addAnswer}
          className="inline-flex items-center gap-1 text-sm text-red-600"
        >
          <FaPlus /> Add Another Answer
        </button>
      </div>
    </div>
  );
}
