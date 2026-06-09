import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser, getRegisteredEmails } from "../context/UserContext";
import Header from "../components/Header";
import InputField from "../components/InputField";
import Button from "../components/Button";

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const validate = (email, password) => {
  const errors = {};
  if (!email.trim()) errors.email = "Email is required";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address";
  if (!password.trim()) errors.password = "Password is required";
  else if (password.length < 6) errors.password = "Password must be at least 6 characters";
  return errors;
};

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const hasAllFields = email.trim() && password.trim();

  const handleLogin = () => {
    const validation = validate(email, password);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    const registered = getRegisteredEmails();
    if (!registered.includes(email)) {
      setErrors({ email: "This email is not registered. Please create an account first." });
      return;
    }
    setErrors({});
    setUser({ name: email.split("@")[0], email });
    navigate("/account");
  };

  const clearError = (field) => {
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  return (
    <div
      style={{
        backgroundColor: "#F7F7F7",
        minHeight: "100%",
      }}
    >
      <Header title="Sign In" showBack />
      <div style={{ padding: "24px 24px 24px" }}>
      <h1
        style={{
          fontSize: "34px",
          fontWeight: "700",
          color: "#1F2937",
          margin: 0,
          lineHeight: 1.2,
        }}
      >
        Signin to your
        <br />
        PopX account
      </h1>
      <p
        style={{
          fontSize: "18px",
          color: "#6B7280",
          marginTop: "12px",
          marginBottom: "32px",
          lineHeight: 1.4,
        }}
      >
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>
      <InputField
        label="Email Address"
        placeholder="Enter email address"
        value={email}
        onChange={(e) => { setEmail(e.target.value); clearError("email"); }}
        error={errors.email}
      />
      <InputField
        label="Password"
        placeholder="Enter password"
        type="password"
        value={password}
        onChange={(e) => { setPassword(e.target.value); clearError("password"); }}
        error={errors.password}
      />
      <div style={{ marginTop: "12px" }}>
        <Button
          label="Login"
          variant={hasAllFields ? "primary" : "disabled"}
          onClick={handleLogin}
        />
      </div>
    </div>
    </div>
  );
}
