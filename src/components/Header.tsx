import { Shield, LogIn, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import AuthDialog from "./AuthDialog";

const Header = () => {
  const navigate = useNavigate();
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    navigate("/");
  };

  const handleAuthSuccess = () => {
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => navigate("/")}
          >
            <div className="relative">
              <Shield className="w-7 h-7 md:w-9 md:h-9 text-primary group-hover:scale-110 transition-transform" />
              <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-bold text-foreground tracking-tight">CompliAssist</span>
              <span className="text-[10px] md:text-xs text-primary font-medium -mt-1">Your Financial Guardian</span>
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => navigate("/")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
            >
              Home
            </button>
            <button 
              onClick={() => navigate("/compliance")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
            >
              Compliance Analyzer
            </button>
            <button 
              onClick={() => navigate("/finance")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
            >
              Finance Tracker
            </button>
            <button 
              onClick={() => navigate("/dashboard")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
            >
              Dashboard
            </button>
            <button 
              onClick={() => navigate("/contact")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
            >
              Contact
            </button>
          </nav>

          {/* Auth Buttons */}
          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-secondary/50 rounded-full">
                <User className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">{user.name}</span>
              </div>
              <Button 
                size="sm"
                variant="outline"
                onClick={handleLogout}
                className="gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">Logout</span>
              </Button>
            </div>
          ) : (
            <Button 
              size="sm"
              onClick={() => setShowAuth(true)}
              className="gradient-primary hover:opacity-90 transition-smooth gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden md:inline">Login</span>
            </Button>
          )}
        </div>
      </div>
      <AuthDialog 
        open={showAuth} 
        onOpenChange={setShowAuth}
        onAuthSuccess={handleAuthSuccess}
      />
    </header>
  );
};

export default Header;
