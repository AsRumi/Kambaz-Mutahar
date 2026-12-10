import type { Question } from "../../../../../store/quizzesStore";

export default function TakeQuestion({
  question,
  number,
  answer,
  setAnswer,
}: {
  question: Question;
  number: number;
  answer: string;
  setAnswer: (answer: string) => void;
}) {
  return (
    <div className="wd-take-question rounded border border-neutral-300">
      <div className="flex items-center justify-between bg-neutral-100 p-3 font-semibold">
        <span>Question {number}</span>
        <span className="font-normal">{question.points} pts</span>
      </div>
      <div className="p-3">
        <div className="mb-3" dangerouslySetInnerHTML={{ __html: question.question }} />
        <hr className="mb-3" />
        {question.type === "MULTIPLE_CHOICE" &&
          question.choices.map((c) => (
            <div key={c._id} className="flex items-center gap-2 py-1">
              <input
                type="radio"
                id={`${question._id}-${c._id}`}
                name={question._id}
                checked={answer === c._id}
                onChange={() => setAnswer(c._id)}
              />
              <label htmlFor={`${question._id}-${c._id}`}>{c.text}</label>
            </div>
          ))}
        {question.type === "TRUE_FALSE" &&
          ["true", "false"].map((value) => (
            <div key={value} className="flex items-center gap-2 py-1">
              <input
                type="radio"
                id={`${question._id}-${value}`}
                name={question._id}
                checked={answer === value}
                onChange={() => setAnswer(value)}
              />
              <label htmlFor={`${question._id}-${value}`}>
                {value === "true" ? "True" : "False"}
              </label>
            </div>
          ))}
        {question.type === "FILL_IN_BLANK" && (
          <input
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="w-64 rounded border border-neutral-300 px-2 py-1"
          />
        )}
      </div>
    </div>
  );
}
