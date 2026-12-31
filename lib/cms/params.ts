/** generateStaticParams must not be empty under cacheComponents. */
export const slugParams = (slugs: string[]) => (slugs.length ? slugs : ["_"]).map((slug) => ({ slug }));
