import React from "react";
import { useAuth } from "../hooks/auth.hooks";

const AuthInitializer: React.FC = () => {
  useAuth();

  return null;
};
export default AuthInitializer;
