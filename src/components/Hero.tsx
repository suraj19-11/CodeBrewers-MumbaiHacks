import { Button } from "@/components/ui/button";
import { Shield, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[85vh] flex items-center gradient-hero overflow-hidden pt-8">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-trust-blue-lighter rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-warm-coral/10 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full mb-8 shadow-sm animate-fade-in">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              Protecting consumers in every financial conversation
            </span>
          </div>

          {/* Main headline */}
          <h1 className="mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <span className="text-foreground">Your Complete </span>
            <span className="text-primary">Financial Guardian</span>
            <br />
            <span className="text-foreground">& Personal Coach</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Protect yourself from misleading financial calls with real-time AI compliance analysis, 
            and take control of your finances with intelligent tracking, crisis mode auto-pilot, and personalized coaching.
          </p>

          {/* Key benefits */}
          <div className="flex flex-wrap justify-center gap-4 mb-10 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              <span>Call compliance analysis</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              <span>Personal finance tracking</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              <span>Crisis mode auto-pilot</span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <Button 
              size="lg" 
              onClick={() => navigate("/compliance")}
              className="gradient-primary hover:opacity-90 transition-smooth shadow-accent text-lg px-8"
            >
              Analyze Calls
            </Button>
            <Button 
              size="lg" 
              onClick={() => navigate("/finance")}
              className="gradient-primary hover:opacity-90 transition-smooth shadow-accent text-lg px-8"
            >
              Track Finances
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => {
                const element = document.getElementById("how-it-works");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="border-2 text-lg px-8 hover:bg-secondary"
            >
              Learn How It Works
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
