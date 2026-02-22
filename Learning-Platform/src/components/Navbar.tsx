import { Link } from "react-router-dom";

export default function Navbar() {
  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 40px",
    background: "linear-gradient(90deg, #2563eb, #1e40af)",
    color: "#fff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  };

  const logoStyle = {
    fontSize: "22px",
    fontWeight: "700",
    letterSpacing: "1px",
  };

  const ulStyle = {
    display: "flex",
    listStyle: "none",
    gap: "24px",
    margin: 0,
    padding: 0,
  };

  const linkStyle = {
    color: "#fff",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
    padding: "6px 12px",
    borderRadius: "6px",
    transition: "background 0.3s",
  };

  return (
    <nav style={navStyle}>
      <h1 style={logoStyle}>Learning Platform</h1>

      <ul style={ulStyle}>
        <li>
          <Link
            to="/"
            style={linkStyle}
            onMouseEnter={(e) => (e.target.style.background = "rgba(255,255,255,0.2)")}
            onMouseLeave={(e) => (e.target.style.background = "transparent")}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/courses"
            style={linkStyle}
            onMouseEnter={(e) => (e.target.style.background = "rgba(255,255,255,0.2)")}
            onMouseLeave={(e) => (e.target.style.background = "transparent")}
          >
            Courses
          </Link>
        </li>

        <li>
          <Link
            to="/dashboard"
            style={linkStyle}
            onMouseEnter={(e) => (e.target.style.background = "rgba(255,255,255,0.2)")}
            onMouseLeave={(e) => (e.target.style.background = "transparent")}
          >
            Dashboard
          </Link>
        </li>
      </ul>
    </nav>
  );
}
