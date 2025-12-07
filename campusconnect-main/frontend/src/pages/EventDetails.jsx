import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axiosConfig";
import { getUser } from "../utils/auth";

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [message, setMessage] = useState("");
  const user = getUser();

  useEffect(() => {
    API.get(`/events/${id}`)
      .then((res) => setEvent(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleRegister = async () => {
    try {
      const res = await API.post(`/events/${id}/register`);
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed");
    }
  };

  if (!event) {
    return (
      <div className="card">
        <p>Loading event details...</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="page-title">{event.title}</h2>
      <p className="page-subtitle">
        Event details and registration information.
      </p>

      <div className="event-details-layout" style={{ marginTop: "14px" }}>
        <div>
          <div className="event-section">
            <div className="event-section-label">Description</div>
            <div className="event-section-value">
              {event.description || "No description provided."}
            </div>
          </div>

          <div className="event-section" style={{ marginTop: "10px" }}>
            <div className="event-section-label">Category</div>
            <div className="event-section-value">
              {event.category || "General"}
            </div>
          </div>
        </div>

        <div>
          <div className="event-section">
            <div className="event-section-label">Date & Time</div>
            <div className="event-section-value">
              {new Date(event.date).toLocaleString()}
            </div>
          </div>

          {event.venue && (
            <div className="event-section">
              <div className="event-section-label">Venue</div>
              <div className="event-section-value">{event.venue}</div>
            </div>
          )}

          <div className="event-section" style={{ marginTop: "12px" }}>
            {user ? (
              <>
                <button
                  className="btn btn-primary"
                  onClick={handleRegister}
                  style={{ width: "100%" }}
                >
                  Register for this Event
                </button>
                {message && (
                  <p
                    style={{
                      marginTop: "8px",
                      fontSize: "13px",
                      color: "#059669",
                    }}
                  >
                    {message}
                  </p>
                )}
              </>
            ) : (
              <p style={{ fontSize: "13px", color: "#6b7280" }}>
                Please login to register for this event.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
