import { Response } from "express";
import Test from "../models/Test.js";
import Submission from "../models/Submission.js";
import { AuthRequest } from "../middleware/auth.js";

export async function submitTest(req: AuthRequest, res: Response) {
  const { testId, answers } = req.body;
  const test = await Test.findById(testId);
  if (!test) return res.status(404).json({ message: "Test not found" });
  const score = test.questions.reduce((acc, q, i) => acc + (q.correctIndex === answers[i] ? 1 : 0), 0);
  const percent = Math.round((score / test.questions.length) * 100);
  const sub = await Submission.create({ test: testId, student: req.user!.id, answers, score: percent });
  res.status(201).json(sub);
}
