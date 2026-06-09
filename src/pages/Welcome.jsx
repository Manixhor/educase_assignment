import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100%",
        padding: "0 24px",
        backgroundColor: "#F7F7F7",
      }}
    >
      <div style={{ flex: 1 }} />
      <div style={{ marginBottom: "40px" }}>
        <h1
          style={{
            fontSize: "34px",
            fontWeight: "700",
            color: "#1F2937",
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          Welcome to
          <br />
          PopX
        </h1>
        <p
          style={{
            fontSize: "18px",
            color: "#6B7280",
            marginTop: "12px",
            lineHeight: 1.4,
          }}
        >
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingBottom: "40px" }}>
        <Button
          label="Create Account"
          variant="primary"
          onClick={() => navigate("/register")}
        />
        <Button
          label="Already Registered? Login"
          variant="secondary"
          onClick={() => navigate("/login")}
        />
      </div>
    </div>
  );
}
