import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }
    login(email, password);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full bg-gradient-to-br from-primary/20 via-transparent to-transparent" />
      </div>
      <div className="relative w-full max-w-md bg-card/90 backdrop-blur-sm rounded-lg p-10 shadow-2xl">
        <h1 className="text-primary font-bold text-4xl mb-2 tracking-wider" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          MOVIEFLIX
        </h1>
        <h2 className="text-2xl font-semibold text-foreground mb-8">Sign In</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && <p className="text-sm text-destructive">{error}</p>}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full bg-secondary text-foreground rounded px-4 py-3 text-sm placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full bg-secondary text-foreground rounded px-4 py-3 text-sm placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
          />
          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded transition-colors text-sm"
          >
            Sign In
          </button>
        </form>
        <p className="text-muted-foreground text-xs mt-6">
          Demo app — any email/password works.
        </p>
      </div>
    </div>
  );
};

export default Login;
