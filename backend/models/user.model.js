import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
    savedWorkouts: [
      {
        workout: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Workout",
        },
        completedSets: [{ type: Object, required: true }],
      },
    ],
  },
  { timestamps: true },
);

export const User = mongoose.model("User", userSchema);
