import express from "express";
import {
  createTask,
  deleteTask,
  getAllTasks,
  updateTask,
} from "../controllers/tasksControllers.js";

const router = express.Router();

router.get("/", getAllTasks);

router.post("/", createTask);

// ✅ SỬA Ở ĐÂY: PHẢI CÓ :id
router.put("/:id", updateTask);

router.delete("/:id", deleteTask);

export default router;
