import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setSearchOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-12 py-3 transition-all duration-500 ${
        scrolled ? "bg-background/95 backdrop-blur-sm shadow-lg" : "bg-gradient-to-b from-background/80 to-transparent"
      }`}
    >
      <div className="flex items-center gap-8">
        <Link to="/" className="text-primary font-bold text-2xl md:text-3xl tracking-wider" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          MOVIEFLIX
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm text-foreground/80 hover:text-foreground transition-colors">Home</Link>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <form onSubmit={handleSearch} className="flex items-center">
          {searchOpen ? (
            <div className="flex items-center bg-background/80 border border-border rounded px-2">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onBlur={() => !searchQuery && setSearchOpen(false)}
                placeholder="Titles, people, genres"
                className="bg-transparent border-none outline-none text-sm text-foreground px-2 py-1.5 w-40 md:w-56 placeholder:text-muted-foreground"
              />
            </div>
          ) : (
            <button type="button" onClick={() => setSearchOpen(true)} className="text-foreground/80 hover:text-foreground transition-colors">
              <Search className="w-5 h-5" />
            </button>
          )}
        </form>
        <button onClick={logout} className="text-foreground/80 hover:text-foreground transition-colors" title="Logout">
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
