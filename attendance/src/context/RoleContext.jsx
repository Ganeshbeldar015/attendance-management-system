import React, { createContext, useContext } from "react";
import { AuthContext } from "./AuthContext";

export const RoleContext = createContext();

export function RoleProvider({ children }) {
  const { role } = useContext(AuthContext);

  // Role-based helpers
  const isAdmin = role === "admin";
  const isTeacher = role === "teacher";
  const isStudent = role === "student";

  const value = {
    role,
    isAdmin,
    isTeacher,
    isStudent,
  };

  return (
    <RoleContext.Provider value={value}>
      {children}
    </RoleContext.Provider>
  );
}
