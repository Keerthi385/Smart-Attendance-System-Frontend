import { Link, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { to: "/",           label: "Dashboard" },
  { to: "/register",   label: "Register Student" },
  { to: "/attendance", label: "AI Attendance" },
];

function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav style={{
      background: "rgba(255,255,255,0.82)",
      backdropFilter: "blur(18px)",
      WebkitBackdropFilter: "blur(18px)",
      borderBottom: "1px solid rgba(79,70,229,0.10)",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 1px 16px rgba(79,70,229,0.07)",
    }}>
      <div style={{
        maxWidth: "1080px",
        margin: "0 auto",
        padding: "0 48px",
        display: "flex",
        alignItems: "center",
        height: "62px",
        gap: "4px",
      }}>

        {/* Brand */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginRight: "28px",
        }}>
          <div style={{
            width: "32px",
            height: "32px",
            borderRadius: "9px",
            background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "15px",
            boxShadow: "0 2px 10px rgba(79,70,229,0.35)",
          }}>
            🎓
          </div>
          <span style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 800,
            fontSize: "16px",
            color: "var(--text-hi)",
            letterSpacing: "-0.03em",
          }}>
            AttendAI
          </span>
        </div>

        {/* Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
          {NAV_LINKS.map(({ to, label }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                style={{
                  padding: "7px 15px",
                  borderRadius: "8px",
                  fontSize: "14px",
                  fontWeight: active ? 600 : 400,
                  color: active ? "#4f46e5" : "var(--text)",
                  background: active ? "rgba(79,70,229,0.08)" : "transparent",
                  transition: "all 0.15s",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  textDecoration: "none",
                  position: "relative",
                }}
                onMouseEnter={e => {
                  if (!active) {
                    e.currentTarget.style.background = "rgba(79,70,229,0.05)";
                    e.currentTarget.style.color = "#4f46e5";
                  }
                }}
                onMouseLeave={e => {
                  if (!active) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--text)";
                  }
                }}
              >
                {label}
                {active && (
                  <span style={{
                    position: "absolute",
                    bottom: "0px",
                    left: "15px",
                    right: "15px",
                    height: "2.5px",
                    borderRadius: "2px 2px 0 0",
                    background: "linear-gradient(90deg, #4f46e5, #06b6d4)",
                  }} />
                )}
              </Link>
            );
          })}
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Status pill */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "7px",
          padding: "6px 14px",
          borderRadius: "99px",
          background: "rgba(16,185,129,0.09)",
          border: "1px solid rgba(16,185,129,0.22)",
          fontSize: "12px",
          fontWeight: 600,
          color: "#059669",
          letterSpacing: "0.01em",
        }}>
          <span className="status-dot live" />
          System Online
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          nav > div { padding: 0 16px !important; }
        }
      `}</style>
    </nav>
  );
}

export default Navbar;