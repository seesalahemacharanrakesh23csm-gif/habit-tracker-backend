import express from "express";
import Habit from "../models/habitModel.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Get all habits for logged-in user
router.get("/", auth, async (req, res) => {
  const habits = await Habit.find({ user: req.user._id });
  res.json(habits);
});

// Add new habit
router.post("/", auth, async (req, res) => {
  const { title, description } = req.body;
  const habit = await Habit.create({ user: req.user._id, title, description });
  res.status(201).json(habit);
});

// Toggle completed
router.patch("/:id/toggle", auth, async (req, res) => {
  const habit = await Habit.findOne({ _id: req.params.id, user: req.user._id });
  if (!habit) return res.status(404).json({ message: "Habit not found" });
  habit.completed = !habit.completed;
  await habit.save();
  res.json(habit);
});

export default router;





