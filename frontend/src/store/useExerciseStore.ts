import { AxiosError } from "axios";
import toast from "react-hot-toast";
import { create } from "zustand";
import axios from "../lib/axiosInstance";
import type { ExerciseStore } from "../types/exercise";

export const useExerciseStore = create<ExerciseStore>((set, get) => ({
  exercises: [],
  loading: false,
  muscleGroups: [],
  setMuscleGroups: (muscleGroups) => {
    set({ muscleGroups });
  },
  getExercises: async () => {
    set({ loading: true });
    try {
      const res = await axios.get("/exercise/");
      set({ exercises: res.data });
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data.message);
      }
    } finally {
      set({ loading: false });
    }
  },
  removeExercise: async (exerciseId) => {
    set({ loading: true });
    try {
      await axios.delete("/exercise/" + exerciseId);
      const exercises = get().exercises.filter(
        (exercise) => exercise?._id.toString() !== exerciseId,
      );
      set({ exercises });
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data.message);
      }
    } finally {
      set({ loading: false });
    }
  },
  createExercise: async (formData) => {
    set({ loading: true });
    try {
      const res = await axios.post("/exercise/create/", formData);

      set({ exercises: [...get().exercises, res.data] });
      toast.success("Exercise created successfully!");

      return res.data;
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data.message);
      }
    } finally {
      set({ loading: false });
    }
  },
  editExercise: async (formData: FormData, exerciseId: string) => {
    set({ loading: true });
    try {
      const res = await axios.put(`/exercise/${exerciseId}`, formData);
      const exercises = get().exercises.map((exercise) => {
        if (exercise._id.toString() === exerciseId.toString()) {
          return res.data;
        }
        return exercise;
      });
      set({ exercises });
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data.message);
      }
    } finally {
      set({ loading: false });
    }
  },
}));
