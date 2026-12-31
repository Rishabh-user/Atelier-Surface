/**
 * Optional services, switched on with environment variables. See .env.example.
 */
/**
 * Google Tag Manager container. Google Analytics is connected inside it, so do
 * not add a separate GA4 ID: visits would be counted twice.
 */
export const gtmId = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-5FJFXLWN";

export const formsDeliveredByServer = Boolean(
  process.env.LEAD_WEBHOOK_URL ||
    (process.env.RESEND_API_KEY && process.env.LEAD_TO && process.env.LEAD_FROM),
);
