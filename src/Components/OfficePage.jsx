import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import axios from "axios";

// ── Change this to match YOUR backend port ──────────────────────────────────
const API_BASE = "http://localhost:8882";

function OfficePage() {
  const [offices, setOffices] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const location = useLocation();
  const [flashMessage, setFlashMessage] = useState(location.state?.message ?? "");
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllOffices();
  }, []);

  async function fetchAllOffices() {
    try {
      const response = await axios.get(`${API_BASE}/api/offices`);
      setOffices(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      alert("Error fetching offices: " + error);
    }
  }

  async function handleDelete(officeNumber) {
    const confirmed = window.confirm(
      `Are you sure you want to delete office #${officeNumber}?`
    );
    if (!confirmed) return;
    try {
      const response = await axios.delete(
        `${API_BASE}/api/offices/delete/${officeNumber}`
      );
      if (response.status === 200) {
        alert("Office deleted successfully!");
        fetchAllOffices();
      }
    } catch (error) {
      alert("Error: " + (error.response ? error.response.data : error));
    }
  }

  // Filter by name OR office number
  const filtered = offices.filter((office) => {
    const term = searchTerm.toLowerCase();
    return (
      (office.name && office.name.toLowerCase().includes(term)) ||
      (office.officeNumber &&
        String(office.officeNumber).toLowerCase().includes(term))
    );
  });

  return (
    <div>
      {/* ── Page header ── */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <h2 style={{ color: "#2c3e50", margin: 0, fontSize: "1.6rem" }}>
          🏢 All Available Offices
        </h2>
        <Link
          to="/offices/new"
          style={{
            backgroundColor: "#2c3e50",
            color: "#fff",
            padding: "10px 20px",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "14px",
          }}
        >
          + New Office
        </Link>
      </div>

      {flashMessage && (
        <div
          style={{
            backgroundColor: "#dcf3e3",
            color: "#15803d",
            border: "1px solid #86efac",
            padding: "10px 14px",
            borderRadius: "8px",
            marginBottom: "16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>{flashMessage}</span>
          <button
            onClick={() => setFlashMessage("")}
            style={{ background: "none", border: "none", cursor: "pointer", color: "#15803d", fontWeight: "bold" }}
          >
            ✕
          </button>
        </div>
      )}

      {/* ── Search bar ── */}
      <div
        style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}
      >
        <span style={{ fontSize: "18px" }}>🔍</span>
        <input
          type="text"
          placeholder="Search by office name or office number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            padding: "10px 14px",
            fontSize: "15px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            outline: "none",
          }}
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm("")}
            style={{
              padding: "8px 12px",
              cursor: "pointer",
              borderRadius: "5px",
              border: "1px solid #ccc",
              backgroundColor: "#f0f0f0",
              fontSize: "13px",
            }}
          >
            ✕ Clear
          </button>
        )}
      </div>

      {/* ── Results count ── */}
      <p style={{ color: "#555", fontSize: "14px", marginBottom: "10px" }}>
        Showing <strong>{filtered.length} of {offices.length}</strong> office(s)
        {searchTerm && <em> for "{searchTerm}"</em>}
      </p>

      {/* ── Table ── */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "#fff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <thead>
          <tr>
            {["#", "Office Number", "Office Name", "Actions"].map((h) => (
              <th
                key={h}
                style={{
                  backgroundColor: "#2c3e50",
                  color: "#fff",
                  padding: "12px 16px",
                  textAlign: "left",
                  fontSize: "13px",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td
                colSpan={4}
                style={{
                  textAlign: "center",
                  padding: "28px",
                  color: "#888",
                  fontStyle: "italic",
                }}
              >
                {searchTerm
                  ? `No offices found matching "${searchTerm}"`
                  : "No offices available."}
              </td>
            </tr>
          ) : (
            filtered.map((office, index) => (
              <tr
                key={office.id ?? office.officeNumber}
                style={{ backgroundColor: index % 2 === 1 ? "#f9f9f9" : "#fff" }}
              >
                <td style={{ padding: "11px 16px", fontSize: "14px", color: "#333", borderBottom: "1px solid #eee" }}>
                  {index + 1}
                </td>
                <td style={{ padding: "11px 16px", fontSize: "14px", color: "#333", borderBottom: "1px solid #eee" }}>
                  <span
                    style={{
                      backgroundColor: "#ecf0f1",
                      borderRadius: "12px",
                      padding: "2px 10px",
                      fontSize: "13px",
                      fontWeight: "600",
                    }}
                  >
                    {office.officeNumber}
                  </span>
                </td>
                <td style={{ padding: "11px 16px", fontSize: "14px", color: "#333", borderBottom: "1px solid #eee" }}>
                  {office.name}
                </td>
                <td style={{ padding: "11px 16px", borderBottom: "1px solid #eee" }}>
                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(office.officeNumber)}
                    style={{
                      backgroundColor: "#e74c3c",
                      color: "#fff",
                      border: "none",
                      padding: "6px 14px",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "13px",
                      marginRight: "8px",
                      fontWeight: "500",
                    }}
                  >
                    🗑 Delete
                  </button>
                  {/* Update – navigates to edit page */}
                  <button
                    onClick={() => navigate(`/offices/${office.id ?? office.officeNumber}/edit`)}
                    style={{
                      backgroundColor: "#3498db",
                      color: "#fff",
                      border: "none",
                      padding: "6px 14px",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: "500",
                    }}
                  >
                    ✏ Update
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default OfficePage;
