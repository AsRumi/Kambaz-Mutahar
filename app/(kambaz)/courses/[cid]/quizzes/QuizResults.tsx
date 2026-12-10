import { FaCheck, FaTimes } from "react-icons/fa";
import type { Quiz } from "../../../store/quizzesStore";
import { isCorrect } from "./utils";

export default function QuizResults({
  quiz,
  answers,
  showCorrect,
}: {
  quiz: Quiz;
  answers: Record<string, string>;
  showCorrect: boolean;
}) {
  return (
    <div id="wd-quiz-results" className="space-y-4">
      {quiz.questions.map((q, index) => {
        const answer = answers[q._id];
        const correct = isCorrect(q, answer);
        return (
          <div
            key={q._id}
            className={
              "rounded border-2 " + (correct ? "border-green-600" : "border-red-600")
            }
          >
            <div
              className={
                "flex items-center justify-between p-3 font-semibold " +
                (correct ? "bg-green-50" : "bg-red-50")
              }
            >
              <span className="flex items-center gap-2">
                {correct ? (
                  <FaCheck className="text-green-600" />
                ) : (
                  <FaTimes className="text-red-600" />
                )}
                Question {index + 1}: {q.title}
              </span>
              <span>
                {correct ? q.points : 0} / {q.points} pts
              </span>
            </div>
            <div className="p-3">
              <div className="mb-3" dangerouslySetInnerHTML={{ __html: q.question }} />
              {q.type === "MULTIPLE_CHOICE" &&
                q.choices.map((c) => (
                  <div key={c._id} className="flex items-center gap-2 py-1">
                    <input type="radio" checked={answer === c._id} disabled readOnly />
                    <span>{c.text}</span>
                    {showCorrect && c.correct && (
                      <span className="text-sm text-green-700">(Correct Answer)</span>
                    )}
                  </div>
                ))}
              {q.type === "TRUE_FALSE" &&
                ["true", "false"].map((value) => (
                  <div key={value} className="flex items-center gap-2 py-1">
                    <input type="radio" checked={answer === value} disabled readOnly />
                    <span>{value === "true" ? "True" : "False"}</span>
                    {showCorrect && String(q.correctAnswer) === value && (
                      <span className="text-sm text-green-700">(Correct Answer)</span>
                    )}
                  </div>
                ))}
              {q.type === "FILL_IN_BLANK" && (
                <div>
                  <div>
                    Your answer: <b>{answer || "(no answer)"}</b>
                  </div>
                  {showCorrect && (
                    <div className="text-sm text-green-700">
                      Correct answers: {q.possibleAnswers.join(", ")}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
