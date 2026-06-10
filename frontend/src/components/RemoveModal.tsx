import { Trash2, X } from "lucide-react";
import { useExerciseStore } from "../store/useExerciseStore";
import type { Dispatch, SetStateAction } from "react";

const RemoveModal = ({
  removeModalFunc,
  exerciseId,
}: {
  removeModalFunc: Dispatch<SetStateAction<boolean>>;
  exerciseId: string;
}) => {
  const { removeExercise } = useExerciseStore();
  return (
    <div className="absolute top-0 left-0 w-screen h-screen flex justify-center items-center ">
      <div
        className="bg-black/10 w-screen h-full"
        onClick={() => removeModalFunc(false)}
                style={{ minHeight: document.body.scrollHeight }}

      />
      <div className="bg-white  text-black w-120 absolute rounded-lg px-6 text-center py-6 max-md:scale-75">
        <X
          onClick={() => removeModalFunc(false)}
          className="right-3 top-3 cursor-pointer absolute"
        />
        <div className="bg-red-200 inline-block px-3 py-3 rounded-full ">
          {" "}
          <Trash2 color="#ff0000" strokeWidth={1.5} />{" "}
        </div>
        <p className="font-semibold mb-2">Delete</p>
        <p className="text-zinc-600 mb-4">
          Are you sure you want to remove this exercise?
        </p>
        <div className="flex justify-between">
          <button
            className="border border-zinc-500/40 rounded-md cursor-pointer w-[48%] font-bold py-2"
            onClick={() => removeModalFunc(false)}
          >
            Cancel
          </button>
          <button
            onClick={() => {
              removeExercise(exerciseId);
              removeModalFunc(false);
            }}
            className="bg-red-700 rounded-md py-2 w-[48%] font-bold text-white cursor-pointer"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};
export default RemoveModal;
