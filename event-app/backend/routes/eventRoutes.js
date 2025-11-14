import express from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import {
  listEvents,
  createEvent,
  getEvent,
  updateEvent,
  deleteEvent,
} from "../controllers/eventController.js";

const router = express.Router();

router.get("/", listEvents);
router.post("/", authenticate, createEvent);
router.get("/:id", authenticate, getEvent); // you may make this public by removing authenticate if desired
router.put("/:id", authenticate, updateEvent);
router.delete("/:id", authenticate, deleteEvent);

export default router;
