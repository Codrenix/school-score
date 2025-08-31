import mongoose, { Schema, Document, Types } from "mongoose";

export interface IQuestion {
  text: string;
  options: string[];
  correctIndex: number;
}

export interface ITest extends Document {
  title: string;
  classroom: Types.ObjectId;
  durationMinutes: number;
  questions: IQuestion[];
  createdBy: Types.ObjectId;
}

const QuestionSchema = new Schema<IQuestion>({
  text: String,
  options: [String],
  correctIndex: Number
}, { _id: false });

const TestSchema = new Schema<ITest>({
  title: { type: String, required: true },
  classroom: { type: Schema.Types.ObjectId, ref: "Classroom", required: true },
  durationMinutes: { type: Number, required: true },
  questions: { type: [QuestionSchema], default: [] },
  createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export default mongoose.model<ITest>("Test", TestSchema);
