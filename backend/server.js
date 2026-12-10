import express from "express";
import studentsRoutes from "./src/routes/studentRoutes.js"
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { ensureDatabase, testConnection } from "./src/config/db.js";
import { initDb } from "./src/config/initDb.js";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/authRoutes.js"
import { protect } from "./src/middleware/authMiddleware.js";

const app = express();

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:5173");
  res.header("Access-Control-Allow-Credentials", "true");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

const PORT = 8000;

app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.get("/", (req, res) => {
  res.send("Backend says hello to you!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "class",
    version: "v1.2.1",
  });
});

app.use("/api/students",protect, studentsRoutes);
app.use("/api/auth", authRoutes);

app.use(notFound);
app.use(errorHandler);

// app.listen(PORT, () => {
//   console.log(`Server is runnin on ${PORT}`);
// });
async function start() {
  try{
    await initDb();
    app.listen(PORT, ()=>{
      console.log(`Server started at ${PORT}`)
    });
  }catch(error){
    console.error("Could not start the server: ", error.message);
    process.exit();
  }
}
start()
