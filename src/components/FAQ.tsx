import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const FAQ = () => {
  const faqs = [
    {
      question: "What does this AI actually do?",
      answer: "It listens to sales calls and checks whether the information being communicated is clear, transparent, and compliant with financial regulations.",
    },
    {
      question: "Who is this for?",
      answer: "Banks, NBFCs, insurance companies, compliance teams, sales leaders, regulators, and everyday consumers.",
    },
    {
      question: "Does this replace human compliance teams?",
      answer: "No. It supports them by doing the repetitive analysis work, leaving humans to handle judgment and oversight.",
    },
    {
      question: "How does it detect manipulation or pressure?",
      answer: "It uses sentiment and voice analysis to understand emotional tone, intent, and persuasion patterns.",
    },
    {
      question: "Is customer data safe?",
      answer: "Yes. All data is processed securely with privacy-focused techniques and anonymized insights whenever possible.",
    },
    {
      question: "Does it work in Indian languages?",
      answer: "Yes. It can understand English, Hinglish, and multiple regional languages and accents.",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary mb-6">
              <HelpCircle className="w-8 h-8 text-primary-foreground" />
            </div>
            <h2 className="mb-4 text-foreground">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">
              Common questions about how our AI works and who it serves
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="bg-card rounded-2xl shadow-lg border border-border p-6 md:p-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b border-border last:border-0">
                  <AccordionTrigger className="text-left hover:no-underline py-4 text-foreground font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
