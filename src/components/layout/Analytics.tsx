import Script from "next/script";

/**
 * Google Tag Manager. The container is the one the WordPress site already uses;
 * NEXT_PUBLIC_GTM_ID overrides it, and setting it to an empty value turns GTM off.
 * It never runs on *.vercel.app, so staging visits stay out of the analytics.
 */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-T9P9W9Z9";

export function GoogleTagManager() {
  if (!GTM_ID) return null;
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`if(!/\\.vercel\\.app$/.test(location.hostname)){(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');}`}
    </Script>
  );
}

/** The no-JavaScript fallback, placed right after <body> opens. */
export function GoogleTagManagerNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
