import { Response } from "express";
import Test from "../models/Test.js";
import { AuthRequest } from "../middleware/auth.js";

export async function listTests(req: AuthRequest, res: Response) {
  const items = await Test.find().lean();
  res.json(items);
}

export async function createTest(req: AuthRequest, res: Response) {
  const { title, classroom, durationMinutes, questions } = req.body;
  const test = await Test.create({
    title,
    classroom,
    durationMinutes,
    questions,
    createdBy: req.user!.id
  });
  res.status(201).json(test);
}
