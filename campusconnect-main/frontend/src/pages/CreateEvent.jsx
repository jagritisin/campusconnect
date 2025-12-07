import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axiosConfig";
import { getUser } from "../utils/auth";

export default function CreateEvent() {
  const user = getUser();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [msg, setMsg] = useState("");

  if (!user || (user.role !== "admin" && user.role !== "Admin")) {
    return (
      <div className="card">
        <p style={{ fontSize: "14px", color: "#6b7280" }}>
          Only admin users can create events. Please login as admin.
        </p>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      await API.post("/events", {
        title,
        date,
        venue,
        category,
        description,
      });
      setMsg("Event created successfully");
      navigate("/");
    } catch (err) {
      setMsg(err.response?.data?.message || "Failed to create event");
    }
  };

  return (
    <div className="card">
      <h2 className="page-title">Create New Event</h2>
      <p className="page-subtitle">
        Add a new campus event with date, venue and description.
      </p>

      {msg && (
        <p style={{ marginTop: "8px", fontSize: "13px", color: "#047857" }}>
          {msg}
        </p>
      )}

      <form onSubmit={handleSubmit} style={{ marginTop: "14px" }}>
        <div className="form-group">
          <label className="form-label">Title</label>
          <input
            className="form-input"
            value={title}
            required
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Event title (e.g., Hackathon 2025)"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Date & Time</label>
          <input
            type="datetime-local"
            className="form-input"
            value={date}
            required
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Venue</label>
          <input
            className="form-input"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            placeholder="Seminar Hall, Auditorium, etc."
          />
        </div>

        <div className="form-group">
          <label className="form-label">Category</label>
          <input
            className="form-input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Technical, Cultural, Sports..."
          />
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            className="form-textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the theme, agenda, and who can participate."
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Create Event
        </button>
      </form>
    </div>
  );
}
