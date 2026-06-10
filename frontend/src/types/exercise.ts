export type Exercise = {
  _id: string;
  name: string;
  image: string;
  muscleGroups: Array<string>;
};

export type ExerciseStore = {
  exercises: Exercise[] | [];
  loading: boolean;
  muscleGroups: string[];
  setMuscleGroups: (muscleGroups: string[]) => void;
  getExercises: () => void;
  removeExercise: (exerciseId: string) => void;
  createExercise: (formData: FormData) => void;
  editExercise: (formData: FormData, exerciseId: string) => void;
};
