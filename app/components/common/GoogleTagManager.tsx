"use client";

import { useEffect } from "react";

const GTM_ID = "GTM-KS6RFWNV";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    __microlightsGtmInitialized?: boolean;
  }
}

export default function GoogleTagManager() {
  useEffect(() => {
    if (window.__microlightsGtmInitialized) return;
    window.__microlightsGtmInitialized = true;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    script.dataset.gtmId = GTM_ID;
    document.head.appendChild(script);
  }, []);

  return null;
}
