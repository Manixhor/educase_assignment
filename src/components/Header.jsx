import { useNavigate } from "react-router-dom";

export default function Header({ title, showBack = false }) {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "70px",
        backgroundColor: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        paddingLeft: showBack ? "8px" : "24px",
        gap: "8px",
        borderBottom: "1px solid #E5E7EB",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
      }}
    >
      {showBack && (
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          aria-label="Go back"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 18L9 12L15 6"
              stroke="#1F2937"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
      <span style={{ fontSize: "18px", fontWeight: "600", color: "#1F2937" }}>
        {title}
      </span>
    </div>
  );
}
