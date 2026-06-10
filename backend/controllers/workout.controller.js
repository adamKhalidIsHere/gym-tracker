import { Exercise } from "../models/exercise.model.js";
import { Workout } from "../models/workout.model.js";

export const getWorkouts = async (req, res) => {
  try {
    const user = req.user;

    const workouts = await Workout.find({ userId: user._id }).populate(
      "exercises.exercise",
    );
    res.status(200).json(workouts);
  } catch (error) {
    console.log("Error in getWorkouts controller: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createWorkout = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name field should be filled" });
    }

    const workout = new Workout({
      name,
      userId: req.user._id,
    });

    await workout.save();

    res.status(201).json(workout);
  } catch (error) {
    console.log("Error in createWorkout controller: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const addToWorkout = async (req, res) => {
  try {
    const { exerciseId } = req.body;
    const { workoutId } = req.params;
    console.log(workoutId, exerciseId, req.params);
    const user = req.user;

    const exercise = await Exercise.findById(exerciseId);
    const workout = await Workout.findById(workoutId);

    if (!workout) return res.status(404).json({ message: "Workout not found" });

    if (!exercise)
      return res.status(404).json({ message: "Exercise not found" });

    if (workout.userId.toString() !== user._id.toString()) {
      return res.status(400).json({ message: "Unauthorized" });
    }

    const exists = workout.exercises.some((e) =>
      e.exercise.equals(exercise._id),
    );

    if (exists) {
      return res
        .status(400)
        .json({ message: "Exercise is already in workout" });
    }

    workout.exercises.push({
      exercise: exercise._id,
      sets: [{ reps: 0, weight: 0, completed: false }],
    });

    await workout.save();

    res.status(200).json(workout);
  } catch (error) {
    console.log("Error in addToWorkout controller: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const addSet = async (req, res) => {
  try {
    const { workoutId } = req.params;
    const { exerciseId } = req.body;

    const workout = await Workout.findById(workoutId);
    const exercise = await Exercise.findById(exerciseId);

    if (!workout) {
      return res.status(404).json({ message: "Workout not found" });
    }
    if (!exercise) {
      return res.status(404).json({ message: "Exercise not found" });
    }
    if (
      !workout.exercises.find(
        (exercise) =>
          exercise.exercise._id.toString() === exerciseId.toString(),
      )
    ) {
      return res.status(400).json({ message: "Exercise isn't in workout" });
    }

    const exerciseIndex = workout.exercises.findIndex((e) =>
      e.exercise.equals(exerciseId),
    );

    if (exerciseIndex === -1) {
      return res.status(400).json({ message: "Exercise isn't in workout" });
    }

    workout.exercises[exerciseIndex].sets.push({
      reps: 0,
      weight: 0,
      completed: false,
    });
    await workout.save();

    res.status(200).json(workout);
  } catch (error) {
    console.log("Error in addSet controller: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const removeSet = async (req, res) => {
  try {
    const { workoutId } = req.params;
    const { exerciseId, setIndex } = req.body;

    const workout = await Workout.findById(workoutId);
    const exercise = await Exercise.findById(exerciseId);

    if (!workout) {
      return res.status(404).json({ message: "Workout not found" });
    }
    if (!exercise) {
      return res.status(404).json({ message: "Exercise not found" });
    }
    if (
      !workout.exercises.find(
        (exercise) =>
          exercise.exercise._id.toString() === exerciseId.toString(),
      )
    ) {
      return res.status(400).json({ message: "Exercise isn't in workout" });
    }

    const exerciseIndex = workout.exercises.findIndex((e) =>
      e.exercise.equals(exerciseId),
    );

    workout.exercises[exerciseIndex].sets = workout.exercises[
      exerciseIndex
    ].sets.filter((_, i) => i !== setIndex);

    await workout.save();

    res.status(200).json(workout);
  } catch (error) {
    console.log("Error in removeSet controller: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const checkSet = async (req, res) => {
  try {
    const { workoutId } = req.params;
    const { exerciseId, setIndex, reps, weight } = req.body;

    const workout = await Workout.findById(workoutId);
    const exercise = await Exercise.findById(exerciseId);

    if (!workout) return res.status(404).json({ message: "Workout not found" });
    if (!exercise)
      return res.status(404).json({ message: "Exercise not found" });
    if (
      !workout.exercises.find(
        (exercise) =>
          exercise.exercise._id.toString() === exerciseId.toString(),
      )
    )
      return res.status(400).json({ message: "Exercise isn't in workout" });
    const exerciseIndex = workout.exercises.findIndex((e) =>
      e.exercise.equals(exerciseId),
    );

    const set = workout.exercises[exerciseIndex].sets[setIndex];
    set.completed = true;
    set.weight = weight;
    set.reps = reps;

    await workout.save();
    res.status(200).json(workout);
  } catch (error) {
    console.log("Error in checkSet controller: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const finishWorkout = async (req, res) => {
  try {
    const { workoutId } = req.params;
    const user = req.user;

    const workout = await Workout.findById(workoutId);
    if (!workout) return res.status(404).json({ message: "Workout not found" });

    user.savedWorkouts.push(workout._id);

    await user.save();

    res.status(200).json(user);
  } catch (error) {
    console.log("Error in finishWorkout controller: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
