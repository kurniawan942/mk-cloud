
const prisma = require("../prisma");

// GET semua task
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { id: "asc" }
    });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET task berdasarkan ID
exports.getTaskById = async (req, res) => {
  try {
    const task = await prisma.task.findUnique({
      where: { id: Number(req.params.id) }
    });

    if (!task) {
      return res.status(404).json({ message: "Task tidak ditemukan" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST membuat task
exports.createTask = async (req, res) => {
  try {
    const { title, description, completed } = req.body;

    const task = await prisma.task.create({
      data: { title, description, completed }
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT memperbarui task
exports.updateTask = async (req, res) => {
  try {
    const task = await prisma.task.update({
      where: { id: Number(req.params.id) },
      data: req.body
    });

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE menghapus task
exports.deleteTask = async (req, res) => {
  try {
    const task = await prisma.task.delete({
      where: { id: Number(req.params.id) }
    });

    res.json({ message: "Task berhasil dihapus", data: task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

