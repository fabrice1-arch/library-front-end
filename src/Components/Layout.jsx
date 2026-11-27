import { NavLink, Outlet } from "react-router";

function Layout() {
  const navStyle = {
    backgroundColor: "#2c3e50",
    padding: "14px 32px",
    display: "flex",
    alignItems: "center",
    gap: "24px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
  };

  const brandStyle = {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: "18px",
    textDecoration: "none",
    marginRight: "auto",
  };

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#2dd4bf" : "#a0b4b2",
    textDecoration: "none",
    fontWeight: isActive ? "700" : "500",
    fontSize: "15px",
    padding: "6px 14px",
    borderRadius: "8px",
    backgroundColor: isActive ? "rgba(45,212,191,0.12)" : "transparent",
    border: isActive ? "1px solid rgba(45,212,191,0.3)" : "1px solid transparent",
    transition: "all 0.2s",
  });

  const pageWrapStyle = {
    minHeight: "100vh",
    backgroundColor: "#f4f6f8",
  };

  const contentStyle = {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "32px 20px",
  };

  return (
    <div style={pageWrapStyle}>
      {/* ── Navigation Bar ── */}
      <nav style={navStyle}>
        <NavLink to="/" style={brandStyle}>
          🏥 Clinic Management
        </NavLink>
        <NavLink to="/" end style={linkStyle}>
          🏠 Home
        </NavLink>
        <NavLink to="/offices" style={linkStyle}>
          🏢 Offices
        </NavLink>
        <NavLink to="/doctors" style={linkStyle}>
          🩺 Doctors
        </NavLink>
      </nav>

      {/* ── Page content goes here ── */}
      <div style={contentStyle}>
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;
