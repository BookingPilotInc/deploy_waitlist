import { Button } from "@/components/ui/button";
import { ArrowRight, Globe2, Sparkles } from "lucide-react";
import { BRAND_NAME, PACKAGE_PRICE_USD, PORTFOLIO_DOMAINS } from "@/lib/domain-sale";

export const Hero = () => {
  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,hsl(200_100%_60%/0.22),transparent_42%),radial-gradient(circle_at_80%_10%,hsl(280_100%_70%/0.18),transparent_38%),radial-gradient(circle_at_50%_100%,hsl(200_100%_60%/0.12),transparent_45%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />

      <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -right-16 bottom-16 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container relative z-10 mx-auto flex min-h-[100svh] flex-col justify-center px-6 py-16 lg:py-24">
        <div className="mx-auto w-full max-w-5xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-sm font-medium text-primary backdrop-blur-sm">
            <Sparkles className="h-4 w-4" />
            Exclusive domain portfolio — available now
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-muted-foreground">
            Own the {BRAND_NAME} brand across markets
          </p>

          <h1 className="text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              {BRAND_NAME}
            </span>
            <span className="mt-2 block text-foreground">Domain Portfolio</span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl md:text-2xl">
            Five premium domains. One powerful booking &amp; automation brand.
            Secure the full set or purchase individual names.
          </p>

          <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-3">
            {PORTFOLIO_DOMAINS.map((domain) => (
              <div
                key={domain.name}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium backdrop-blur-sm ${
                  domain.featured
                    ? "border-primary/40 bg-primary/15 text-primary"
                    : "border-border/50 bg-card/50 text-foreground"
                }`}
              >
                <Globe2 className="h-4 w-4 shrink-0" />
                {domain.name}
              </div>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-primary/25 bg-gradient-to-br from-primary/10 via-card/40 to-accent/10 p-8 shadow-[0_0_80px_hsl(200_100%_60%/0.12)]">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Portfolio package
            </p>
            <p className="mt-3 text-4xl font-bold sm:text-5xl">
              ${PACKAGE_PRICE_USD.toLocaleString()}
              <span className="ml-2 text-lg font-medium text-muted-foreground">USD</span>
            </p>
            <p className="mt-3 text-muted-foreground">
              All five domains. One transaction. Best value for builders, agencies,
              and founders launching in the booking space.
            </p>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button variant="hero" size="lg" onClick={scrollToContact} className="group min-w-[220px] text-base">
              Request portfolio or offer
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={scrollToPricing}
              className="min-w-[220px] border-primary/30 bg-card/30 text-base backdrop-blur-sm hover:bg-primary/10"
            >
              View domains &amp; pricing
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
