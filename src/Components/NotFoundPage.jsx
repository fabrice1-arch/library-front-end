import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "80px 20px",
        color: "#2c3e50",
      }}
    >
      <div style={{ fontSize: "5rem" }}>🔍</div>
      <h1 style={{ fontSize: "3rem", margin: "16px 0 8px" }}>404</h1>
      <h2 style={{ color: "#555", fontWeight: "400", marginBottom: "24px" }}>
        Page Not Found
      </h2>
      <p style={{ color: "#888", marginBottom: "32px" }}>
        The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        style={{
          backgroundColor: "#2c3e50",
          color: "#fff",
          padding: "12px 28px",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "600",
        }}
      >
        ← Go Home
      </Link>
    </div>
  );
}

export default NotFoundPage;
