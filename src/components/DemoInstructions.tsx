import { Button } from "@/components/ui/button";
import { PlayCircle, MessageSquare, AlertCircle, FileText, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const DemoInstructions = () => {
  const navigate = useNavigate();

  const steps = [
    {
      icon: PlayCircle,
      title: "Start the Call",
      description: "Begin a simulated or real sales call with a customer",
    },
    {
      icon: MessageSquare,
      title: "Real-Time Monitoring",
      description: "The AI monitors the conversation as it happens, analyzing every statement",
    },
    {
      icon: AlertCircle,
      title: "Instant Feedback",
      description: "Any unclear or risky statements are highlighted with suggested improvements",
    },
    {
      icon: FileText,
      title: "Compliance Summary",
      description: "At the end, receive a compliance summary with risk scores and recommendations",
    },
    {
      icon: TrendingUp,
      title: "Track Progress",
      description: "Watch how the agent's transparency score evolves based on communication quality",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-trust-blue-lighter/30 to-background">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="mb-6 text-foreground">See It In Action</h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Experience how our AI protects customers and guides agents through every financial conversation
            </p>
          </div>

          {/* Demo Flow */}
          <div className="bg-card rounded-3xl shadow-xl border border-border p-8 md:p-12 mb-8">
            <div className="space-y-6">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="flex items-start gap-4 md:gap-6 group"
                  >
                    {/* Step indicator */}
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl gradient-accent flex items-center justify-center shadow-accent group-hover:scale-110 transition-smooth">
                        <Icon className="w-6 h-6 md:w-7 md:h-7 text-accent-foreground" />
                      </div>
                      {index < steps.length - 1 && (
                        <div className="w-0.5 h-12 bg-border mt-2" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-2">
                      <div className="flex items-baseline gap-3 mb-2">
                        <span className="text-sm font-bold text-warm-coral">
                          Step {index + 1}
                        </span>
                        <h3 className="text-lg md:text-xl font-semibold text-foreground">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DemoInstructions;
