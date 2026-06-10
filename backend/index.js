import express from "express";
import { config } from "dotenv";
import authRoutes from "./routes/auth.route.js";
import exerciseRoutes from "./routes/exercise.route.js";
import workoutRoutes from "./routes/workout.route.js";
import { connectToDB } from "./utils/connectToDB.js";
import cookieParser from "cookie-parser";
import cors from "cors";

config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/exercise", exerciseRoutes);
app.use("/api/workout", workoutRoutes);

app.listen(PORT, () => {
  console.log("listening to port:", PORT);
  connectToDB();
});
