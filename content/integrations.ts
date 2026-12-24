/**
 * Optional services, switched on with environment variables. See .env.example.
 */
export const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const formsDeliveredByServer = Boolean(
  process.env.LEAD_WEBHOOK_URL ||
    (process.env.RESEND_API_KEY && process.env.LEAD_TO && process.env.LEAD_FROM),
);
