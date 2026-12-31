// DRAFT: describes what the site does today. Needs legal review, and must be
// updated when analytics, a form service or a CRM is added.
export default {
  seo: {
    title: "Privacy Policy",
    description: "How the Atelier Surfaces website handles the information you share with us.",
  },
  hero: {
    crumb: "Privacy Policy",
    eyebrow: "Your information",
    title: "Privacy policy",
    lead: "What this website collects, and what happens to it.",
  },
  note: "Draft, pending legal review · Last updated December 30, 2026",
  // Shown first. Which text is used depends on whether a form service is set up.
  forms: {
    heading: "What you send us",
    bodyWithService: "When you submit a sample, quote, trade or contact form, the website sends what you typed to Atelier Surfaces through an email or customer-management service. We use it to answer your request.",
    bodyWithEmailApp: "The sample, quote, trade and contact forms open a message in your own email app. The website does not store what you type. We receive it only if you send that email, and we use it to answer your request.",
  },
  sections: [
    { heading: "Your quote basket", body: "The slabs you add to the quote basket are saved in your browser's local storage, on your device. Clearing the basket or your browser data removes them." },
    { heading: "Videos and other services", body: "YouTube videos load only after you press play, using YouTube's privacy-enhanced player. The FLORIM stone slab film is streamed from florim.com. Those services then receive technical data such as your IP address under their own policies." },
    { heading: "Hosting logs", body: "Our hosting provider may record technical data, such as IP address, browser type and pages requested, to run and protect the site." },
    { heading: "Trade accounts and orders", body: "If you apply for or use an account, we store your name, business, email, password (in hashed form), price tier and the orders you place, including delivery addresses, to run your account. Signing in sets a cookie that keeps you signed in for up to eight hours." },
    { heading: "Analytics and advertising", body: "We use Google Tag Manager and Google Analytics to see which pages are visited and which forms, phone links and downloads are used. Google sets cookies and receives technical data about your visit." },
    { heading: "Questions and requests", body: "To ask what we hold about you, or to have it corrected or deleted, email [{email}](mailto:{email}) or write to Atelier Surfaces, {address}." },
  ],
};
