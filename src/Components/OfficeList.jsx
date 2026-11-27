import { useState, useEffect } from "react";
import axios from "axios";

function OfficeList({ refreshKey = 0 }) {
  const [offices, setOffices] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // ── Fetch all offices when the page loads ──────────────────────────────────
  useEffect(() => {
    fetchAllOffices();
  }, [refreshKey]);

  async function fetchAllOffices() {
    try {
      const response = await axios.get("http://localhost:8882/api/offices");
      if (Array.isArray(response.data)) {
        setOffices(response.data);
      } else {
        setOffices([]); // handles backend returning "No office found"
      }
    } catch (error) {
      alert("Error fetching offices: " + error);
    }
  }

  // ── Delete an office by its office number ──────────────────────────────────
  async function handleDelete(officeNumber) {
    const confirmed = window.confirm(
      `Are you sure you want to delete office #${officeNumber}?`
    );
    if (!confirmed) return;

    try {
      const response = await axios.delete(
        `http://localhost:8882/api/offices/delete/${officeNumber}`
      );
      if (response.status === 200) {
        alert("Office deleted successfully!");
        fetchAllOffices(); // refresh the table
      } else {
        alert("Office could not be deleted.");
      }
    } catch (error) {
      alert(
        "Error deleting office: " +
          (error.response ? error.response.data : error)
      );
    }
  }

  // ── Filter offices by name OR office number ────────────────────────────────
  const filteredOffices = offices.filter((office) => {
    const term = searchTerm.toLowerCase();
    return (
      (office.name && office.name.toLowerCase().includes(term)) ||
      (office.officeNumber &&
        String(office.officeNumber).toLowerCase().includes(term))
    );
  });

  // ── Styles ─────────────────────────────────────────────────────────────────
  const pageStyle = {
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    maxWidth: "900px",
    margin: "0 auto",
  };

  const headingStyle = {
    textAlign: "center",
    color: "#2c3e50",
    marginBottom: "20px",
    fontSize: "24px",
    fontWeight: "bold",
  };

  const searchContainerStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px",
  };

  const searchInputStyle = {
    flex: 1,
    padding: "10px 14px",
    fontSize: "15px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    outline: "none",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    borderRadius: "8px",
    overflow: "hidden",
  };

  const thStyle = {
    backgroundColor: "#2c3e50",
    color: "#fff",
    padding: "12px 16px",
    textAlign: "left",
    fontSize: "14px",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  };

  const tdStyle = {
    padding: "11px 16px",
    borderBottom: "1px solid #e8e8e8",
    fontSize: "14px",
    color: "#333",
  };

  const trEvenStyle = {
    backgroundColor: "#f9f9f9",
  };

  const deleteButtonStyle = {
    backgroundColor: "#e74c3c",
    color: "#fff",
    border: "none",
    padding: "6px 14px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "13px",
    marginRight: "8px",
    fontWeight: "500",
  };

  const updateButtonStyle = {
    backgroundColor: "#3498db",
    color: "#fff",
    border: "none",
    padding: "6px 14px",
    borderRadius: "5px",
    cursor: "not-allowed",
    fontSize: "13px",
    fontWeight: "500",
    opacity: "0.6",
  };

  const noDataStyle = {
    textAlign: "center",
    padding: "24px",
    color: "#888",
    fontStyle: "italic",
  };

  const badgeStyle = {
    display: "inline-block",
    backgroundColor: "#ecf0f1",
    color: "#555",
    borderRadius: "12px",
    padding: "2px 10px",
    fontSize: "13px",
    fontWeight: "600",
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div style={pageStyle}>
      <h2 style={headingStyle}>📋 All Available Offices</h2>

      {/* ── Search Bar ── */}
      <div style={searchContainerStyle}>
        <span style={{ fontSize: "18px" }}>🔍</span>
        <input
          type="text"
          placeholder="Search by office name or office number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={searchInputStyle}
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
      <p style={{ marginBottom: "10px", color: "#555", fontSize: "14px" }}>
        Showing{" "}
        <strong>
          {filteredOffices.length} of {offices.length}
        </strong>{" "}
        office(s)
        {searchTerm && (
          <span>
            {" "}
            for <em>"{searchTerm}"</em>
          </span>
        )}
      </p>

      {/* ── Table ── */}
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>#</th>
            <th style={thStyle}>Office Number</th>
            <th style={thStyle}>Office Name</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredOffices.length === 0 ? (
            <tr>
              <td colSpan={4} style={noDataStyle}>
                {searchTerm
                  ? `No offices found matching "${searchTerm}"`
                  : "No offices available."}
              </td>
            </tr>
          ) : (
            filteredOffices.map((office, index) => (
              <tr
                key={office.officeNumber}
                style={index % 2 === 1 ? trEvenStyle : {}}
              >
                <td style={tdStyle}>{index + 1}</td>
                <td style={tdStyle}>
                  <span style={badgeStyle}>{office.officeNumber}</span>
                </td>
                <td style={tdStyle}>{office.name}</td>
                <td style={tdStyle}>
                  {/* Delete Button */}
                  <button
                    style={deleteButtonStyle}
                    onClick={() => handleDelete(office.officeNumber)}
                    title="Delete this office"
                  >
                    🗑 Delete
                  </button>

                  {/* Update Button – disabled (will be covered next class) */}
                  <button
                    style={updateButtonStyle}
                    disabled
                    title="Update – coming in the next class"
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

export default OfficeList;
