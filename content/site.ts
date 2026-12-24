/**
 * Public address of the site and whether search engines may index it.
 *
 * Indexing is OFF unless ALLOW_INDEXING=true, so development and preview
 * deployments stay out of search results. At launch set, in the host's
 * environment variables: SITE_URL=https://<domain> and ALLOW_INDEXING=true,
 * then redeploy (both are read at build time).
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "https://atelier-surface-psi.vercel.app")
).replace(/\/$/, "");

export const allowIndexing = process.env.ALLOW_INDEXING === "true";
