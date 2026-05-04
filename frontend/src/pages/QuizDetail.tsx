import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import type { Quiz } from "../types";

export default function QuizDetail() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState<Quiz | null>(null);

  useEffect(() => {
    API.get<Quiz>(`/quizzes/${id}`).then((res) =>
      setQuiz(res.data)
    );
  }, [id]);

  if (!quiz) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h1>{quiz.title}</h1>

      {quiz.Questions?.map((q) => (
        <div key={q.id} className="card">
          <p>{q.text}</p>

          {q.AnswerOptions?.map((opt) => (
            <div key={opt.id}>
              - {opt.text} {opt.isCorrect ? "(correct)" : ""}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}