import pool from "../config/db.js";

export const joinEvent = async (req, res) => {
  try {
    const userId = req.user.id;
    const eventId = parseInt(req.params.id, 10);

    // insert — UNIQUE constraint prevents duplicates
    await pool.execute(
      "INSERT INTO attendees (user_id, event_id) VALUES (?, ?)",
      [userId, eventId]
    );
    return res.json({ message: "Joined event" });
  } catch (err) {
    console.error("joinEvent error", err);
    // duplicate entry or foreign key error
    return res.status(400).json({ message: "Already joined or invalid event" });
  }
};

export const leaveEvent = async (req, res) => {
  try {
    const userId = req.user.id;
    const eventId = parseInt(req.params.id, 10);

    await pool.execute(
      "DELETE FROM attendees WHERE user_id = ? AND event_id = ?",
      [userId, eventId]
    );
    return res.json({ message: "Left event" });
  } catch (err) {
    console.error("leaveEvent error", err);
    return res.status(400).json({ message: "Unable to leave event" });
  }
};
