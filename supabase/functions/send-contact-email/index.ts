import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { SmtpClient } from "https://deno.land/x/smtp@v0.7.0/mod.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const smtpConfig = {
  hostname: "smtp.zoho.com",
  port: 587,
  username: "hello@bookingpilot.ai",
  password: Deno.env.get("ZOHO_MAIL_PASSWORD"),
  tls: true,
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const DEFAULT_OWNER_EMAILS = [
  "singh.rohit9986@gmail.com",
  "bookingcopilot@gmail.com",
];

const PORTFOLIO_DOMAINS = [
  "bookingpilot.ai",
  "bookingpilot.ca",
  "bookingpilot.co",
  "bookingpilot.in",
  "bookingpilot.us",
];

const PACKAGE_PRICE_USD = 2000;

interface ContactEmailRequest {
  name: string;
  email: string;
  phone?: string;
  inquiryType?: "enquiry" | "offer";
  purchaseIntent?: "package" | "individual" | "offer";
  selectedDomains?: string[];
  offerAmount?: string;
  message?: string;
  ownerEmails?: string[];
}

async function sendEmailViaSMTP(
  to: string,
  subject: string,
  htmlContent: string,
  bcc?: string
) {
  const client = new SmtpClient();

  try {
    await client.connectTLS(smtpConfig);

    const emailOptions: {
      from: string;
      to: string;
      subject: string;
      content: string;
      html: string;
      bcc?: string;
    } = {
      from: "hello@bookingpilot.ai",
      to,
      subject,
      content: htmlContent,
      html: htmlContent,
    };

    if (bcc) {
      emailOptions.bcc = bcc;
    }

    await client.send(emailOptions);
    await client.close();

    console.log("Email sent successfully via SMTP to:", to);
    return { success: true };
  } catch (error) {
    console.error("SMTP email error:", error);
    await client.close();
    throw error;
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getPurchaseLabel(payload: ContactEmailRequest) {
  if (payload.purchaseIntent === "package") {
    return `Full portfolio package ($${PACKAGE_PRICE_USD.toLocaleString()} USD)`;
  }

  if (payload.purchaseIntent === "individual") {
    const domains = payload.selectedDomains?.length
      ? payload.selectedDomains.join(", ")
      : "Not specified";
    return `Individual domain purchase: ${domains}`;
  }

  return "Custom offer / terms proposed";
}

function getDomainList(payload: ContactEmailRequest) {
  if (payload.purchaseIntent === "package") {
    return PORTFOLIO_DOMAINS.join(", ");
  }

  return payload.selectedDomains?.length
    ? payload.selectedDomains.join(", ")
    : "Not specified";
}

async function saveSubmission(payload: ContactEmailRequest, formattedMessage: string) {
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !serviceRoleKey) {
    console.warn("Skipping DB save: missing Supabase service credentials");
    return;
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);
  const { error } = await supabaseAdmin.from("business_queries").insert({
    business_name: getPurchaseLabel(payload),
    name: payload.name,
    email: payload.email,
    company: payload.purchaseIntent ?? "package",
    query_message: formattedMessage,
  });

  if (error) {
    console.error("Failed to save enquiry to database:", error);
  }
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const payload: ContactEmailRequest = await req.json();
    const {
      name,
      email,
      phone,
      inquiryType = "enquiry",
      offerAmount,
      message,
      ownerEmails = DEFAULT_OWNER_EMAILS,
    } = payload;

    if (!name?.trim() || !email?.trim()) {
      return new Response(
        JSON.stringify({ error: "Name and email are required." }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = phone ? escapeHtml(phone) : "Not provided";
    const safeOffer = offerAmount ? escapeHtml(offerAmount) : "Not provided";
    const safeMessage = escapeHtml(message || "No additional message provided.");
    const inquiryLabel = inquiryType === "offer" ? "Offer" : "Enquiry";
    const purchaseLabel = getPurchaseLabel(payload);
    const domainList = getDomainList(payload);

    const formattedMessage = [
      `Lead type: ${inquiryLabel}`,
      `Purchase interest: ${purchaseLabel}`,
      `Domains: ${domainList}`,
      offerAmount ? `Offer amount (USD): ${offerAmount}` : null,
      phone ? `Phone: ${phone}` : null,
      "",
      message || "No additional message provided.",
    ]
      .filter(Boolean)
      .join("\n");

    await saveSubmission(payload, formattedMessage);

    if (!smtpConfig.password) {
      throw new Error("ZOHO_MAIL_PASSWORD is not configured");
    }

    const ownerEmailsList = ownerEmails.length
      ? ownerEmails
      : DEFAULT_OWNER_EMAILS;
    const primaryOwner = ownerEmailsList[0];
    const secondaryOwners = ownerEmailsList.slice(1).join(", ");

    const ownerSubject = `[Domain Sale Lead] ${inquiryLabel} — ${purchaseLabel} — ${name}`;
    const ownerHtml = `
      <h2>New BookingPilot domain sale lead</h2>
      <p>A prospective buyer submitted interest in your domain portfolio.</p>

      <h3>Lead summary</h3>
      <p><strong>Lead type:</strong> ${inquiryLabel}</p>
      <p><strong>Purchase interest:</strong> ${escapeHtml(purchaseLabel)}</p>
      <p><strong>Domain(s):</strong> ${escapeHtml(domainList)}</p>
      <p><strong>Listed portfolio price:</strong> $${PACKAGE_PRICE_USD.toLocaleString()} USD (full package)</p>

      <h3>Buyer details</h3>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Phone:</strong> ${safePhone}</p>
      <p><strong>Offer amount (USD):</strong> ${safeOffer}</p>

      <h3>Message</h3>
      <p>${safeMessage}</p>

      <hr>
      <p><em>Reply directly to ${safeEmail} to continue the sale conversation.</em></p>
    `;

    await sendEmailViaSMTP(
      primaryOwner,
      ownerSubject,
      ownerHtml,
      secondaryOwners || undefined
    );

    const buyerSubject = "Your BookingPilot domain enquiry has been received";
    const buyerHtml = `
      <h2>Thank you for your interest in the BookingPilot domain portfolio</h2>
      <p>Hi ${safeName},</p>
      <p>
        We received your ${inquiryLabel.toLowerCase()} and will review it shortly.
        If your request is a strong fit, we will follow up with next steps for
        purchase, transfer, and timing.
      </p>

      <h3>Your request</h3>
      <p><strong>Interest:</strong> ${escapeHtml(purchaseLabel)}</p>
      <p><strong>Domain(s):</strong> ${escapeHtml(domainList)}</p>
      ${offerAmount ? `<p><strong>Offer amount:</strong> ${safeOffer}</p>` : ""}
      <p><strong>Message:</strong></p>
      <p>${safeMessage}</p>

      <h3>What happens next?</h3>
      <p>
        Our team reviews every serious enquiry and offer. Expect a response within
        1–2 business days with availability confirmation and transfer details.
      </p>

      <hr>
      <p><em>BookingPilot domain portfolio sale</em></p>
    `;

    await sendEmailViaSMTP(email, buyerSubject, buyerHtml);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: unknown) {
    console.error("Error in send-contact-email function:", error);
    const message =
      error instanceof Error ? error.message : "Failed to send notification email.";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
};

serve(handler);
