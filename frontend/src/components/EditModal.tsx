/* eslint-disable @typescript-eslint/no-explicit-any */
import { Sparkles, Upload, X } from "lucide-react";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { Exercise } from "../types/exercise";
import MuscleSelector from "./MuscleSelector";
import { useExerciseStore } from "../store/useExerciseStore";
import toast from "react-hot-toast";

const EditModal = ({
  exercise,
  editModalFunc,
}: {
  exercise: Exercise;
  editModalFunc: Dispatch<SetStateAction<boolean>>;
}) => {
  const [name, setName] = useState<string>(exercise?.name);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const image = exercise.image;
  const { muscleGroups, setMuscleGroups, editExercise } = useExerciseStore();

  useEffect(() => {
    setMuscleGroups(exercise.muscleGroups);
  }, []);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    let formData: any;
    console.log(image, imageFile);
    if (!name.trim()) {
      toast.error("Exercise name is required");
      return;
    }
    if (!imageFile && !image) {
      toast.error("Please select an image");
      return;
    }
    if (muscleGroups.length === 0) {
      toast.error("Please select at least one muscle group");
      return;
    }

    if (imageFile) {
      formData = new FormData();
      formData.append("name", name.trim());
      formData.append("image", imageFile ? imageFile : image);
      muscleGroups.forEach((muscle) => {
        formData.append("muscleGroups[]", muscle);
      });
    }
    if (!imageFile && image) {
      formData = { name, muscleGroups, image };
    }

    await editExercise(formData, exercise._id);
    editModalFunc(false);
    toast.success("Exercise edited successfully");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
    }
  };

  return (
    <div className="absolute top-0 left-0 flex justify-center items-center">
      <div
        className="bg-black/10 w-screen h-screen"
        onClick={() => editModalFunc(false)}
        style={{ minHeight: document.body.scrollHeight }}
      />
      <form
        onSubmit={(e) => handleSubmit(e)}
        className="h-140  w-120 bg-white text-black absolute flex  flex-col justify-center rounded-lg max-md:scale-75"
      >
        <div className="h-1/7 px-6  flex items-center justify-between ">
          <div className=" flex items-center">
            <div className="bg-zinc-200 p-2.5 rounded-lg mr-2">
              <Sparkles className="text-black" size={18} />
            </div>
            <p className="text-xl font-bold">Edit Exercise</p>
          </div>
          <X
            className="cursor-pointer"
            size={18}
            onClick={() => editModalFunc(false)}
          />
        </div>
        <div className="h-5/7 w-full bg-zinc-300 px-7 py-7">
          <div className="flex flex-col">
            <label
              htmlFor="name"
              className="text-black text-sm mb-1
            "
            >
              Exercise Name
            </label>
            <input
              type="text"
              name="name"
              className="outline-0 border-zinc-500 border rounded-lg px-3 text-sm bg-zinc-800 text-zinc-400 py-3"
              placeholder="Enter Exercise name..."
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </div>
          <div className="flex flex-col mt-3">
            <label
              htmlFor="image"
              title={
                imageFile && image
                  ? imageFile.name
                  : image && !imageFile
                    ? image
                    : ""
              }
              className="text-black text-sm mb-1  border flex justify-center items-center w-60   border-zinc-400 rounded-lg px-2 py-3 cursor-pointer"
            >
              <Upload className="mr-2" />
              <span>
                {imageFile && image
                  ? `${imageFile?.name.slice(0, 20)}${imageFile?.name.length > 20 ? "..." : ""}`
                  : image && !imageFile
                    ? `${image.slice(0, 20)}${image.length > 20 ? "..." : ""}`
                    : ""}
              </span>
            </label>
            <input
              type="file"
              accept=".png, .jpg, .jpeg"
              id="image"
              placeholder="Enter Exercise Image"
              onChange={(e) => handleFileChange(e)}
              hidden
            />
          </div>
          <div className="flex flex-col mt-2 relative">
            <MuscleSelector />
          </div>
        </div>
        <div className="h-1/7 flex justify-end items-center px-6">
          <button
            onClick={() => editModalFunc(false)}
            className="border border-zinc-400 text-zinc-400 rounded-lg px-4 py-2.5 cursor-pointer mr-2  text-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="from-blue-700 text-white   to-blue-500 bg-linear-to-r py-2.5  px-4 cursor-pointer text-sm font-semibold rounded-md "
          >
            Edit Exercise
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditModal;
