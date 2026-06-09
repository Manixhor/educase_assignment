import { createContext, useContext, useState } from "react";

const UserContext = createContext();

export function getRegisteredEmails() {
  try {
    return JSON.parse(localStorage.getItem("registeredEmails") || "[]");
  } catch {
    return [];
  }
}

export function addRegisteredEmail(email) {
  const emails = getRegisteredEmails();
  if (!emails.includes(email)) {
    emails.push(email);
    localStorage.setItem("registeredEmails", JSON.stringify(emails));
  }
}

export function UserProvider({ children }) {
  const [user, setUser] = useState({ name: "", email: "" });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
