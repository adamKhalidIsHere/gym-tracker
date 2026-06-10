import express from "express";
import { protectRoute } from "../middlewares/protectRoute.js";
import { adminRoute } from "../middlewares/adminRoute.js";
import {
  createExercise,
  deleteExercise,
  editExercise,
  getExercises,
} from "../controllers/exercise.controller.js";
import { upload } from "../middlewares/upload.js";

const router = express.Router();

router.post(
  "/create",
  protectRoute,
  adminRoute,
  upload.single("image"),
  createExercise,
);
router.delete("/:exerciseId", protectRoute, adminRoute, deleteExercise);
router.put(
  "/:exerciseId",
  protectRoute,
  adminRoute,
  upload.single("image"),
  editExercise,
);
router.get("/", protectRoute, getExercises);

export default router;
