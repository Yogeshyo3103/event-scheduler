import express from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import { joinEvent, leaveEvent } from "../controllers/rsvpController.js";

const router = express.Router();

router.post("/:id/join", authenticate, joinEvent);
router.post("/:id/leave", authenticate, leaveEvent);

export default router;
