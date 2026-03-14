import StudentForm from "../components/StudentForm";

function RegisterStudent() {
  return (
    <div className="page fade-up">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-text">
          <h1>Register Student</h1>
          <p className="subtitle">
            Add a new student to the system for AI face recognition.
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", alignItems: "start" }}>
        {/* Form Card */}
        <div className="card">
          <h3 style={{ marginBottom: "6px" }}>Student Details</h3>
          <p style={{ fontSize: "13px", color: "var(--text-dim)", marginBottom: "24px" }}>
            Enter the student's full name as it should appear in attendance records.
          </p>
          <StudentForm />
        </div>

        {/* Info Card */}
        <div className="card" style={{ borderColor: "rgba(79,142,247,0.2)", background: "rgba(79,142,247,0.04)" }}>
          <div style={{ fontSize: "22px", marginBottom: "14px" }}>ℹ️</div>
          <h3 style={{ marginBottom: "10px" }}>How it works</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", fontSize: "14px", color: "var(--text)" }}>
            <div style={{ display: "flex", gap: "12px" }}>
              <span style={{
                width: "22px", height: "22px", borderRadius: "50%",
                background: "var(--accent)", color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "11px", fontWeight: 700, flexShrink: 0,
              }}>1</span>
              <span>Register the student with their full name.</span>
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <span style={{
                width: "22px", height: "22px", borderRadius: "50%",
                background: "var(--accent)", color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "11px", fontWeight: 700, flexShrink: 0,
              }}>2</span>
              <span>The AI system learns to recognize their face from the camera feed.</span>
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <span style={{
                width: "22px", height: "22px", borderRadius: "50%",
                background: "var(--accent)", color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "11px", fontWeight: 700, flexShrink: 0,
              }}>3</span>
              <span>Attendance is automatically recorded when they appear on camera.</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .register-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

export default RegisterStudent;
