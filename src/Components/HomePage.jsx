import { Link } from "react-router";

function HomePage() {
  const heroStyle = {
    textAlign: "center",
    padding: "60px 20px 40px",
  };

  const titleStyle = {
    fontSize: "2.2rem",
    color: "#2c3e50",
    marginBottom: "12px",
  };

  const subtitleStyle = {
    color: "#666",
    fontSize: "16px",
    marginBottom: "40px",
  };

  const cardsStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    maxWidth: "700px",
    margin: "0 auto",
  };

  const cardStyle = {
    backgroundColor: "#fff",
    border: "1px solid #e0e0e0",
    borderRadius: "14px",
    padding: "30px 24px",
    textDecoration: "none",
    color: "#2c3e50",
    boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
    transition: "transform 0.15s, box-shadow 0.15s",
    display: "block",
    textAlign: "center",
  };

  const emojiStyle = {
    fontSize: "2.8rem",
    marginBottom: "12px",
    display: "block",
  };

  const cardTitleStyle = {
    fontWeight: "700",
    fontSize: "17px",
    marginBottom: "6px",
  };

  const cardDescStyle = {
    color: "#888",
    fontSize: "14px",
  };

  return (
    <div style={heroStyle}>
      <h1 style={titleStyle}>🏥 Welcome to Clinic Management System</h1>
      <p style={subtitleStyle}>
        Manage offices, doctors, and patients from one place.
      </p>

      <div style={cardsStyle}>
        <Link to="/offices" style={cardStyle}>
          <span style={emojiStyle}>🏢</span>
          <div style={cardTitleStyle}>Manage Offices</div>
          <div style={cardDescStyle}>View, add, edit and delete offices</div>
        </Link>

        <Link to="/doctors" style={cardStyle}>
          <span style={emojiStyle}>🩺</span>
          <div style={cardTitleStyle}>Manage Doctors</div>
          <div style={cardDescStyle}>View and manage doctor records</div>
        </Link>
      </div>
    </div>
  );
}

export default HomePage;
