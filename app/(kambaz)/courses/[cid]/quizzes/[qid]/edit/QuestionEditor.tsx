import { useState } from "react";
import { FaPencilAlt, FaTrash } from "react-icons/fa";
import type { Question } from "../../../../../store/quizzesStore";
import RichTextEditor from "../../RichTextEditor";
import { labelFor, questionTypes } from "../../utils";
import MultipleChoiceEditor from "./MultipleChoiceEditor";
import TrueFalseEditor from "./TrueFalseEditor";
import FillInBlankEditor from "./FillInBlankEditor";

const instructions: Record<string, string> = {
  MULTIPLE_CHOICE: "Enter your question and multiple answers, then select the one correct answer.",
  TRUE_FALSE: "Enter your question text, then select if True or False is the correct answer.",
  FILL_IN_BLANK:
    "Enter your question text, then define all possible correct answers for the blank. Students will see the question followed by a small text box to type their answer.",
};

export default function QuestionEditor({
  question,
  isNew,
  onSave,
  onRemove,
}: {
  question: Question;
  isNew: boolean;
  onSave: (question: Question) => void;
  onRemove: () => void;
}) {
  const [editing, setEditing] = useState(isNew);
  const [draft, setDraft] = useState<Question>(question);

  const cancel = () => {
    if (isNew) {
      onRemove();
      return;
    }
    setDraft(question);
    setEditing(false);
  };

  const update = () => {
    onSave(draft);
    setEditing(false);
  };

  if (!editing) {
    return (
      <div className="wd-quiz-question rounded border border-neutral-300">
        <div className="flex items-center justify-between bg-neutral-100 p-3 font-semibold">
          <span>
            {question.title}{" "}
            <span className="ms-2 text-sm font-normal text-neutral-600">
              {labelFor(questionTypes, question.type)}
            </span>
          </span>
          <span className="flex items-center gap-3">
            <span className="font-normal">{question.points} pts</span>
            <FaPencilAlt
              className="cursor-pointer text-blue-600"
              onClick={() => setEditing(true)}
              title="Edit question"
            />
            <FaTrash
              className="cursor-pointer text-red-600"
              onClick={onRemove}
              title="Delete question"
            />
          </span>
        </div>
        <div className="p-3">
          <div className="mb-2" dangerouslySetInnerHTML={{ __html: question.question }} />
          {question.type === "MULTIPLE_CHOICE" &&
            question.choices.map((c) => (
              <div key={c._id} className={c.correct ? "text-green-700" : ""}>
                {c.correct ? "Correct Answer: " : "Possible Answer: "}
                {c.text}
              </div>
            ))}
          {question.type === "TRUE_FALSE" && (
            <div className="text-green-700">
              Correct Answer: {question.correctAnswer ? "True" : "False"}
            </div>
          )}
          {question.type === "FILL_IN_BLANK" && (
            <div className="text-green-700">
              Possible Answers: {question.possibleAnswers.join(", ")}
            </div>
          )}
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="mt-3 rounded border border-neutral-300 bg-neutral-100 px-3 py-1 text-sm"
          >
            Edit
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="wd-quiz-question rounded border border-neutral-300">
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-300 p-3">
        <input
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          className="rounded border border-neutral-300 px-2 py-1"
          placeholder="Question title"
        />
        <select
          value={draft.type}
          onChange={(e) => setDraft({ ...draft, type: e.target.value })}
          className="rounded border border-neutral-300 px-2 py-1"
        >
          {questionTypes.map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
        <span className="ms-auto flex items-center gap-1 font-semibold">
          pts:
          <input
            type="number"
            min={0}
            value={draft.points}
            onChange={(e) => setDraft({ ...draft, points: Number(e.target.value) })}
            className="w-20 rounded border border-neutral-300 px-2 py-1"
          />
        </span>
      </div>
      <div className="space-y-3 p-3">
        <p className="text-sm text-neutral-600">{instructions[draft.type]}</p>
        <div>
          <div className="mb-1 font-semibold">Question:</div>
          <RichTextEditor
            value={draft.question}
            onChange={(value) => setDraft({ ...draft, question: value })}
          />
        </div>
        <div>
          <div className="mb-1 font-semibold">Answers:</div>
          {draft.type === "MULTIPLE_CHOICE" && (
            <MultipleChoiceEditor question={draft} setQuestion={setDraft} />
          )}
          {draft.type === "TRUE_FALSE" && (
            <TrueFalseEditor question={draft} setQuestion={setDraft} />
          )}
          {draft.type === "FILL_IN_BLANK" && (
            <FillInBlankEditor question={draft} setQuestion={setDraft} />
          )}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={cancel}
            className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={update}
            className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
          >
            Update Question
          </button>
        </div>
      </div>
    </div>
  );
}
