import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";

const API_BASE = "http://localhost:8882";

function OfficeFormPage() {
  const { id } = useParams();          // undefined on /offices/new
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [officeName, setOfficeName] = useState("");
  const [officeNumber, setOfficeNumber] = useState("");
  const [loading, setLoading] = useState(false);

  // If editing, load existing office data
  useEffect(() => {
    if (!isEditing) return;
    async function loadOffice() {
      try {
        const response = await axios.get(`${API_BASE}/api/offices/${id}`);
        setOfficeName(response.data.name ?? "");
        setOfficeNumber(response.data.officeNumber ?? "");
      } catch (error) {
        alert("Could not load office: " + (error.response?.data ?? error));
        navigate("/offices");
      }
    }
    loadOffice();
  }, [id, isEditing, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!String(officeName).trim() || !String(officeNumber).trim()) {
      alert("Please fill in both fields.");
      return;
    }
    setLoading(true);
    const payload = {
      name: String(officeName).trim(),
      officeNumber: Number(officeNumber),
    };
    try {
      if (isEditing) {
        // UPDATE
        const response = await axios.put(
          `${API_BASE}/api/offices/update/${id}`,
          payload
        );
        if (response.status === 200) {
          navigate("/offices", { state: { message: "Office updated successfully!" } });
        }
      } else {
        // CREATE
        const response = await axios.post(`${API_BASE}/api/offices/save`, payload);
        if (response.status === 200 || response.status === 201) {
          navigate("/offices", { state: { message: "Office created successfully!" } });
        }
      }
    } catch (error) {
      alert("Error: " + (error.response ? error.response.data : error));
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    width: "100%",
    padding: "10px 14px",
    fontSize: "15px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    outline: "none",
    marginTop: "6px",
    boxSizing: "border-box",
  };

  const labelStyle = {
    display: "block",
    fontWeight: "600",
    color: "#2c3e50",
    fontSize: "14px",
  };

  return (
    <div style={{ maxWidth: "480px", margin: "0 auto" }}>
      <h2 style={{ color: "#2c3e50", marginBottom: "24px" }}>
        {isEditing ? "✏ Update Office" : "🏢 New Office"}
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "#fff",
          border: "1px solid #e0e0e0",
          borderRadius: "12px",
          padding: "28px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
        }}
      >
        {/* Office Name */}
        <div style={{ marginBottom: "18px" }}>
          <label style={labelStyle}>Office Name</label>
          <input
            type="text"
            value={officeName}
            onChange={(e) => setOfficeName(e.target.value)}
            placeholder="e.g. Finance Office"
            style={inputStyle}
          />
        </div>

        {/* Office Number */}
        <div style={{ marginBottom: "24px" }}>
          <label style={labelStyle}>Office Number</label>
          <input
            type="text"
            value={officeNumber}
            onChange={(e) => setOfficeNumber(e.target.value)}
            placeholder="e.g. 101"
            style={inputStyle}
          />
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "12px" }}>
          <button
            type="submit"
            disabled={loading}
            style={{
              flex: 1,
              backgroundColor: loading ? "#aaa" : "#2c3e50",
              color: "#fff",
              border: "none",
              padding: "12px",
              borderRadius: "8px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Saving..." : isEditing ? "✏ Update Office" : "💾 Save Office"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/offices")}
            style={{
              flex: 1,
              backgroundColor: "#f0f0f0",
              color: "#555",
              border: "1px solid #ccc",
              padding: "12px",
              borderRadius: "8px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default OfficeFormPage;
