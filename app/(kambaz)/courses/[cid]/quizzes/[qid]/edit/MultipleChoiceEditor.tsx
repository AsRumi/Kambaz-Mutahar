import { FaPlus, FaTrash } from "react-icons/fa";
import type { Question } from "../../../../../store/quizzesStore";

export default function MultipleChoiceEditor({
  question,
  setQuestion,
}: {
  question: Question;
  setQuestion: (question: Question) => void;
}) {
  const setCorrect = (choiceId: string) => {
    setQuestion({
      ...question,
      choices: question.choices.map((c) => ({ ...c, correct: c._id === choiceId })),
    });
  };

  const setText = (choiceId: string, text: string) => {
    setQuestion({
      ...question,
      choices: question.choices.map((c) => (c._id === choiceId ? { ...c, text } : c)),
    });
  };

  const addChoice = () => {
    setQuestion({
      ...question,
      choices: [...question.choices, { _id: crypto.randomUUID(), text: "", correct: false }],
    });
  };

  const removeChoice = (choiceId: string) => {
    setQuestion({
      ...question,
      choices: question.choices.filter((c) => c._id !== choiceId),
    });
  };

  return (
    <div className="space-y-2">
      {question.choices.map((c) => (
        <div key={c._id} className="flex items-center gap-2">
          <input
            type="radio"
            name={`correct-${question._id}`}
            checked={c.correct}
            onChange={() => setCorrect(c._id)}
            title="Mark as the correct answer"
          />
          <span className={"w-32 text-sm " + (c.correct ? "text-green-700" : "")}>
            {c.correct ? "Correct Answer" : "Possible Answer"}
          </span>
          <textarea
            rows={1}
            value={c.text}
            onChange={(e) => setText(c._id, e.target.value)}
            className="flex-1 rounded border border-neutral-300 px-2 py-1"
          />
          <FaTrash
            className="cursor-pointer text-red-600"
            onClick={() => removeChoice(c._id)}
            title="Remove answer"
          />
        </div>
      ))}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={addChoice}
          className="inline-flex items-center gap-1 text-sm text-red-600"
        >
          <FaPlus /> Add Another Answer
        </button>
      </div>
    </div>
  );
}
