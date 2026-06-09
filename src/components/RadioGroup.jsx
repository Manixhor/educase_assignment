export default function RadioGroup({ label, options, value, onChange, error }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <label
        style={{
          display: "block",
          fontSize: "13px",
          fontWeight: "600",
          color: "#6C25FF",
          marginBottom: "8px",
        }}
      >
        {label}
      </label>
      <div style={{ display: "flex", gap: "24px" }}>
        {options.map((opt) => (
          <label
            key={opt}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "14px",
              color: "#1F2937",
              cursor: "pointer",
            }}
          >
            <input
              type="radio"
              name="agency"
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
              style={{ accentColor: "#6C25FF", width: "16px", height: "16px" }}
            />
            {opt}
          </label>
        ))}
      </div>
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
