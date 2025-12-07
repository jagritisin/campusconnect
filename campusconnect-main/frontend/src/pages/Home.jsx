import { Link } from "react-router-dom";
import { getUser } from "../utils/auth"; // if you have this, else we will handle

export default function Home() {
  const user = getUser ? getUser() : null;

  return (
    <div>
      {/* Hero Section */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.6fr) minmax(0, 1.2fr)",
          gap: "24px",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "32px",
              fontWeight: 800,
              marginBottom: "10px",
              color: "#111827",
            }}
          >
            Welcome to <span style={{ color: "#4f46e5" }}>CampusConnect</span>
          </h1>
          <p style={{ fontSize: "14px", color: "#4b5563", marginBottom: "18px" }}>
            A centralized event management portal for your campus. Explore upcoming
            workshops, tech fests, cultural programs and easily register online.
          </p>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <Link to="/events">
              <button className="btn btn-primary">View Events</button>
            </Link>

            {!user && (
              <>
                <Link to="/login">
                  <button className="btn btn-outline">Login</button>
                </Link>
                <Link to="/signup">
                  <button className="btn btn-outline">Signup</button>
                </Link>
              </>
            )}

            {user && (
              <Link to="/my-events">
                <button className="btn btn-outline">My Registered Events</button>
              </Link>
            )}
          </div>

          <p
            style={{
              marginTop: "14px",
              fontSize: "12px",
              color: "#6b7280",
            }}
          >
            
          </p>
        </div>

        {/* Right Side Illustration / Card */}
        <div className="card">
          <h3
            style={{
              fontSize: "18px",
              fontWeight: 700,
              marginBottom: "6px",
              color: "#111827",
            }}
          >
            Why CampusConnect?
          </h3>
          <ul
            style={{
              paddingLeft: "18px",
              fontSize: "13px",
              color: "#4b5563",
              lineHeight: 1.5,
            }}
          >
            <li>Centralized platform for all college events.</li>
            <li>Students can explore and register in one place.</li>
            <li>Admins can easily create & manage events.</li>
            <li>Digital records instead of paper-based lists.</li>
          </ul>

          <div
            style={{
              marginTop: "10px",
              padding: "10px",
              borderRadius: "10px",
              background:
                "linear-gradient(135deg, rgba(79,70,229,0.08), rgba(59,130,246,0.06))",
              fontSize: "12px",
              color: "#1f2937",
            }}
          >
            <b>Note:</b> “This homepage explains the purpose, modules,
            and technologies of our mini-project in a user-friendly way.”
          </div>
        </div>
      </section>

      {/* Feature / Documentation-style cards */}
      <section>
        <h2 className="page-title">How the System Works</h2>
        <p className="page-subtitle">
          A quick documentation-style overview of key modules in CampusConnect.
        </p>

        <div className="events-grid" style={{ marginTop: "14px" }}>
          {/* Student Card */}
          <div className="event-card">
            <div className="event-title">For Students 👨‍🎓</div>
            <p className="event-meta">
              • Browse all upcoming events in one place. <br />
              • View details like date, venue, category and description. <br />
              • Register with a single click and track your registered events.
            </p>
            <span className="event-tag">Student Module</span>
          </div>

          {/* Admin Card */}
          <div className="event-card">
            <div className="event-title">For Admins 🧑‍💼</div>
            <p className="event-meta">
              • Secure login as Admin. <br />
              • Create, update and delete events. <br />
              • Maintain proper records for future reference.
            </p>
            <span className="event-tag">Admin Module</span>
          </div>

          {/* Tech Card */}
          <div className="event-card">
            <div className="event-title">Upcoming Notifications 🎉 💻</div>
            <p className="event-meta">
              • <b>News</b> -New event alerts in real-time. <br />
              • <b> Reminders</b>-Get notified about trending events on campus. <br />
              • <b>Deadlines</b> -Quick reminders for registrations and deadlines.
            </p>
            <span className="event-tag">MERN Stack</span>
          </div>
        </div>
      </section>
    </div>
  );
}
