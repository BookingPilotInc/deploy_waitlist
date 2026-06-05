import { BRAND_NAME, PORTFOLIO_DOMAINS } from "@/lib/domain-sale";

export const Footer = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md space-y-4">
            <p className="text-xl font-bold">{BRAND_NAME} Domain Portfolio</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Five premium domains available as a complete package or individual
              purchase. Submit an enquiry or offer through the form above.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Portfolio
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {PORTFOLIO_DOMAINS.map((domain) => (
                <li key={domain.name}>{domain.name}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Ready to buy?
            </p>
            <button
              type="button"
              onClick={scrollToContact}
              className="text-sm font-medium text-primary hover:underline"
            >
              Request portfolio or make an offer →
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {BRAND_NAME} — domain portfolio for sale</p>
        </div>
      </div>
    </footer>
  );
};
