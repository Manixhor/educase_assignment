import { useUser } from "../context/UserContext";
import Header from "../components/Header";
import ProfileCard from "../components/ProfileCard";

export default function Account() {
  const { user } = useUser();

  return (
    <div
      style={{
        minHeight: "100%",
        backgroundColor: "#F7F7F7",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header title="Account Settings" showBack />
      <ProfileCard
        name={user.name || "Marry Doe"}
        email={user.email || "Marry@Gmail.Com"}
        description="Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam"
      />
      <div
        style={{
          borderTop: "2px dashed #D1D5DB",
          margin: "8px 24px 0",
        }}
      />
      <div style={{ flex: 1 }} />
      <div
        style={{
          borderTop: "2px dashed #D1D5DB",
          margin: "0 24px",
          paddingBottom: "40px",
        }}
      />
    </div>
  );
}
