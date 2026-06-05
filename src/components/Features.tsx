import { Check, Globe2, Layers, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND_NAME, PORTFOLIO_DOMAINS } from "@/lib/domain-sale";

const valueProps = [
  {
    icon: Zap,
    title: "Category-defining name",
    description:
      "BookingPilot communicates your product instantly — ideal for SaaS, apps, and AI scheduling platforms.",
  },
  {
    icon: Layers,
    title: "Multi-market coverage",
    description:
      "Launch globally with .ai, .co, and regional extensions for Canada, India, and the United States.",
  },
  {
    icon: ShieldCheck,
    title: "Clean, serious sale",
    description:
      "Structured enquiries and offers only. We respond promptly to qualified buyers.",
  },
];

export const Features = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section id="domains" className="border-y border-border/40 bg-card/10 py-20 lg:py-28">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Available inventory
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Domains included in this sale
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Acquire the complete {BRAND_NAME} portfolio or select individual
              domains. Submit an enquiry or your best offer to start the conversation.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-4xl gap-4">
            {PORTFOLIO_DOMAINS.map((domain) => (
              <div
                key={domain.name}
                className={`flex items-center justify-between gap-4 rounded-2xl border px-5 py-5 transition-colors sm:px-8 ${
                  domain.featured
                    ? "border-primary/40 bg-primary/10 shadow-[0_0_40px_hsl(200_100%_60%/0.08)]"
                    : "border-border/50 bg-card/40 hover:border-primary/25"
                }`}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      domain.featured
                        ? "bg-primary/20 text-primary"
                        : "bg-muted/20 text-muted-foreground"
                    }`}
                  >
                    <Globe2 className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xl font-bold sm:text-2xl">
                      {domain.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {domain.highlight}
                    </p>
                  </div>
                </div>
                <div className="hidden shrink-0 text-right sm:block">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Available individually
                  </p>
                  <p className="mt-1 font-semibold text-primary">{domain.tld} extension</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl border-2 border-primary/40 bg-gradient-to-br from-primary/15 via-card/50 to-accent/10 p-8">
              <div className="absolute right-0 top-0 rounded-bl-2xl bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                Best value
              </div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                Full portfolio package
              </p>
              <p className="mt-4 text-3xl font-bold">All 5 domains · one purchase</p>
              <p className="mt-4 text-muted-foreground">
                Secure the entire BookingPilot brand in a single transaction.
                Submit your offer and we will respond with availability and next steps.
              </p>
              <ul className="mt-8 space-y-3">
                {PORTFOLIO_DOMAINS.map((domain) => (
                  <li key={domain.name} className="flex items-center gap-3 text-sm">
                    <Check className="h-4 w-4 shrink-0 text-primary" />
                    {domain.name}
                  </li>
                ))}
              </ul>
              <Button variant="hero" size="lg" className="mt-8 w-full" onClick={scrollToContact}>
                Submit portfolio offer
              </Button>
            </div>

            <div className="rounded-3xl border border-border/50 bg-card/40 p-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                Individual purchase
              </p>
              <p className="mt-4 text-3xl font-bold">Pick the domains you need</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Not ready for the full set? Choose one or more domains and submit
                an enquiry or tailored offer for the names you want.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  Select specific domains in the form below
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  Ask about transfer process and timeline
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  Propose your offer for individual names
                </li>
              </ul>
              <Button
                variant="outline"
                size="lg"
                className="mt-8 w-full border-accent/30 hover:bg-accent/10"
                onClick={scrollToContact}
              >
                Enquire about individual domains
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Built for buyers who move fast
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              This is a rare chance to own a cohesive brand in one of the fastest-growing
              software categories.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-3">
            {valueProps.map((item) => (
              <div key={item.title} className="space-y-4 text-center md:text-left">
                <div className="mx-auto inline-flex rounded-2xl border border-primary/20 bg-primary/10 p-3 md:mx-0">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
