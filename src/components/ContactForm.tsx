import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Send, Mail, User, Phone, DollarSign } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import {
  OWNER_EMAILS,
  PACKAGE_PRICE_USD,
  PORTFOLIO_DOMAINS,
  type InquiryType,
  type PurchaseIntent,
} from "@/lib/domain-sale";

interface FormData {
  name: string;
  email: string;
  phone: string;
  purchaseIntent: PurchaseIntent;
  inquiryType: InquiryType;
  selectedDomains: string[];
  offerAmount: string;
  message: string;
}

function buildSubmissionSummary(formData: FormData) {
  const purchaseLabel =
    formData.purchaseIntent === "package"
      ? `Full portfolio package ($${PACKAGE_PRICE_USD.toLocaleString()} USD)`
      : formData.purchaseIntent === "individual"
        ? `Individual domain(s): ${formData.selectedDomains.join(", ") || "Not specified"}`
        : "Custom offer";

  const inquiryLabel =
    formData.inquiryType === "offer" ? "Offer submitted" : "General enquiry";

  return { purchaseLabel, inquiryLabel };
}

async function sendViaFormSubmit(formData: FormData) {
  const { purchaseLabel, inquiryLabel } = buildSubmissionSummary(formData);

  const response = await fetch(`https://formsubmit.co/ajax/${OWNER_EMAILS[0]}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: `[Domain Sale Lead] ${inquiryLabel} — ${purchaseLabel} — ${formData.name}`,
      _cc: OWNER_EMAILS.slice(1).join(","),
      _template: "table",
      _captcha: "false",
      "Lead type": inquiryLabel,
      "Purchase interest": purchaseLabel,
      "Selected domains":
        formData.purchaseIntent === "package"
          ? PORTFOLIO_DOMAINS.map((d) => d.name).join(", ")
          : formData.selectedDomains.join(", ") || "Not specified",
      Name: formData.name,
      Email: formData.email,
      Phone: formData.phone || "Not provided",
      "Offer amount (USD)": formData.offerAmount || "Not provided",
      Message: formData.message || "No additional message provided.",
    }),
  });

  if (!response.ok) {
    throw new Error("FormSubmit request failed");
  }

  const result = await response.json();
  if (result?.success !== "true" && result?.success !== true) {
    throw new Error("FormSubmit did not confirm delivery");
  }
}

async function sendViaSupabase(formData: FormData) {
  const timeoutMs = 12000;
  const invokePromise = supabase.functions.invoke("send-contact-email", {
    body: {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      inquiryType: formData.inquiryType,
      purchaseIntent: formData.purchaseIntent,
      selectedDomains:
        formData.purchaseIntent === "package"
          ? PORTFOLIO_DOMAINS.map((d) => d.name)
          : formData.selectedDomains,
      offerAmount: formData.offerAmount,
      message: formData.message,
      ownerEmails: OWNER_EMAILS,
    },
  });

  const timeoutPromise = new Promise<never>((_, reject) => {
    window.setTimeout(() => reject(new Error("Email service timed out")), timeoutMs);
  });

  const { error } = await Promise.race([invokePromise, timeoutPromise]);
  if (error) {
    throw error;
  }
}

export const ContactForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    purchaseIntent: "package",
    inquiryType: "enquiry",
    selectedDomains: [],
    offerAmount: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleDomain = (domainName: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      selectedDomains: checked
        ? [...prev.selectedDomains, domainName]
        : prev.selectedDomains.filter((d) => d !== domainName),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let delivered = false;

      try {
        await sendViaFormSubmit(formData);
        delivered = true;
      } catch (formSubmitError) {
        console.warn("FormSubmit failed, trying Supabase email:", formSubmitError);
      }

      if (!delivered) {
        await sendViaSupabase(formData);
      }

      toast({
        title: "Thank you — we received your request",
        description:
          "A member of our team will review your enquiry or offer and respond shortly.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        purchaseIntent: "package",
        inquiryType: "enquiry",
        selectedDomains: [],
        offerAmount: "",
        message: "",
      });
    } catch (error) {
      console.error("Submission error:", error);
      toast({
        title: "Submission failed",
        description: "Please try again in a moment. If the issue persists, refresh the page.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    formData.name &&
    formData.email &&
    (formData.purchaseIntent !== "individual" || formData.selectedDomains.length > 0) &&
    (formData.inquiryType === "enquiry" ||
      (formData.inquiryType === "offer" && formData.offerAmount));

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Start the conversation
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Request the portfolio or make an offer
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Tell us whether you want the full ${PACKAGE_PRICE_USD.toLocaleString()}{" "}
              package or specific domains. Serious buyers receive a fast response.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-border/50 bg-card/40 p-6 sm:p-8"
          >
            <div className="space-y-3">
              <Label className="text-base">What are you interested in?</Label>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  {
                    value: "package" as const,
                    title: "Full portfolio",
                    description: `$${PACKAGE_PRICE_USD.toLocaleString()} — all 5 domains`,
                  },
                  {
                    value: "individual" as const,
                    title: "Individual domains",
                    description: "Select one or more names",
                  },
                  {
                    value: "offer" as const,
                    title: "Custom offer",
                    description: "Propose your own terms",
                  },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        purchaseIntent: option.value,
                        inquiryType: option.value === "offer" ? "offer" : prev.inquiryType,
                      }))
                    }
                    className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                      formData.purchaseIntent === option.value
                        ? "border-primary bg-primary/10"
                        : "border-border/50 hover:border-primary/40"
                    }`}
                  >
                    <p className="font-semibold">{option.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {option.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {formData.purchaseIntent === "individual" && (
              <div className="space-y-3 rounded-xl border border-border/50 bg-background/30 p-4">
                <Label>Select the domain(s) you want</Label>
                <div className="grid gap-3 sm:grid-cols-2">
                  {PORTFOLIO_DOMAINS.map((domain) => (
                    <label
                      key={domain.name}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border border-border/40 px-4 py-3 hover:border-primary/30"
                    >
                      <Checkbox
                        checked={formData.selectedDomains.includes(domain.name)}
                        onCheckedChange={(checked) =>
                          toggleDomain(domain.name, checked === true)
                        }
                      />
                      <span className="font-medium">{domain.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, inquiryType: "enquiry" }))
                }
                className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                  formData.inquiryType === "enquiry"
                    ? "border-primary bg-primary/10"
                    : "border-border/50 hover:border-primary/40"
                }`}
              >
                <p className="font-semibold">General enquiry</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Ask about availability, transfer, or timing.
                </p>
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, inquiryType: "offer" }))
                }
                className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                  formData.inquiryType === "offer"
                    ? "border-primary bg-primary/10"
                    : "border-border/50 hover:border-primary/40"
                }`}
              >
                <p className="font-semibold">Submit an offer</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Share your price and we will review it promptly.
                </p>
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Full name *
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email address *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Phone (optional)
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 555 000 0000"
                />
              </div>

              {formData.inquiryType === "offer" && (
                <div className="space-y-2">
                  <Label htmlFor="offerAmount" className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    Your offer (USD) *
                  </Label>
                  <Input
                    id="offerAmount"
                    name="offerAmount"
                    value={formData.offerAmount}
                    onChange={handleChange}
                    placeholder={
                      formData.purchaseIntent === "package" ? "e.g. 2,000" : "e.g. 750"
                    }
                    required
                  />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your intended use, timeline, or questions about the sale..."
                rows={4}
                className="resize-none"
              />
            </div>

            <Button
              type="submit"
              variant="hero"
              size="lg"
              className="w-full"
              disabled={!isFormValid || isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  {formData.inquiryType === "offer" ? "Submit offer" : "Send enquiry"}
                </>
              )}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Your details are sent securely to the domain seller. We typically respond
              within 1–2 business days.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
