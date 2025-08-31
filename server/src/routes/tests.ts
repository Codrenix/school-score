import { Router } from "express";
import { createTest, listTests } from "../controllers/tests.js";
const router = Router();
router.get("/", listTests);
router.post("/", createTest);
export default router;
