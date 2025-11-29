import { AlertTriangle, TrendingDown, HelpCircle } from "lucide-react";

const ProblemStatement = () => {
  const problems = [
    {
      icon: AlertTriangle,
      title: "Misleading Sales Calls",
      description: "Critical disclosures buried in complex language, pressure tactics, and hidden terms in financial products",
    },
    {
      icon: TrendingDown,
      title: "Financial Emergencies",
      description: "Unexpected cash shortages, mounting debt, and inability to track daily earnings vs expenses",
    },
    {
      icon: HelpCircle,
      title: "Lack of Financial Guidance",
      description: "No real-time coaching during crisis moments when users need immediate financial advice",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="mb-6 text-foreground">
            The Problems We're Solving
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Financial mis-selling and poor money management affect millions. We tackle both: protecting you from 
            misleading sales calls while empowering you with intelligent personal finance tracking and crisis-mode guidance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={problem.title}
                className="p-6 bg-card rounded-2xl border border-border shadow-smooth hover:shadow-lg transition-smooth"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-warm-coral/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-warm-coral" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {problem.title}
                </h3>
                <p className="text-muted-foreground">
                  {problem.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;
