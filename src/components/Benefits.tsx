import { Users, Building2, Scale } from "lucide-react";

const Benefits = () => {
  const stakeholders = [
    {
      icon: Users,
      title: "For Consumers",
      benefits: [
        "Protection from misleading financial sales calls",
        "Real-time crisis mode guidance during cash shortages",
        "AI-powered cash flow predictions and spending insights",
        "Micro-saving strategies without bank account linking",
      ],
      color: "warm-coral",
    },
    {
      icon: Building2,
      title: "For Financial Institutions",
      benefits: [
        "Reduced compliance risks and regulatory penalties",
        "Improved customer trust and ethical communication",
        "Better agent training through performance insights",
        "Streamlined audit processes with ready documentation",
      ],
      color: "primary",
    },
    {
      icon: Scale,
      title: "For Regulators",
      benefits: [
        "Transparent oversight of financial sales practices",
        "Standardized compliance monitoring across institutions",
        "Early detection of systemic mis-selling patterns",
        "Consumer financial health visibility at scale",
      ],
      color: "trust-blue-light",
    },
  ];

  return (
    <section className="py-20 bg-trust-blue-lighter/20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="mb-6 text-foreground">
            Benefits for Everyone
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A solution that protects consumers while helping businesses and regulators build a more trustworthy financial ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {stakeholders.map((stakeholder, index) => {
            const Icon = stakeholder.icon;
            return (
              <div
                key={stakeholder.title}
                className="p-8 bg-card rounded-2xl border border-border shadow-smooth hover:shadow-lg transition-smooth"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  {stakeholder.title}
                </h3>
                <ul className="space-y-3">
                  {stakeholder.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground text-sm leading-relaxed">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
