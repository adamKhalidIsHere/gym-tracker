import { useEffect, useState } from "react";
import RemoveModal from "./RemoveModal";
import CreateModal from "./CreateModal";
import EditModal from "./EditModal";
import { useExerciseStore } from "../store/useExerciseStore";

const ExercisesDashboard = () => {
  const [createModal, setCreateModal] = useState<boolean>(false);
  const [removeModal, setRemoveModal] = useState<boolean>(false);
  const [editModal, setEditModal] = useState<boolean>(false);
  const { getExercises, exercises } = useExerciseStore();

  useEffect(() => {
    getExercises();
  }, [getExercises]);

  return (
    <div className="px-4 py-2 w-full flex  items-center flex-col">
      <button
        className="cursor-pointer bg-white text-black font-bold w-full rounded-lg py-2 select-none"
        onClick={() => setCreateModal(true)}
      >
        Create Exercise
      </button>
      {createModal && <CreateModal openCreateModal={setCreateModal} />}

      <div className="w-full mt-6 overflow-y-auto">
        {exercises.map((exercise) => (
          <div key={exercise.name} className="flex justify-between items-center px-5 max-md:px-0 w-full   mb-3">
            <div className="flex">
              <div className="mr-2 flex items-center">
                <img
                  src={exercise.image}
                  className="w-7 h-7 object-cover rounded-lg"
                  alt={`${exercise.name} Image`}
                />
              </div>
              <p className="w-40 max-md:w-15">{exercise.name}</p>
              <p className="w-70 max-md:w-25">{exercise.muscleGroups.join(", ")}</p>
            </div>
            <div className="w-">
              <button
                className="cursor-pointer bg-red-900 px-3 py-1 rounded-sm mr-2 max-md:mb-1"
                onClick={() => setRemoveModal(true)}
              >
                Remove
              </button>
              <button
                className="cursor-pointer bg-zinc-900 px-3 py-1 rounded-sm"
                onClick={() => setEditModal(true)}
              >
                Edit
              </button>
            </div>
            {removeModal && (
              <RemoveModal
                removeModalFunc={setRemoveModal}
                exerciseId={exercise?._id}
              />
            )}
            {editModal && (
              <EditModal exercise={exercise} editModalFunc={setEditModal} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
export default ExercisesDashboard;
