import type { Exercise } from "./exercise";

export type Workout = {
  _id: string;
  name: string;
  exercises: {
    exercise: Exercise;
    sets: {
      reps: number;
      weight: number;
      completed: boolean;
    }[];
  }[];
  userId: string;
};

export type WorkoutStore = {
  workouts: Workout[];
  loading: boolean;
  createWorkout: (name: string) => void;
  getWorkouts: () => void;
  addToWorkout: (exerciseId: string, workoutId: string) => void;
  addSet: (workoutId: string, exerciseId: string) => void;
  removeSet: (workoutId: string, exerciseId: string, setIndex: number) => void;
  checkSet: (
    workoutId: string,
    exerciseId: string,
    setIndex: number,
    reps: number,
    weight: number,
  ) => void;
};
