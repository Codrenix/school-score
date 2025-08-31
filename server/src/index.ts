import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/auth.js";
import classRoutes from "./routes/classes.js";
import testRoutes from "./routes/tests.js";
import submissionRoutes from "./routes/submissions.js";
import { auth } from "./middleware/auth.js";

dotenv.config();

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(morgan("dev"));

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/class-score-sync";
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGO_URI).then(() => {
  console.log("MongoDB connected");
}).catch(err => {
  console.error("MongoDB connection error:", err.message);
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api/auth", authRoutes);
app.use("/api/classes", auth, classRoutes);
app.use("/api/tests", auth, testRoutes);
app.use("/api/submissions", auth, submissionRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
