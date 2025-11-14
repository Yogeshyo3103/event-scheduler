import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEvent, joinEvent, leaveEvent, deleteEvent } from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function EventDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const { user } = useAuth();
  const nav = useNavigate();
  const [err, setErr] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getEvent(id);
        setData(res.data);
      } catch (e) {
        setErr("Could not load event");
      }
    };
    load();
  }, [id]);

  const handleJoin = async () => {
    try {
      await joinEvent(id);
      const res = await getEvent(id);
      setData(res.data);
    } catch (e) {
      setErr(e.response?.data?.message || "Failed");
    }
  };

  const handleLeave = async () => {
    try {
      await leaveEvent(id);
      const res = await getEvent(id);
      setData(res.data);
    } catch (e) {
      setErr(e.response?.data?.message || "Failed");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteEvent(id);
      nav("/");
    } catch (e) {
      setErr("Delete failed");
    }
  };

  if (!data) return <div>Loading...</div>;

  const { event, attendees, joined } = data;

  return (
    <div>
      <h2>{event.title}</h2>
      <p>{event.description}</p>
      <p>
        {event.event_date} {event.event_time}
      </p>
      <p>Location: {event.location}</p>
      <p>By: {event.creator_name}</p>
      <p>Attendees: {attendees.length}</p>
      {err && <div className="error">{err}</div>}
      {joined ? (
        <button onClick={handleLeave}>Leave</button>
      ) : (
        <button onClick={handleJoin}>Join</button>
      )}
      {user && user.id === event.creator_id && (
        <button onClick={handleDelete}>Delete</button>
      )}
      <h3>Attendee list</h3>
      <ul>
        {attendees.map((a) => (
          <li key={a.id}>{a.name}</li>
        ))}
      </ul>
    </div>
  );
}
