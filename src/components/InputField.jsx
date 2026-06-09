export default function InputField({ label, placeholder, value, onChange, type = "text", error }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <label
        style={{
          display: "block",
          fontSize: "13px",
          fontWeight: "600",
          color: "#6C25FF",
          marginBottom: "4px",
        }}
      >
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          height: "48px",
          border: `1px solid ${error ? "#DC2626" : "#D1D5DB"}`,
          borderRadius: "6px",
          padding: "0 14px",
          fontSize: "14px",
          color: "#1F2937",
          backgroundColor: "#FFFFFF",
          outline: "none",
          boxSizing: "border-box",
        }}
      />
      {error && (
        <span
          style={{
            fontSize: "12px",
            color: "#DC2626",
            marginTop: "4px",
            display: "block",
          }}
        >
          {error}
        </span>
      )}
    </div>
  );
}
