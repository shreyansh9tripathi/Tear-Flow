
import { useState } from "react";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Backend login is not connected yet.");
  };

  return (
    <main
      style={{
        minHeight: "calc(100vh - 56px)",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px 20px",
        boxSizing: "border-box",
        background: "#121115",
      }}
    >
      <div style={{ width: "100%", maxWidth: "430px" }}>
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <span
            style={{
              color: "#c6a5ff",
              fontSize: "11px",
              letterSpacing: "3px",
            }}
          >
            TEARFLOW ADMIN
          </span>

          <h2 style={{ color: "#fff", fontSize: "42px", margin: "15px 0" }}>
            Admin <span style={{ color: "#b58aff" }}>Login.</span>
          </h2>

          <p style={{ color: "#aaa" }}>
            Login to access your private workspace.
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            padding: "30px",
            background: "#1b1821",
            border: "1px solid #ffffff20",
            borderRadius: "16px",
            boxSizing: "border-box",
          }}
        >
          <label style={{ color: "#fff" }}>Email Address</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter admin email"
            required
            style={{
              padding: "14px",
              borderRadius: "10px",
              background: "#121115",
              border: "1px solid #ffffff30",
              color: "#fff",
              fontSize: "15px",
            }}
          />

          <label style={{ color: "#fff" }}>Password</label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
            style={{
              padding: "14px",
              borderRadius: "10px",
              background: "#121115",
              border: "1px solid #ffffff30",
              color: "#fff",
              fontSize: "15px",
            }}
          />

          <button
            type="submit"
            style={{
              marginTop: "10px",
              padding: "14px",
              border: "none",
              borderRadius: "10px",
              background: "#a77bea",
              color: "#fff",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Login to Dashboard
          </button>
        </form>
      </div>
    </main>
  );
}

export default AdminLogin;
