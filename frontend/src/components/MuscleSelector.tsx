import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { useExerciseStore } from "../store/useExerciseStore";

const muscleOptions: string[] = [
  "Chest",
  "Back",
  "Triceps",
  "Biceps",
  "Rear delts",
  "Side delts",
  "Front delts",
  "Abs",
  "Quads",
  "Hamstrings",
  "Calves",
];

export default function MuscleSelector() {
  const { muscleGroups, setMuscleGroups } = useExerciseStore();
  const selectRef = useRef<HTMLSelectElement>(null);

  function handleSelect(e: React.ChangeEvent<HTMLSelectElement>) {
    const value = e.target.value;

    if (!value) return;

    // prevent duplicates
    if (!muscleGroups?.includes(value)) {
      setMuscleGroups([...muscleGroups, value]);
    }
  }

  function removeMuscle(muscle: string) {
    setMuscleGroups(muscleGroups.filter((item) => item !== muscle));
  }

  return (
    <>
      {/* Select */}

      <select
        onChange={handleSelect}
        value=""
        id="muscle-selector"
        className="border border-zinc-500 text-sm p-3 text-zinc-500 bg-zinc-800 cursor-pointer focus:outline-0 rounded-lg appearance-none "
        ref={selectRef}
      >
        <option value="" disabled>
          Select muscle group
        </option>

        {muscleOptions.map((muscle) => (
          <option key={muscle} value={muscle}>
            {muscle}
          </option>
        ))}
      </select>

      {/* Selected muscles */}
      <div className="flex flex-wrap gap-2 mt-2">
        {muscleGroups.map((muscle) => (
          <div
            key={muscle}
            className="bg-zinc-800 text-sm font-semibold text-white px-3 py-1 rounded-full flex items-center gap-2"
          >
            <span>{muscle}</span>

            <button
              type="button"
              onClick={() => removeMuscle(muscle)}
              className="text-red-400 hover:text-red-600 cursor-pointer"
            >
              ×
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="absolute top-3.5 right-2 text-zinc-600 pointer-events-none"
      >
        <ArrowDown size={20} />
      </button>
    </>
  );
}
