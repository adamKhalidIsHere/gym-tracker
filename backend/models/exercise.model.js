import mongoose from "mongoose";

const exerciseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      required: true,
    },
    muscleGroups: [
      {
        type: String,
        required: true,
        enum: [
          "Chest",
          "Back",
          "Biceps",
          "Triceps",
          "Quads",
          "Hamstrings",
          "Calves",
          "Rear delts",
          "Front delts",
          "Side delts",
          "Abs",
        ],
      },
    ],
  },
  { timestamps: true },
);

export const Exercise = mongoose.model("Exercise", exerciseSchema);
