import { Request, Response } from "express";
// @ts-ignore
import { Quiz, Question, AnswerOption } from "../models";

export const createQuiz = async (req: Request, res: Response) => {
  try {
    const { title, questions } = req.body;

    const quiz = await Quiz.create({ title });

    for (const q of questions) {
      const question = await Question.create({
        text: q.question,
        type: q.type,
        QuizId: (quiz as any).id,
      });

      if (q.options) {
        for (const opt of q.options) {
          await AnswerOption.create({
            text: opt.text,
            isCorrect: opt.isCorrect,
            QuestionId: (question as any).id,
          });
        }
      }
    }

    res.json(quiz);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error creating quiz" });
  }
};

export const getQuizzes = async (req: Request, res: Response) => {
  try {
    const quizzes = await Quiz.findAll({
      include: [{ model: Question }],
    });

    const result = quizzes.map((q: any) => ({
      id: q.id,
      title: q.title,
      questionsCount: q.Questions.length,
    }));

    res.json(result);
  } catch (e) {
    res.status(500).json({ error: "Error fetching quizzes" });
  }
};

export const getQuizById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const quiz = await Quiz.findByPk(id, {
      include: [
        {
          model: Question,
          include: [AnswerOption],
        },
      ],
    });

    res.json(quiz);
  } catch (e) {
    res.status(500).json({ error: "Error fetching quiz" });
  }
};

export const deleteQuiz = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    await Quiz.destroy({
      where: { id },
    });

    res.json({ message: "Deleted" });
  } catch (e) {
    res.status(500).json({ error: "Error deleting quiz" });
  }
};