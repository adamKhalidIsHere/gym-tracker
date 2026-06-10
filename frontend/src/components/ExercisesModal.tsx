import { Sparkles, X } from "lucide-react";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useExerciseStore } from "../store/useExerciseStore";
import { useWorkoutStore } from "../store/useWorkoutStore";

const muscleGroups = [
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
];

const ExercisesModal = ({
  setExercisesModal,
  workoutId,
}: {
  setExercisesModal: Dispatch<SetStateAction<boolean>>;
  workoutId: string;
}) => {
  const { getExercises, exercises } = useExerciseStore();
  const { addToWorkout } = useWorkoutStore();

  const [selectedMuscleGroups, setSelectedMuscleGroups] = useState<string[]>(
    [],
  );
  const filteredExercises =
    selectedMuscleGroups.length === 0
      ? exercises
      : exercises.filter((exercise) =>
          exercise.muscleGroups.some((group) =>
            selectedMuscleGroups.includes(group),
          ),
        );

  useEffect(() => {
    getExercises();
  }, [getExercises]);


  return (
    <div className="absolute top-0 left-0 flex justify-center items-center  ">
      <div
        className="bg-black/50 w-screen z-50 "
        onClick={() => setExercisesModal(false)}
        style={{ minHeight: document.body.scrollHeight }}
      />
      <form className="h-140  w-120 bg-white absolute flex z-60 flex-col justify-center rounded-lg max-md:scale-75 ">
        <div className="h-1/7 px-6  flex items-center justify-between ">
          <div className=" flex items-center">
            <div className="bg-zinc-200 p-2.5 rounded-lg mr-2">
              <Sparkles size={18} className="text-black" />
            </div>
            <p className="text-xl font-bold text-black">Add Exercises</p>
          </div>
          <X
            className="cursor-pointer text-black "
            size={18}
            onClick={() => setExercisesModal(false)}
          />
        </div>
        <div className="h-5/7 w-full bg-zinc-300 px-7 py-5 overflow-y-auto">
          <div className="mb-10   h-20 flex flex-wrap ">
            {muscleGroups.map((muscle) => (
              <span
                key={muscle}
                className={`bg-black text-white rounded-full px-3 mr-2 mb-2 py-1 cursor-pointer ${selectedMuscleGroups.includes(muscle) && "bg-green-800"}`}
                onClick={() => {
                  if (!selectedMuscleGroups.includes(muscle))
                    setSelectedMuscleGroups([...selectedMuscleGroups, muscle]);
                  else {
                    setSelectedMuscleGroups(
                      selectedMuscleGroups.filter(
                        (muscleGroup) => muscleGroup !== muscle,
                      ),
                    );
                  }
                }}
              >
                {muscle}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3  ">
            {filteredExercises.map((exercise) => (
              <div
                key={exercise._id}
                onClick={() => {
                  addToWorkout(exercise._id, workoutId);
                }}
                className="group rounded-lg h-70 px-3 py-3 bg-zinc-800 text-white relative overflow-hidden cursor-pointer"
              >
                <div className="h-full w-full transition-all duration-300 group-hover:h-45">
                  <img
                    src={exercise.image}
                    className="object-cover rounded-lg h-full w-full"
                    alt=""
                  />
                </div>

                <p
                  className="
                    absolute left-5 bottom-4
                    text-lg font-semibold text-black
                    transition-all duration-300
                    group-hover:left-3
                    group-hover:bottom-14
                    group-hover:text-white
                  "
                >
                  {exercise.name.slice(0, 20)}
                  {exercise.name.length > 20 && "..."}
                </p>

                <p
                  className="
                    absolute left-3 bottom-3
                    text-sm
                    opacity-0 translate-y-2
                    transition-all duration-300 delay-200
                    group-hover:opacity-100
                    group-hover:translate-y-0
                  "
                >
                  {exercise.muscleGroups.join(", ")}
                </p>
              </div>
            ))}{" "}
          </div>
        </div>
        <div className="h-1/7 flex justify-end items-center px-6"></div>
      </form>
    </div>
  );
};
export default ExercisesModal;
