import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { newQuestion, type Question } from "../../../../../store/quizzesStore";
import QuestionEditor from "./QuestionEditor";

export default function QuestionsEditor({
  questions,
  setQuestions,
}: {
  questions: Question[];
  setQuestions: (questions: Question[]) => void;
}) {
  const [newIds, setNewIds] = useState<string[]>([]);

  const addQuestion = () => {
    const question = newQuestion();
    setQuestions([...questions, question]);
    setNewIds([...newIds, question._id]);
  };

  const saveQuestion = (question: Question) => {
    setQuestions(questions.map((q) => (q._id === question._id ? question : q)));
    setNewIds(newIds.filter((id) => id !== question._id));
  };

  const removeQuestion = (questionId: string) => {
    setQuestions(questions.filter((q) => q._id !== questionId));
    setNewIds(newIds.filter((id) => id !== questionId));
  };

  return (
    <div id="wd-quiz-questions-editor" className="space-y-4">
      {questions.map((q) => (
        <QuestionEditor
          key={q._id}
          question={q}
          isNew={newIds.includes(q._id)}
          onSave={saveQuestion}
          onRemove={() => removeQuestion(q._id)}
        />
      ))}
      <div className="flex justify-center">
        <button
          type="button"
          id="wd-new-question"
          onClick={addQuestion}
          className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-4 py-2 text-sm"
        >
          <FaPlus /> New Question
        </button>
      </div>
    </div>
  );
}
