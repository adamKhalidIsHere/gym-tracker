import mongoose from "mongoose";

const workoutSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    exercises: [
      {
        exercise: { type: mongoose.Schema.Types.ObjectId, ref: "Exercise" },
        sets: [
          {
            reps: { type: Number, required: true, default: 0 },
            weight: { type: Number, default: 0 },
            completed: { type: Boolean, default: false },
          },
        ],
      },
    ],
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

export const Workout = mongoose.model("Workout", workoutSchema);
