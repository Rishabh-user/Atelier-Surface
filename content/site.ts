/**
 * Public address of the site and whether search engines may index it.
 *
 * Indexing is OFF unless ALLOW_INDEXING=true, so development and preview
 * deployments stay out of search results. At launch set ALLOW_INDEXING=true
 * in the host's environment variables and redeploy (read at build time).
 * SITE_URL only needs setting if the domain changes.
 */
export const siteUrl = (process.env.SITE_URL ?? "https://ateliersurfaces.com").replace(/\/$/, "");

export const allowIndexing = process.env.ALLOW_INDEXING === "true";
