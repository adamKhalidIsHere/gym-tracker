import { AxiosError } from "axios";
import toast from "react-hot-toast";
import { create } from "zustand";
import axios from "../lib/axiosInstance";
import type { Workout, WorkoutStore } from "../types/workout";

export const useWorkoutStore = create<WorkoutStore>((set, get) => ({
  workouts: [],
  loading: false,
  createWorkout: async (name: string) => {
    set({ loading: true });
    try {
      const res = await axios.post("/workout/create", { name });
      if (get()?.workouts.find((workout: Workout) => workout.name === name)) {
        toast.error("You have a workout with the same name");
        return;
      }
      set({ workouts: [...get().workouts, res.data] });
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data.message);
      }
    } finally {
      set({ loading: false });
    }
  },
  getWorkouts: async () => {
    set({ loading: true });
    try {
      const res = await axios.get("/workout/");

      set({ workouts: res.data });
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data.message);
      }
    } finally {
      set({ loading: false });
    }
  },
  addToWorkout: async (exerciseId, workoutId) => {
    set({ loading: true });
    try {
      const res = await axios.post(`/workout/add-to-workout/${workoutId}`, {
        exerciseId,
      });
      const workout = get().workouts.find(
        (workout) => workoutId === workout._id,
      );
      workout?.exercises.forEach((exercise) => {
        if (exercise.exercise._id === exerciseId) {
          toast.error("The exercise is already in the workout.");
          return;
        }
      });
      const workouts = get().workouts.map((workout) => {
        if (workout?._id === workoutId) {
          return res.data;
        }
        return workout;
      });
      set({ workouts });
      toast.success("Added to workout successfully!");
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data.message);
      }
    } finally {
      set({ loading: false });
    }
  },
  checkSet: async (
    workoutId,
    exerciseId,
    setIndex,
    reps,
    weight,
  ) => {
    try {
      await axios.post(`/workout/check-set/${workoutId}`, {
        exerciseId,
        setIndex,
        reps,
        weight,
      });

      const updatedWorkouts = get().workouts.map((workout) => {
        if (workout._id !== workoutId) return workout;

        return {
          ...workout,
          exercises: workout.exercises.map((exercise) => {
            if (exercise.exercise._id !== exerciseId) return exercise;

            return {
              ...exercise,
              sets: exercise.sets.map((set, i) => {
                if (i !== setIndex) return set;

                return {
                  ...set,
                  reps,
                  weight,
                };
              }),
            };
          }),
        };
      });

      set({ workouts: updatedWorkouts });
    } catch (err) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data?.message);
      }
    }
  },
  removeSet: async (
    workoutId,
    exerciseId,
    setIndex,
  ) => {
    try {
      await axios.delete("/workout/remove-set/" + workoutId, {
        data: { exerciseId, setIndex },
      });
      const updatedWorkouts = get().workouts.map((workout) => {
        if (workout._id === workoutId) {
          return {
            ...workout,
            exercises: workout.exercises.map((exercise) => {
              if (exerciseId !== exercise.exercise._id) return exercise;
              return {
                ...exercise,
                sets:
                  exercise.sets.length > 1
                    ? exercise.sets.filter((_, i) => setIndex !== i)
                    : exercise.sets,
              };
            }),
          };
        }
        return workout;
      });
      set({ workouts: updatedWorkouts });
    } catch (err) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data?.message);
      }
    }
  },
  addSet: async (workoutId, exerciseId) => {
    try {
      const res = await axios.post(`/workout/add-set/${workoutId}`, {
        exerciseId,
      });
      const updatedWorkouts = get().workouts.map((workout) => {
        if (workout._id !== workoutId) return workout;
        return {
          ...workout,
          exercises: workout.exercises.map((exercise) => {
            if (exerciseId !== exercise.exercise._id) return exercise;
            return {
              ...exercise,
              sets: [...exercise.sets, res.data],
            };
          }),
        };
      });
      set({ workouts: updatedWorkouts });
    } catch (err) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data?.message);
      }
    }
  },
}));
