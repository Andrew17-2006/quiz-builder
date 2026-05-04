/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

type Option = {
    text: string;
    isCorrect: boolean;
};

type QuestionForm = {
    question: string;
    type: "input" | "boolean" | "checkbox";
    options: Option[];
};

export default function CreateQuiz() {
    const navigate = useNavigate();

    const [error, setError] = useState("");
    const [title, setTitle] = useState("");
    const [questions, setQuestions] = useState<QuestionForm[]>([]);

    const addQuestion = () => {
        setQuestions([
            ...questions,
            { question: "", type: "input", options: [] },
        ]);
    };

    const updateQuestion = (
        index: number,
        field: keyof QuestionForm,
        value: string
    ) => {
        const updated = [...questions];
        (updated[index] as any)[field] = value;
        setQuestions(updated);
    };

    const addOption = (qIndex: number) => {
        const updated = [...questions];
        updated[qIndex].options.push({ text: "", isCorrect: false });
        setQuestions(updated);
    };

    const updateOption = (
        qIndex: number,
        oIndex: number,
        field: keyof Option,
        value: string | boolean
    ) => {
        const updated = [...questions];
        (updated[qIndex].options[oIndex] as any)[field] = value;
        setQuestions(updated);
    };

    const submit = async () => {
        if (!title.trim()) {
            setError("Title is required");
            return;
        }

        if (questions.length === 0) {
            setError("Add at least one question");
            return;
        }

        for (const q of questions) {
            if (!q.question.trim()) {
                setError("Each question must have text");
                return;
            }
        }

        setError("");

        await API.post("/quizzes", { title, questions });

        alert("Quiz created successfully");
        navigate("/");
    };

    return (
        <div className="container">
            <h1>Create Quiz</h1>

            {error && (
                <div style={{ color: "red", marginBottom: "10px" }}>
                    {error}
                </div>
            )}

            <input
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button onClick={addQuestion}>Add Question</button>

            {questions.map((q, i) => (
                <div key={i} className="card">
                    <input
                        placeholder="Question"
                        value={q.question}
                        onChange={(e) =>
                            updateQuestion(i, "question", e.target.value)
                        }
                    />

                    <select
                        value={q.type}
                        onChange={(e) =>
                            updateQuestion(i, "type", e.target.value)
                        }
                    >
                        <option value="input">Input</option>
                        <option value="boolean">Boolean</option>
                        <option value="checkbox">Checkbox</option>
                    </select>

                    {(q.type === "boolean" || q.type === "checkbox") && (
                        <div>
                            <button onClick={() => addOption(i)}>Add Option</button>

                            {q.options.map((opt, j) => (
                                <div key={j}>
                                    <input
                                        placeholder="Option"
                                        value={opt.text}
                                        onChange={(e) =>
                                            updateOption(i, j, "text", e.target.value)
                                        }
                                    />
                                    <input
                                        type="checkbox"
                                        checked={opt.isCorrect}
                                        onChange={(e) =>
                                            updateOption(
                                                i,
                                                j,
                                                "isCorrect",
                                                e.target.checked
                                            )
                                        }
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ))}

            <button onClick={submit}>Submit</button>
        </div>
    );
}