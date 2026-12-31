"use client";

import * as React from "react";
import Script from "next/script";

import { track } from "@/lib/track";

/** Loads Google Tag Manager and records phone, email and download clicks. */
export default function Analytics({ id }: { id: string }) {
  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element).closest?.("a")?.getAttribute("href");
      if (!href) return;
      if (href.startsWith("tel:")) track("click_phone");
      else if (href.startsWith("mailto:")) track("click_email");
      else if (href.startsWith("/downloads/")) track("file_download", { file_name: href.split("/").pop() });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      {/* Not on the set-password page: its address holds a one-time account token. */}
      <Script id="gtm" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;if(location.pathname!=='/portal/set-password'){(function(w,d,s,l,i){w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+(l!='dataLayer'?'&l='+l:'');f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(id)});}`}
      </Script>
      <noscript>
        <iframe
          title="Google Tag Manager"
          src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(id)}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    </>
  );
}
