import { Link, useLocation } from "react-router-dom";
import { getUser, logout } from "../utils/auth";

export default function Navbar() {
  const user = getUser();
  const location = useLocation();

  const isAdmin =
    user && (user.role === "admin" || user.role === "Admin");

  const navLinkStyle = (path) => ({
    color: location.pathname === path ? "#fff" : "#eaeaea",
    textDecoration: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    background:
      location.pathname === path
        ? "rgba(255,255,255,0.25)"
        : "transparent",
    transition: "0.3s",
    fontWeight: "500",
  });

  return (
    <nav
      style={{
        width: "100%",
        padding: "12px 25px",
        background: "linear-gradient(90deg, #4b6cb7, #182848)",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0px 3px 8px rgba(0,0,0,0.2)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Branding */}
      <div>
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "22px",
            fontWeight: "700",
            letterSpacing: "1px",
          }}
        >
          CampusConnect
        </Link>
      </div>

      {/* Navigation Links */}
      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        <Link to="/" style={navLinkStyle("/")}>Events</Link>

        {isAdmin && (
          <Link to="/create-event" style={navLinkStyle("/create-event")}>
            ➕ Create Event
          </Link>
        )}

        {user && (
          <Link to="/my-events" style={navLinkStyle("/my-events")}>
            📅 My Events
          </Link>
        )}

        {!user && (
          <>
            <Link to="/login" style={navLinkStyle("/login")}>
              Login
            </Link>
            <Link to="/signup" style={navLinkStyle("/signup")}>
              Signup
            </Link>
          </>
        )}

        {/* Logged-in user */}
        {user && (
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span
              style={{
                fontSize: "14px",
                background: "rgba(255,255,255,0.2)",
                padding: "6px 10px",
                borderRadius: "6px",
              }}
            >
              Hi, {user.name} ({user.role})
            </span>

            <button
              onClick={logout}
              style={{
                padding: "6px 12px",
                borderRadius: "6px",
                border: "none",
                background: "#ff4d4d",
                color: "white",
                fontWeight: "600",
                cursor: "pointer",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.background = "#e60000")}
              onMouseOut={(e) => (e.target.style.background = "#ff4d4d")}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
