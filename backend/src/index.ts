import express from "express";
import cors from "cors";
import { sequelize } from "./config/db";
import quizRoutes from "./routes/quiz.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/quizzes", quizRoutes);

sequelize.sync().then(() => {
  app.listen(3001, () => console.log("Server running on port 3001"));
});