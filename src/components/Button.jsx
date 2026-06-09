export default function Button({ label, variant = "primary", onClick, type = "button" }) {
  const styles = {
    primary: {
      backgroundColor: "#6C25FF",
      color: "#FFFFFF",
    },
    secondary: {
      backgroundColor: "#D9C2FF",
      color: "#1F2937",
    },
    disabled: {
      backgroundColor: "#D1D5DB",
      color: "#FFFFFF",
    },
  };

  return (
    <button
      style={{
        width: "100%",
        height: "56px",
        border: "none",
        borderRadius: "8px",
        fontSize: "16px",
        fontWeight: "600",
        cursor: "pointer",
        ...styles[variant],
      }}
      onClick={onClick}
      type={type}
    >
      {label}
    </button>
  );
}
