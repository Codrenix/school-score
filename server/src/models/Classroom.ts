import mongoose, { Schema, Document, Types } from "mongoose";

export interface IClassroom extends Document {
  name: string;
  grade: string;
  teacher: Types.ObjectId;
  students: Types.ObjectId[];
}

const ClassroomSchema = new Schema<IClassroom>({
  name: { type: String, required: true },
  grade: { type: String, required: true },
  teacher: { type: Schema.Types.ObjectId, ref: "User", required: true },
  students: [{ type: Schema.Types.ObjectId, ref: "User" }]
}, { timestamps: true });

export default mongoose.model<IClassroom>("Classroom", ClassroomSchema);
