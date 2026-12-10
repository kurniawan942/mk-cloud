const express = require("express");
const router = express.Router();

const {
  getServers,
  getServerById,
  createServer,
  updateServer,
  deleteServer,
} = require("../controllers/serverController");

router.get("/", getServers);
router.get("/:id", getServerById);
router.post("/", createServer);
router.put("/:id", updateServer);
router.delete("/:id", deleteServer);

module.exports = router;
