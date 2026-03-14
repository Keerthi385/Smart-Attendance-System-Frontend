import { useEffect, useState } from "react";
import API from "../services/api";

const AttendancePage = () => {
  const [status, setStatus] = useState("Waiting...");
  const [isRunning, setIsRunning] = useState(false);

  const startAttendance = async () => {
    await API.get("/attendance/start");
    setIsRunning(true);
  };

  const stopAttendance = async () => {
    await API.get("/attendance/stop");
    setStatus("Waiting...")
    setIsRunning(false);
  };

  const fetchStatus = async () => {
    const res = await fetch("http://localhost:5000/status");
    const data = await res.json();
    console.log(data.status);
    setStatus(data.status);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      fetchStatus();
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const isLive = isRunning || status?.toLowerCase().includes("running");

  return (
    <div className="page fade-up">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-text">
          <h1>AI Attendance</h1>
          <p className="subtitle">
            Real-time face recognition powered attendance tracking.
          </p>
        </div>

        {/* Live badge */}
        {isLive && (
          <span className="badge badge-green" style={{ fontSize: "13px", padding: "7px 16px" }}>
            <span className="status-dot live" />
            Recording Live
          </span>
        )}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "24px", alignItems: "start" }}>

        {/* Camera Feed */}
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{
            padding: "16px 20px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
            <h3 style={{ margin: 0 }}>Camera Feed</h3>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span className={`status-dot ${isLive ? "live" : "idle"}`} />
              <span style={{ fontSize: "12px", color: isLive ? "var(--green)" : "var(--text-dim)" }}>
                {isLive ? "Active" : "Inactive"}
              </span>
            </div>
          </div>

          <div style={{
            background: "#080a0e",
            aspectRatio: "16/9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}>
            {isLive ? (
              <img
                src="http://localhost:5000/video-feed"
                alt="Camera Feed"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            ) : (
              <div style={{ textAlign: "center", color: "var(--text-dim)" }}>
                <div style={{ fontSize: "3rem", marginBottom: "12px", opacity: 0.3 }}>📷</div>
                <p style={{ fontSize: "14px" }}>Camera feed will appear when session starts</p>
              </div>
            )}

            {/* Corner scan overlay when live */}
            {isLive && (
              <>
                <div style={{
                  position: "absolute", top: 12, left: 12,
                  width: 28, height: 28,
                  borderTop: "2px solid var(--green)",
                  borderLeft: "2px solid var(--green)",
                  borderRadius: "2px 0 0 0",
                }} />
                <div style={{
                  position: "absolute", top: 12, right: 12,
                  width: 28, height: 28,
                  borderTop: "2px solid var(--green)",
                  borderRight: "2px solid var(--green)",
                  borderRadius: "0 2px 0 0",
                }} />
                <div style={{
                  position: "absolute", bottom: 12, left: 12,
                  width: 28, height: 28,
                  borderBottom: "2px solid var(--green)",
                  borderLeft: "2px solid var(--green)",
                  borderRadius: "0 0 0 2px",
                }} />
                <div style={{
                  position: "absolute", bottom: 12, right: 12,
                  width: 28, height: 28,
                  borderBottom: "2px solid var(--green)",
                  borderRight: "2px solid var(--green)",
                  borderRadius: "0 0 2px 0",
                }} />
              </>
            )}
          </div>
        </div>

        {/* Control Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

          {/* Status Card */}
          <div className="card">
            <p className="section-title">System Status</p>
            <div style={{
              padding: "14px 16px",
              borderRadius: "var(--radius)",
              background: isLive ? "var(--green-bg)" : "var(--bg-hover)",
              border: `1px solid ${isLive ? "rgba(52,211,153,0.25)" : "var(--border)"}`,
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}>
              <span className={`status-dot ${isLive ? "live" : "idle"}`} />
              <span style={{
                fontSize: "14px",
                fontWeight: 500,
                color: isLive ? "var(--green)" : "var(--text)",
              }}>
                {status}
              </span>
            </div>
          </div>

          {/* Controls Card */}
          <div className="card">
            <p className="section-title">Controls</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <button
                className="btn btn-primary"
                onClick={startAttendance}
                disabled={isRunning}
                style={{
                  justifyContent: "center",
                  opacity: isRunning ? 0.5 : 1,
                  cursor: isRunning ? "not-allowed" : "pointer",
                }}
              >
                ▶ Start AI Attendance
              </button>

              <button
                className="btn btn-danger"
                onClick={stopAttendance}
                disabled={!isRunning}
                style={{
                  justifyContent: "center",
                  opacity: !isRunning ? 0.5 : 1,
                  cursor: !isRunning ? "not-allowed" : "pointer",
                }}
              >
                ■ Stop Session
              </button>
            </div>
          </div>

          {/* Info Card */}
          <div className="card" style={{ fontSize: "13px", color: "var(--text-dim)", lineHeight: 1.7 }}>
            <p className="section-title">Notes</p>
            <ul style={{ paddingLeft: "16px", margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
              <li>Ensure good lighting for accurate detection.</li>
              <li>Students must be registered before recognition.</li>
              <li>Records are saved automatically on detection.</li>
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .attendance-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default AttendancePage;
