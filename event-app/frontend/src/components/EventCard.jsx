import React from "react";
import { Link } from "react-router-dom";

export default function EventCard({ ev }) {
  return (
    <div className="event-card">
      <h3>{ev.title}</h3>
      <p>{ev.description}</p>
      <p>
        {ev.event_date} {ev.event_time}
      </p>
      <p>
        By: {ev.creator_name} — {ev.attendee_count} attending
      </p>
      <Link to={`/events/${ev.id}`}>Details</Link>
    </div>
  );
}
