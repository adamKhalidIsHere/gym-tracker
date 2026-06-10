import cloudinary from "../lib/cloudinary.js";
import { Exercise } from "../models/exercise.model.js";

export const createExercise = async (req, res) => {
  try {
    console.log(req.body);
    const { name, muscleGroups } = req.body;
    const image = req.file;

    if (!name || !image || !muscleGroups) {
      return res.status(400).json({ message: "All fields must be filled" });
    }

    const uploadResponse = await cloudinary.uploader.upload(image.path);

    const exercise = new Exercise({
      name,
      muscleGroups,
      image: uploadResponse.secure_url,
      publicId: uploadResponse.public_id,
    });

    await exercise.save();

    res.status(201).json(exercise);
  } catch (error) {
    console.log("Error in createExercise controller: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteExercise = async (req, res) => {
  try {
    const { exerciseId } = req.params;

    const exercise = await Exercise.findById(exerciseId);

    if (!exercise)
      return res.status(404).json({ message: "Exercise not found" });

    await cloudinary.uploader.destroy(exercise.publicId);
    await Exercise.deleteOne({ _id: exercise._id });

    res.status(200).json({ message: "Successfully deleted" });
  } catch (error) {
    console.log("Error in deleteExercise controller: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const editExercise = async (req, res) => {
  try {
    const { exerciseId } = req.params;
    const { name, muscleGroups } = req.body;
    const image = req.file ? req.file : req.body.image;
    console.log(req.body, image);
    if (!name.trim() && !image && muscleGroups.length === 0) {
      return res.status(400).json({ message: "There is no input to change" });
    }

    const exercise = await Exercise.findById(exerciseId);

    if (image !== exercise.image) {
      await cloudinary.uploader.destroy(exercise.publicId);
      const uploadResponse = await cloudinary.uploader.upload(image);
      exercise.image = uploadResponse.secure_url;
    }
    if (name.trim()) {
      exercise.name = name;
    }
    if (muscleGroups) exercise.muscleGroups = muscleGroups;

    await exercise.save();

    res.status(200).json(exercise);
  } catch (error) {
    console.log("Error in editExercise controller: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const getExercises = async (req, res) => {
  try {
    const exercises = await Exercise.find({});
    res.status(200).json(exercises);
  } catch (error) {
    console.log("Error in getExercises controller: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
