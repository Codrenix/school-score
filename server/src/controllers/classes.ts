import { Response } from "express";
import Classroom from "../models/Classroom.js";
import { AuthRequest } from "../middleware/auth.js";

export async function listClasses(req: AuthRequest, res: Response) {
  const role = req.user?.role;
  if (role === "teacher") {
    const items = await Classroom.find({ teacher: req.user!.id }).lean();
    return res.json(items);
  }
  if (role === "student") {
    const items = await Classroom.find({ students: req.user!.id }).lean();
    return res.json(items);
  }
  const items = await Classroom.find().lean();
  return res.json(items);
}

export async function createClass(req: AuthRequest, res: Response) {
  const { name, grade } = req.body;
  const cls = await Classroom.create({ name, grade, teacher: req.user!.id, students: [] });
  res.status(201).json(cls);
}
