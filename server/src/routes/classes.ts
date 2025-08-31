import { Router } from "express";
import { listClasses, createClass } from "../controllers/classes.js";
const router = Router();
router.get("/", listClasses);
router.post("/", createClass);
export default router;
