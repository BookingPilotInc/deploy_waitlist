import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Globe,
  TrendingUp,
  Zap,
  Star,
  Send,
  CheckCircle2,
  ArrowDown,
  Sparkles,
  Bot,
  CalendarCheck,
  DollarSign,
  Building2,
} from "lucide-react";

const DOMAIN_NAME = "BookingPilot.ai";

const valueProps = [
  {
    icon: Bot,
    title: "AI-First Brand Identity",
    description:
      "The .AI extension positions your brand at the forefront of the artificial intelligence revolution — immediately communicating innovation.",
  },
  {
    icon: CalendarCheck,
    title: "Booming Industry Fit",
    description:
      "The scheduling & booking automation market is projected to exceed $500B by 2030. This domain is purpose-built for that space.",
  },
  {
    icon: TrendingUp,
    title: "Memorable & Searchable",
    description:
      "Short, catchy, and instantly descriptive. BookingPilot captures exactly what the product does — no explanation needed.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "Booking is a universal concept understood across languages and industries — hotels, clinics, salons, restaurants, and more.",
  },
  {
    icon: Zap,
    title: "Transfer-Ready",
    description:
      "Domain is fully registered and ready for immediate transfer. No waiting, no complicated setup — just point and launch.",
  },
  {
    icon: Building2,
    title: "Multiple Use Cases",
    description:
      "Perfect for a SaaS platform, agency, app, or consultancy operating in travel, healthcare, hospitality, or professional services.",
  },
];

const stats = [
  { label: "Extension", value: ".AI" },
  { label: "Characters", value: "12" },
  { label: "Industry", value: "Booking / AI" },
  { label: "Status", value: "Available" },
];

export const DomainSale = () => {
  const enquiryRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    offer: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formElement = e.target as HTMLFormElement;
      const formDataObj = new FormData(formElement);

      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(
          formDataObj as unknown as Record<string, string>
        ).toString(),
      });

      if (response.ok) {
        setSubmitted(true);
        toast({
          title: "Enquiry Submitted!",
          description:
            "We've received your enquiry and will be in touch shortly.",
        });
      } else {
        throw new Error("Submission failed");
      }
    } catch {
      toast({
        title: "Submission Failed",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.name.trim() && formData.email.trim();

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Sticky Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-background/80 border-b border-border/30">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-lg font-bold bg-gradient-primary bg-clip-text text-transparent">
            {DOMAIN_NAME}
          </span>
          <Button
            variant="hero"
            size="sm"
            onClick={() =>
              enquiryRef.current?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Make an Offer
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20">
        {/* Background ambient glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] bg-accent/8 rounded-full blur-3xl" />
          <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-primary/8 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 text-center relative z-10 space-y-8 py-20">
          <Badge className="text-sm px-4 py-1.5 bg-primary/10 border-primary/30 text-primary animate-fade-in-up">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            Premium Domain For Sale
          </Badge>

          <div className="animate-fade-in-up space-y-4" style={{ animationDelay: "0.1s" }}>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight leading-none">
              <span className="bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
                {DOMAIN_NAME}
              </span>
            </h1>
            <p className="text-sm md:text-base text-muted-foreground/60 tracking-[0.3em] uppercase">
              bookingpilot &nbsp;·&nbsp; dot ai
            </p>
          </div>

          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            A premium .AI domain in the fastest-growing tech sector.
            <br />
            <span className="text-foreground font-semibold">
              Ready to power the next generation booking platform.
            </span>
          </p>

          <div
            className="flex flex-wrap justify-center gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <Button
              size="lg"
              variant="hero"
              onClick={() =>
                enquiryRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="gap-2"
            >
              <Send className="w-4 h-4" />
              Submit Enquiry
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() =>
                enquiryRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="gap-2"
            >
              <ArrowDown className="w-4 h-4" />
              Learn More
            </Button>
          </div>

          {/* Domain attribute pills */}
          <div
            className="flex flex-wrap justify-center gap-3 pt-2 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            {[
              { icon: Globe, text: ".AI Extension" },
              { icon: Zap, text: "Short & Catchy" },
              { icon: Star, text: "Highly Brandable" },
              { icon: TrendingUp, text: "High Market Demand" },
              { icon: DollarSign, text: "Investment Grade" },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/50 border border-border/40 text-xs text-muted-foreground hover:border-primary/40 transition-colors"
              >
                <Icon className="w-3 h-3 text-primary" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 border-y border-border/30 bg-card/20 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {stats.map(({ label, value }) => (
              <div key={label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  {value}
                </p>
                <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Domain Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Why{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                {DOMAIN_NAME}
              </span>
              ?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              This domain represents a rare opportunity at the intersection of AI
              technology and the global booking industry
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {valueProps.map(({ icon: Icon, title, description }) => (
              <Card
                key={title}
                className="bg-card/60 border-border/40 hover:border-primary/30 transition-all duration-300 group"
              >
                <CardContent className="p-6 space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section
        ref={enquiryRef}
        id="enquiry"
        className="py-24 bg-gradient-to-b from-transparent to-card/20"
      >
        <div className="container mx-auto px-6">
          <div className="max-w-lg mx-auto">
            <div className="text-center mb-10 space-y-3">
              <Badge className="bg-accent/10 border-accent/30 text-accent">
                No Email Required to Browse
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold">
                Submit Your Enquiry
              </h2>
              <p className="text-muted-foreground">
                Interested in acquiring{" "}
                <span className="text-primary font-medium">{DOMAIN_NAME}</span>?
                Fill in your details and we'll respond promptly.
              </p>
            </div>

            {submitted ? (
              <Card className="bg-card/80 border-primary/30">
                <CardContent className="p-10 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Enquiry Received!</h3>
                  <p className="text-muted-foreground text-sm">
                    Thank you for your interest in {DOMAIN_NAME}. We've received
                    your enquiry and will get back to you as soon as possible.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSubmitted(false)}
                  >
                    Submit Another Enquiry
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-card/80 border-border/40 shadow-2xl">
                <CardContent className="p-6 md:p-8">
                  <form
                    name="domain-enquiry"
                    method="POST"
                    data-netlify="true"
                    netlify-honeypot="bot-field"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <input
                      type="hidden"
                      name="form-name"
                      value="domain-enquiry"
                    />
                    <div style={{ display: "none" }}>
                      <label>
                        Don&apos;t fill this out:{" "}
                        <input name="bot-field" />
                      </label>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="name">
                          Full Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Jane Smith"
                          required
                          className="bg-background/50"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="email">
                          Email Address{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="jane@company.com"
                          required
                          className="bg-background/50"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="phone">
                          Phone{" "}
                          <span className="text-muted-foreground text-xs">
                            (optional)
                          </span>
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 555 000 0000"
                          className="bg-background/50"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="offer">
                          Your Offer (USD){" "}
                          <span className="text-muted-foreground text-xs">
                            (optional)
                          </span>
                        </Label>
                        <Input
                          id="offer"
                          name="offer"
                          value={formData.offer}
                          onChange={handleChange}
                          placeholder="e.g. $5,000"
                          className="bg-background/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="message">
                        Message{" "}
                        <span className="text-muted-foreground text-xs">
                          (optional)
                        </span>
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your intended use for the domain, your timeline, or any questions you have..."
                        rows={4}
                        className="bg-background/50 resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="hero"
                      size="lg"
                      className="w-full gap-2"
                      disabled={!isFormValid || isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          Submitting…
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Submit Enquiry
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      Your contact details are kept confidential and will only
                      be used to respond to your enquiry.
                    </p>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 py-10 bg-card/10">
        <div className="container mx-auto px-6 text-center space-y-3">
          <p className="text-lg font-bold bg-gradient-primary bg-clip-text text-transparent">
            {DOMAIN_NAME}
          </p>
          <p className="text-sm text-muted-foreground">
            A premium domain available for acquisition
          </p>
          <p className="text-xs text-muted-foreground/60">
            © 2025 BookingPilot™ Inc. — All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default DomainSale;
