import { Mic, Brain, Shield, FileCheck } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Mic,
      title: "Listen in Real-Time",
      description: "AI analyzes every sales call as it happens, understanding both words and tone",
    },
    {
      icon: Brain,
      title: "Detect Intent",
      description: "Identifies pressure tactics, missing disclosures, and misleading language patterns",
    },
    {
      icon: Shield,
      title: "Protect Customers",
      description: "Provides real-time prompts to agents and alerts for compliance teams",
    },
    {
      icon: FileCheck,
      title: "Generate Reports",
      description: "Creates audit-ready documentation for regulators and internal reviews",
    },
  ];

  return (
    <section className="py-20 bg-trust-blue-lighter/30">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="mb-6 text-foreground">
            How Our AI Works
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A seamless layer of protection that ensures every financial conversation is clear, honest, and compliant.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="relative"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Step number */}
                  <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-md z-10">
                    {index + 1}
                  </div>

                  {/* Card */}
                  <div className="p-6 bg-card rounded-2xl border border-border shadow-smooth h-full hover:shadow-lg transition-smooth">
                    <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Connector line (hidden on mobile and last item) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/3 -right-4 w-8 h-0.5 bg-border" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
