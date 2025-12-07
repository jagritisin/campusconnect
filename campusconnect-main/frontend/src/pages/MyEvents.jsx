import { useEffect, useState } from "react";
import API from "../api/axiosConfig";
import { getUser } from "../utils/auth";

export default function MyEvents() {
  const [events, setEvents] = useState([]);
  const user = getUser();

  useEffect(() => {
    if (!user) return;
    API.get("/events/me/registered")
      .then((res) => setEvents(res.data))
      .catch((err) => console.error(err));
  }, [user]);

  if (!user) {
    return (
      <div className="card">
        <p style={{ fontSize: "14px", color: "#6b7280" }}>
          Please login to view your registered events.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="page-title">My Registered Events</h2>
      <p className="page-subtitle">
        All the events you&apos;ve registered for will appear here.
      </p>

      {events.length === 0 && (
        <div className="card" style={{ marginTop: "14px" }}>
          <p style={{ fontSize: "14px", color: "#6b7280" }}>
            You haven&apos;t registered for any events yet.
          </p>
        </div>
      )}

      {events.length > 0 && (
        <div className="events-grid" style={{ marginTop: "14px" }}>
          {events.map((event) => (
            <div key={event._id} className="event-card">
              <div className="event-title">{event.title}</div>
              <div className="event-meta">
                📅 {new Date(event.date).toLocaleString()}
              </div>
              {event.venue && (
                <div className="event-meta">📍 {event.venue}</div>
              )}
              {event.category && (
                <span className="event-tag">{event.category}</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
