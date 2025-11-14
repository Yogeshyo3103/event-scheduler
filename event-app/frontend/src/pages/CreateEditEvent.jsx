import React, { useState } from "react";
import { createEvent } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function CreateEditEvent() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [event_date, setDate] = useState("");
  const [event_time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [err, setErr] = useState(null);
  const nav = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    try {
      await createEvent({
        title,
        description,
        event_date,
        event_time,
        location,
      });
      nav("/");
    } catch (e) {
      setErr(e.response?.data?.message || "Create failed");
    }
  };

  return (
    <div>
      <h2>Create Event</h2>
      {err && <div className="error">{err}</div>}
      <form onSubmit={handle}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />
        <input
          type="date"
          value={event_date}
          onChange={(e) => setDate(e.target.value)}
        />
        <input
          type="time"
          value={event_time}
          onChange={(e) => setTime(e.target.value)}
        />
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
        />
        <button>Create</button>
      </form>
    </div>
  );
}
