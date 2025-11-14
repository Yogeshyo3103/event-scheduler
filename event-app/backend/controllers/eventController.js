import pool from "../config/db.js";

export const listEvents = async (req, res) => {
  try {
    const q = `
      SELECT e.id, e.title, e.description, e.event_date, e.event_time, e.location, e.creator_id,
             u.name AS creator_name,
             (SELECT COUNT(*) FROM attendees a WHERE a.event_id = e.id) AS attendee_count
      FROM events e
      JOIN users u ON u.id = e.creator_id
      ORDER BY e.event_date, e.event_time;
    `;
    const [rows] = await pool.execute(q);
    return res.json(rows);
  } catch (err) {
    console.error("listEvents error", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const createEvent = async (req, res) => {
  try {
    const { title, description, event_date, event_time, location } = req.body;
    if (!title || !event_date)
      return res.status(400).json({ message: "Missing fields" });

    const [result] = await pool.execute(
      `INSERT INTO events (creator_id, title, description, event_date, event_time, location)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        req.user.id,
        title,
        description || null,
        event_date,
        event_time || null,
        location || null,
      ]
    );

    const [rows] = await pool.execute("SELECT * FROM events WHERE id = ?", [
      result.insertId,
    ]);
    return res.status(201).json(rows[0]);
  } catch (err) {
    console.error("createEvent error", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getEvent = async (req, res) => {
  try {
    const eventId = parseInt(req.params.id, 10);
    const [eRows] = await pool.execute(
      `SELECT e.*, u.name AS creator_name FROM events e JOIN users u ON u.id = e.creator_id WHERE e.id = ?`,
      [eventId]
    );
    if (!eRows.length)
      return res.status(404).json({ message: "Event not found" });

    const [attRows] = await pool.execute(
      `SELECT u.id, u.name FROM attendees a JOIN users u ON u.id = a.user_id WHERE a.event_id = ?`,
      [eventId]
    );

    const joined = req.user ? attRows.some((a) => a.id === req.user.id) : false;

    return res.json({ event: eRows[0], attendees: attRows, joined });
  } catch (err) {
    console.error("getEvent error", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const updateEvent = async (req, res) => {
  try {
    const eventId = parseInt(req.params.id, 10);
    const { title, description, event_date, event_time, location } = req.body;

    const [eRows] = await pool.execute("SELECT * FROM events WHERE id = ?", [
      eventId,
    ]);
    if (!eRows.length)
      return res.status(404).json({ message: "Event not found" });
    const event = eRows[0];
    if (event.creator_id !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    const [resu] = await pool.execute(
      `UPDATE events SET title = ?, description = ?, event_date = ?, event_time = ?, location = ?, updated_at = NOW() WHERE id = ?`,
      [
        title || event.title,
        description || event.description,
        event_date || event.event_date,
        event_time || event.event_time,
        location || event.location,
        eventId,
      ]
    );

    const [updatedRows] = await pool.execute(
      "SELECT * FROM events WHERE id = ?",
      [eventId]
    );
    return res.json(updatedRows[0]);
  } catch (err) {
    console.error("updateEvent error", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const eventId = parseInt(req.params.id, 10);
    const [eRows] = await pool.execute("SELECT * FROM events WHERE id = ?", [
      eventId,
    ]);
    if (!eRows.length)
      return res.status(404).json({ message: "Event not found" });
    const event = eRows[0];
    if (event.creator_id !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    await pool.execute("DELETE FROM events WHERE id = ?", [eventId]);
    return res.json({ message: "Event deleted" });
  } catch (err) {
    console.error("deleteEvent error", err);
    return res.status(500).json({ message: "Server error" });
  }
};
