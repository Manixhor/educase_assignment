import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser, addRegisteredEmail } from "../context/UserContext";
import Header from "../components/Header";
import InputField from "../components/InputField";
import RadioGroup from "../components/RadioGroup";
import Button from "../components/Button";

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const validate = (form) => {
  const errors = {};
  if (!form.fullName.trim()) errors.fullName = "Full name is required";
  if (!form.phoneNumber.trim()) errors.phoneNumber = "Phone number is required";
  else if (!/^\d{10,15}$/.test(form.phoneNumber.replace(/[\s\-\+]/g, "")))
    errors.phoneNumber = "Enter a valid phone number (10-15 digits)";
  if (!form.email.trim()) errors.email = "Email is required";
  else if (!isValidEmail(form.email)) errors.email = "Enter a valid email address";
  if (!form.password.trim()) errors.password = "Password is required";
  else if (form.password.length < 6) errors.password = "Password must be at least 6 characters";
  else if (!/(?=.*[a-zA-Z])(?=.*\d)/.test(form.password))
    errors.password = "Password must contain a letter and a number";
  if (!form.isAgency) errors.isAgency = "Please select an option";
  return errors;
};

export default function Register() {
  const navigate = useNavigate();
  const { setUser } = useUser();
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: "",
  });

  const updateField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  const isFormValid =
    form.fullName.trim() &&
    form.phoneNumber.trim() &&
    form.email.trim() &&
    form.password.trim() &&
    form.isAgency;

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    addRegisteredEmail(form.email);
    setErrors({});
    setUser({ name: form.fullName, email: form.email });
    navigate("/account");
  };

  return (
    <div
      style={{
        backgroundColor: "#F7F7F7",
        minHeight: "100%",
      }}
    >
      <Header title="Create Account" showBack />
      <div style={{ padding: "24px 24px 100px" }}>
      <h1
        style={{
          fontSize: "34px",
          fontWeight: "700",
          color: "#1F2937",
          margin: 0,
          lineHeight: 1.2,
        }}
      >
        Create your
        <br />
        PopX account
      </h1>
      <form onSubmit={handleSubmit} style={{ marginTop: "32px" }}>
        <InputField
          label="Full Name*"
          placeholder="Marry Doe"
          value={form.fullName}
          onChange={updateField("fullName")}
          error={errors.fullName}
        />
        <InputField
          label="Phone number*"
          placeholder="Marry Doe"
          value={form.phoneNumber}
          onChange={updateField("phoneNumber")}
          error={errors.phoneNumber}
        />
        <InputField
          label="Email address*"
          placeholder="Marry Doe"
          value={form.email}
          onChange={updateField("email")}
          error={errors.email}
        />
        <InputField
          label="Password *"
          placeholder="Marry Doe"
          type="password"
          value={form.password}
          onChange={updateField("password")}
          error={errors.password}
        />
        <InputField
          label="Company name"
          placeholder="Marry Doe"
          value={form.companyName}
          onChange={updateField("companyName")}
        />
        <RadioGroup
          label="Are you an Agency?*"
          options={["Yes", "No"]}
          value={form.isAgency}
          onChange={(val) => {
            setForm((prev) => ({ ...prev, isAgency: val }));
            setErrors((prev) => {
              const copy = { ...prev };
              delete copy.isAgency;
              return copy;
            });
          }}
          error={errors.isAgency}
        />
        <div style={{ marginTop: "24px" }}>
          <Button
            label="Create Account"
            variant={isFormValid ? "primary" : "disabled"}
            type="submit"
          />
        </div>
      </form>
    </div>
    </div>
  );
}
