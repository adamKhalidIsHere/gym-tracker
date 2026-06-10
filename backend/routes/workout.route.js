import express from "express";
import {
  addSet,
  addToWorkout,
  checkSet,
  createWorkout,
  finishWorkout,
  getWorkouts,
  removeSet,
} from "../controllers/workout.controller.js";
import { protectRoute } from "../middlewares/protectRoute.js";

const router = express.Router();
router.get("/", protectRoute, getWorkouts);
router.post("/create", protectRoute, createWorkout);
router.post("/add-to-workout/:workoutId", protectRoute, addToWorkout);
router.post("/add-set/:workoutId", protectRoute, addSet);
router.post("/check-set/:workoutId", protectRoute, checkSet);
router.post("/finish-workout/:workoutId", protectRoute, finishWorkout);
router.delete("/remove-set/:workoutId", protectRoute, removeSet);

export default router;
