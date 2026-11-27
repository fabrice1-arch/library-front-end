import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import axios from "axios";

const API_BASE = "http://localhost:8882";

function DoctorDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDoctor() {
      setLoading(true);
      setError("");
      try {
        const response = await axios.get(`${API_BASE}/api/doctors/${id}`);
        setDoctor(response.data);
      } catch (err) {
        if (err.response?.status === 404) {
          setError("Doctor not found.");
        } else if (err.response?.status === 400) {
          setError("Invalid doctor ID.");
        } else {
          setError("Error loading doctor: " + (err.response?.data || err.message));
        }
      } finally {
        setLoading(false);
      }
    }
    loadDoctor();
  }, [id]);

  if (loading) return <p style={{ color: "#555" }}>Loading doctor…</p>;

  if (error) {
    return (
      <div
        style={{
          backgroundColor: "#fff",
          border: "1px solid #e0e0e0",
          borderRadius: "12px",
          padding: "24px",
        }}
      >
        <p style={{ color: "#b42318", marginBottom: "16px" }}>{error}</p>
        <Link to="/doctors" style={{ color: "#0f766e", fontWeight: "600" }}>
          ← All doctors
        </Link>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: "#fff",
        border: "1px solid #e0e0e0",
        borderRadius: "12px",
        padding: "28px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
      }}
    >
      <button
        onClick={() => navigate(-1)}
        style={{
          backgroundColor: "#f0f0f0",
          color: "#333",
          border: "1px solid #ccc",
          padding: "6px 14px",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "18px",
          fontWeight: "500",
        }}
      >
        ← Back
      </button>

      <h2 style={{ color: "#2c3e50", marginTop: 0 }}>
        🩺 Dr. {doctor.firstName} {doctor.lastName}
      </h2>

      <p>
        <strong>Date of birth:</strong>{" "}
        {doctor.dateOfBirth ? String(doctor.dateOfBirth).slice(0, 10) : "—"}
      </p>
      <p>
        <strong>Office:</strong>{" "}
        {doctor.office
          ? `${doctor.office.officeNumber} - ${doctor.office.name}`
          : "—"}
      </p>
      <p>
        <strong>Specializations:</strong>{" "}
        {doctor.specializations?.length
          ? doctor.specializations.map((s) => s.name).join(", ")
          : "—"}
      </p>
    </div>
  );
}

export default DoctorDetailPage;
