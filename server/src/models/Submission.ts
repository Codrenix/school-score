import mongoose, { Schema, Document, Types } from "mongoose";

export interface ISubmission extends Document {
  test: Types.ObjectId;
  student: Types.ObjectId;
  answers: number[];
  score: number;
}

const SubmissionSchema = new Schema<ISubmission>({
  test: { type: Schema.Types.ObjectId, ref: "Test", required: true },
  student: { type: Schema.Types.ObjectId, ref: "User", required: true },
  answers: [Number],
  score: Number
}, { timestamps: true });

export default mongoose.model<ISubmission>("Submission", SubmissionSchema);
