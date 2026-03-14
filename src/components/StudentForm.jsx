import { useState } from "react";

function StudentForm() {

  const [name, setName] = useState("");
  const [image, setImage] = useState(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!name.trim() || !image) {
      setMessage("Please provide student name and image.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {

      const formData = new FormData();
      formData.append("name", name);
      formData.append("image", image);

      const res = await fetch("http://localhost:5000/register-student", {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      if (res.ok) {

        setSuccess(true);
        setMessage(data.message);

        setName("");
        setImage(null);

        setTimeout(() => {
          setSuccess(false);
          setMessage("");
        }, 4000);

      } else {

        setMessage(data.message || "Registration failed");

      }

    } catch (err) {

      setMessage("Server error while registering student.");

    } finally {

      setLoading(false);

    }
  };

  return (

    <form onSubmit={handleSubmit} style={{ maxWidth: "480px" }}>

      {/* NAME FIELD */}

      <div style={{ marginBottom: "20px" }}>
        <label className="label" htmlFor="student-name">
          Full Name
        </label>

        <input
          id="student-name"
          className="input"
          type="text"
          placeholder="e.g. Priya Sharma"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          disabled={loading}
          required
        />
      </div>

      {/* IMAGE FIELD */}

      <div style={{ marginBottom: "24px" }}>
        <label className="label">
          Student Face Image
        </label>

        <input
          type="file"
          accept="image/*"
          className="input"
          onChange={(e)=>setImage(e.target.files[0])}
          disabled={loading}
          required
        />

        <p style={{
          fontSize:"12px",
          marginTop:"6px",
          color:"var(--text-dim)"
        }}>
          Upload a clear front-face image for AI recognition.
        </p>
      </div>

      {/* BUTTON */}

      <div style={{ display:"flex", alignItems:"center", gap:"14px" }}>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading || !name.trim() || !image}
          style={{ opacity: loading ? 0.6 : 1 }}
        >

          {loading ? (
            <>
              <span style={{ display:"inline-block", animation:"spin 0.8s linear infinite" }}>⟳</span>
              Registering…
            </>
          ) : (
            <>＋ Register Student</>
          )}

        </button>

        {success && (
          <span
            className="badge badge-green fade-up"
            style={{ fontSize:"13px", padding:"6px 14px" }}
          >
            ✓ Student registered
          </span>
        )}

      </div>

      {/* MESSAGE */}

      {message && !success && (
        <div
          className="badge fade-up"
          style={{
            marginTop:"16px",
            padding:"8px 14px",
            background:"rgba(255,80,80,0.1)",
            color:"#ff5050",
            border:"1px solid rgba(255,80,80,0.2)"
          }}
        >
          {message}
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

    </form>
  );
}

export default StudentForm;