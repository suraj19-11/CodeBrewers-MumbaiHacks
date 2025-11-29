import { Shield, Wallet, AlertCircle, TrendingUp, FileText, Zap } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Call Compliance Analysis",
      description: "Real-time AI detection of misleading statements, pressure tactics, and missing disclosures in financial sales calls",
    },
    {
      icon: Wallet,
      title: "Personal Finance Tracker",
      description: "Track daily earnings, expenses, recurring bills, and savings goals with intelligent AI-powered insights",
    },
    {
      icon: AlertCircle,
      title: "Crisis Mode Auto-Pilot",
      description: "Automatic activation when cash is running low—provides real-time guidance, spending limits, and countdown timers",
    },
    {
      icon: TrendingUp,
      title: "Cash Flow Predictions",
      description: "AI forecasts upcoming shortages based on your earning patterns and recurring expenses",
    },
    {
      icon: FileText,
      title: "Audit-Ready Reports",
      description: "Comprehensive compliance documentation and financial summaries ready for review",
    },
    {
      icon: Zap,
      title: "Micro-Saving Suggestions",
      description: "Smart recommendations for building emergency buffers without disrupting your daily life",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="mb-6 text-foreground">
            Complete Financial Protection & Guidance
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Everything you need to stay protected from misleading sales and take control of your personal finances.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group p-8 bg-card rounded-2xl border border-border shadow-smooth hover:shadow-lg hover:border-primary/20 transition-smooth"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-smooth">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
