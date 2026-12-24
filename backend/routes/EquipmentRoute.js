import express from "express";
import Equipment from "../models/Equipment.js";

const router = express.Router();
const notFound = { message: "Equipment not found" };

// no try/catch needed here, express 5 passes async errors to the error handler

//GET - Get all equipment

router.get("/", async (req, res) => {
  const items = await Equipment.find();
  res.json(items);
});

//POST - Add equipment
router.post("/", async (req, res) => {
  const item = await Equipment.create(req.body);
  res.status(201).json(item);
});

//PUT - Edit equipment
router.put("/:id", async (req, res) => {
  const item = await Equipment.findById(req.params.id);
  if (!item) return res.status(404).json(notFound);

  const oldStatus = item.status;
  item.set(req.body || {});
  await item.save();

  // other tabs only care about status changes
  if (item.status !== oldStatus) {
    req.app
      .get("io")
      .emit("statusChanged", { id: item._id, status: item.status });
  }

  res.json(item);
});

//DELETE - Delete equipment
router.delete("/:id", async (req, res) => {
  const item = await Equipment.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json(notFound);

  res.json({ message: "Equipment deleted" });
});

export default router;
