const Task = require("../models/Task");

// POST /api/tasks - create a task
const createTask = async (req, res, next) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      res.status(400);
      throw new Error("Title is required");
    }

    const task = await Task.create({ title });
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks - get all tasks (newest first)
const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks/:id - get one task
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

// PUT /api/tasks/:id - update title and/or completed
const updateTask = async (req, res, next) => {
  try {
    const updates = {};
    if (req.body.title !== undefined) updates.title = req.body.title;
    if (req.body.completed !== undefined) updates.completed = req.body.completed;

    if (updates.title !== undefined && !String(updates.title).trim()) {
      res.status(400);
      throw new Error("Title cannot be empty");
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true, // return the updated document
      runValidators: true,
    });

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/tasks/:id - delete a task
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    res.status(200).json({ message: "Task deleted successfully", id: task._id });
  } catch (error) {
    next(error);
  }
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };
