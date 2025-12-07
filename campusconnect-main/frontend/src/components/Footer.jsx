import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      style={{
        marginTop: "30px",
        padding: "16px 0 10px",
        background: "#0f172a",
        color: "#9ca3af",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "2fr 1.3fr 1.3fr",
          gap: "18px",
          fontSize: "12px",
        }}
      >
        <div>
          <div style={{ fontWeight: 700, color: "#e5e7eb", marginBottom: "6px" }}>
            CampusConnect
          </div>
          <p>
            A mini-project developed as part of B.Tech (CSE) at RR Institute of
            Modern Technology, Lucknow.
          </p>
          <p style={{ marginTop: "4px" }}>
            <b>Student:</b> Jagriti (Roll No: 2203610100080)
          </p>
           <p style={{ marginTop: "4px" }}>
            <b>Email Id:</b>Jagriti318@gmail.com
            </p>
        </div>

        <div>
          <div style={{ fontWeight: 600, color: "#e5e7eb", marginBottom: "6px" }}>
            Quick Links
          </div>
          <p>
            <Link to="/" style={{ color: "#9ca3af", textDecoration: "none" }}>
              Home
            </Link>
          </p>
          <p>
            <Link
              to="/events"
              style={{ color: "#9ca3af", textDecoration: "none" }}
            >
              Events
            </Link>
          </p>
          <p>
            <Link
              to="/login"
              style={{ color: "#9ca3af", textDecoration: "none" }}
            >
              Login
            </Link>
          </p>
          <p>
            <Link
              to="/signup"
              style={{ color: "#9ca3af", textDecoration: "none" }}
            >
              Signup
            </Link>
          </p>
        </div>

        <div>
          <div style={{ fontWeight: 600, color: "#e5e7eb", marginBottom: "6px" }}>
            Institute Info
          </div>
          <p>RR Institute of Modern Technology</p>
          <p>NH-24, Sitapur Road, Bakshi Ka Talab</p>
          <p>Lucknow – 226201, UP, India</p>
          <p style={{ marginTop: "4px" }}>
            <b>Website:</b> rrimt.ac.in
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: "10px",
          borderTop: "1px solid #1f2937",
          paddingTop: "6px",
          textAlign: "center",
          fontSize: "11px",
        }}
      >
        © {new Date().getFullYear()} CampusConnect | Jagriti
      </div>
    </footer>
  );
}
