import { useEffect, useState } from "react";
import API from "../services/api.js";

const Dashboard = () => {
  const [attendance, setAttendance] = useState([]);
  const [totalStudents, setTotalStudents] = useState(0);

  const fetchAttendance = async () => {
    const res = await API.get("/attendance");
    setAttendance(res.data);
    const uniqueStudents = new Set(res.data.map((a) => a.studentName));
    setTotalStudents(uniqueStudents.size);
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="page fade-up">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-text">
          <h1>Dashboard</h1>
          <p className="subtitle">{today}</p>
        </div>
        <button
          className="btn btn-ghost"
          onClick={fetchAttendance}
          title="Refresh data"
        >
          ↻ Refresh
        </button>
      </div>

      {/* Stat Cards */}
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(79,142,247,0.12)" }}>
            📄
          </div>
          <div className="stat-value">{attendance.length}</div>
          <div className="stat-label">Total Records</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(52,211,153,0.12)" }}>
            🎓
          </div>
          <div className="stat-value">{totalStudents}</div>
          <div className="stat-label">Unique Students</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(251,191,36,0.12)" }}>
            📅
          </div>
          <div className="stat-value">
            {attendance.filter((a) => {
              const d = new Date(a.timestamp || a.date);
              const now = new Date();
              return (
                d.getDate() === now.getDate() &&
                d.getMonth() === now.getMonth() &&
                d.getFullYear() === now.getFullYear()
              );
            }).length}
          </div>
          <div className="stat-label">Today's Records</div>
        </div>
      </div>

      {/* Table Section */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{
          padding: "18px 24px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <h3 style={{ margin: 0 }}>Attendance Records</h3>
          {attendance.length > 0 && (
            <span className="badge badge-blue">{attendance.length} entries</span>
          )}
        </div>

        {attendance.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3 style={{ color: "var(--text-dim)", fontWeight: 500, marginBottom: 6 }}>
              No records found
            </h3>
            <p>Start an AI attendance session to populate this table.</p>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((a) => (
                  <tr key={a.id}>
                    <td>{a.id}</td>
                    <td className="name-cell">{a.studentName}</td>
                    <td>
                      <span className="badge badge-blue">{a.timestamp}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
