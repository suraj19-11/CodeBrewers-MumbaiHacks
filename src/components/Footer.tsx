import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Shield, Mail, Phone, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-foreground text-background">
      {/* CTA Section */}
      <div className="border-b border-background/10">
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6">
              Ready to Build Trust in Every Call?
            </h2>
            <p className="text-lg text-background/80 mb-8 leading-relaxed">
              Join leading financial institutions in creating transparent, ethical customer conversations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => navigate("/contact")}
                className="border-2 border-background/20 text-background text-black hover:bg-background/10 text-lg px-8"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-8 h-8 text-warm-coral" />
              <span className="text-xl font-bold">CompliAssist</span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Protecting consumers and building trust in financial communication through AI-powered oversight.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li><button onClick={() => navigate("/")} className="hover:text-background transition-smooth">Features</button></li>
              <li><button onClick={() => navigate("/demo")} className="hover:text-background transition-smooth">Demo</button></li>
              <li><button onClick={() => navigate("/dashboard")} className="hover:text-background transition-smooth">Dashboard</button></li>
              <li><a href="#" className="hover:text-background transition-smooth">Case Studies</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li><button onClick={() => {
                navigate("/");
                setTimeout(() => {
                  const element = document.getElementById("about");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }} className="hover:text-background transition-smooth">About Us</button></li>
              <li><a href="#" className="hover:text-background transition-smooth">Careers</a></li>
              <li><a href="#" className="hover:text-background transition-smooth">Blog</a></li>
              <li><button onClick={() => navigate("/contact")} className="hover:text-background transition-smooth">Contact</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>contact@trustcall.ai</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>+91 XXXX XXXXXX</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Mumbai, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/60">
          <p>© 2024 TrustCall AI. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-background transition-smooth">Privacy Policy</a>
            <a href="#" className="hover:text-background transition-smooth">Terms of Service</a>
            <a href="#" className="hover:text-background transition-smooth">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
