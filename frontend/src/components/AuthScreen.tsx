/* eslint-disable react-hooks/set-state-in-effect */
import {
  Check,
  ChevronRight,
  CircleStop,
  Dumbbell,
  Pause,
  Play,
  TestTubeDiagonal,
  Trash2,
  Trophy,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useWorkoutStore } from "../store/useWorkoutStore";
import LoadingSpinner from "./LoadingSpinner";
import ExercisesModal from "./ExercisesModal";
import type { Workout } from "../types/workout";
import confetti from "canvas-confetti";
import toast from "react-hot-toast";

const AuthScreen = () => {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [width, setWidth] = useState<string>("25%");
  const [isResizing, setIsResizing] = useState<boolean>(false);
  const [workoutModal, setWorkoutModal] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [exercisesModal, setExercisesModal] = useState<boolean>(false);
  const {
    createWorkout,
    loading,
    getWorkouts,
    workouts,
    checkSet,
    addSet,
    removeSet,
  } = useWorkoutStore();
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | undefined>();
  const handleMouseDown = () => setIsResizing(true);
  const [openedExercises, setOpenedExercises] = useState<string[]>([]);
  const [startedWorkout, setStartedWorkout] = useState<
    string | null | undefined
  >(localStorage.getItem("startedWorkout") || null);
  const [time, setTime] = useState(Number(localStorage.getItem("time")) || 0);
  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = time % 60;
  const [paused, setPaused] = useState(false);

  const [checkedSets, setCheckedSets] = useState<
    { workoutId: string; exerciseId: string; setIndex: number }[]
  >([]);

  useEffect(() => {
    if (localStorage.getItem("time") && localStorage.getItem("time")) {
      setTime(Number(localStorage.getItem("time")));
      setStartedWorkout(localStorage.getItem("startedWorkout"));
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    getWorkouts();
  }, [getWorkouts]);

  useEffect(() => {
    if (workouts.length > 0) {
      setSelectedWorkout(workouts[0]);
    }
  }, [workouts]);

  useEffect(() => {
    if (!startedWorkout) {
      return setTime(0);
    }
    if (paused) return;

    const interval = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [startedWorkout, paused]);

  useEffect(() => {
    localStorage.setItem("time", time.toString());
    localStorage.setItem("startedWorkout", startedWorkout || "");
  }, [startedWorkout, time]);

  useEffect(() => {
    if (screenWidth > 768) {
      function handleMouseMove(e: MouseEvent) {
        if (
          isResizing &&
          e.clientX < window.outerWidth / 2 &&
          e.clientX > 200
        ) {
          setWidth(`${e.clientX}px`);
        }
      }

      const handleMouseUp = () => {
        setIsResizing(false);
      };

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isResizing]);

  if (loading) return <LoadingSpinner />;
  return (
    <>
      <div className="bg-zinc-950 w-screen h-[calc(100vh-76px)]  flex max-md:flex-col ">
        <div
          className="bg-stone-100 h-full rounded-r-lg max-md:rounded-r-none max-md:rounded-b-lg  flex flex-col justify-between px-10 py-15 max-md:h-100 max-md:py-10"
          style={{ width: screenWidth > 768 ? width : "100%" }}
        >
          <div className="h-4/5 overflow-y-auto">
            <h1 className="text-xl font-bold ">Workouts</h1>
            <div className="mt-4">
              {workouts.map((workout) => (
                <div
                  key={workout._id}
                  onClick={() => setSelectedWorkout(workout)}
                  className={`flex max-lg:flex-col max-lg:items-center ${selectedWorkout?._id === workout._id && "justify-between"} mb-3 mr-1 bg-stone-200 rounded-lg py-4 px-4 hover:bg-stone-300 duration-300 cursor-pointer`}
                >
                  <Trophy className="mr-2 max-lg:hidden" size={18} />
                  <p className="font-semibold text-sm">{workout.name}</p>
                  {selectedWorkout?._id === workout._id && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (
                          startedWorkout &&
                          selectedWorkout._id !== startedWorkout
                        ) {
                          return toast.error(
                            "You can't start a workout unless you stop the other one!",
                          );
                        }
                        if (
                          startedWorkout &&
                          selectedWorkout._id === startedWorkout
                        )
                          setStartedWorkout("");
                        if (!startedWorkout)
                          setStartedWorkout(selectedWorkout._id);
                      }}
                      className="rounded-full cursor-pointer bg-zinc-300 px-2 text-sm"
                    >
                      {startedWorkout !== selectedWorkout._id
                        ? "Start"
                        : "Stop"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
          <button
            className="text-center text-lg font-semibold cursor-pointer bg-black/20 px-8 py-5 rounded-lg hover:bg-black/30 flex  justify-between items-center duration-300"
            onClick={() => setWorkoutModal(!workoutModal)}
          >
            <Dumbbell className="max-lg:hidden" />
            {workoutModal ? (
              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <input
                  type="text"
                  className="w-37.5 border border-zinc-500 rounded-3xl px-4  py-1 text-base focus:outline-0"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      createWorkout(name);
                    }
                  }}
                />
                <Check
                  className="absolute top-2 right-2 cursor-pointer"
                  size={20}
                  onClick={() => createWorkout(name)}
                />
              </div>
            ) : (
              <span className="max-lg:text-base max-md:text-sm ">
                Add new workout
              </span>
            )}
          </button>
        </div>
        {screenWidth > 768 && (
          <div
            className="w-2 cursor-e-resize h-full absolute top-0 z-100"
            style={{ left: width }}
            onMouseDown={handleMouseDown}
          />
        )}
        <div
          className="text-white px-4 py-3 relative max-md:min-h-auto bg-zinc-950"
          style={{
            width: `${screenWidth > 768 ? `calc(100% - ${width})` : "100%"}`,
          }}
        >
          {!startedWorkout && (
            <div
              className="cursor--pointer w-[99%] h-full absolute bg-black/40  z-30 top-0 left-0 "
              onClick={() =>
                toast.error("You can't unless you start the workout!")
              }
            ></div>
          )}
          <div className="mt-5">
            {startedWorkout && (
              <div className="w-full mb-5 flex justify-between px-5">
                <span className="text-emerald-500">
                  {!(hours < 1) && `${hours}:`}
                  {minutes}:{seconds > 9 ? seconds : `0${seconds}`}
                </span>
                <div className="flex">
                  <CircleStop
                    className="mr-2 cursor-pointer text-red-700"
                    onClick={() => {
                      setStartedWorkout(undefined);
                      setPaused(false);
                      localStorage.removeItem("time");
                      localStorage.removeItem("startedWorkout");
                    }}
                  />
                  {paused ? (
                    <Play
                      className="cursor-pointer"
                      onClick={() => setPaused(false)}
                    />
                  ) : (
                    <Pause
                      className="cursor-pointer"
                      onClick={() => setPaused(true)}
                    />
                  )}
                </div>
              </div>
            )}
            {selectedWorkout?.exercises.map(({ exercise, sets }) => (
              <div key={exercise._id}>
                <div
                  className={` text-white relative bg-zinc-800 h-50 rounded-lg px-4 py-7 flex items-center hover:bg-zinc-900 duration-300 cursor-pointer  ${openedExercises.find((exerciseId) => exerciseId === exercise._id) && "rounded-b-none"}`}
                  key={exercise._id}
                  onClick={() => {
                    if (openedExercises.includes(exercise._id)) {
                      setOpenedExercises(
                        openedExercises.filter(
                          (exerciseId) => exerciseId !== exercise._id,
                        ),
                      );
                      return;
                    }
                    setOpenedExercises([...openedExercises, exercise._id]);
                  }}
                >
                  <ChevronRight
                    className={`cursor-pointer mr-4 duration-300 ${openedExercises.find((exerciseId) => exerciseId === exercise._id) ? " rotate-90" : null}`}
                  />
                  <div className="">
                    <img
                      src={exercise.image}
                      className="rounded-lg object-cover h-full w-40"
                      alt=""
                    />
                  </div>
                  <div className="ml-7 self-start ">
                    <p className="mb-4 font-bold text-2xl">{exercise.name}</p>
                    <p className="font-semibold text-lg">
                      {exercise.muscleGroups.join(", ")}
                    </p>
                  </div>
                </div>
                {openedExercises.includes(exercise._id) && (
                  <div className="bg-slate-900 rounded-b-lg px-10 py-5 w-full h-60 flex flex-col justify-between">
                    {/* Header */}
                    <div className="overflow-y-auto">
                      <div className="grid grid-cols-5 mb-2 text-sm text-zinc-400 place-items-center">
                        <span>Set</span>
                        <span>Reps</span>
                        <span>Weight</span>
                        <span>Check</span>
                        <span>Delete</span>
                      </div>

                      {sets.map((set, i) => (
                        <div
                          key={i}
                          className="grid grid-cols-5 pl-1 items-center mb-2 place-items-center"
                        >
                          <span className="text-sm w-4">{i + 1}</span>

                          <input
                            type="number"
                            className="w-12 h-6 px-1 rounded-full border focus:outline-0 border-zinc-600 text-zinc-300 text-center text-sm [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            value={Number(set.reps)}
                            onChange={(e) => {
                              const value = Number(e.target.value);

                              const updatedSets = selectedWorkout.exercises.map(
                                (ex) => {
                                  if (ex.exercise._id !== exercise._id)
                                    return ex;

                                  return {
                                    ...ex,
                                    sets: ex.sets.map((s, idx) =>
                                      idx === i ? { ...s, reps: value } : s,
                                    ),
                                  };
                                },
                              );

                              setSelectedWorkout({
                                ...selectedWorkout,
                                exercises: updatedSets,
                              });
                            }}
                            placeholder={set.reps ? set.reps.toString() : "0"}
                          />

                          <input
                            type="number"
                            className="w-12 h-6 px-1 rounded-full border focus:outline-0 border-zinc-600 text-zinc-300 text-center text-sm [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            value={Number(set.weight)}
                            onChange={(e) => {
                              const value = Number(e.target.value);

                              const updatedSets = selectedWorkout.exercises.map(
                                (ex) => {
                                  if (ex.exercise._id !== exercise._id)
                                    return ex;

                                  return {
                                    ...ex,
                                    sets: ex.sets.map((s, idx) =>
                                      idx === i ? { ...s, weight: value } : s,
                                    ),
                                  };
                                },
                              );

                              setSelectedWorkout({
                                ...selectedWorkout,
                                exercises: updatedSets,
                              });
                            }}
                            placeholder={
                              set.weight ? set.weight.toString() : "0"
                            }
                          />

                          <div
                            className={`flex justify-center border w-10 rounded-full cursor-pointer duration-300 ${
                              checkedSets.some(
                                (set) =>
                                  set.exerciseId === exercise._id &&
                                  set.workoutId === selectedWorkout._id &&
                                  set.setIndex === i,
                              ) && "bg-green-700"
                            }`}
                            onClick={(e) => {
                              const isChecked = checkedSets.some(
                                (set) =>
                                  set.exerciseId === exercise._id &&
                                  set.workoutId === selectedWorkout._id &&
                                  set.setIndex === i,
                              );

                              if (!isChecked) {
                                setCheckedSets([
                                  ...checkedSets,
                                  {
                                    workoutId: selectedWorkout._id,
                                    exerciseId: exercise._id,
                                    setIndex: i,
                                  },
                                ]);

                                confetti({
                                  particleCount: 30,
                                  spread: 360,
                                  startVelocity: 5,
                                  origin: {
                                    x: e.clientX / window.innerWidth,
                                    y: e.clientY / window.innerHeight,
                                  },
                                });

                                checkSet(
                                  selectedWorkout._id,
                                  exercise._id,
                                  i,
                                  set.reps,
                                  set.weight,
                                );
                              } else {
                                setCheckedSets(
                                  checkedSets.filter(
                                    (set) =>
                                      !(
                                        set.exerciseId === exercise._id &&
                                        set.workoutId === selectedWorkout._id &&
                                        set.setIndex === i
                                      ),
                                  ),
                                );
                              }
                            }}
                          >
                            <Check className="cursor-pointer" size={18} />
                          </div>
                          <div
                            className="cursor-pointer"
                            onClick={() =>
                              removeSet(selectedWorkout._id, exercise._id, i)
                            }
                          >
                            <Trash2 size={20} />
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => addSet(selectedWorkout._id, exercise._id)}
                      className="w-full bg-white font-bold text-black rounded-lg py-2 cursor-pointer"
                    >
                      Add Set
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
          <button
            className="bg-white max-md:w-full text-black z-20 w-[74%] py-2 rounded-lg font-bold cursor-pointer fixed bottom-5 right-1 max-md:relative max-md:mt-10"
            onClick={() => setExercisesModal(true)}
          >
            Add Exercises
          </button>
        </div>
      </div>
      {exercisesModal && (
        <ExercisesModal
          workoutId={selectedWorkout?._id ?? ""}
          setExercisesModal={setExercisesModal}
        />
      )}
    </>
  );
};
export default AuthScreen;
