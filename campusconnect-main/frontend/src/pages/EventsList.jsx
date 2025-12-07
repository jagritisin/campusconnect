import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axiosConfig";

export default function EventsList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    API.get("/events")
      .then((res) => setEvents(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2 className="page-title">Upcoming Events</h2>
      <p className="page-subtitle">
        Discover what&apos;s happening on campus – technical, cultural, and more.
      </p>

      {events.length === 0 && (
        <div className="card" style={{ marginTop: "14px" }}>
          <p style={{ fontSize: "14px", color: "#6b7280" }}>
            No events available yet. If you are an admin, start by creating a new event.
          </p>
        </div>
      )}

      {events.length > 0 && (
        <div className="events-grid">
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

              <div style={{ marginTop: "10px" }}>
                <Link
                  to={`/events/${event._id}`}
                  className="btn btn-outline"
                  style={{ fontSize: "13px", padding: "6px 10px" }}
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
