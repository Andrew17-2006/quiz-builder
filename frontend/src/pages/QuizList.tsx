import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import type { Quiz } from "../types";

export default function QuizList() {
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchQuizzes = async () => {
        setLoading(true);
        const res = await API.get("/quizzes");
        setQuizzes(res.data);
        setLoading(false);
    };

    const deleteQuiz = async (id: number) => {
        if (!confirm("Are you sure?")) return;

        await API.delete(`/quizzes/${id}`);
        fetchQuizzes();
    };

    useEffect(() => {
        const load = async () => {
            await fetchQuizzes();
        };
        load();
    }, []);

    if (loading) {
        return <div className="container">Loading...</div>;
    }

    return (
        <div className="container">
            <h1>Quizzes</h1>

            <Link className="link" to="/create">
                + Create Quiz
            </Link>

            {quizzes.map((q) => (
                <div key={q.id} className="card">
                    <Link className="link" to={`/quizzes/${q.id}`}>
                        {q.title} ({q.questionsCount})
                    </Link>

                    <div>
                        <button onClick={() => deleteQuiz(q.id)}>Delete</button>
                    </div>
                </div>
            ))}
        </div>
    );
}