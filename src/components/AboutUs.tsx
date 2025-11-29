import { Heart, Target, Sparkles } from "lucide-react";

const AboutUs = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-trust-blue-lighter/20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="mb-6 text-foreground">About Us</h2>
            <p className="text-xl text-primary font-medium mb-4">
              Financial conversations people can trust.
            </p>
            <p className="text-sm text-muted-foreground">
              AI that protects the customer first.
            </p>
          </div>

          {/* Main Content */}
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-lg border border-border mb-12">
            <p className="text-lg text-foreground leading-relaxed mb-6">
              We believe financial conversations should be <span className="font-semibold text-primary">clear, honest, and fair</span> for everyone. 
              Our mission is to protect consumers from confusing or misleading sales practices while helping financial institutions 
              adopt a culture of ethical communication.
            </p>
            
            <p className="text-lg text-foreground leading-relaxed mb-6">
              We're building technology that understands not just <span className="font-semibold">what is being said</span> but{" "}
              <span className="font-semibold">how it's being said</span>. By using AI to analyze tone, intent, sentiment, disclosures, 
              and risk, we help sales teams communicate responsibly and give customers the confidence to make informed decisions.
            </p>
            
            <p className="text-lg text-foreground leading-relaxed">
              We want to create a future where <span className="font-semibold text-primary">trust is the foundation</span> of every 
              financial interaction.
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card rounded-2xl p-6 shadow-smooth border border-border text-center hover:shadow-lg transition-smooth">
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
                <Heart className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Consumer First</h3>
              <p className="text-sm text-muted-foreground">
                Every decision we make prioritizes customer protection and transparency
              </p>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-smooth border border-border text-center hover:shadow-lg transition-smooth">
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
                <Target className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Ethical AI</h3>
              <p className="text-sm text-muted-foreground">
                Transparent, explainable technology that supports human judgment
              </p>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-smooth border border-border text-center hover:shadow-lg transition-smooth">
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Better Future</h3>
              <p className="text-sm text-muted-foreground">
                Building a financial ecosystem where trust is the default, not the exception
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
