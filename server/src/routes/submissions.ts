import { Router } from "express";
import { submitTest } from "../controllers/submissions.js";
const router = Router();
router.post("/", submitTest);
export default router;
