const mongoose = require("mongoose");
const Task = require("../models/taskModel");

const allowedStatuses = ["Pending", "In Progress", "Completed"];
const allowedPriorities = ["Low", "Medium", "High"];

function validateTaskFields(body, isUpdate = false) {
  const errors = [];

  if (!isUpdate && (!body.title || !String(body.title).trim())) {
    errors.push("Task title is required");
  }
  if (body.status && !allowedStatuses.includes(body.status)) {
    errors.push("Status must be Pending, In Progress or Completed");
  }
  if (body.priority && !allowedPriorities.includes(body.priority)) {
    errors.push("Priority must be Low, Medium or High");
  }
  if (body.dueDate && Number.isNaN(Date.parse(body.dueDate))) {
    errors.push("Due date must be a valid date");
  }

  return errors;
}

exports.createTask = async (req, res, next) => {
  try {
    const errors = validateTaskFields(req.body);
    if (errors.length) {
      return res.status(400).json({ success: false, message: errors.join(", ") });
    }

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      status: req.body.status,
      priority: req.body.priority,
      dueDate: req.body.dueDate || null
    });

    res.status(201).json({ success: true, message: "Task created successfully", data: task });
  } catch (error) {
    next(error);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const { status, priority, search, sort } = req.query;
    const filter = {};

    if (status) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: "Invalid status filter" });
      }
      filter.status = status;
    }

    if (priority) {
      if (!allowedPriorities.includes(priority)) {
        return res.status(400).json({ success: false, message: "Invalid priority filter" });
      }
      filter.priority = priority;
    }

    if (search) filter.title = { $regex: search, $options: "i" };

    let query = Task.find(filter);
    if (sort === "latest") query = query.sort({ createdAt: -1 });
    else if (sort === "oldest") query = query.sort({ createdAt: 1 });
    else if (sort === "dueDate") query = query.sort({ dueDate: 1 });
    else if (sort) return res.status(400).json({ success: false, message: "Sort must be latest, oldest or dueDate" });

    const tasks = await query;
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    next(error);
  }
};

exports.getTaskById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    }
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    }
    const errors = validateTaskFields(req.body, true);
    if (errors.length) {
      return res.status(400).json({ success: false, message: errors.join(", ") });
    }

    const allowedFields = ["title", "description", "status", "priority", "dueDate"];
    const updates = {};
    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    });

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.status(200).json({ success: true, message: "Task updated successfully", data: task });
  } catch (error) {
    next(error);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID" });
    }
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    res.status(200).json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
};

exports.getTaskStats = async (req, res, next) => {
  try {
    const [total, pending, inProgress, completed] = await Promise.all([
      Task.countDocuments(),
      Task.countDocuments({ status: "Pending" }),
      Task.countDocuments({ status: "In Progress" }),
      Task.countDocuments({ status: "Completed" })
    ]);

    res.status(200).json({
      success: true,
      data: { total, pending, inProgress, completed }
    });
  } catch (error) {
    next(error);
  }
};
