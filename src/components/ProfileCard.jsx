export default function ProfileCard({ name, email, description }) {
  return (
    <div
      style={{
        backgroundColor: "#F7F7F7",
        margin: "24px",
        padding: "24px",
        borderRadius: "8px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
        <div style={{ position: "relative", width: "72px", height: "72px", flexShrink: 0 }}>
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "50%",
              backgroundColor: "#D9C2FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              color: "#6C25FF",
              fontWeight: "600",
            }}
          >
            {name.charAt(0)}
          </div>
          <div
            style={{
              position: "absolute",
              bottom: "0",
              right: "0",
              width: "24px",
              height: "24px",
              borderRadius: "50%",
              backgroundColor: "#6C25FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #F7F7F7",
            }}
          >
            <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
              <path
                d="M11 1L4 9L1 5.5"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
        <div>
          <div style={{ fontSize: "18px", fontWeight: "600", color: "#1F2937" }}>{name}</div>
          <div style={{ fontSize: "14px", color: "#6B7280", marginTop: "2px" }}>{email}</div>
        </div>
      </div>
      <p
        style={{
          fontSize: "14px",
          color: "#6B7280",
          lineHeight: "1.5",
          margin: 0,
        }}
      >
        {description}
      </p>
    </div>
  );
}
