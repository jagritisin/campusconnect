import express from "express";
import Event from "../models/Event.js";
import { protect, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/events  - all events
router.get("/", async (req, res) => {
  const events = await Event.find().sort({ date: 1 });
  res.json(events);
});

// GET /api/events/:id  - single event
router.get("/:id", async (req, res) => {
  const event = await Event.findById(req.params.id).populate(
    "registeredStudents",
    "name email"
  );
  if (!event) return res.status(404).json({ message: "Event not found" });
  res.json(event);
});

// POST /api/events  - create event (admin)
router.post("/", protect, isAdmin, async (req, res) => {
  const { title, description, date, venue, category } = req.body;

  const event = await Event.create({
    title,
    description,
    date,
    venue,
    category,
    createdBy: req.user._id,
  });

  res.status(201).json(event);
});

// PUT /api/events/:id  - update (admin)
router.put("/:id", protect, isAdmin, async (req, res) => {
  const updated = await Event.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

// DELETE /api/events/:id  - delete (admin)
router.delete("/:id", protect, isAdmin, async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ message: "Event deleted" });
});

// POST /api/events/:id/register - student register
router.post("/:id/register", protect, async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  if (!event.registeredStudents.includes(req.user._id)) {
    event.registeredStudents.push(req.user._id);
    await event.save();
  }

  res.json({ message: "Registered successfully" });
});

// GET /api/events/me/registered - my events
router.get("/me/registered", protect, async (req, res) => {
  const events = await Event.find({ registeredStudents: req.user._id });
  res.json(events);
});

export default router;
