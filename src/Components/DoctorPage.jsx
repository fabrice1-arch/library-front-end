import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import axios from "axios";

const API_BASE = "http://localhost:8882";

function DoctorPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("name") ?? "";

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const url = search.trim()
          ? `${API_BASE}/api/doctors/search`
          : `${API_BASE}/api/doctors`;
        const config = search.trim()
          ? { params: { name: search.trim() }, signal: controller.signal }
          : { signal: controller.signal };
        const response = await axios.get(url, config);
        setDoctors(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError("Error loading doctors: " + (err.response?.data || err.message));
        }
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search]);

  function handleSearchChange(e) {
    const text = e.target.value;
    setSearchParams(text ? { name: text } : {}, { replace: true });
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <h2 style={{ color: "#2c3e50", margin: 0, fontSize: "1.6rem" }}>
          🩺 All Doctors
        </h2>
      </div>

      {/* ── Search in URL (?name=...) ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "16px",
        }}
      >
        <span style={{ fontSize: "18px" }}>🔍</span>
        <input
          type="text"
          placeholder="Search doctor by name..."
          value={search}
          onChange={handleSearchChange}
          style={{
            flex: 1,
            padding: "10px 14px",
            fontSize: "15px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            outline: "none",
          }}
        />
        {search && (
          <button
            onClick={() => setSearchParams({}, { replace: true })}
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

      {error && (
        <p style={{ color: "#b42318", marginBottom: "12px" }}>{error}</p>
      )}

      {loading ? (
        <p style={{ color: "#555" }}>Loading doctors…</p>
      ) : (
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
              {["#", "Name", "Office", "Specializations"].map((h) => (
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
            {doctors.length === 0 ? (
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
                  {search
                    ? `No doctors found matching "${search}"`
                    : "No doctors available."}
                </td>
              </tr>
            ) : (
              doctors.map((d, index) => (
                <tr
                  key={d.id}
                  style={{ backgroundColor: index % 2 === 1 ? "#f9f9f9" : "#fff" }}
                >
                  <td style={{ padding: "11px 16px", fontSize: "14px", borderBottom: "1px solid #eee" }}>
                    {index + 1}
                  </td>
                  <td style={{ padding: "11px 16px", fontSize: "14px", borderBottom: "1px solid #eee" }}>
                    <Link
                      to={`/doctors/${d.id}`}
                      style={{ color: "#0f766e", fontWeight: "600", textDecoration: "none" }}
                    >
                      Dr. {d.firstName} {d.lastName}
                    </Link>
                  </td>
                  <td style={{ padding: "11px 16px", fontSize: "14px", borderBottom: "1px solid #eee" }}>
                    {d.office ? `${d.office.officeNumber} - ${d.office.name}` : "—"}
                  </td>
                  <td style={{ padding: "11px 16px", fontSize: "14px", borderBottom: "1px solid #eee" }}>
                    {d.specializations?.length
                      ? d.specializations.map((s) => s.name).join(", ")
                      : "—"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DoctorPage;
