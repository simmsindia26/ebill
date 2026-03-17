import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f6fa"
      }}
    >
      <h1 style={{ marginBottom: 30 }}>
        Toppers Classes Dashboard
      </h1>

      <div style={{ display: "flex", gap: 20 }}>

        {/* Create Bill Button */}
        <button
          onClick={() => navigate("/create-bill")}
          style={{
            padding: "15px 30px",
            fontSize: 16,
            background: "#4CAF50",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            cursor: "pointer"
          }}
        >
          Create Bill
        </button>

        {/* Students Button */}
        <button
          onClick={() => navigate("/students")}
          style={{
            padding: "15px 30px",
            fontSize: 16,
            background: "#2196F3",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            cursor: "pointer"
          }}
        >
          Students
        </button>

      </div>
    </div>
  );
}