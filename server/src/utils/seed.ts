import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Classroom from "../models/Classroom.js";
import Test from "../models/Test.js";

dotenv.config({ path: ".env" });

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/class-score-sync";

async function run() {
  await mongoose.connect(MONGO_URI);
  await User.deleteMany({});
  await Classroom.deleteMany({});
  await Test.deleteMany({});

  const password = await bcrypt.hash("password123", 10);
  const admin = await User.create({ name: "Admin", email: "admin@example.com", password, role: "admin" });
  const teacher = await User.create({ name: "Mrs. Gupta", email: "teacher@example.com", password, role: "teacher" });
  const student = await User.create({ name: "Aarav", email: "student@example.com", password, role: "student" });

  const cls = await Classroom.create({ name: "Class 5", grade: "5", teacher: teacher._id, students: [student._id] });

  await Test.create({
    title: "Math - Fractions",
    classroom: cls._id,
    durationMinutes: 30,
    createdBy: teacher._id,
    questions: [
      { text: "1/2 + 1/3 = ?", options: ["2/5","5/6","1/6","2/3"], correctIndex: 1 },
      { text: "3/4 - 1/8 = ?", options: ["5/8","3/8","1/2","7/8"], correctIndex: 3 }
    ]
  });

  console.log("Seed complete");
  await mongoose.disconnect();
}

run().catch(e => { console.error(e); process.exit(1); });
