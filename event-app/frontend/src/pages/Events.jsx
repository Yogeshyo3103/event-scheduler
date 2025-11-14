import React, { useEffect, useState } from "react";
import { getEvents } from "../api/api";
import EventCard from "../components/EventCard";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getEvents();
        setEvents(res.data);
      } catch (e) {
        setErr("Could not load events");
      }
    };
    load();
  }, []);

  return (
    <div>
      <h2>All Events</h2>
      {err && <div className="error">{err}</div>}
      <div className="events-grid">
        {events.map((ev) => (
          <EventCard key={ev.id} ev={ev} />
        ))}
      </div>
    </div>
  );
}
