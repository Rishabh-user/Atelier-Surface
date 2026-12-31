/** The editable text of every fixed page. Add a page here and it appears in /admin under Pages. */
import home from "./home";
import about from "./about";
import applications from "./applications";
import blog from "./blog";
import brands from "./brands";
import collection from "./collection";
import contact from "./contact";
import designOrigins from "./designOrigins";
import faq from "./faq";
import inspiration from "./inspiration";
import performance from "./performance";
import privacy from "./privacy";
import terms from "./terms";
import quoteBasket from "./quoteBasket";
import resources from "./resources";
import trade from "./trade";
import tradeApply from "./tradeApply";
import florimSlabs from "./florimSlabs";
import porcelainSlabs from "./porcelainSlabs";

export const pages = { home, about, applications, blog, brands, collection, contact, designOrigins, faq, inspiration, performance, privacy, terms, quoteBasket, resources, trade, tradeApply, florimSlabs, porcelainSlabs };

export type PageId = keyof typeof pages;
export type PageContent<K extends PageId> = (typeof pages)[K] & { id: K };
export const pageDefaults = Object.entries(pages).map(([id, content]) => ({ id, ...content }));
