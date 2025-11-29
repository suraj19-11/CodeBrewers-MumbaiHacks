import { Shield, Lock, FileCheck, CheckCircle2 } from "lucide-react";

const TrustSection = () => {
  const trustPoints = [
    {
      icon: Lock,
      title: "Bank-Grade Security",
      description: "End-to-end encryption and secure data handling",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Compliant with Indian data protection regulations",
    },
    {
      icon: FileCheck,
      title: "Regulatory Compliance",
      description: "Aligned with RBI and SEBI guidelines",
    },
    {
      icon: CheckCircle2,
      title: "Transparent AI",
      description: "Explainable decisions and clear audit trails",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Content */}
            <div>
              <h2 className="mb-6 text-foreground">
                Built on Trust & Security
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We understand that financial data is sensitive. Our platform is designed with security, 
                privacy, and compliance at its core, ensuring that every conversation is protected and 
                every action is auditable.
              </p>

              <div className="space-y-4">
                {trustPoints.map((point, index) => {
                  const Icon = point.icon;
                  return (
                    <div
                      key={point.title}
                      className="flex items-start gap-4 p-4 rounded-xl hover:bg-secondary/50 transition-smooth"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">
                          {point.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right side - Visual */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-trust-blue-lighter to-trust-blue-lighter/50 rounded-3xl p-8 shadow-lg">
                <div className="absolute top-4 right-4">
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                </div>
                
                <div className="space-y-6">
                  {/* Mock security badges */}
                  <div className="bg-card rounded-2xl p-6 shadow-smooth">
                    <div className="flex items-center gap-3 mb-3">
                      <Shield className="w-8 h-8 text-primary" />
                      <div>
                        <p className="font-semibold text-foreground">ISO 27001 Certified</p>
                        <p className="text-sm text-muted-foreground">Information Security</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card rounded-2xl p-6 shadow-smooth">
                    <div className="flex items-center gap-3 mb-3">
                      <Lock className="w-8 h-8 text-primary" />
                      <div>
                        <p className="font-semibold text-foreground">Data Protection</p>
                        <p className="text-sm text-muted-foreground">GDPR & Indian Standards</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card rounded-2xl p-6 shadow-smooth">
                    <div className="flex items-center gap-3 mb-3">
                      <FileCheck className="w-8 h-8 text-primary" />
                      <div>
                        <p className="font-semibold text-foreground">Audit Ready</p>
                        <p className="text-sm text-muted-foreground">Complete Transparency</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
