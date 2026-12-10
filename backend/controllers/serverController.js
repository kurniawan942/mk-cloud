const prisma = require("../prisma");

// GET semua server
const getServers = async (req, res) => {
  try {
    const servers = await prisma.server.findMany({
      orderBy: { id: "desc" },
    });

    res.json(servers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET server berdasarkan ID
const getServerById = async (req, res) => {
  try {
    const server = await prisma.server.findUnique({
      where: { id: Number(req.params.id) },
    });

    if (!server) {
      return res.status(404).json({ message: "Server tidak ditemukan" });
    }

    res.json(server);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST tambah server
const createServer = async (req, res) => {
  try {
    const {
      name,
      provider,
      region,
      os,
      cpu,
      ram,
      storage,
      status,
    } = req.body;

    const server = await prisma.server.create({
      data: {
        name,
        provider,
        region,
        os,
        cpu: Number(cpu),
        ram: Number(ram),
        storage: Number(storage),
        status: status || "Running",
      },
    });

    res.status(201).json(server);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT update server
const updateServer = async (req, res) => {
  try {
    const {
      name,
      provider,
      region,
      os,
      cpu,
      ram,
      storage,
      status,
    } = req.body;

    const server = await prisma.server.update({
      where: { id: Number(req.params.id) },
      data: {
        name,
        provider,
        region,
        os,
        cpu: Number(cpu),
        ram: Number(ram),
        storage: Number(storage),
        status,
      },
    });

    res.json(server);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE server
const deleteServer = async (req, res) => {
  try {
    await prisma.server.delete({
      where: { id: Number(req.params.id) },
    });

    res.json({ message: "Server berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getServers,
  getServerById,
  createServer,
  updateServer,
  deleteServer,
};
