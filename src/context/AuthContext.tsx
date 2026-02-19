import React, { createContext, useContext, useState, useEffect } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  userEmail: string | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("movieflix_auth");
    if (stored) {
      const parsed = JSON.parse(stored);
      setIsAuthenticated(true);
      setUserEmail(parsed.email);
    }
  }, []);

  const login = (email: string, _password: string) => {
    localStorage.setItem("movieflix_auth", JSON.stringify({ email }));
    setIsAuthenticated(true);
    setUserEmail(email);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("movieflix_auth");
    setIsAuthenticated(false);
    setUserEmail(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userEmail, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
