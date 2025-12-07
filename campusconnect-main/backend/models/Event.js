import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    date: { type: Date, required: true },
    venue: String,
    category: String,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    registeredStudents: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User" }
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);
